"""The water heater driven by Hestia Energy (1.0.1b1), the Home Assistant side: what is read, kept and published.

The decisions are in engine/water_heater.py (plain Python). Here:
- every hour (the reports): what is learned from the statistics, and the sun forecast (the Energy page's forecast, else
  Hestia Weather's clouds by `hestia_weather_api` version 1, never its settings);
- every minute and on every live change (at most every 10 s): the reserve moved on, the plan made again every 5 minutes
  (or at once when something changes), the decision now, the day's ledger.
Nothing is commanded from here: « Chauffe-eau : chauffer » is published, and the household's automation follows it
(not in « Simulation », the default: then the blueprint does nothing).
"""
from __future__ import annotations

from datetime import date, datetime, timedelta
import logging
import time

from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from . import reader
from .const import DOMAIN
from .engine import advice, house, tariff, water_heater as wh

_LOGGER = logging.getLogger(__name__)
REPLAN = timedelta(minutes=5)
MIN_SWITCH = timedelta(minutes=10)    # the plug kept in a state at least this long, unless hot water or the breaker
FULL_AFTER = timedelta(minutes=10)    # allowed to heat this long and drawing nothing for 5 minutes: the tank is full
IDLE_W = 50
BOOST_MAX = timedelta(hours=4)
NEAR_BREAKER = 0.95
LEDGER_DAYS = 35
SAVE_EVERY = timedelta(minutes=10)
DEFAULT_NEED_KWH = 5.0
DEFAULT_POWER_KW = 2.0
PAST = timedelta(hours=24)            # what the card draws of what happened (1.0.3b1)
BUCKET = timedelta(minutes=15)


class WaterHeater:
    def __init__(self, coordinator) -> None:
        self.c = coordinator
        self.hass = coordinator.hass
        self.store = Store(self.hass, 1, f"{DOMAIN}.chauffe_eau")
        self.tank = wh.Tank()
        # In Simulation, the household's own tank, followed from what the heater really takes (its own contactor
        # drives it): the reserve shown is this one, not the plan's (Frank, 26 Nov. 2026: « hier soir plus d'eau chaude »).
        self.real = wh.Tank()
        self._real_on_at: datetime | None = None
        self._real_idle_since: datetime | None = None
        self.learned: wh.Learned | None = None
        self.forecast: dict[datetime, float] = {}   # the panels' production expected each hour (UTC start), kW
        self.forecast_from: str | None = None       # « prevision » (Energy page), « nuages » (Hestia Weather), None
        self.ledger: dict[str, dict] = {}            # each local day: what the heater really took, what Hestia would
        self.plan: wh.Plan | None = None
        self._planned_at: datetime | None = None
        self.on = False
        self._changed_at: datetime | None = None
        self._idle_since: datetime | None = None
        self._boost_until: datetime | None = None
        self._ratio: float | None = None
        self._clouds = False
        self._saved_at: datetime | None = None
        self._dirty = False
        self._ledger_at: datetime | None = None
        self._mode_planned: str | None = None
        # The sun measured (1.0.3b1): since when it has been enough, or not enough, and whether Hestia heats on it.
        self._sun_ok_since: datetime | None = None
        self._sun_low_since: datetime | None = None
        self._sun_on = False
        self._tepid = 0.0
        # What happened, by quarter hour (UTC start, ISO): reserve %, heated kWh, of it in the sun, sun to spare kWh,
        # hours counted, off-peak (the card's last 24 hours, 1.0.3b1).
        self.past: dict[str, list] = {}
        self._past_at: datetime | None = None

    # --- settings and what is found ---------------------------------------------------------------------------

    @property
    def settings(self) -> dict:
        own = self.c.settings.get("chauffe_eau") or {}
        return {**wh.DEFAULTS, **{k: v for k, v in own.items() if k in wh.DEFAULTS}}

    @property
    def mode(self) -> str:
        mode = self.settings["mode"]
        return mode if mode in wh.MODES else wh.SIMULATION

    def meter(self):
        """The water heater of the Energy page: the one chosen in the settings, else the first one named so."""
        page = self.c.page
        if page is None:
            return None
        chosen = self.settings.get("appareil")
        devices = page.devices
        if chosen:
            return next((m for m in devices if m.stat == chosen), None)
        return next((m for m in devices if advice.kind_of_meter(m, m.name or self.c.device_names.get(m.stat)) == "chauffe_eau"), None)

    def default_need(self) -> float:
        """The daily need until it is learned: from « Ma maison »'s people when said (1.1.0b1), else 5 kWh."""
        return house.starting_need(getattr(self.c, "house", None) or {}) or DEFAULT_NEED_KWH

    def found(self) -> bool:
        s = self.settings
        return self.meter() is not None or bool(s.get("prise") and s.get("puissance_w"))

    async def async_load(self) -> None:
        kept = await self.store.async_load() or {}
        self.tank = wh.Tank.from_dict(kept.get("reserve"))
        self.real = wh.Tank.from_dict(kept.get("reserve_reelle"))
        self.ledger = {d: v for d, v in (kept.get("jours") or {}).items() if isinstance(v, dict)}
        # A quarter hour: 6 values before 1.1.0b2, then 7 (the forced heating asked during it).
        self.past = {k: (v + [0] if len(v) == 6 else v) for k, v in (kept.get("passe") or {}).items()
                     if isinstance(v, list) and len(v) in (6, 7)}

    async def async_save(self) -> None:
        self._dirty = False
        await self.store.async_save({"reserve": self.tank.as_dict(), "reserve_reelle": self.real.as_dict(), "jours": self.ledger,
                                     "passe": self.past})

    # --- every hour --------------------------------------------------------------------------------------------

    def learn(self, now: datetime) -> None:
        """Worker thread (plain Python on the home already read): power, need, the rest of the home, clear sky."""
        home = self.c.home
        meter = self.meter()
        if home is None:
            return
        reading = home.readings.get(meter.stat) if meter else None
        since = now - timedelta(days=wh.LEARN_DAYS + 2)
        heater = [(h.start, h.kwh) for h in reading.series.between(since, now) if h.kwh is not None and h.hours == 1] if reading else []
        sums: dict[datetime, float] = {}
        complete: dict[datetime, int] = {}
        parts = ((home.bought, 1), (home.sun, 1), (home.sent, -1)) if home.sun is not None else ((home.bought, 1),)
        for series, sign in parts:
            if series is None:
                continue
            for h in series.between(now - timedelta(days=15), now):
                if h.kwh is None or h.hours != 1:
                    continue
                sums[h.start] = sums.get(h.start, 0.0) + sign * h.kwh
                complete[h.start] = complete.get(h.start, 0) + 1
        used = [(t, v) for t, v in sums.items() if complete[t] == sum(1 for s, _ in parts if s is not None)]
        sun = [(h.start, h.kwh) for h in home.sun.between(now - timedelta(days=31), now)
               if h.kwh is not None and h.hours == 1] if home.sun is not None else []
        self.learned = wh.learn(heater, used, sun, self.c.tz, now)

    async def async_forecast(self, now: datetime) -> None:
        """The panels' production expected, hour by hour: the Energy page's forecast (Forecast.Solar, Solcast…), else
        Hestia Weather's clouds over the panels' clear-sky production learned here."""
        page = self.c.page
        if page is None or not page.solar:
            self.forecast, self.forecast_from = {}, None
            return
        entries = sorted({e for m in page.solar for e in m.forecasts})
        found = await reader.solar_forecast(self.hass, entries) if entries else {}
        if found:
            self.forecast, self.forecast_from = found, "prevision"
            return
        clear = self.learned.clear_kw if self.learned else ()
        hours = reader.weather_hours(self.hass, (self.c.weather or {}).get("lieu")) if self.c.used("meteo") else []
        out = {}
        for hour in hours:
            local = hour["time"].astimezone(self.c.tz)
            kw = wh.sun_from_clouds(clear, hour.get("cloud_coverage"), hour.get("condition"), local.hour)
            if kw is not None:
                out[hour["time"].astimezone(dt_util.UTC).replace(minute=0, second=0, microsecond=0)] = kw
        if not out and self.learned and self.learned.usual_kw:
            # Neither a forecast nor Hestia Weather: the panels' usual day of the last two weeks, hour by hour.
            usual = self.learned.usual_kw
            start = now.astimezone(self.c.tz).replace(minute=0, second=0, microsecond=0)
            for h in range(48):
                at = start + timedelta(hours=h)
                out[at.astimezone(dt_util.UTC)] = usual[at.hour]
            self.forecast, self.forecast_from = out, "habitude"
            return
        self.forecast, self.forecast_from = out, ("nuages" if out else None)

    def _sun_at(self, at: datetime) -> float | None:
        if not self.forecast:
            return None
        hour = at.astimezone(dt_util.UTC).replace(minute=0, second=0, microsecond=0)
        return self.forecast.get(hour, 0.0)

    # --- every minute ------------------------------------------------------------------------------------------

    def _number(self, entity: str | None) -> float | None:
        state = self.hass.states.get(entity) if entity else None
        if state is None:
            return None
        try:
            return float(state.state)
        except (TypeError, ValueError):
            if entity.startswith("water_heater."):
                value = state.attributes.get("current_temperature")
                return float(value) if isinstance(value, (int, float)) else None
            return None

    def _plug(self) -> str | None:
        entity = self.settings.get("prise")
        state = self.hass.states.get(entity) if entity else None
        return None if state is None else state.state

    def _price_at(self, now: datetime):
        c = self.c
        contract, live = c.contract, c.data.get("direct") or {}
        today_tempo = (now.astimezone(c.tz) - timedelta(hours=6)).date()

        def price(at: datetime) -> float | None:
            if contract is None:
                return None
            colour = None
            if contract.option == tariff.TEMPO:
                day = (at.astimezone(c.tz) - timedelta(hours=6)).date()
                colour = live.get("couleur") if day == today_tempo else live.get("couleur_demain") if day == today_tempo + timedelta(days=1) else None
                colour = colour or "bleu"    # a colour not known yet: planned as a blue day, made again when it is
            period = None if contract.option == tariff.BASE else (tariff.HC if self._offpeak(at) else tariff.HP)
            return tariff.price_at(contract, c.table, at, c.tz, period, colour)
        return price

    def _offpeak(self, at: datetime) -> bool:
        c = self.c
        if c.contract is not None and c.contract.option == tariff.BASE:
            return False
        return bool(c.offpeak and c.offpeak.contains(at, c.tz))

    def update(self, now: datetime) -> dict | None:
        """Moves everything on to `now` (Home Assistant's loop, a few milliseconds) and gives what is published."""
        if not self.found():
            return None
        s = self.settings
        tz = self.c.tz
        mode = self.mode
        live = self.c.data.get("direct") or {}
        learned = self.learned or wh.Learned(None, None, None, 0)
        meter = self.meter()
        reading = self.c._reading(meter.power.rate) if meter and meter.power.rate else None
        heater_w = reading.watts if reading is not None else None
        power_kw = (s.get("puissance_w") or 0) / 1000 or learned.power_kw or DEFAULT_POWER_KW
        setpoint = float(s.get("consigne") or 60)
        capacity = wh.capacity_kwh(s.get("litres"), setpoint, learned)
        # 1.0.3b3: the reserve counts hot water; under `tepid` the tank's water reads tepid at the tap.
        self._tepid = wh.tepid_kwh(s.get("litres"), capacity, setpoint)
        times = wh.parse_ranges(s.get("heures"))
        away = mode == wh.AWAY
        local = now.astimezone(tz)
        real = mode != wh.SIMULATION
        # The need read between two cuts of the thermostat (1.0.3b1), on the tank Hestia drives, else the household's:
        # the hours of each day underestimate it when the tank was not filled again (moins chauffé, moins appris).
        from_cuts = (self.tank if real else self.real).need_from_cuts()

        def need_at(day: date) -> float:
            if away:
                return 0.0
            return max(learned.need(day) or self.default_need(), from_cuts or 0.0)

        # The reserve moved on: heated by the heater itself when Hestia drives it, by the plan in Simulation.
        heated = (heater_w / 1000 if heater_w is not None else (power_kw if self.on else 0.0)) if real else (power_kw if self.on else 0.0)
        seen_full = False
        if real:
            plug = self._plug()
            allowed = self.on and plug != "off"
            if allowed and heater_w is not None and heater_w < IDLE_W and self._changed_at and now - self._changed_at >= FULL_AFTER:
                self._idle_since = self._idle_since or now
                seen_full = now - self._idle_since >= timedelta(minutes=5)
            else:
                self._idle_since = None
        room = capacity - (self.tank.kwh if self.tank.kwh is not None else capacity * 0.9)
        probe = wh.reserve_from_temperature(self._number(s.get("sonde")), setpoint, capacity)
        # Read on the heater's meter: full only when its thermostat cuts (1.0.3b1), never by the count alone.
        measured = real and heater_w is not None and probe is None
        self.tank.follow(now, tz, heated, need_at(local.date()), times, capacity, seen_full, measured)
        if probe is not None and real:
            if probe >= capacity - 0.05:
                self.tank.cut(now, capacity)
            self.tank.kwh = probe
        if not real:
            self._follow_real(now, tz, heater_w, need_at(local.date()), times, capacity, probe)
        # What the plan heated: the heater's own meter when Hestia drives it (its thermostat cuts when the tank is full,
        # and the heater's power is not always the one set), the power set otherwise. Before 1.0.2b2 the power set,
        # always: a tank full before the reserve said so was counted heating, and the card's bilan read too high.
        planned_w = (heater_w if real and heater_w is not None else power_kw * 1000) if self.on and room > 0.05 else 0.0
        self._ledger(now, heater_w, planned_w, live)

        # The sun measured against the forecast: the clouds come (or go) before the forecast says so.
        sun_w, house_w = live.get("soleil_w"), live.get("maison_w")
        expected = self._sun_at(now)
        if sun_w is not None and expected is not None and expected >= 0.5:
            ratio = max(0.0, min(1.5, sun_w / 1000 / expected))
            self._ratio = ratio if self._ratio is None else 0.7 * self._ratio + 0.3 * ratio
        elif expected is None or expected < 0.2:
            self._ratio = None
        spare = None
        if sun_w is not None and house_w is not None:
            # The sun left once the rest of the home is served (the heater's own use given back).
            spare = max(0.0, sun_w - (house_w - (heater_w or 0.0))) / 1000
        elif live.get("revente_w") is not None:
            spare = live["revente_w"] / 1000

        panels = bool(self.c.page and self.c.page.solar)
        tank_full = (self.tank.kwh or 0) >= capacity - 0.05
        if self._sun_measured(now, mode, panels, spare, power_kw, tank_full):
            self._planned_at = None
        self._remember(now, heater_w, power_kw, spare, capacity)

        kva = self.c.contract.kva if self.c.contract else None
        limit_kw = kva * (1 - self.c.settings.get("margin", 0.1)) if kva else None
        bought = live.get("achat_w")
        near_breaker = bool(kva and bought is not None and bought >= NEAR_BREAKER * kva * 1000)
        hygiene_due = self.tank.full_at is None or now - self.tank.full_at >= timedelta(days=wh.HYGIENE_DAYS)
        min_kwh = 0.0 if away else self._tepid + (capacity - self._tepid) * float(s.get("reserve_min") or 0.3)

        if self.plan is None or self._planned_at is None or now - self._planned_at >= REPLAN or mode != self._mode_planned:
            began = time.perf_counter()
            slots = wh.build_slots(now, tz, self._price_at(now), self._offpeak, self._sun_at, learned, need_at, times,
                                   spare, self._ratio)
            settings = wh.Settings(capacity, power_kw, min_kwh, self.c.contract.export_price if self.c.contract else None,
                                   limit_kw, int(s.get("demarrages") or 4), hygiene_due,
                                   daily=mode in (wh.AUTO, wh.SIMULATION), last_full=self.tank.full_at, sun_now=self._sun_on)
            previous = self.plan
            # Kept on a few minutes more only while there is room: a full tank (after « Chauffer maintenant », say) heats
            # nothing, and a quarter hour at peak price would read as « hot water first » (1.0.1b6).
            has_room = (self.tank.kwh or 0.0) < capacity - 0.05
            self.plan = wh.make_plan(slots, self.tank.kwh or 0.0, settings, keep_on=self._keep_on(now, has_room, near_breaker))
            self._clouds = bool(previous and previous.on and previous.on[0] and previous.source[0] in ("soleil", "soleil_partiel")
                                and not self.plan.on[0] and self._ratio is not None and self._ratio < 0.5)
            self._planned_at, self._mode_planned = now, mode
            took = time.perf_counter() - began
            if took > 0.05:
                _LOGGER.debug("Water heater plan made in %.3f s", took)

        full = (self.tank.kwh or 0) >= capacity - 0.05
        reason, wanted = self._decide(now, mode, full, near_breaker)
        if wanted != self.on and self._changed_at and now - self._changed_at < MIN_SWITCH \
                and reason not in ("eau_chaude_d_abord", "delestage", "plein", "boost"):
            wanted = self.on
            reason = "attente" if not wanted else reason
        if wanted != self.on:
            self.on, self._changed_at = wanted, now
            self._idle_since = None
        elif self._changed_at is None:
            self._changed_at = now
        if self._dirty and (self._saved_at is None or now - self._saved_at >= SAVE_EVERY):
            self._saved_at = now
            self.c._background(self.async_save(), f"{DOMAIN}_chauffe_eau_saved")
        return self._published(now, mode, reason, full, capacity, power_kw, learned, near_breaker)

    def _sun_measured(self, now: datetime, mode: str, panels: bool, spare: float | None, power_kw: float, full: bool) -> bool:
        """The sun as measured (1.0.3b1): Hestia heats on it once the sun to spare has covered `soleil_part` of the
        heater's power for `soleil_attente_min` minutes, and stops once it has stayed under for `soleil_arret_min`
        minutes, or when the thermostat cuts. Returns whether that changed (the plan is then made again at once)."""
        s = self.settings
        before = self._sun_on
        if not panels or spare is None or full or mode not in (wh.AUTO, wh.SIMULATION):
            self._sun_on, self._sun_ok_since, self._sun_low_since = False, None, None
            return before != self._sun_on
        threshold = power_kw * max(0.1, min(1.0, float(s.get("soleil_part") or 0.6)))
        if spare >= threshold:
            self._sun_low_since, self._sun_ok_since = None, self._sun_ok_since or now
        else:
            self._sun_ok_since, self._sun_low_since = None, self._sun_low_since or now
        wait = timedelta(minutes=max(0, int(s.get("soleil_attente_min") or 0)))
        stop = timedelta(minutes=max(0, int(s.get("soleil_arret_min") or 0)))
        if self._sun_on and self._sun_low_since is not None and now - self._sun_low_since >= stop:
            self._sun_on = False
        elif not self._sun_on and self._sun_ok_since is not None and now - self._sun_ok_since >= wait:
            self._sun_on = True
        return before != self._sun_on

    def _remember(self, now: datetime, heater_w: float | None, power_kw: float, spare: float | None, capacity: float) -> None:
        """What happened, by quarter hour, for the card's last 24 hours: the reserve, what was heated and how much of it
        in the sun, the sun to spare, the off-peak hours, and whether a forced heating was asked (1.1.0b2: shown even
        when the tank, already full, took nothing; on 3 Dec. 2026 the card showed no trace of one)."""
        last, self._past_at = self._past_at, now
        if last is None:
            return
        hours = (now - last).total_seconds() / 3600
        if hours <= 0 or hours > 0.5:
            return
        utc = now.astimezone(dt_util.UTC)
        key = (utc - timedelta(minutes=utc.minute % 15, seconds=utc.second, microseconds=utc.microsecond)).isoformat()
        heat_kw = heater_w / 1000 if heater_w is not None else (power_kw if self.on else 0.0)
        sun_kw = max(0.0, spare or 0.0)
        tank = self.tank if self.mode != wh.SIMULATION or self.real.kwh is None else self.real
        pct = wh.hot_pct(tank.kwh, capacity, self._tepid)
        entry = self.past.setdefault(key, [pct, 0.0, 0.0, 0.0, 0.0, 1 if self._offpeak(now) else 0, 0])
        entry[0] = pct
        if self._boost_until is not None:
            entry[6] = 1
        entry[1] = round(entry[1] + heat_kw * hours, 4)
        entry[2] = round(entry[2] + min(heat_kw, sun_kw) * hours, 4)
        entry[3] = round(entry[3] + sun_kw * hours, 4)
        entry[4] = round(entry[4] + hours, 4)
        oldest = (utc - PAST - BUCKET).isoformat()
        for k in [k for k in self.past if k < oldest]:
            del self.past[k]

    def _past_curve(self, now: datetime) -> list:
        """The last 24 hours by half hour, as the plan's curve: [start, reserve %, sun to spare kW, off-peak, how it
        heated (« soleil », « soleil_partiel », « heures_creuses », « heures_pleines ») or None, forced heating asked
        (1 or 0), kWh heated (1.1.0: the card's clock and « Ce qu'il a coûté »)]."""
        utc = now.astimezone(dt_util.UTC)
        start = utc - timedelta(minutes=utc.minute % 30, seconds=utc.second, microseconds=utc.microsecond) - PAST
        out = []
        for k in range(48):
            at = start + timedelta(minutes=30 * k)
            parts = [self.past.get(at.isoformat()), self.past.get((at + BUCKET).isoformat())]
            parts = [p for p in parts if p]
            if not parts:
                out.append([at.isoformat(), None, 0.0, 0, None, 0, 0.0])
                continue
            heat = sum(p[1] for p in parts)
            sun = sum(p[2] for p in parts)
            hours = sum(p[4] for p in parts) or 1.0
            offpeak = parts[-1][5]
            source = None if heat < 0.05 else "soleil" if sun >= heat / 2 else "soleil_partiel" if sun >= heat / 5 else \
                "heures_creuses" if offpeak else "heures_pleines"
            forced = 1 if any(p[6] for p in parts) else 0
            out.append([at.isoformat(), parts[-1][0], round(sum(p[3] for p in parts) / hours, 2), offpeak, source, forced,
                        round(heat, 3)])
        return out

    def _follow_real(self, now: datetime, tz, heater_w: float | None, need: float, times, capacity: float,
                     probe: float | None) -> None:
        """Simulation: the household's own tank, from what the heater really takes. Full when it stops by itself: it was
        heating, then draws nothing for 5 minutes while its contactor still lets it (off-peak hours, or all day on a
        base contract), not at the end of the off-peak hours. A temperature probe, when there is one, says it."""
        if heater_w is None:
            return      # no measure of the heater: nothing to follow
        seen_full = False
        if heater_w >= wh.MIN_ON_KW * 1000:
            self._real_on_at, self._real_idle_since = now, None
        elif heater_w < IDLE_W and self._real_on_at and now - self._real_on_at <= timedelta(minutes=10):
            contract = self.c.contract
            allowed = (contract is None or contract.option == tariff.BASE
                       or (self._offpeak(now) and self._offpeak(self._real_on_at) and self._offpeak(now + timedelta(minutes=10))))
            if allowed:
                self._real_idle_since = self._real_idle_since or now
                seen_full = now - self._real_idle_since >= timedelta(minutes=5)
            else:
                self._real_idle_since = None
        self.real.follow(now, tz, heater_w / 1000, need, times, capacity, seen_full, probe is None)
        if seen_full:
            self._real_on_at = self._real_idle_since = None
        if probe is not None:
            if probe >= capacity - 0.05:
                self.real.cut(now, capacity)
            self.real.kwh = probe

    def _learning(self, learned: wh.Learned) -> dict:
        """Apprentissage: what Hestia knows of the tank already, and whether Automatique can take over (the day's need
        learned on a week, and the tank seen full at least once)."""
        days = min(learned.days, wh.MIN_DAYS)
        full_seen = self.tank.full_at is not None
        ready = learned.need_week_kwh is not None and full_seen
        if ready:
            phrase = "Hestia connaît votre chauffe-eau : vous pouvez passer en Automatique."
        else:
            todo = []
            if learned.need_week_kwh is None:
                todo.append(f"l'eau du jour ({days} jour{'s' if days > 1 else ''} sur {wh.MIN_DAYS})")
            if not full_seen:
                todo.append("le ballon plein (à la fin d'une chauffe, quand son thermostat coupe)")
            phrase = "Apprentissage : le chauffe-eau chauffe en heures creuses, comme avant. Il reste à voir " + " et ".join(todo) + "."
        return {"jours": days, "sur": wh.MIN_DAYS, "plein_vu": full_seen, "puissance": learned.power_kw is not None,
                "pret": ready, "phrase": phrase}

    def _decide(self, now: datetime, mode: str, full: bool, near_breaker: bool) -> tuple[str, bool]:
        if near_breaker:
            return "delestage", False
        if self._boost_until is not None:
            if full or now >= self._boost_until:
                self._boost_until = None
            else:
                return "boost", True
        if mode in (wh.OFFPEAK, wh.LEARN):
            offpeak = self._offpeak(now)
            return ("heures_creuses" if offpeak else "attente"), offpeak
        plan = self.plan
        if plan is None or not plan.on:
            return "attente", False
        if plan.on[0]:
            if plan.urgent:
                return "eau_chaude_d_abord", True
            if plan.hygiene and plan.source[0] not in ("soleil", "soleil_partiel"):
                return "hygiene", True
            return plan.source[0] or "heures_creuses", True
        return ("plein" if full else "attente"), False

    def _keep_on(self, now: datetime, has_room: bool, near_breaker: bool) -> bool:
        """The plug just switched on is kept on a few minutes more (no flicker), and only then. Before 1.0.2b2 it was
        kept on as long as it was on: a run begun in the sun went on until the tank was full, at peak price once the
        clouds came (Frank's home, 28 Nov. 2026: 10 h 49 to 13 h 53, the panels at 485 W at the end)."""
        return bool(self.on and has_room and not near_breaker and self._changed_at is not None
                    and now - self._changed_at < MIN_SWITCH)

    def boost(self, now: datetime) -> None:
        """« Chauffer maintenant » (the forced heating): until the tank is full (at most 4 hours), then the plan again."""
        self._boost_until = now + BOOST_MAX
        self._planned_at = None

    def stop_boost(self) -> None:
        """The forced heating stopped by hand: the plan again."""
        self._boost_until = None
        self._planned_at = None

    def replan(self) -> None:
        self._planned_at = None

    def _ledger(self, now: datetime, heater_w: float | None, hestia_w: float, live: dict) -> None:
        """Each day: the energy and euros the heater really took, and those of Hestia's plan (the same in Automatique;
        in Simulation, what it would have taken). The sun used is priced at the resale lost."""
        last, self._ledger_at = self._ledger_at, now
        if last is None:
            return
        hours = (now - last).total_seconds() / 3600
        if hours <= 0 or hours > 0.5:
            return
        price = live.get("prix")
        resale = self.c.contract.export_price if self.c.contract and self.c.contract.export_price is not None else 0.0
        sun_w, house_w = live.get("soleil_w"), live.get("maison_w")
        day = now.astimezone(self.c.tz).date().isoformat()
        entry = self.ledger.setdefault(day, {"reel_kwh": 0.0, "reel_eur": 0.0, "hestia_kwh": 0.0, "hestia_eur": 0.0,
                                             "hc_eur": 0.0, "prix_inconnu": False})
        entry.setdefault("force_kwh", 0.0)
        entry.setdefault("force_eur", 0.0)

        def euros(watts: float, others_w: float | None) -> float | None:
            sun = 0.0
            if sun_w is not None and others_w is not None:
                sun = min(watts, max(0.0, sun_w - others_w))
            if price is None and watts - sun > 1:
                return None
            return (sun * resale + (watts - sun) * (price or 0.0)) / 1000 * hours

        others = None if house_w is None else house_w - (heater_w or 0.0)
        if heater_w is not None:
            e = euros(heater_w, others)
            entry["reel_kwh"] += heater_w / 1000 * hours
            if e is None:
                entry["prix_inconnu"] = True
            else:
                entry["reel_eur"] += e
        if hestia_w > 0 and self._boost_until is not None:
            # « Chauffer maintenant » is the household's choice, not the plan's: counted apart (1.0.1b6), so that the
            # plan is not compared with the off-peak hours on a heating it did not choose.
            e = euros(hestia_w, others)
            entry["force_kwh"] += hestia_w / 1000 * hours
            if e is not None:
                entry["force_eur"] += e
        elif hestia_w > 0:
            e = euros(hestia_w, others)
            entry["hestia_kwh"] += hestia_w / 1000 * hours
            if e is not None:
                entry["hestia_eur"] += e
            # The same energy at the off-peak price: what a plain off-peak contactor would have paid.
            hc = self.c._price_of("hc", now) if self.c.contract and self.c.contract.option == tariff.HPHC else price
            if hc is not None:
                entry["hc_eur"] += hestia_w / 1000 * hours * hc
        for old in sorted(self.ledger)[:-LEDGER_DAYS]:
            del self.ledger[old]
        self._dirty = True

    # --- what is published -------------------------------------------------------------------------------------

    def _published(self, now, mode, reason, full, capacity, power_kw, learned, near_breaker) -> dict:
        tz = self.c.tz
        plan = self.plan
        runs = plan.runs() if plan else []
        current = runs[0] if runs and plan.on and plan.on[0] else None
        following = next((r for r in runs if r is not current), None)
        tepid = self._tepid
        pct = wh.hot_pct(self.tank.kwh, capacity, tepid)
        panels = bool(self.c.page and self.c.page.solar)
        sentence = wh.say(plan, now, tz, full, panels, self._clouds, mode, "delestage" if near_breaker else None) if plan else ""
        if reason == "boost":
            sentence = "Chauffe demandée : jusqu'au plein, puis le plan reprend."
        elif mode == wh.OFFPEAK:
            sentence = "Heures creuses seules : le chauffe-eau chauffe pendant les heures creuses, sans plan."
        learning = self._learning(learned) if mode == wh.LEARN else None
        if learning and reason != "boost":
            sentence = learning["phrase"]
        curve = []
        if plan:
            for i in range(0, len(plan.slots), 2):        # every half hour: enough for the card's drawing
                slot = plan.slots[i]
                on = plan.on[i] or (i + 1 < len(plan.on) and plan.on[i + 1])
                src = plan.source[i] or (plan.source[i + 1] if i + 1 < len(plan.source) else None)
                curve.append([slot.start.isoformat(), wh.hot_pct(plan.reserve[i], capacity, tepid),
                              round(slot.sun_forecast_kw, 2), None if slot.price is None else round(slot.price, 4),
                              1 if slot.offpeak else 0, src if on else None])
        followed = self.real if mode == wh.SIMULATION and self.real.kwh is not None else self.tank
        days = sorted(self.ledger)[-7:]
        bilan = [{"jour": d, **{k: round(v, 3) if isinstance(v, float) else v for k, v in self.ledger[d].items()}} for d in days]
        # « Ce qu'il a coûté » by month (1.1.0): each day since the first, [day, kWh, euros, of which forced heating].
        first = now.astimezone(self.c.tz).date().replace(day=1).isoformat()
        month = [[d, round(e.get("reel_kwh", 0.0), 3), round(e.get("reel_eur", 0.0), 3), round(e.get("force_eur", 0.0), 3)]
                 for d, e in sorted(self.ledger.items()) if d >= first]
        missing = []
        if self.meter() is None:
            missing.append("appareil")
        if learned.need_week_kwh is None:
            missing.append("besoin")
        if not self.settings.get("litres"):
            missing.append("litres")
        if mode != wh.SIMULATION and not self.settings.get("prise"):
            missing.append("prise")
        return {
            "mode": mode, "simulation": mode == wh.SIMULATION, "chauffer": self.on, "raison": reason, "phrase": sentence,
            "jusqu_a": current["fin"] if current and self.on else None,
            "prochaine_chauffe": following["debut"] if following else (current["debut"] if current and not self.on else None),
            "reserve": pct, "reserve_kwh": None if self.tank.kwh is None else round(max(0.0, self.tank.kwh - tepid), 2),
            "force_jusqu_a": self._boost_until.isoformat() if self._boost_until else None,
            "apprentissage": learning,
            # Simulation: the household's own tank (the plan's is `reserve`); None when Hestia drives the heater.
            "reserve_reelle": None if mode != wh.SIMULATION or self.real.kwh is None else wh.hot_pct(self.real.kwh, capacity, tepid),
            "reserve_reelle_kwh": None if mode != wh.SIMULATION or self.real.kwh is None else round(max(0.0, self.real.kwh - tepid), 2),
            "sonde": bool(self.settings.get("sonde")),
            "capacite_kwh": round(capacity - tepid, 2), "capacite_totale_kwh": round(capacity, 2),
            "consigne": float(self.settings.get("consigne") or 60), "puissance_kw": round(power_kw, 2),
            "besoin_kwh": round(learned.need(now.astimezone(tz).date()) or self.default_need(), 1),
            # Before it is learned: from the people living here (« Ma maison », 1.1.0b1), else the same for every home.
            "besoin_depart": "habitants" if house.starting_need(getattr(self.c, "house", None) or {}) else "defaut",
            "plan": runs[:8], "kwh_prevus": round(plan.kwh, 2) if plan else None, "cout_prevu": round(plan.euros, 2) if plan else None,
            "manque_a": plan.short_at.isoformat() if plan and plan.short_at else None,
            "courbe": curve, "soleil_prevu": self.forecast_from, "plein_le": self.tank.full_at.isoformat() if self.tank.full_at else None,
            # 1.0.3b1: the last 24 hours (same shape as `courbe`, less the price), the cuts seen, the sun now.
            # In Simulation the cuts are the household's own tank's (the plan's tank never really heats).
            "passe": self._past_curve(now), "pleins": list(followed.fulls),
            "plein_reel_le": followed.full_at.isoformat() if followed.full_at else None,
            "soleil_maintenant": self._sun_on, "besoin_coupures_kwh": followed.need_from_cuts(),
            "heures": wh.parse_hours(self.settings.get("heures")),
            "plages": [[start, (start + length) % 1440] for start, length in wh.parse_ranges(self.settings.get("heures"))], "reserve_min": float(self.settings.get("reserve_min") or 0.3),
            "bilan": bilan, "mois": month, "appris": learned.as_dict(), "manque": missing,
            "prise": self.settings.get("prise"), "prise_etat": self._plug(),
            "suit": None if mode == wh.SIMULATION or not self.settings.get("prise") or self._plug() not in ("on", "off")
            else (self._plug() == "on") == self.on or (self._changed_at is not None and now - self._changed_at < timedelta(minutes=5)),
        }
