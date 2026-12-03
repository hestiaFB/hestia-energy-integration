"""The water heater driven by Hestia Energy (1.0.1b1): a heating plan for the next hours, made again every 5 minutes.

Hestia Energy commands nothing: it publishes « Chauffe-eau : chauffer » (on / off), and the household's automation
(the blueprint « Piloter le chauffe-eau avec Hestia Énergie ») switches the plug. In « Simulation », the default, the
same plan is made and shown, and the blueprint does nothing: nothing is commanded.

How it decides (docs/chauffe-eau.md, the proposal validated by Frank on 26 Nov. 2026):
1. The reserve of hot water, in kWh: full when the heater stops by itself (its plug on, 0 W), then less what the
   household draws (learned from the heater's energy of each day, spread over the hot-water hours) and the tank's
   losses; with a temperature probe, read from it.
2. The price of each quarter hour up to tomorrow evening: in the sun to spare, a kWh costs the resale lost; the rest the
   contract's price at that time (peak / off-peak, the Tempo colour). Above the breaker, forbidden.
3. Prudence with the sun: the sun forecast counts for less the further away it is (70 % the evening before).
4. The plan: the cheapest quarter hours that keep the reserve above its minimum at every moment, and that have it ready
   at the start of each hot-water range (its minimum plus the water of that range: no heating left for the range
   itself), in runs of at least 30 minutes, with few starts a day; heatings side by side rather than apart, for a few
   centimes (1.0.1b5). The sun is taken while the tank is not full, as long as it costs less than the heating it
   spares (the cheapest grid price, less a margin for the tank's losses: 1.0.1b6).
5. Hot water first: when nothing cheaper is left before the reserve runs short, the heater heats now, whatever the price.

1.0.3b1 (Frank, 1 Dec. 2026: « plus d'eau chaude », the tank empty while the reserve read 50 %): without a probe the
reserve is a guess, and the only sure mark is the cut of the tank's thermostat. So:
6. One full heating a day: when no cut has been seen since the end of the previous cheap window (the off-peak hours,
   else the hours before the first morning range), the next cheap window heats until the thermostat cuts.
7. The sun is taken as it is measured, never as forecast: the coordinator starts a heating when the sun to spare
   covers `soleil_part` of the heater's power for `soleil_attente_min` minutes, and stops it when it stays under for
   `soleil_arret_min` minutes. A cut reached in the sun is the day's full heating. The forecast is only drawn.
8. The day's need is also read between two cuts: what was heated from one full tank to the next is what was drawn.

Plain Python: no Home Assistant here. The coordinator gives the slots (prices, sun, house), the reserve and the settings.
"""
from __future__ import annotations

from dataclasses import dataclass, field
from datetime import date, datetime, timedelta, tzinfo
import math
import statistics

SLOT = timedelta(minutes=15)
SLOT_H = 0.25
HORIZON = timedelta(hours=36)
# The modes of the select « Chauffe-eau : mode ». Simulation first: nothing is commanded until the household says so.
SIMULATION, AUTO, OFFPEAK, AWAY = "simulation", "automatique", "heures_creuses", "vacances"
# Apprentissage (1.0.1b5, Frank): heats in the off-peak hours as before, without the plan, while Hestia learns the tank
# (its 100 % seen when its thermostat cuts, its power, its day's need); it says when Automatique can take over.
LEARN = "apprentissage"
MODES = (SIMULATION, LEARN, AUTO, OFFPEAK, AWAY)
# The settings of the water heater, with their defaults (a setting, never a constant, when it depends on the home).
DEFAULTS = {"mode": SIMULATION, "appareil": None, "prise": None, "sonde": None, "litres": None, "puissance_w": None,
            "heures": ["06:00-09:00", "19:00-23:00"], "reserve_min": 0.3, "demarrages": 4, "consigne": 60,
            "soleil_part": 0.6, "soleil_attente_min": 10, "soleil_arret_min": 15}
KWH_PER_LITRE_K = 4.186 / 3600     # heating one litre by one degree
COLD_WATER = 15                    # °C of the water coming in
# The tank's water reads tepid at the tap once its mean is down to about this (1.0.3b3): read in a real 200 L tank at
# about 65 °C, tepid after some 7 kWh drawn of its 11,6 (2 Dec. 2026). Below it the water is no longer hot water.
TEPID = 35
LOSS_SHARE = 0.25                  # of the day's need, the tank's losses, spread over the whole day
DRAW_HOURS = 1.0                   # a hot-water time given alone (« 07:00 ») draws over this long
HYGIENE_DAYS = 7                   # a full heating at least once a week (the tank's thermostat cut reached)
DAY = timedelta(hours=24)          # one full heating a day: no cut seen since the end of the previous cheap window
MEASURED_CAP = 0.97                # a reserve followed from the heater's meter is full only when its thermostat cuts
RATES_KEPT = 10                    # the needs read between two cuts, kept
LEARN_DAYS = 28
BUSY = 0.8                         # the need learned is a busy day: 8 days in 10 draw no more (1.0.1b5; the median before)
MIN_DAYS = 7
MIN_ON_KW = 0.3                    # the heater heats above this
BESIDE_EUR = 0.01                  # € a kWh worth paying to heat next to a heating already planned (one run, not two)


# --- what is learned (every hour, in a worker thread) -----------------------------------------------------------

@dataclass(frozen=True)
class Learned:
    power_kw: float | None             # its power when it heats
    need_week_kwh: float | None        # its energy a weekday (draws and losses): a busy day of the last 4 weeks (BUSY)
    need_weekend_kwh: float | None
    days: int                          # days the need was learned on
    base_kw: tuple[float, ...] = ()    # the rest of the home, each local hour (0 to 23), kW
    clear_kw: tuple[float, ...] = ()   # the panels by clear sky, each local hour (the best of the last 30 days), kW
    usual_kw: tuple[float, ...] = ()   # the panels on a usual day, each local hour (the median of the last 14 days), kW

    def need(self, day: date) -> float | None:
        weekend = day.weekday() >= 5
        found = self.need_weekend_kwh if weekend else self.need_week_kwh
        return found if found is not None else self.need_week_kwh if weekend else self.need_weekend_kwh

    def as_dict(self) -> dict:
        return {"puissance_kw": _round(self.power_kw, 2), "besoin_semaine_kwh": _round(self.need_week_kwh, 1),
                "besoin_week_end_kwh": _round(self.need_weekend_kwh, 1), "jours": self.days}


def _round(value: float | None, n: int = 2) -> float | None:
    return None if value is None else round(value, n)


def busy_day(values: list[float]) -> float:
    """A busy day: the day that BUSY of the days do not pass (a median day left the tank empty one evening in two)."""
    ordered = sorted(values)
    return ordered[max(0, math.ceil(BUSY * len(ordered)) - 1)]


def learn(heater: list[tuple[datetime, float]], home: list[tuple[datetime, float]], sun: list[tuple[datetime, float]],
          tz: tzinfo, now: datetime) -> Learned:
    """From the hours of the last weeks ((start, kWh), each hour once): the heater's power and need, the rest of the
    home by hour, the panels by clear sky. `home`: the whole home's use (bought + sun − sent), heater included."""
    today = now.astimezone(tz).date()
    since = now - timedelta(days=LEARN_DAYS + 1)
    days: dict[date, float] = {}
    hours: dict[date, int] = {}
    strong = []
    for start, kwh in heater:
        if start < since:
            continue
        day = start.astimezone(tz).date()
        if day >= today:
            continue
        days[day] = days.get(day, 0.0) + max(0.0, kwh)
        hours[day] = hours.get(day, 0) + 1
        if kwh >= MIN_ON_KW:
            strong.append(kwh)
    whole = {d: v for d, v in days.items() if hours[d] >= 23}
    week = [v for d, v in whole.items() if d.weekday() < 5 and v >= 0.2]
    weekend = [v for d, v in whole.items() if d.weekday() >= 5 and v >= 0.2]
    # A whole hour of heating is its power; the hours it stops in the middle are smaller: the strongest tenth.
    power = None
    if len(strong) >= 5:
        strong.sort()
        power = statistics.median(strong[int(len(strong) * 0.8):])
    used = len(week) + len(weekend)
    need_week = busy_day(week) if len(week) >= 3 else None
    need_weekend = busy_day(weekend) if len(weekend) >= 2 else None
    if used < MIN_DAYS:
        need_week = need_weekend = None
    by_hour = _rest_of_home(heater, home, tz, now - timedelta(days=14))
    clear = _clear_sky(sun, tz, now - timedelta(days=30))
    usual = _usual_sky(sun, tz, now - timedelta(days=14)) if clear else ()
    return Learned(power, need_week, need_weekend, used, by_hour, clear, usual)


def _rest_of_home(heater, home, tz, since) -> tuple[float, ...]:
    """The rest of the home each local hour: the median of the last two weeks, the heater taken out."""
    own = {start: kwh for start, kwh in heater}
    found: dict[int, list[float]] = {}
    for start, kwh in home:
        if start < since:
            continue
        rest = max(0.0, kwh - max(0.0, own.get(start, 0.0)))
        found.setdefault(start.astimezone(tz).hour, []).append(rest)
    if len(found) < 24:
        return ()
    return tuple(round(statistics.median(found[h]), 3) for h in range(24))


def _clear_sky(sun, tz, since) -> tuple[float, ...]:
    """The panels' production by clear sky each local hour: the second best of the last 30 days (one odd hour aside)."""
    found: dict[int, list[float]] = {}
    for start, kwh in sun:
        if start < since:
            continue
        found.setdefault(start.astimezone(tz).hour, []).append(max(0.0, kwh))
    if not found or max((max(v) for v in found.values()), default=0) <= 0.05:
        return ()
    out = []
    for h in range(24):
        values = sorted(found.get(h, []), reverse=True)
        out.append(round(values[1] if len(values) > 1 else values[0] if values else 0.0, 3))
    return tuple(out)


def _usual_sky(sun, tz, since) -> tuple[float, ...]:
    """The panels on a usual day of the last two weeks, each local hour: the forecast when there is no other."""
    found: dict[int, list[float]] = {}
    for start, kwh in sun:
        if start >= since:
            found.setdefault(start.astimezone(tz).hour, []).append(max(0.0, kwh))
    return tuple(round(statistics.median(found[h]), 3) if found.get(h) else 0.0 for h in range(24))


def sun_from_clouds(clear_kw: tuple[float, ...], cover: float | None, condition: str | None, local_hour: int) -> float | None:
    """The panels' production expected from the clouds (Hestia Weather's hourly forecast), kW: the clear-sky production
    of that hour lessened by the cover (Kasten and Czeplak), None when neither cover nor sky is known."""
    if not clear_kw:
        return None
    if cover is None:
        cover = {"sunny": 5, "clear-night": 5, "partlycloudy": 50, "cloudy": 90, "fog": 95, "rainy": 95, "pouring": 100,
                 "lightning": 95, "lightning-rainy": 100, "snowy": 100, "snowy-rainy": 100, "hail": 100,
                 "windy": 30, "windy-variant": 60, "exceptional": 90}.get(condition or "")
    if cover is None:
        return None
    share = max(0.0, min(1.0, cover / 100))
    return clear_kw[local_hour] * (1 - 0.75 * share ** 3.4)


def capacity_kwh(litres: float | None, setpoint: float, learned: Learned | None) -> float:
    """What the full tank holds above the cold water, kWh: from its litres, else from the need (a tank holds about a
    day and a half of it), at least 3 kWh."""
    if litres:
        return litres * (setpoint - COLD_WATER) * KWH_PER_LITRE_K
    need = learned.need_week_kwh if learned else None
    return max(3.0, (need or 6.0) * 1.5)


def tepid_kwh(litres: float | None, capacity: float, setpoint: float) -> float:
    """What is left in the tank, above the cold water, when its water reads tepid (1.0.3b3): the part of the reserve
    that is no longer hot water. Only from the tank's litres; 0 when they are not known (the capacity is then guessed
    from the need, already as hot water)."""
    if not litres or setpoint <= TEPID + 5:
        return 0.0
    return capacity * (TEPID - COLD_WATER) / (setpoint - COLD_WATER)


def hot_pct(kwh: float | None, capacity: float, tepid: float) -> int | None:
    """The reserve as hot water, 0 % when it reads tepid, 100 % full."""
    if kwh is None:
        return None
    usable = capacity - tepid
    return round(max(0.0, min(1.0, (kwh - tepid) / usable)) * 100) if usable > 0 else None


def reserve_from_temperature(temp: float | None, setpoint: float, capacity: float) -> float | None:
    if temp is None or setpoint <= COLD_WATER:
        return None
    return max(0.0, min(capacity, capacity * (temp - COLD_WATER) / (setpoint - COLD_WATER)))


def _minute(text: str) -> int | None:
    try:
        h, m = str(text).strip().replace("h", ":").split(":")
        minute = int(h) * 60 + int(m or 0)
    except ValueError:
        return None
    return minute if 0 <= minute < 1440 else None


def parse_ranges(values) -> list[tuple[int, int]]:
    """The hot-water ranges (« 06:00-09:00 », Frank on 26 Nov. 2026: when the household draws is never exact) as
    (start, length) in minutes, in order; a time alone (« 07:00 », before 1.0.1b3) is an hour from it. Wrong ones
    left out; a range over midnight (« 22:00-01:00 ») is kept."""
    out = set()
    for text in values or []:
        parts = str(text).split("-")
        start = _minute(parts[0])
        if start is None or len(parts) > 2:
            continue
        if len(parts) == 1:
            out.add((start, int(DRAW_HOURS * 60)))
            continue
        end = _minute(parts[1])
        if end is None or end == start:
            continue
        out.add((start, (end - start) % 1440))
    return sorted(out)


def parse_hours(values) -> list[int]:
    """The start of each hot-water range, in minutes after midnight, in order."""
    return sorted({start for start, _ in parse_ranges(values)})


def _as_ranges(times) -> list[tuple[int, int]]:
    return [t if isinstance(t, tuple) else (int(t), int(DRAW_HOURS * 60)) for t in times]


def draw_kw(local: datetime, need_kwh: float, times) -> float:
    """What the household draws at that instant (kW): the losses all day long, and the rest spread evenly over each
    hot-water range, shared out equally between the ranges. `times`: ranges (start, length) or starts alone."""
    losses = need_kwh * LOSS_SHARE / 24
    ranges = _as_ranges(times)
    if not ranges:
        return need_kwh / 24
    minute = local.hour * 60 + local.minute
    share = need_kwh * (1 - LOSS_SHARE) / len(ranges)
    return losses + sum(share / (length / 60) for start, length in ranges if 0 <= (minute - start) % 1440 < length)


def ready_before(local: datetime, need_kwh: float, times) -> float:
    """The water of the hot-water ranges starting in the quarter hour from `local` (kWh), wanted in the tank by then."""
    ranges = _as_ranges(times)
    if not ranges:
        return 0.0
    minute = local.hour * 60 + local.minute
    starting = [r for r in ranges if 0 <= (r[0] - minute) % 1440 < 15]
    share = need_kwh * (1 - LOSS_SHARE) / len(ranges)
    return share * len(starting)


# --- the reserve, followed minute by minute ---------------------------------------------------------------------

@dataclass
class Tank:
    """The reserve of hot water as Hestia follows it (kWh above the cold water)."""
    kwh: float | None = None
    at: datetime | None = None
    full_at: datetime | None = None     # the last time it was seen full (hygiene: once a week)
    heated_since: datetime | None = None  # heating without a stop since then (the cut of its thermostat seen after)
    heated_kwh: float = 0.0             # heated since the last cut seen (1.0.3b1)
    rates: list = field(default_factory=list)   # kWh a day drawn between two cuts, the last ones (1.0.3b1)
    fulls: list = field(default_factory=list)   # the cuts seen, the last ones (ISO times), for the card

    def follow(self, now: datetime, tz: tzinfo, heated_kw: float, need_kwh: float, times: list[int], capacity: float,
               seen_full: bool = False, measured: bool = False) -> None:
        """Moves the reserve on to `now`: plus what was heated, less what was drawn. `seen_full`: the heater stopped by
        itself while allowed to heat, or its probe says so: full. `measured`: the heating is read on the heater's meter
        (1.0.3b1): the reserve is then full only when its thermostat cuts, never by the count alone (on 29 Nov. 2026 the
        count said 100 % and Hestia stopped, a minute before the cut that would have said the tank was really full)."""
        if self.kwh is None or self.at is None:
            # Not known yet: a tank is usually full after its night, and the first heating seen corrects it.
            self.kwh, self.at = capacity * 0.9, now
        hours = max(0.0, min(2.0, (now - self.at).total_seconds() / 3600))
        drawn = draw_kw(now.astimezone(tz), need_kwh, times) * hours
        before = self.kwh
        self.kwh = max(0.0, min(capacity, before + heated_kw * hours - drawn))
        if measured and heated_kw > 0 and self.kwh > capacity * MEASURED_CAP:
            # Heated by the count alone: never full before the cut, only less what was drawn when it already was.
            self.kwh = max(capacity * MEASURED_CAP, min(capacity, before - drawn))
        self.heated_kwh += max(0.0, heated_kw) * hours
        self.at = now
        if seen_full:
            self.cut(now, capacity)
        elif not measured and self.kwh >= capacity - 1e-6:
            self.kwh = capacity
            self.full_at = now

    def cut(self, now: datetime, capacity: float) -> None:
        """The thermostat cut (or the probe reads full): the tank is full. A new cut (the tank was not full just before):
        what was heated since the previous one is what the household drew in between (1.0.3b1), as kWh a day, read over
        12 to 96 hours. Still full minute after minute: the same cut, its time moved on."""
        new = self.full_at is None or self.heated_kwh > 0.05
        if new:
            if self.full_at is not None:
                hours = (now - self.full_at).total_seconds() / 3600
                if 12 <= hours <= 96:
                    self.rates = (self.rates + [round(self.heated_kwh / hours * 24, 2)])[-RATES_KEPT:]
            self.fulls = (self.fulls + [now.isoformat()])[-RATES_KEPT:]
            self.heated_kwh = 0.0
        self.kwh = capacity
        self.full_at = now

    def need_from_cuts(self) -> float | None:
        """The day's need read between two cuts: the largest of the few known, then a busy day of them."""
        if not self.rates:
            return None
        return max(self.rates) if len(self.rates) < 3 else busy_day(self.rates)

    def as_dict(self) -> dict:
        return {"kwh": self.kwh, "a": self.at.isoformat() if self.at else None,
                "plein_le": self.full_at.isoformat() if self.full_at else None,
                "chauffe_kwh": round(self.heated_kwh, 3), "besoins": self.rates, "pleins": self.fulls}

    @classmethod
    def from_dict(cls, data: dict | None) -> "Tank":
        data = data or {}

        def moment(key):
            try:
                return datetime.fromisoformat(data[key]) if data.get(key) else None
            except (TypeError, ValueError):
                return None
        kwh = data.get("kwh")
        heated = data.get("chauffe_kwh")
        rates = [r for r in data.get("besoins") or [] if isinstance(r, (int, float))][-RATES_KEPT:]
        fulls = [f for f in data.get("pleins") or [] if isinstance(f, str)][-RATES_KEPT:]
        return cls(kwh if isinstance(kwh, (int, float)) else None, moment("a"), moment("plein_le"), None,
                   heated if isinstance(heated, (int, float)) else 0.0, rates, fulls)


# --- the plan ---------------------------------------------------------------------------------------------------

@dataclass(frozen=True)
class Slot:
    start: datetime
    price: float | None        # a kWh from the grid at that time, € (None: not known)
    sun_kw: float              # the sun to spare expected for the heater, prudence counted, kW
    base_kw: float             # the rest of the home, kW
    draw_kwh: float            # what the household draws during the slot
    offpeak: bool = False
    sun_forecast_kw: float = 0.0   # the sun to spare forecast (drawn on the card, never planned on)
    ready_kwh: float = 0.0         # a hot-water range starts at the end of this slot: its water, wanted ready then


@dataclass(frozen=True)
class Settings:
    capacity: float
    power_kw: float
    min_kwh: float
    export_price: float | None
    limit_kw: float | None = None   # the breaker less its margin
    max_starts: int = 4
    hygiene_due: bool = False
    daily: bool = False                     # one full heating a day (1.0.3b1): Automatique and Simulation
    last_full: datetime | None = None       # the last cut seen
    sun_now: bool = False                   # the coordinator says: heat now in the sun measured (1.0.3b1)


@dataclass
class Plan:
    slots: list[Slot]
    on: list[bool]
    reserve: list[float]               # at the end of each slot, kWh
    energy: list[float]                # heated in each slot, kWh
    source: list[str | None]           # « soleil », « heures_creuses », « heures_pleines », « base »
    cost: list[float]
    short_at: datetime | None = None   # the reserve still runs short then: nothing could prevent it
    urgent: bool = False               # heating now is the only way to keep hot water (« eau chaude d'abord »)
    hygiene: bool = False
    until_full: list[bool] = field(default_factory=list)   # the day's full heating, until the thermostat cuts (1.0.3b1)

    @property
    def kwh(self) -> float:
        return sum(self.energy)

    @property
    def euros(self) -> float:
        return sum(self.cost)

    def runs(self) -> list[dict]:
        """The heatings planned, one per run of quarter hours of one source."""
        out: list[dict] = []
        for i, slot in enumerate(self.slots):
            if not self.on[i]:
                continue
            end = slot.start + SLOT
            last = out[-1] if out else None
            full = bool(self.until_full and self.until_full[i])
            if last and last["_end"] == slot.start and last["source"] == self.source[i]:
                last["_end"] = end
                last["kwh"] += self.energy[i]
                last["euros"] += self.cost[i]
                last["plein"] = last["plein"] or full
            else:
                out.append({"debut": slot.start, "_end": end, "source": self.source[i], "kwh": self.energy[i],
                            "euros": self.cost[i], "plein": full})
        return [{"debut": r["debut"].isoformat(), "fin": r["_end"].isoformat(), "source": r["source"],
                 "kwh": round(r["kwh"], 2), "euros": round(r["euros"], 3), "plein": r["plein"]} for r in out]


def _grid_price(slot: Slot, fallback: float) -> float:
    return slot.price if slot.price is not None else fallback


def _slot_cost(slot: Slot, s: Settings, energy: float, fallback: float) -> tuple[float, str]:
    """The euros of `energy` heated in that slot, and where it comes from."""
    sun = min(energy, min(s.power_kw, max(0.0, slot.sun_kw)) * SLOT_H)
    resale = s.export_price if s.export_price is not None else 0.0
    grid = _grid_price(slot, fallback)
    euros = sun * resale + (energy - sun) * grid
    if energy > 0 and sun >= energy / 2:
        source = "soleil"
    elif energy > 0 and sun >= energy / 5:
        source = "soleil_partiel"
    else:
        source = "heures_creuses" if slot.offpeak else "heures_pleines"
    return euros, source


def _simulate(slots: list[Slot], start_kwh: float, s: Settings, chosen: list[bool]) -> tuple[list[float], list[float]]:
    """The reserve at the end of each slot and the energy heated, with the tank's limit (its thermostat cuts when full).
    The reserve may go below zero here: a shortage, which the plan is made to avoid."""
    reserve, energy = [], []
    kwh = start_kwh
    full = s.power_kw * SLOT_H
    for slot, on in zip(slots, chosen):
        heat = min(full, max(0.0, s.capacity - kwh)) if on else 0.0
        kwh = kwh + heat - slot.draw_kwh
        energy.append(heat)
        reserve.append(kwh)
    return reserve, energy


def make_plan(slots: list[Slot], start_kwh: float, s: Settings, keep_on: bool = False) -> Plan:
    """The cheapest heatings that keep the reserve above its minimum (see the module's doc)."""
    n = len(slots)
    chosen = [False] * n
    full = s.power_kw * SLOT_H
    known = [x.price for x in slots if x.price is not None]
    fallback = max(known) if known else 0.25
    allowed = [s.limit_kw is None or x.base_kw + s.power_kw <= s.limit_kw for x in slots]
    unit = []      # € a kWh in each slot, heating the whole quarter hour
    for slot in slots:
        euros, _ = _slot_cost(slot, s, full, fallback)
        unit.append(euros / full if full > 0 else math.inf)
    if n == 0 or full <= 0:
        return Plan(slots, chosen, [], [], [], [])

    cheapest_grid = min((_grid_price(x, fallback) for x in slots), default=fallback)
    # The sun, as measured now (1.0.3b1): the coordinator decided, with its waits, that the sun to spare is worth it.
    # Never a forecast: a forecast sun that did not come left the tank empty (Frank, 28 Nov. and 1 Dec. 2026).
    # Kept only while its kWh costs no more than the cheapest of the grid (the sun sold is a kWh paid too).
    if s.sun_now and allowed[0] and unit[0] <= cheapest_grid + 1e-6:
        chosen[0] = True
    # One full heating a day (1.0.3b1): no cut seen since the end of the previous cheap window, the next cheap window
    # heats until the thermostat cuts, its latest quarter hours (the water waits less), long enough to heat the whole
    # tank from its minimum: the estimate may be wrong, the cut ends it.
    # Each cheap window of the horizon (1.0.3b3): tonight's not due, tomorrow night's may be, and seen now it spares a
    # heating planned only to hold until then (the plan flipped every 5 minutes on 3 Dec. 2026).
    forced = [False] * n
    last_full = s.last_full
    start = 0
    while s.daily:
        window = daily_window(slots, start)
        if window is None:
            break
        a, b = window
        end = slots[b - 1].start + SLOT
        if last_full is None or last_full < end - DAY:
            need = math.ceil(max(full, s.capacity - s.min_kwh) / full) + 1
            for j in sorted((j for j in range(a, b) if allowed[j]), key=lambda k: (round(unit[k], 4), -k))[:need]:
                chosen[j] = forced[j] = True
            last_full = slots[a].start      # full somewhere in it: the next night is due again
        start = b
        while start < n and slots[start].offpeak:
            start += 1

    # The reserve kept above its minimum, and ready at the start of each hot-water range (its minimum plus the range's
    # water, never above what the tank holds): at each first moment it runs short, the cheapest quarter hour before it.
    floor = [s.min_kwh + (min(x.ready_kwh, max(0.0, s.capacity * 0.95 - s.min_kwh)) if s.min_kwh > 0 else 0.0) for x in slots]
    short_at = None
    given_up: set[int] = set()
    for _ in range(4 * n):
        reserve, energy = _simulate(slots, start_kwh, s, chosen)
        low = next((i for i, r in enumerate(reserve) if r < floor[i] - 1e-6 and i not in given_up), None)
        if low is None:
            break
        best, best_value = None, math.inf
        # Going back from the shortage: heating in slot j raises the reserve at the shortage by what fits in the tank
        # then, less what a later heating already planned can no longer add (its thermostat cuts when full).
        room = math.inf     # the least room left after a heating already planned, between j and the shortage
        # A range not quite ready while the minimum holds is comfort, not hot water first: never paid at peak price,
        # only at the cheapest price of the contract or in the sun.
        comfort = reserve[low] >= s.min_kwh - 1e-6
        for j in range(low, -1, -1):
            if j < low and chosen[j + 1]:
                room = min(room, s.capacity - reserve[j + 1])
            if chosen[j] or (comfort and unit[j] > cheapest_grid + 1e-6):
                continue
            before = reserve[j - 1] if j > 0 else start_kwh
            heat = min(full, max(0.0, s.capacity - before))
            gain = min(heat, room)
            if gain <= 0.01:
                continue
            # € for each kWh that reaches the shortage (what the tank cannot keep is paid for nothing).
            value = (unit[j] if allowed[j] else unit[j] + 1.0) * heat / gain
            # Next to a heating already planned, even a centime dearer (one run, not two: Frank, 26 Nov. 2026); then, at
            # night, the latest (the water waits less in the tank), by day the earliest (hot water sooner).
            beside = (j > 0 and chosen[j - 1]) or (j + 1 < n and chosen[j + 1])
            value += (0.0 if beside else BESIDE_EUR) + (-j if slots[j].offpeak else j) * 1e-7
            if value < best_value - 1e-9:
                best, best_value = j, value
        if best is None:
            # Nothing left to heat before it: a real shortage under the minimum is said; a range not quite ready is not.
            given_up.add(low)
            if short_at is None and reserve[low] < s.min_kwh - 1e-6:
                short_at = slots[low].start
            continue
        chosen[best] = True

    # Hygiene: once a week, a heating up to the tank's cut, on the cheapest quarter hours.
    hygiene = False
    if s.hygiene_due:
        for _ in range(n):
            reserve, energy = _simulate(slots, start_kwh, s, chosen)
            if max(reserve, default=0) >= s.capacity - 0.05:
                hygiene = True
                break
            order = sorted((j for j in range(n) if not chosen[j] and allowed[j]), key=lambda k: unit[k])
            if not order:
                break
            chosen[order[0]] = True

    # A quarter hour that heats (nearly) nothing, the tank full by then, is no heating: only its losses topped up.
    for _ in range(3):
        _, energy = _simulate(slots, start_kwh, s, chosen)
        idle = [i for i in range(n) if chosen[i] and not forced[i] and not (i == 0 and s.sun_now) and energy[i] <= 0.15 * full]
        if not idle:
            break
        for i in idle:
            chosen[i] = False
    chosen = _runs_of_two(slots, start_kwh, s, chosen, unit)
    chosen = _few_starts(slots, start_kwh, s, chosen, unit)
    kept = False
    if keep_on and n and not chosen[0] and allowed[0]:
        # Just switched on: a few minutes more rather than a flicker of the plug (the coordinator decides when).
        chosen[0] = kept = True
    reserve, energy = _simulate(slots, start_kwh, s, chosen)
    costs, sources = [], []
    for slot, e, on in zip(slots, energy, chosen):
        euros, source = _slot_cost(slot, s, e, fallback)
        costs.append(euros if on else 0.0)
        sources.append(source if on else None)
    if short_at is None:
        low = next((i for i, r in enumerate(reserve) if r < s.min_kwh - 1e-6), None)
        short_at = slots[low].start if low is not None and reserve[low] < 0 else None
    # The plan only takes the peak price when nothing cheaper is left before the reserve runs short: hot water first.
    # A quarter hour only kept on is not hot water first (1.0.1b6).
    urgent = bool(chosen and chosen[0] and sources[0] == "heures_pleines" and not kept and not forced[0] and not s.sun_now)
    return Plan(slots, chosen, reserve, energy, sources, costs, short_at, urgent, hygiene, [c and f for c, f in zip(chosen, forced)])


def daily_window(slots: list[Slot], start: int = 0) -> tuple[int, int] | None:
    """The next cheap window, as slot indices [a, b): the off-peak hours (the ones going on now, else the next), ended at
    the start of a hot-water range in their second half; on a contract without off-peak hours, the 6 hours before the
    next hot-water range at least 2 hours away."""
    n = len(slots)
    if any(x.offpeak for x in slots):
        a = next((i for i in range(start, n) if slots[i].offpeak), None)
        if a is None:
            return None
        b = a
        while b < n and slots[b].offpeak:
            b += 1
        if b == n and a > 0:
            return None     # cut by the horizon: seen whole on a later plan
        for i in range(a + (b - a) // 2, b):
            if slots[i].ready_kwh > 0:
                return a, i + 1
        return a, b
    for i in range(max(start, 8), n):
        if slots[i].ready_kwh > 0 and (start == 0 or i - start >= 24):
            return max(start, i + 1 - 24), i + 1
    return None


def _runs_of_two(slots, start_kwh, s, chosen, unit) -> list[bool]:
    """At least 30 minutes each time: a lone quarter hour takes its cheaper neighbour."""
    chosen = list(chosen)
    n = len(chosen)
    for i in range(n):
        if not chosen[i] or (i > 0 and chosen[i - 1]) or (i + 1 < n and chosen[i + 1]):
            continue
        if i == 0 and slots[0].sun_kw > 0:
            # The sun measured now: the plan is made again within minutes, a quarter hour at peak price beside it is
            # no part of it (since 1.0.3b1 the slots after now count no sun).
            continue
        neighbours = [j for j in (i - 1, i + 1) if 0 <= j < n]
        if neighbours:
            chosen[min(neighbours, key=lambda k: unit[k])] = True
    return chosen


def _few_starts(slots, start_kwh, s, chosen, unit) -> list[bool]:
    """At most `max_starts` heatings a day: the shortest gaps between two of them filled, the cheapest first."""
    chosen = list(chosen)
    n = len(chosen)
    if s.max_starts <= 0:
        return chosen
    for _ in range(n):
        starts: dict[date, list[int]] = {}
        for i in range(n):
            if chosen[i] and (i == 0 or not chosen[i - 1]):
                starts.setdefault(slots[i].start.date(), []).append(i)
        crowded = [d for d, found in starts.items() if len(found) > s.max_starts]
        if not crowded:
            break
        day = crowded[0]
        gaps = []
        for i in starts[day][1:]:
            j = i - 1
            while j >= 0 and not chosen[j]:
                j -= 1
            gap = list(range(j + 1, i))
            if gap:
                gaps.append((sum(unit[k] for k in gap), gap))
        if not gaps:
            break
        for k in min(gaps)[1]:
            chosen[k] = True
    return chosen


# --- what the card and the entities say -------------------------------------------------------------------------

def clock(at: datetime, tz: tzinfo) -> str:
    local = at.astimezone(tz)
    return f"{local.hour} h {local.minute:02d}" if local.minute else f"{local.hour} h"


SOURCE_WORDS = {"soleil": "au soleil", "soleil_partiel": "en partie au soleil", "heures_creuses": "en heures creuses",
                "heures_pleines": "en heures pleines", "base": "au prix de base"}


def _run_words(r: dict, now: datetime, tz: tzinfo, with_source: bool = True) -> str:
    start, end = datetime.fromisoformat(r["debut"]), datetime.fromisoformat(r["fin"])
    local = start.astimezone(tz)
    today = now.astimezone(tz).date()
    day = "" if local.date() == today or (local.date() == today + timedelta(days=1) and local.hour < 6) else \
        "demain " if local.date() == today + timedelta(days=1) else f"le {local.day} "
    text = f"{day}de {clock(start, tz)} à {clock(end, tz)}"
    return f"{text} {SOURCE_WORDS.get(r['source'], '')}".strip() if with_source else text


def say(plan: Plan, now: datetime, tz: tzinfo, full: bool, panels: bool, clouds: bool = False,
        mode: str = SIMULATION, blocked: str | None = None) -> str:
    """The card's sentence: what it does now and why, then what comes next (at most two heatings)."""
    runs = plan.runs()
    if blocked == "delestage":
        return "La maison approche du disjoncteur : le chauffe-eau attend un peu."
    if mode == AWAY and not runs:
        return "Vacances : le chauffe-eau ne chauffe que pour l'hygiène, une fois par semaine."
    now_on = bool(plan.on and plan.on[0])
    parts = []
    if clouds and not now_on:
        parts.append("Les nuages sont arrivés : la chauffe au soleil s'arrête.")
    if now_on and runs:
        first = runs.pop(0)
        end = clock(datetime.fromisoformat(first["fin"]), tz)
        if first.get("plein") and not plan.urgent:
            parts.append(f"Chauffe du jour {SOURCE_WORDS[first['source']]}, jusqu'à la coupure du thermostat (au plus tard {end}).")
        elif plan.urgent:
            parts.append(f"Chauffe maintenant en heures pleines, jusqu'à {end} : sinon l'eau chaude manquerait avant une heure moins chère.")
        elif first["source"] in ("soleil", "soleil_partiel"):
            parts.append("Chauffe au soleil, tant qu'il en reste assez.")
        elif plan.hygiene:
            parts.append(f"Chauffe complète de la semaine, {SOURCE_WORDS[first['source']]}, jusqu'à {end}.")
        else:
            parts.append(f"Chauffe {SOURCE_WORDS[first['source']]} jusqu'à {end}.")
    elif full:
        parts.append("Le ballon est plein.")
    if not runs:
        if not parts:
            parts.append("La réserve suffit : pas de chauffe prévue d'ici demain soir.")
        return " ".join(parts)
    following = [_run_words(r, now, tz) + (", jusqu'au plein" if r.get("plein") else "") for r in runs[:2]]
    label = "Ensuite" if now_on else "Prochaines chauffes" if len(following) > 1 else "Prochaine chauffe"
    parts.append(f"{label} : {following[0]}" + (f", puis {following[1]}." if len(following) > 1 else "."))
    if panels and not now_on and any(r.get("plein") for r in runs[:2]):
        parts.append("Si le soleil vient avant, il fera le plein à sa place.")
    return " ".join(parts)


def build_slots(now: datetime, tz: tzinfo, price_at, offpeak_at, sun_at, learned: Learned, need_at, times: list[int],
                live_spare_kw: float | None = None, sun_ratio: float | None = None, horizon: timedelta = HORIZON) -> list[Slot]:
    """The quarter hours from now to the horizon. `price_at(at)`, `offpeak_at(at)`: the contract; `sun_at(at)`: the
    panels' production forecast (kW, None: no forecast); `need_at(day)`: the day's need (kWh); `live_spare_kw`: the sun
    to spare measured now (what is sent to the grid, plus what the heater takes of it); `sun_ratio`: the sun measured
    against the forecast this last half hour, applied to the next hours and fading over three hours (the clouds come)."""
    start = now.replace(second=0, microsecond=0)
    start -= timedelta(minutes=start.minute % 15)
    out = []
    at = start
    while at < now + horizon:
        local = at.astimezone(tz)
        middle = at + SLOT / 2
        produced = sun_at(middle)
        lead = at - start
        if produced is not None and sun_ratio is not None:
            fade = max(0.0, 1 - lead.total_seconds() / 10800)
            produced *= sun_ratio * fade + (1 - fade)
        base = learned.base_kw[local.hour] if learned.base_kw else 0.4
        forecast = max(0.0, (produced or 0.0) - base)
        # The forecast is drawn, never planned on (1.0.3b1): only the sun measured now counts.
        spare = max(0.0, live_spare_kw) if at == start and live_spare_kw is not None else 0.0
        need = need_at(local.date()) or 0.0
        drawn = sum(draw_kw(local + timedelta(minutes=m), need, times) for m in (0, 5, 10)) / 3 * SLOT_H
        out.append(Slot(at, price_at(middle), spare, base, drawn, bool(offpeak_at(middle)), forecast,
                        ready_before(local + SLOT, need, times)))
        at += SLOT
    return out
