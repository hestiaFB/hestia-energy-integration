"""The home's energy, kept up to date: reports from the statistics every hour, the banner from the live states.

Two rhythms (README of the socle: nothing long on Home Assistant's loop):
- every hour (and when the Energy page changes), the statistics of the page's meters are read and the engine builds
  the reports in a worker thread: the whole year at the start and once a day, the last three days otherwise;
- on every change of a live entity (at most every 10 s) and every minute, the live arbiter and the banner.
Everything the entities, the interface and the websocket show is in `self.data`, one dict, never recomputed by them.
"""
from __future__ import annotations

import asyncio
import dataclasses
from datetime import date, datetime, timedelta
import logging
import re
import time
from zoneinfo import ZoneInfo

from homeassistant.const import EVENT_HOMEASSISTANT_STARTED
from homeassistant.core import Event, HomeAssistant, callback
from homeassistant.helpers.event import async_call_later, async_track_state_change_event, async_track_time_interval
from homeassistant.helpers.storage import Store
from homeassistant.util import dt as dt_util

from . import home_sheet, hub_view, reader
from .chauffe_eau import WaterHeater
from .const import DOMAIN
from .engine import battery as engine_battery
from .engine import water_heater as engine_heater
from .gas_live import GasLive
from .engine import virtual_battery
from .engine import advice, anomaly, baseline, cards, coach, daily, gas, habits, health, heating, house, hub, label, solar, home as engine_home, live, phrases, report, sources, stats, tariff
from .engine.rows import Rows, merge as merge_rows

_LOGGER = logging.getLogger(__name__)
YEAR_DAYS = 400
RECENT_DAYS = 3
FULL_EVERY = timedelta(hours=24)
LIVE_MIN_S = 10
# The household's settings with their defaults (rule: what depends on the home is a setting, never a constant).
DEFAULTS = {"kva": None, "option": None, "margin": 0.1, "watched": {"seche_serviettes": 24}, "export_price": None,
            # the off-peak hours as typed (« 22:00-06:00 »), used when no meter shows them
            "offpeak": None, "offpeak_weekend": None,
            # Issue 66: other off-peak hours from April to October (same text as « offpeak »); None: the same all year.
            "offpeak_summer": None,
            # 1.0.1b3: the home battery's charge sensor (%) when the one found is not the right one, and its usable kWh
            # when the one learned is not right
            "battery_soc": None, "battery_kwh": None,
            # 2.9: the reviews sent by a notify service of Home Assistant, at this hour; None: no notification (default)
            "notify_service": None, "notify_hour": 8,
            # The hub (INTERFACE.md § 5, H7): which reviews are sent, and the alerts sent at once.
            "notify_day": True, "notify_week": True, "notify_month": True, "notify_leak": True, "notify_forgot": True,
            # The price of a kWh: None reads the Energy page, « bleu » the regulated tariff, « autre » the prices typed
            # here (each falling back to the page's); the subscription a year with « autre ».
            "offer": None, "price_hp": None, "price_hc": None, "price_base": None, "subscription": None,
            # The water's price a cubic metre, when the Energy page has none or a wrong one.
            "water_price": None,
            # The gas bill's own lines (engine/gas.py), taxes included, each left empty until typed: the price of a
            # kWh (else the Energy page's), the subscription of a month (the CTA included), the kWh in a cubic metre.
            "gas_price": None, "gas_subscription": None, "gas_kwh_m3": None,
            # 1.2.0b2, the virtual battery (engine/virtual_battery.py, issue 49): the supplier (None: no battery), the
            # level on the last bill and its date (ISO), the price of a kWh taken back, a sensor of its level (kWh).
            "vbat_provider": None, "vbat_kwh": None, "vbat_date": None, "vbat_price": None, "vbat_sensor": None,
            # 1.2.0b6: the day the bill's month starts (1 to 28; None: the 1st).
            "vbat_jour": None,
            # 1.4.0b2 (issue 49): the day the bill's month starts, for the electricity (1 to 28; None: the 1st, or the
            # virtual battery's day if one was given).
            "jour_facture": None,
            # What a stove declared as gas in the Energy page burns: « pellets », « gas », or None (not said yet).
            "stove_fuel": None,
            # The Hestia Weather place that gives the cold of each day (its entry id); None: the only one, or the first.
            "weather_place": None,
            # The group of each device ({statistic: « chauffage »…}), when the guess from its name is wrong (H5).
            "groups": {},
            # Each extension used or not ({« tic »: False…}); absent means used (H8).
            "extensions": {}}


def _weather_updated() -> None:
    """Hestia Weather recomputed the place: nothing to do here (the cold is read at the hourly refresh)."""


def heating_month_cost(hass, today) -> dict | None:
    """Today, yesterday and the month from the 1st, from Hestia Heating's `cout_chauffage` (reader.heating_cost). A
    month sum is None for a part when a day of it has no known price; `jours` says how many days Hestia Heating knew."""
    now = reader.heating_cost(hass)
    if now is None:
        return None
    days = [now]
    for back in range(1, today.day):
        found = reader.heating_cost(hass, today - timedelta(days=back))
        if found is not None:
            days.append(found)
    month: dict = {"jours": len(days), "du": today.replace(day=1).isoformat()}
    for key in ("electrique_kwh", "electrique_eur", "granules_kg", "granules_eur", "chauffage_eur", "gagne_eur"):
        values = [d[key] for d in days]
        month[key] = None if any(v is None for v in values) else round(sum(values), 2)
    yesterday = reader.heating_cost(hass, today - timedelta(days=1))
    return {"aujourdhui": now, "hier": yesterday, "mois": month, "par": "Hestia Chauffage"}


class EnergyCoordinator:
    def __init__(self, hass: HomeAssistant, entry) -> None:
        self.hass = hass
        self.entry = entry
        self.tz = ZoneInfo(hass.config.time_zone)
        self.table: dict = {}
        self.store = Store(hass, 1, f"{DOMAIN}.settings")
        # Each past day's cold (degree-days from Hestia Weather): a past day never changes, so it is kept.
        self.cold_store = Store(hass, 1, f"{DOMAIN}.cold")
        # The Tempo colour of each day seen (the Recorder forgets them after ten days, the bills need them all).
        self.colour_store = Store(hass, 1, f"{DOMAIN}.tempo")
        # Each past day's pellets as Hestia Heating counted them (kg): it keeps 30 days, the label needs a year (1.1.0b1).
        self.pellet_store = Store(hass, 1, f"{DOMAIN}.granules")
        self.pellets: dict[date, float] = {}
        self.colours: dict[date, str] = {}
        # The home battery (1.0.1b3): the capacities learned from its swings of charge, kept across restarts.
        self.battery_store = Store(hass, 1, f"{DOMAIN}.battery")
        self.battery = engine_battery.Battery()
        self.cold: dict[date, float] = {}
        self.weather_cold = "non"
        self.weather: dict = {"etat": "non", "lieu": None, "nom": None, "lieux": [], "choisi": False}
        self._cold_place: str | None = None          # the Weather place the kept cold was read from (None: not said)
        self._weather_stop = None                    # stops listening to that place
        self._sent_on: date | None = None
        self.panel_names: dict[str, str] = {}
        self.device_names: dict[str, str] = {}
        self.run_limits: dict[str, int] = {}     # 5.2: each device's learned « on for too long »
        self.run_hours: dict[str, int] = {}
        self.reference: dict[str, str] = {}
        self.home_raw: engine_home.Home | None = None   # the page's meters as they are, before following Enedis      # « achats » / « revente » → Enedis's statistic (HA Linky…)      # its whole hours on in a row, up to the last statistics hour
        self.inverter_silent: float | None = None
        self.settings = dict(DEFAULTS)
        self.page: sources.EnergyPage | None = None
        self.level: sources.Level | None = None
        self.extras: dict = {}
        self.rows: dict[str, Rows] = {}
        self._built_with = None          # what the home was last read from: the same again, it is not read again
        self.home: engine_home.Home | None = None
        self.offpeak: tariff.OffPeak | None = None
        self.offpeak_found: tariff.OffPeak | None = None   # learned from the meters, before the household's own hours
        self.found_extras: dict = {}                       # the extensions found, before those switched off (H8)
        self.page_prices: dict = {}                        # the prices the Energy page gives now
        self.meter_prices: dict = {}                       # each meter's own price, when one period has several meters
        self.gas_units: dict[str, str | None] = {}         # each gas meter's unit (« kWh » or « m³ »), from its statistics
        self.gas_page_prices: dict[str, float] = {}        # each gas meter's price on the Energy page now, per unit
        # Each whole day's electricity and gas, for the other bricks (api.days): built with the reports.
        self.energy_days: dict[date, dict] = {}
        self._alerted: set[str] = set()                    # the alerts already sent (leak, forgotten device)
        self.contract: tariff.Contract | None = None
        self.locality: dict[str, bool | None] = {}
        self.steady = advice.Steady()
        self.flow = live.Flow()
        self.data: dict = {"pret": False}
        self._listeners: list = []
        self._stop_listeners: list = []
        self._unsubs: list = []
        self._live_unsub = None
        # 1.2.0b1: the page's gas meters read live, for Hestia Heating (gas_live.py).
        self.gas_live = GasLive(self)
        self._last_full: datetime | None = None
        self._live_pending = None
        self._refreshing = asyncio.Lock()
        self.last_duration: float | None = None
        self._stopped = False
        self._retry = None
        self._failed = False
        # Each past day Hestia Weather could not give, with the day it was asked: asked again the next day only.
        self._cold_asked: dict[date, date] = {}
        # The water heater driven by Hestia (1.0.1b1): its plan, its reserve, its « Chauffe-eau : chauffer ».
        self.heater = WaterHeater(self)
        # What Énergie takes of « Ma maison » (1.1.0b1, engine/house.py): {} until read, or without the sheet.
        self.house: dict = {}

    # --- life ---------------------------------------------------------------------------------------------------

    async def async_prepare(self) -> None:
        """The Energy page and the extensions, read quickly before the entities are made: which ones exist (the level
        reached) is decided here; their values come with the first reports, in the background."""
        self.settings.update(await self.store.async_load() or {})
        # 1.0.5: the pellet stove is Hestia Heating's alone (Frank, 3 Dec. 2026); its bag price is no setting here.
        self.settings.pop("bag_price", None)
        kept = await self.cold_store.async_load() or {}
        # « lieu »: the Weather place the days were read from (absent before 17 Nov. 2026: kept for the place found first).
        self._cold_place = kept.get("lieu")
        self.cold = {date.fromisoformat(d): v for d, v in kept.items() if d != "lieu"}
        self.colours = {date.fromisoformat(d): c for d, c in (await self.colour_store.async_load() or {}).items()}
        self.pellets = {date.fromisoformat(d): kg for d, kg in (await self.pellet_store.async_load() or {}).items()
                        if isinstance(kg, (int, float))}
        self.battery.learned = list((await self.battery_store.async_load() or {}).get("capacites_kwh") or [])
        # The regulated tariffs embedded in the brick: a file, read in a worker thread (never on the loop).
        self.table = await self.hass.async_add_executor_job(tariff.load_regulated)
        self.page = sources.with_groups(sources.read_page(await reader.energy_prefs(self.hass)), self.settings.get("groups"))
        self.extras = reader.detect(self.hass)
        self._switch_off()
        self.level = sources.equipment(self.page)
        await self.heater.async_load()
        # Its entities are made only for a home with a water heater (or a plug and a power typed in the settings).
        self.data["chauffe_eau_trouve"] = self.heater.found()
        self.data["source"] = self._source()
        periods = {m.period for m in self.page.imports}
        self.extras["prevision"] = any(m.forecasts for m in self.page.solar)
        self.extras["battery_soc"] = self._battery_soc()
        self.data.update({"equipement": _level(self.level), "extensions": dict(self.extras), "marge": self.settings["margin"],
                          "contrat": {"option": self.settings.get("option") or ("hphc" if {"hp", "hc"} <= periods
                                                                                else "base" if self.page.imports else None)}})

    def stove_fuel(self) -> str | None:
        """What a stove declared as gas burns: said in Sources, else on « Ma maison », else None."""
        return house.stove_fuel(self.settings.get("stove_fuel"), self.house)

    @callback
    def take_house(self, found: dict) -> None:
        """« Ma maison » read again: the reports follow only when the stove's fuel changed (the gas counted differs);
        the water heater plans again with its first need; the hub reads the rest at its next page."""
        if found == self.house:
            return
        fuel = self.stove_fuel()
        self.house = found
        self.heater.replan()
        if self.data.get("pret"):
            self._label()
            self._notify()
        if self.data.get("pret") and self.stove_fuel() != fuel:
            self._background(self.async_refresh(full=False), f"{DOMAIN}_home_sheet")

    def _background(self, coro, name: str) -> None:
        """A task that ends with the entry: unloaded, nothing of it goes on (no live listener set again afterwards)."""
        if self._stopped:
            coro.close()
            return
        self.entry.async_create_background_task(self.hass, coro, name)

    async def async_start(self) -> None:
        self._unsubs.append(await reader.listen_prefs(self.hass, self._prefs_changed))
        # « Ma maison » before the first reports: the stove's fuel and the water heater's first need may come from it.
        self._unsubs.append(await home_sheet.async_follow(self.hass, self))
        # The meter's period (TIC), the inverters come from integrations that may publish their entities
        # after this one starts: looked for again once Home Assistant has started, and five minutes later.
        fired = []

        async def again(_event=None) -> None:
            if _event is not None:
                fired.append(True)
            await self.async_refresh(full=False)

        if not self.hass.is_running:
            remove = self.hass.bus.async_listen_once(EVENT_HOMEASSISTANT_STARTED, again)
            # a listener heard once is gone: removing it again at unload would be an error
            self._unsubs.append(lambda: None if fired else remove())
        self._unsubs.append(async_call_later(self.hass, 300, again))
        self._unsubs.append(async_track_time_interval(self.hass, self._hourly, timedelta(hours=1)))
        self._unsubs.append(async_track_time_interval(self.hass, self._minute, timedelta(minutes=1)))
        self._background(self.async_refresh(full=True), f"{DOMAIN}_first_reports")

    async def async_stop(self) -> None:
        self._stopped = True
        for stopped in list(self._stop_listeners):
            stopped()
        self._stop_listeners.clear()
        for unsub in self._unsubs:
            unsub()
        for cancel in (self._live_unsub, self._live_pending, self._retry):
            if cancel:
                cancel()
        self._live_unsub = self._live_pending = self._retry = None
        self.gas_live.stop()
        if self._weather_stop:
            self._weather_stop()
            self._weather_stop = None
        self._unsubs.clear()
        self._listeners.clear()
        if self.heater.tank.kwh is not None:
            await self.heater.async_save()

    def add_stop_listener(self, stopped):
        """Called once when the brick stops (unloaded, reloaded): the cards follow the new one."""
        self._stop_listeners.append(stopped)
        return lambda: self._stop_listeners.remove(stopped) if stopped in self._stop_listeners else None

    def add_listener(self, update):
        self._listeners.append(update)
        return lambda: self._listeners.remove(update) if update in self._listeners else None

    def _notify(self) -> None:
        for update in list(self._listeners):
            update()

    async def _prefs_changed(self) -> None:
        await self.async_refresh(full=True)

    async def _hourly(self, _now=None) -> None:
        full = self._last_full is None or dt_util.utcnow() - self._last_full >= FULL_EVERY
        await self.async_refresh(full=full)

    async def _minute(self, _now=None) -> None:
        self._update_live()
        await self._send_reviews()

    async def _send_reviews(self) -> None:
        """Every morning at the chosen hour: yesterday's review; on Mondays last week's too, on the 1st last month's.
        Only when the household chose a notify service; once a day; another integration's trouble never stops this one."""
        service = self.settings.get("notify_service")
        local = dt_util.now(self.tz)
        if not service or local.hour != self.settings.get("notify_hour", 8) or self._sent_on == local.date():
            return
        wanted = ({"hier"} if self.settings.get("notify_day", True) else set()) \
            | ({"semaine"} if local.weekday() == 0 and self.settings.get("notify_week", True) else set()) \
            | ({"mois"} if local.day == self.bill_day and self.settings.get("notify_month", True) else set())
        reviews = [r for r in self.data.get("bilans") or [] if r["id"] in wanted]
        if not reviews:
            return
        self._sent_on = local.date()
        name = service.split(".", 1)[-1]
        for review in reviews:
            try:
                await self.hass.services.async_call("notify", name, {"title": review["titre"], "message": review["texte"]},
                                                    blocking=False)
            except Exception as err:  # noqa: BLE001
                _LOGGER.warning("Review not sent by notify.%s: %s", name, err)
                return

    def used(self, key: str) -> bool:
        """An extension the household did not switch off in the hub (H8): « tic », « linky », « tempo », « opendtu »,
        « comwatt », « vt », « meteo », « chauffage », « confort »."""
        return (self.settings.get("extensions") or {}).get(key, True) is not False

    def _switch_off(self) -> None:
        """What was found is kept for the hub; then the engine forgets the extensions switched off (H8). Nothing is
        uninstalled: switched on again, they are read again at the next refresh."""
        self.found_extras = dict(self.extras)
        if not self.used("tic"):
            self.extras["period"] = None
        if not self.used("tempo"):
            self.extras["tempo_today"] = self.extras["tempo_tomorrow"] = None
        if not self.used("opendtu"):
            self.extras["inverter"], self.extras["channels"] = None, []
        if not self.used("comwatt") and self.page is not None and self.page.devices:
            found = reader.origins(self.hass, [m.stat for m in self.page.devices])
            self.page.devices = [m for m in self.page.devices if (found.get(m.stat) or {}).get("platform") != "comwatt"]

    @callback
    def _alert(self, banner: dict | None) -> None:
        """A water leak or a forgotten device, sent at once to the phone the household chose (H7), once each time it
        shows. Another integration's trouble never stops this one. The title grows with the time (« depuis 41 min »):
        what is alerted is the alert and its device, said before « depuis » (review of 3 Dec. 2026: one each minute)."""
        switch = {"fuite_eau": "notify_leak", "oublie": "notify_forgot"}
        key = (f"{banner['id']}:{banner['titre'].rsplit(' depuis ', 1)[0]}"
               if banner and banner.get("id") in switch else None)
        self._alerted &= {key} if key else set()
        service = self.settings.get("notify_service")
        if key is None or key in self._alerted or not service or not self.settings.get(switch[banner["id"]], True):
            return
        self._alerted.add(key)
        name = service.split(".", 1)[-1]

        async def send() -> None:
            try:
                await self.hass.services.async_call("notify", name, {"title": banner["titre"], "message": banner.get("pourquoi") or ""},
                                                    blocking=False)
            except Exception as err:  # noqa: BLE001
                _LOGGER.warning("Alert not sent by notify.%s: %s", name, err)
        self.hass.async_create_task(send())

    async def async_save_settings(self, changes: dict, wait: bool = True) -> None:
        """Kept at once; the reports follow. From the hub (`wait=False`) the answer does not wait for them: a refresh
        may already be reading a year of statistics."""
        found = self.heater.found()
        if isinstance(changes.get("chauffe_eau"), dict):
            # The water heater's settings: what is sent changes, the rest stays (the select sends its mode alone).
            changes = {**changes, "chauffe_eau": {**(self.settings.get("chauffe_eau") or {}), **changes["chauffe_eau"]}}
        self.settings.update(changes)
        await self.store.async_save(self.settings)
        if "chauffe_eau" in changes:
            self.heater.replan()
            if self.heater.found() and not found and not self.data.get("chauffe_eau_trouve"):
                # A water heater chosen for the first time: its entities come with the home loaded again.
                self.hass.config_entries.async_schedule_reload(self.entry.entry_id)
        if wait:
            await self.async_refresh(full=False)
        else:
            self._background(self.async_refresh(full=False), f"{DOMAIN}_settings_saved")

    # --- the reports (every hour) -------------------------------------------------------------------------------

    async def async_refresh(self, full: bool) -> None:
        """The reports again. One that fails keeps the last figures, says so once in the log, and is tried again five
        minutes later (audit of 9 Nov. 2026: a first report failing left the cards « reading » for an hour, silently)."""
        if self._stopped:
            return
        try:
            async with self._refreshing:
                began = time.monotonic()
                await self._refresh(full)
                # How long the last report took, said on the hub's overview (« Le calcul »).
                self.last_duration = time.monotonic() - began
        except Exception:  # noqa: BLE001 - the brick goes on with its last figures
            if not self._failed:
                _LOGGER.exception("Hestia Énergie : bilans non refaits, les derniers chiffres restent ; nouvel essai dans 5 min")
            self._failed = True
            if self._retry is None and not self._stopped:
                self._retry = async_call_later(self.hass, 300, self._retry_due)
            return
        if self._failed:
            _LOGGER.info("Hestia Énergie : bilans de nouveau à jour")
        self._failed = False
        if not self._stopped:
            self._update_live()

    @callback
    def _retry_due(self, _now) -> None:
        self._retry = None
        self._background(self.async_refresh(full=self._last_full is None), f"{DOMAIN}_retry")

    async def _refresh(self, full: bool) -> None:
        prefs = await reader.energy_prefs(self.hass)
        before = self.rows
        self.page = sources.with_groups(sources.read_page(prefs), self.settings.get("groups"))
        self.extras = reader.detect(self.hass)
        self.extras["prevision"] = any(m.forecasts for m in self.page.solar)
        self.extras["battery_soc"] = self._battery_soc()
        # The other bricks, as Home Assistant has loaded them (never guessed from entity names).
        self.extras["meteo"] = "hestia_weather" in self.hass.config.components
        self.extras["confort"] = "hestia_comfort" in self.hass.config.components
        self._switch_off()
        self.data["source"] = self._source()
        ids = {m.stat for m in self.page.meters}
        ids |= {e for m in self.page.meters for e in m.power.entities}
        ids |= set(self.extras["channels"])
        # Enedis (fait foi) when HA Linky or MyElectricalData imports it, and it is not the page's own meter.
        in_page = {m.stat for m in self.page.meters}
        self.reference = {k: v for k, v in (await reader.reference_statistics(self.hass)).items() if v not in in_page}
        if not self.used("linky"):
            self.reference = {}
        ids |= set(self.reference.values())
        now = dt_util.utcnow()
        meta = await reader.metadata(self.hass, ids)
        self.level = sources.equipment(self.page, meta)
        self.gas_units = {m.stat: sources.gas_unit(meta.get(m.stat)) for m in self.page.gas}
        start = now - timedelta(days=YEAR_DAYS if full or not self.rows else RECENT_DAYS)
        fresh = {sid: Rows.of(values) for sid, values in (await reader.hourly(self.hass, ids, start)).items()}
        self.rows = fresh if full or not self.rows else _merge(self.rows, fresh, start)
        if full:
            self._last_full = now
        kva = self.settings.get("kva") or self.extras.get("kva")
        first = now - timedelta(days=YEAR_DAYS)
        # The same statistics, page and extensions as the last time: the home read then still holds (HA Linky sends
        # once a day; at start, the two looks for a late extension). Only the reports below are made again
        # (audit of 9 Nov. 2026: each hour read the whole year again, 13 s on the lab).
        built_with = (prefs, kva, tuple(self.extras["channels"]), tuple(sorted(self.reference.items())),
                      repr(self.settings.get("extensions")), repr(self.stove_fuel()),
                      repr(sorted((self.settings.get("groups") or {}).items())))
        if full or self.home_raw is None or built_with != self._built_with or self.rows != before:
            raw = await self.hass.async_add_executor_job(
                engine_home.build, self.page, self.rows, self.tz, first, kva, self.extras["channels"])
            # Enedis fait foi (Frank, 7 Nov. 2026): the bills follow its day totals when HA Linky brings them; the
            # page's own meters are kept to be checked against it. Both set together: the live part and the other
            # bricks never see one without the other.
            followed = await self.hass.async_add_executor_job(self._follow_enedis, raw)
            self.home_raw, self.home = raw, followed
            self._built_with = built_with
        imports = self.home.of("import")
        # Every register of a period, as one (issue 18: winter and summer registers, a peak-day one).
        # Beside the loop: 28 days of hours read again each time (bench of 3 Dec. 2026, the longest step on the loop).
        self.offpeak_found = await self.hass.async_add_executor_job(_learn_offpeak, imports, self.tz)
        # The off-peak hours the household typed come first (the bill may say a few minutes more or less, H7);
        # else those learned on the two meters.
        # Weekends and holidays: the household's choice, else what the meters showed (issue 18).
        self.offpeak = tariff.with_weekend(tariff.parse_offpeak(self.settings.get("offpeak")) or self.offpeak_found,
                                           self.settings.get("offpeak_weekend"), self.offpeak_found)
        # Other hours from April to October (issue 66), typed by the household.
        self.offpeak = tariff.with_summer(self.offpeak, self.settings.get("offpeak_summer"))
        # Hour by hour is proven by the statistics: HA Linky gives its older days in one step each (F1.2).
        if self.level and not self.level.hourly:
            self.level = dataclasses.replace(self.level, hourly=_hourly(imports, now))
        for meter in self.page.meters:
            for entity in meter.power.entities:
                if entity not in self.locality:
                    self.locality[entity] = await reader.is_local(self.hass, entity)
        if self.extras.get("inverter") and self.extras["inverter"] not in self.locality:
            self.locality[self.extras["inverter"]] = await reader.is_local(self.hass, self.extras["inverter"])
        self._follow_weather()
        await self._fetch_cold(now)
        await self._fetch_colours(now)
        prices, export_price = self._prices(now), self._export_price()
        self.page_prices = dict(prices)
        self.gas_page_prices = self._gas_page_prices()
        self.vbat_sensor_kwh = self._vbat_sensor()
        self.panel_names = {c: solar.panel_name(_friendly(self.hass, c)) for c in self.extras["channels"]}
        self.device_names = {m.stat: _device_name(_friendly(self.hass, m.stat)) for m in self.page.devices if not m.name}
        self.inverter_silent = self._inverter_silent()
        if self._stopped:
            return
        self._follow_live()
        self.gas_live.follow()
        self.data.update(await self.hass.async_add_executor_job(self._reports, now, prices, export_price))
        await self.heater.async_forecast(now)
        self.heater.replan()
        self._read_heating_cost(now)
        await self._keep_pellets(now)
        self._label()
        self.data["pret"] = True

    async def _fetch_colours(self, now: datetime) -> None:
        """The Tempo days' colours: what the Recorder still has, added to those already kept."""
        entity = self.extras.get("tempo_today")
        if not entity:
            return
        found = await reader.colour_history(self.hass, entity, now - timedelta(days=11))
        new = {d: c for d, c in found.items() if self.colours.get(d) != c}
        if new:
            self.colours.update(new)
            await self.colour_store.async_save({d.isoformat(): c for d, c in self.colours.items()})

    def _follow_weather(self) -> None:
        """The Hestia Weather place that gives the cold (chosen in the settings, else the only or the first one), and
        listening to it, so that Weather shows Énergie linked to this place. Listened to again at each refresh: a place
        reloaded in Weather (its settings changed) has forgotten its listeners. Nothing is done when it updates: the
        cold is read at the hourly refresh, and Weather updates every minute."""
        self.weather = reader.weather_place(self.hass, self.settings.get("weather_place")) if self.used("meteo") \
            else {"etat": "non", "lieu": None, "nom": None, "lieux": [], "choisi": False}
        self.weather_cold = self.weather["etat"]
        if self._weather_stop:
            self._weather_stop()
            self._weather_stop = None
        if self.weather_cold == "oui" and not self._stopped:
            self._weather_stop = reader.weather_listen(self.hass, self.weather["lieu"], _weather_updated)

    async def _fetch_cold(self, now: datetime) -> None:
        """The degree-days of the year from Hestia Weather: the past days missing, and today (still a forecast)."""
        if self.weather_cold != "oui":
            return
        place = self.weather["lieu"]
        if self._cold_place is not None and self._cold_place != place:
            # Another place: the days kept are another place's cold, read again from the new one.
            self.cold.clear()
            self._cold_asked.clear()
        if self._cold_place != place:
            self._cold_place = place
            await self._save_cold(now.astimezone(self.tz).date())
        today = now.astimezone(self.tz).date()
        first = today - timedelta(days=YEAR_DAYS)
        wanted = [first + timedelta(days=i) for i in range((today - first).days + 1)]
        # A past day Weather could not give (before its station, a gap) is asked again the next day, not every hour.
        missing = [d for d in wanted if d == today or (d not in self.cold and self._cold_asked.get(d) != today)]
        found = await reader.degree_days(self.hass, missing, place)
        self._cold_asked.update({d: today for d in missing if d not in found and d < today})
        past = {d: v for d, v in found.items() if d < today and d not in self.cold}
        self.cold.update(found)
        if past:
            await self._save_cold(today)

    async def _save_cold(self, today: date) -> None:
        await self.cold_store.async_save({"lieu": self._cold_place, **{d.isoformat(): v for d, v in self.cold.items() if d < today}})

    def _source(self) -> dict:
        """The consumption source (D21): which meters the page buys with, where each comes from, and the official
        sources to show when there is none."""
        names = {s["type"]: s["nom"] for s in sources.OFFICIAL}
        found = reader.origins(self.hass, [m.stat for m in self.page.imports]) if self.page else {}
        meters = []
        for meter in self.page.imports if self.page else []:
            origin = found.get(meter.stat) or {}
            kind = sources.source_of(meter.stat, origin.get("platform"), origin.get("device"))
            meters.append({"type": kind, "stat": meter.stat, "periode": meter.period,
                           "nom": names.get(kind) or origin.get("maker") or origin.get("integration") or "Compteur de la page Énergie"})
        return {"compteurs": meters, "direct": bool(self.extras and self.extras.get("period")) or any(m["type"] == sources.TIC for m in meters),
                "officielles": list(sources.OFFICIAL)}

    def _heating(self, home, local: datetime, month, weather: str) -> dict:
        """Whether Hestia Weather gives the cold (for the unusual days).

        The heating's share of the electricity is no longer guessed here (1.0.1b8): it is Hestia Heating's, which reads
        each day's energy through the interface (api.days) and gives its cost back (cout_chauffage). Frank, 27 Nov.
        2026: « si cela concerne le chauffage, cela doit aller à la brique chauffage. Sans chauffage on reste très bref ».
        The pellet stove too (1.0.5, Frank, 3 Dec. 2026): Hestia Heating reads Suivi Stock Pellet, Énergie no more."""
        if weather != "oui":
            state = {"non": "sans_meteo", "ancienne": "meteo_ancienne", "incompatible": "meteo_incompatible",
                     "sans_lieu": "meteo_sans_lieu"}.get(weather, "sans_meteo")
            return {"etat": state}
        if not any(d < local.date() for d in self.cold):
            # Weather is there but gives no past day: its place has no temperature sensor, or none old enough.
            return {"etat": "meteo_sans_donnees", "lieu": self.weather.get("nom")}
        return {"etat": "meteo"}

    def _prices(self, now: datetime) -> dict:
        """The prices the Energy page gives now (an entity or a number), per period.

        Several meters for one period (issue 18: a Linky with winter and summer registers and a peak-day one): the
        period's price is that of the meter that counted the most over the last 14 days (this season's, not the rare
        peak days'), and each meter keeps its own price for its own energy (`meter_prices`). Before, the last meter
        read won: the summer off-peak price and the peak-day price, in winter.
        """
        prices: dict[str, float] = {}
        counted: dict[str, float] = {}
        own: dict[str, float] = {}
        meters: dict[str, int] = {}
        series = {r.meter.stat: r.series for r in self.home.of("import")} if self.home else {}
        imports = self.page.imports if self.page else []
        for meter in imports:
            value = _number(self.hass.states.get(meter.price.entity)) if meter.price.entity else meter.price.number
            if value is None:
                continue
            key = meter.period or ("base" if len(imports) == 1 else "hp")
            own[meter.stat] = value
            meters[key] = meters.get(key, 0) + 1
            kwh = _recent_kwh(series.get(meter.stat), now - timedelta(days=14), now)
            if key not in prices or kwh > counted[key]:
                prices[key], counted[key] = value, kwh
        self.meter_prices = own if any(n > 1 for n in meters.values()) else {}
        return prices

    def _export_price(self) -> float | None:
        if self.settings.get("export_price") is not None:
            return self.settings["export_price"]
        for meter in self.page.exports if self.page else []:
            value = _number(self.hass.states.get(meter.price.entity)) if meter.price.entity else meter.price.number
            if value is not None:
                return value
        return None

    def gas_contract(self) -> gas.Contract:
        """The gas bill's lines as typed in Réglages (each may be empty)."""
        s = self.settings
        return gas.Contract(s.get("gas_price"), s.get("gas_subscription"), s.get("gas_kwh_m3"))

    def _gas_page_prices(self) -> dict[str, float]:
        """Each gas meter's price as the Energy page gives it now (an entity or a number), per unit of the meter."""
        out = {}
        for meter in self.page.gas if self.page else []:
            value = _number(self.hass.states.get(meter.price.entity)) if meter.price.entity else meter.price.number
            if value is not None:
                out[meter.stat] = value
        return out

    def _vbat_sensor(self) -> float | None:
        """The virtual battery's level read on the sensor chosen in Réglages, in kWh (from Wh, kWh or MWh)."""
        state = self.hass.states.get(self.settings.get("vbat_sensor") or "")
        if state is None:
            return None
        factor = {"Wh": 0.001, "kWh": 1.0, "MWh": 1000.0}.get(state.attributes.get("unit_of_measurement"))
        value = _number(state)
        return None if factor is None or value is None else value * factor

    def _virtual_battery(self, home, now: datetime) -> dict | None:
        """The virtual battery, from the page's sending and buying (worker thread: plain Python)."""
        setting = virtual_battery.Setting.of(self.settings, getattr(self, "vbat_sensor_kwh", None))
        if setting is None:
            return None
        found = virtual_battery.follow(setting, home.sent, home.bought, home.sun, self.contract, self.table, self.tz, now)
        return found or {"fournisseur": setting.provider, "manque": "niveau" if home.sent else "revente"}

    def _gas(self, home, local: datetime) -> dict | None:
        """The gas of the Energy page, like the electricity: this month, the bill, the twelve months (engine/gas.py).
        Never what it is used for: the heating's share is Hestia Heating's. A stove declared as gas is the stove's."""
        readings = [r for r in home.of("gas") if not hub_view._stove(r.meter, self)]
        unit = gas.unit_of([r.meter.stat for r in readings], self.gas_units)
        contract = self.gas_contract()
        found = gas.days(readings, self.gas_units, self.tz, contract)
        page = [self.gas_page_prices.get(r.meter.stat) for r in readings if self.gas_units.get(r.meter.stat) == unit]
        # One price: the household's, else the page's when every meter has the same.
        page_price = page[0] if page and all(p is not None and p == page[0] for p in page) else None
        price = contract.unit_price(unit, page_price)
        self._energy_days(home, found)
        out = gas.summary(found, unit, price, contract, local)
        if out is not None:
            out["compteurs"] = len(readings)
        return out

    def _energy_days(self, home, found: dict) -> None:
        """Each day's electricity and gas, kept for the other bricks (api.days): plain figures, read without work."""
        days: dict[date, dict] = {}
        for day, t in home.consumption_days().items():
            days[day] = {"electricity_kwh": round(t.kwh, 3), "electricity_complete": bool(t.complete and t.hours >= 23)}
        for day, g in found.items():
            days.setdefault(day, {}).update({"gas_kwh": round(g.kwh, 3), "gas_quantity": round(g.quantity, 4),
                                            "gas_complete": g.complete})
        # The heating measured by a plug of the Energy page (issue 40: a heat pump), for Hestia Heating to count it.
        for reading in baseline.heating_readings(home):
            for day, t in stats.days(reading.series, self.tz).items():
                entry = days.setdefault(day, {})
                entry["heating_measured_kwh"] = round(entry.get("heating_measured_kwh", 0.0) + t.kwh, 3)
        self.energy_days = days

    def _reports(self, now: datetime, prices: dict, export_price: float | None) -> dict:
        """Everything the reports say (worker thread: plain Python only, no state read)."""
        home = self.home
        kva = self.settings.get("kva") or self.extras.get("kva")
        # A home showing the Tempo colour is on Tempo unless the household says otherwise.
        option = self.settings.get("option") or (tariff.TEMPO if self.extras.get("tempo_today") else None)
        contract = report.contract_for(home, kva, self.offpeak, prices, export_price, option)
        contract.colors = dict(self.colours)
        local = now.astimezone(self.tz)
        # The offer the household chose (H7): the regulated tariff, or its own prices and subscription.
        offer = self.settings.get("offer")
        if offer == "autre":
            own = {k: self.settings.get(f"price_{k}") for k in ("hp", "hc", "base")}
            contract.prices = {**contract.prices, **{k: v for k, v in own.items() if v is not None}}
            contract.subscription_year = self.settings.get("subscription")
        # The page's prices are today's (Tarif EDF): on the regulated tariff, every past day keeps its own price.
        elif offer == "bleu" or tariff.regulated_today(contract, self.table, local.date()):
            contract.prices = {}
        # Each register at its own price (issue 18), unless the household says it is on the regulated tariff.
        contract.meter_prices = {} if offer == "bleu" or (offer != "autre" and not contract.prices) else dict(self.meter_prices)
        # Set whole, never changed afterwards: the live part and Hestia Comfort read it meanwhile (audit, 9 Nov. 2026).
        self.contract = contract
        today = report.day(home, self.contract, self.table, local.date())
        yesterday = report.day(home, self.contract, self.table, local.date() - timedelta(days=1))
        # The month up to the last hour known (HA Linky: the day before): its forecast is not stretched over days not
        # sent yet (found on a Linky-only home, 9 Nov. 2026: « 80 € prévus » for a month heading to 120 €).
        known = report.known_until(home)
        # The bill's month (issue 49): from the 12th to the 11th with a bill from the 12th.
        bill_day = self.bill_day
        first = report.bill_start(local.date(), bill_day)
        bill_days = (report.bill_after(first) - first).days
        month = report.month(home, self.contract, self.table, first.year, first.month, min(now, known) if known else now, bill_day)
        # Seven nights hour by hour are enough (HA Linky keeps its last week so): the same figure as the advice « à froid ».
        standby = baseline.standby(home)   # the heating measured left out (issue 40)
        base = baseline.baseload(standby, self.tz, min_nights=daily.MIN_NIGHTS) if standby else None
        rise = baseline.rise(standby, self.tz, local.date()) if standby and base else None
        self._learn_runs()
        heat = self._heating(home, local, month, self.weather_cold)
        panels = self._panels(local)
        if self.contract.option == tariff.HPHC:
            price = baseline.average_price(self._price_of("hp", now), self._price_of("hc", now))
        else:
            price = self._price_of("base", now)
        hours_today = _hours(home, local.date())
        nights = _baseloads(home, local.date())
        findings = [_finding(f, now) for f in [*home.findings, *self._against_reference(self.home_raw or home)]]
        # « Ton contrat, bien utilisé »: a year hour by hour, made once a day (and again when the home is read anew).
        key = (local.date(), id(home), self.contract.option, self.offpeak)
        if getattr(self, "_usage_key", None) != key:
            self._usage, self._usage_key = habits.usage(home, self.contract, self.table, now, self.device_names), key
            if self._usage is not None:
                grid = {(m.power.rate_from, False) if m.power.rate_from else (m.power.rate, m.power.inverted)
                        for m in self.page.imports if m.power.rate_from or m.power.rate}
                self._usage["puissance"] = habits.power([(self.rows[e], inv) for e, inv in grid if e in self.rows],
                                                        self.contract, self.table, now, self.tz)
        # What « À régler » lists: the card's « Un capteur… » line and the binary sensor say the same, no more.
        to_mend = hub_view.pending(self, findings)
        # What a kWh of sun kept saves: the daytime price (peak hours, or Base).
        avoided = self._price_of("hp" if self.contract.option == tariff.HPHC else "base", now) if self.contract.option != tariff.TEMPO else None
        # The water heater: what is learned from the statistics (plain Python, here in the worker thread).
        self.heater.learn(now)
        driven = self.heater.found() and self.heater.mode != engine_heater.SIMULATION
        channels = {c: self.rows[c] for c in self.extras.get("channels") or [] if self.rows.get(c)}
        return {
            "palier": self.level.level if self.level else 0, "equipement": _level(self.level),
            "extensions": dict(self.extras), "marge": self.settings["margin"],
            "jour": today.as_dict(), "hier": yesterday.as_dict(), "mois": month.as_dict(),
            # The same month a year ago, whole (2.2): its euros may be unknown (tariffs not in the table), its kWh not.
            "mois_an_dernier": report.month(home, self.contract, self.table, first.year - 1, first.month, None, bill_day).as_dict(),
            "projection": report.projection(month, min(now, known) if known else now, bill_days),
            "jour_facture": bill_day,
            "chauffage": heat,
            "bilans": report.reviews(home, self.contract, self.table, now, bill_day),
            "jusqu_ici": report.so_far(home, self.contract, self.table, now),
            # The latest whole day (HA Linky sends yesterday the next day): what the tile shows without live data.
            "dernier_jour": report.last_whole_day(home, self.contract, self.table, now),
            "veille": None if base is None else {"w": base.watts, "nuits": base.nights,
                                                  "euros_par_an": baseline.yearly_euros(base.watts, price),
                                                  # the cards (INTERFACE.md § 4.2): who draws at night, and since the first night
                                                  "nuit": cards.night_devices(home, local.date(), base.watts, price, self.device_names),
                                                  "evolution": cards.night_drift(nights, price)},
            "veille_hausse": None if rise is None else {"w": rise.watts, "reference": rise.reference, "depuis": rise.since.isoformat()},
            "heures_creuses": None if self.offpeak is None else [r.label() for r in self.offpeak.ranges_on(local.date())],
            "heures_creuses_week_end": bool(self.offpeak and self.offpeak.weekend_all),
            "contrat": {"option": self.contract.option, "kva": self.contract.kva, "prix": self.contract.prices,
                        "revente": self.contract.export_price,
                        # what is only supposed, not read (one Linky meter): the cards ask to confirm it in Réglages
                        "a_confirmer": hub_view.contract_supposed(self),
                        **cards.contract_month(home, self.contract, self.table, now, month)},
            "usage": self._usage,
            "constats": findings,
            "a_regler": [{"quoi": f["id"], "stat": f.get("stat")} for f in to_mend],
            "heures": {"aujourdhui": hours_today, "hier": _hours(home, local.date() - timedelta(days=1))},
            "veille_historique": nights,
            "eau": (water := _water(home, now, self.settings.get("water_price"))),
            "gaz": (gas_view := self._gas(home, local)),
            # The virtual battery (1.2.0b2, issue 49): None without one.
            "batterie_virtuelle": self._virtual_battery(home, now),
            # « Aujourd'hui », the card's banner (1.1.0): one tile per energy measured.
            "aujourdhui": cards.banner_today(today.as_dict(), bool(home.sun), avoided, water, gas_view),
            "panneaux": panels,
            # The detail cards, one period each (maquette des cartes 2): the sun today, the devices today, the peak today.
            "soleil_jour": {"plus_fort": cards.sun_today(hours_today), "prix_evite": avoided,
                            "groupes": cards.panel_groups(channels, self.panel_names, self.tz, local.date())},
            "appareils_jour": cards.devices_today(home, today, self.device_names),
            # The hub (INTERFACE.md § 5.2): each device last month, and the last twelve months.
            "appareils_mois": hub.devices_month(home, report.month(home, self.contract, self.table, *hub.last_month(now, self.tz))),
            "douze_mois": hub.twelve_months(home, self.contract, self.table, now, self.heater.meter()),
            "annee_energie": self._year_energy(home, now),
            "pointe": cards.peak_today(hours_today, kva),
            # Advice « à froid » (engine/daily.py): habits and contract, with the euros a year at stake.
            "pistes": _with_devices(
                daily.advices(home, self.contract, self.table, now, self.cold, self.weather_cold == "oui", price,
                              report.month(home, self.contract, self.table, first.year - 1, first.month, None, bill_day),
                              report.projection(month, min(now, known) if known else now, bill_days)),
                # Driven by Hestia, the water heater has no « Programmez-le à… » any more: the plan does it.
                [a for a in habits.advices(self._usage, self.contract, bool(self.level and self.level.sun))
                 if not (driven and a["id"] == "chauffe_eau_heures")]),
            # « Pour économiser », noté (engine/coach.py, Frank 29 Nov. 2026): yesterday, seven days, the month.
            "economies": coach.all_periods(home, self.contract, self.table, now, self.device_names),
            "a_savoir": self._know(today, yesterday, month, rise, price, self._unusual(home, local), panels, bool(to_mend)),
            "mis_a_jour": now.isoformat(),
        }

    def _unusual(self, home, local: datetime):
        """Yesterday, when it was an unusual day (5.1)."""
        used = home.used_days()
        learned = heating.learn(used, self.cold) if self.weather_cold == "oui" else None
        return anomaly.check(local.date() - timedelta(days=1), used, learned, self.cold)

    def _follow_enedis(self, home):
        for kind, key in (("import", "achats"), ("export", "revente")):
            stat = self.reference.get(key)
            if stat and self.rows.get(stat):
                home = engine_home.follow(home, kind, stats.energy(stat, self.rows[stat]))
        return home

    def _against_reference(self, home) -> list:
        """The page's meters against Enedis's, which the bill follows (« fait foi »)."""
        found = []
        for what, series in (("vos achats", home.bought), ("votre revente", home.sent)):
            stat = self.reference.get("achats" if "achats" in what else "revente")
            rows = self.rows.get(stat) if stat else None
            if series is None or not rows:
                continue
            reference = stats.days(stats.energy(stat, rows), self.tz)
            found += health.against_reference(stat, what, stats.days(series, self.tz), reference)
        return found

    def _learn_runs(self) -> None:
        limits, hours = {}, {}
        for meter in self.page.devices if self.page else []:
            rows = self.rows.get(meter.power.rate) if meter.power.rate else None
            if not rows or advice.kind_of_meter(meter) == "chauffage":   # its thermostat decides
                continue
            name = meter.name or meter.stat
            if (limit := anomaly.run_limit(rows)) is not None:
                limits[name] = limit
            hours[name] = anomaly.trailing_hours(rows)
        self.run_limits, self.run_hours = limits, hours

    def _panels(self, local: datetime) -> dict | None:
        """Each panel yesterday, those behind their usual share (5.5), the inverter silent in daylight."""
        channels = {c: self.rows[c] for c in self.extras.get("channels") or [] if self.rows.get(c)}
        if not channels:
            return None
        days = solar.channel_days(channels, self.tz)
        yesterday = local.date() - timedelta(days=1)
        name = lambda c: self.panel_names.get(c) or c  # noqa: E731
        return {"hier": [{"nom": name(c), "kwh": round(k, 2)} for c, k in sorted((days.get(yesterday) or {}).items())],
                "en_retrait": [{"nom": name(b.channel), "pourcent_de_moins": round((1 - b.ratio) * 100)}
                               for b in solar.behind(days, yesterday)],
                "onduleur_muet_min": None if self.inverter_silent is None else round(self.inverter_silent)}

    def _inverter_silent(self) -> float | None:
        """Minutes the inverter has not answered while the sun is well up (30 min at least to be said)."""
        inverter = self.extras.get("inverter")
        state = self.hass.states.get(inverter) if inverter else None
        sun = self.hass.states.get("sun.sun")
        if state is None or sun is None:
            return None
        up = sun.state == "above_horizon" and (sun.attributes.get("elevation") or 0) > 10
        minutes = solar.silent_minutes(state.state, state.last_changed, dt_util.utcnow(), up)
        return minutes if minutes is not None and minutes >= 30 else None

    def _know(self, today, yesterday, month, rise, price, unusual=None, panels=None, to_mend=False) -> list[dict]:
        """« À savoir »: one line per rubric at most, each a sentence of PHRASES.md § 3."""
        lines = []
        if self.offpeak and self.offpeak.ranges_on(dt_util.now(self.tz).date()):
            labels = [x for r in self.offpeak.ranges_on(dt_util.now(self.tz).date())[:2] for x in r.label()]
            values = dict(zip(("h1", "h2", "h3", "h4"), labels))
            if self.offpeak.weekend_all:
                values["avec"] = (" en semaine, toute la journée le week-end et les jours fériés",)
            lines.append({"rubrique": "geste", "id": "hc_plages", "texte": phrases.know("hc_plages", values)})
        behind = (panels or {}).get("en_retrait") or []
        if panels and panels.get("onduleur_muet_min"):
            minutes = panels["onduleur_muet_min"]
            duree = f"{minutes} min" if minutes < 120 else f"{round(minutes / 60)} h"
            lines.append({"rubrique": "surveiller", "id": "onduleur_muet", "texte": phrases.know("onduleur_muet", {"duree": duree})})
        elif behind:
            lines.append({"rubrique": "surveiller", "id": "panneau_retrait", "texte": phrases.know("panneau_retrait", {
                "nom": behind[0]["nom"], "pourcent": behind[0]["pourcent_de_moins"]})})
        elif rise is not None and price is not None:
            extra = baseline.yearly_euros(rise.watts - rise.reference, price)
            lines.append({"rubrique": "surveiller", "id": "veille_hausse", "texte": phrases.know("veille_hausse", {
                "logement": "la maison", "mois": phrases.month_name(rise.since.month), "euros": phrases.euros(extra)})})
        elif unusual is not None and unusual.more:
            per_kwh = yesterday.energy_eur / yesterday.bought_kwh if yesterday.energy_eur is not None and yesterday.bought_kwh else None
            values = {"kwh": phrases.number(unusual.used_kwh, 0), "ecart": phrases.number(unusual.gap_kwh, 0)}
            if per_kwh is not None:
                values["euros"] = phrases.euros(unusual.gap_kwh * per_kwh)
            key = "jour_plus_froid" if unusual.with_cold else "jour_plus"
            lines.append({"rubrique": "surveiller", "id": key, "texte": phrases.know(key, values)})
        elif to_mend:
            lines.append({"rubrique": "surveiller", "id": "capteur_douteux", "texte": phrases.know("capteur_douteux", {})})
        if unusual is not None and not unusual.more:
            lines.append({"rubrique": "appris", "id": "jour_moins",
                          "texte": phrases.know("jour_moins", {"ecart": phrases.number(unusual.gap_kwh, 0)})})
        elif yesterday.sun_kept is not None:
            lines.append({"rubrique": "appris", "id": "soleil_garde",
                          "texte": phrases.know("soleil_garde", {"pourcent": round(yesterday.sun_kept * 100)})})
        for line in lines:
            line["titre"] = phrases.KNOW_TITLES[line["rubrique"]]
        return lines

    def _active_register(self, now: datetime) -> sources.Meter | None:
        """The import meter counting now, when the page has a register per period with its own price (issue 18).

        A Linky moves one register at a time: the one whose state changed last, within the hour, is the one counting.
        """
        if not self.page or not self.contract or not self.contract.meter_prices:
            return None
        best, best_at = None, now - timedelta(hours=1)
        for meter in self.page.imports:
            if meter.stat not in self.contract.meter_prices:
                continue
            state = self.hass.states.get(meter.stat)
            if state is not None and state.last_changed > best_at:
                best, best_at = meter, state.last_changed
        return best

    def _price_of(self, period: str, at: datetime) -> float | None:
        return tariff.price_at(self.contract, self.table, at, self.tz, None if period == "base" else period)

    # --- live (every change, at most every 10 s, and every minute) ----------------------------------------------

    def _follow_live(self) -> None:
        entities = set()
        for meter in self.page.meters:
            entities |= set(meter.power.entities)
        entities |= {e for e in (self.extras.get("period"), self.extras.get("tempo_today"), self.extras.get("tempo_tomorrow"),
                                 self.extras.get("inverter"), self.extras.get("battery_soc")) if e}
        heater = self.heater.settings
        entities |= {e for e in (heater.get("prise"), heater.get("sonde")) if e}
        if self._live_unsub:
            self._live_unsub()
        self._live_unsub = async_track_state_change_event(self.hass, sorted(entities), self._state_changed) if entities else None

    @callback
    def _state_changed(self, event: Event) -> None:
        if self._live_pending is None:
            self._live_pending = async_call_later(self.hass, LIVE_MIN_S, self._live_due)

    @callback
    def _live_due(self, _now) -> None:
        self._live_pending = None
        self._update_live()

    def _reading(self, entity_id: str | None) -> live.Reading | None:
        state = self.hass.states.get(entity_id) if entity_id else None
        if state is None:
            return None
        return live.Reading(entity_id, state.state, state.attributes.get("unit_of_measurement"), state.last_changed, state.last_reported)

    def _candidate(self, meters: list[sources.Meter], name: str, sign_of) -> live.Candidate | None:
        parts = []
        for meter in meters:
            for entity, sign in sign_of(meter):
                reading = self._reading(entity)
                if reading is None:
                    return None
                parts.append((reading, sign))
        if not parts:
            return None
        readings = [self.home.readings.get(m.stat) for m in meters] if self.home else []
        local = [self.locality.get(r.entity_id) for r, _ in parts]
        return live.Candidate(name, parts, local=all(local) if all(v is not None for v in local) else None,
                              late=any(r is not None and r.lag for r in readings))

    def _battery_soc(self) -> str | None:
        """The battery's charge sensor: the household's choice, else the one found by the battery's device."""
        if not self.page or not (self.page.batteries_in or self.page.batteries_out):
            return None
        if self.settings.get("battery_soc"):
            return self.settings["battery_soc"]
        meters = [*self.page.batteries_in, *self.page.batteries_out]
        own = [e for m in meters for e in (*m.power.entities, *([] if m.external else [m.stat]))]
        return reader.battery_soc(self.hass, own)

    def _battery_power(self) -> live.Candidate | None:
        """What the battery gives the home now (W, positive) or takes (negative), as the Energy page reads it (Home
        Assistant's convention for a battery: positive when it discharges). One power per battery, never counted twice
        for its two meters."""
        seen, meters = set(), []
        for meter in [*self.page.batteries_out, *self.page.batteries_in]:
            if meter.power.entities and meter.power not in seen:
                seen.add(meter.power)
                meters.append(meter)

        def gives(m):
            if m.power.rate:
                return [(m.power.rate, -1 if m.power.inverted else 1)]
            return [e for e in ((m.power.rate_from, 1), (m.power.rate_to, -1)) if e[0]]

        return self._candidate(meters, "Page Énergie", gives)

    def _battery_now(self, now: datetime) -> dict | None:
        """The battery for « En ce moment »: its power, its charge, and its capacity learned as it goes."""
        if not self.page or not (self.page.batteries_in or self.page.batteries_out):
            return None
        power = self._battery_power()
        verdict = live.judge("batterie", [power] if power else [], now)
        soc = self._number(self.extras.get("battery_soc"))
        soc = soc if soc is not None and 0 <= soc <= 100 else None

        def total(meters):
            values = [self._kwh(m.stat) for m in meters if not m.external]
            return sum(values) if values and None not in values else None

        if self.battery.learn(now, soc, total(self.page.batteries_in), total(self.page.batteries_out)):
            self._background(self.battery_store.async_save({"capacites_kwh": self.battery.learned}), f"{DOMAIN}_battery_saved")
        return engine_battery.now(verdict.value, soc, self.battery.capacity(self.settings.get("battery_kwh")), now)

    def _number(self, entity_id: str | None) -> float | None:
        state = self.hass.states.get(entity_id) if entity_id else None
        try:
            return float(state.state) if state is not None else None
        except (TypeError, ValueError):
            return None

    def _kwh(self, entity_id: str) -> float | None:
        """A meter's total in kWh, from its state (Wh and MWh meters too)."""
        value = self._number(entity_id)
        if value is None:
            return None
        unit = self.hass.states.get(entity_id).attributes.get("unit_of_measurement")
        return value * {"Wh": 0.001, "kWh": 1.0, "MWh": 1000.0}.get(unit or "kWh", 1.0)

    def _inverter(self) -> live.Candidate | None:
        reading = self._reading(self.extras.get("inverter"))
        if reading is None:
            return None
        return live.Candidate("Onduleurs (OpenDTU)", [(reading, 1)], local=self.locality.get(reading.entity_id))

    async def _keep_pellets(self, now: datetime) -> None:
        """Each past day's pellets from Hestia Heating (its last 30 days), kept a year and a few days."""
        if not self.used("chauffage"):
            return
        today = now.astimezone(self.tz).date()
        found = {}
        for back in range(1, 31):
            day = today - timedelta(days=back)
            if day in self.pellets:
                continue
            cost = reader.heating_cost(self.hass, day)
            if cost is not None and cost.get("granules_kg") is not None:
                found[day] = cost["granules_kg"]
        old = [d for d in self.pellets if (today - d).days > 400]
        if found or old:
            self.pellets.update(found)
            for d in old:
                del self.pellets[d]
            await self.pellet_store.async_save({d.isoformat(): kg for d, kg in sorted(self.pellets.items())})

    def _label(self) -> None:
        """« L'étiquette de votre maison » (engine/label.py): the year's figures with « Ma maison » as it is now."""
        self.data["etiquette"] = label.compute(self.data.get("annee_energie"), self.house)

    def _year_energy(self, home, now: datetime) -> dict:
        """The last twelve whole months as the label counts them (worker thread): the electricity bought, the devices the
        DPE leaves out, the gas, the pellets (a stove of the Energy page in kWh, else Hestia Heating's days). A part not
        known over the year is None; its presence says that it should be."""
        local = now.astimezone(self.tz)
        end = datetime(local.year, local.month, 1, tzinfo=self.tz)
        start = datetime(local.year - 1, local.month, 1, tzinfo=self.tz)
        span = (end - start).total_seconds() / 3600

        def year(series):
            if series is None:
                return None, 0.0
            t = stats.total(series, start, end)
            known = t.hours - t.unknown_hours
            return (t.kwh if known >= label.COVERED * span else None), known

        bought, known = year(home.bought)
        devices = 0.0
        for meter in self.page.devices:
            group = meter.group or hub.guess_group(meter.name or self.device_names.get(meter.stat), meter.stat)
            reading = home.readings.get(meter.stat)
            if group in label.OUTSIDE_DPE and not meter.included_in and reading is not None:
                devices += stats.total(reading.series, start, end).kwh
        gas, stove, gas_meters, stoves = 0.0, 0.0, False, False
        for reading in home.of("gas"):
            unit = self.gas_units.get(reading.meter.stat)
            kwh, _ = year(reading.series)
            is_stove = hub_view._stove(reading.meter, self)
            per = 1.0 if unit == "kWh" else (None if is_stove else label.GAS_KWH_PER_M3) if unit == "m³" else None
            value = None if kwh is None or per is None else kwh * per
            if is_stove:
                stoves = True
                stove = None if stove is None or value is None else stove + value
            else:
                gas_meters = True
                gas = None if gas is None or value is None else gas + value
        days = [d for d in self.pellets if start.date() <= d < end.date()]
        ledger = (sum(self.pellets[d] for d in days) * label.PELLETS_KWH_PER_KG
                  if len(days) >= label.COVERED * (end.date() - start.date()).days else None)
        pellets = stove if stoves and stove is not None else ledger
        return {"electricite_kwh": bought, "mois_connus": int(known // 730), "appareils_kwh": round(devices, 1),
                "gaz": gas_meters, "gaz_kwh": gas if gas_meters else 0.0, "poele": stoves,
                "granules_kwh": pellets, "chauffage_present": bool(self.data.get("cout_chauffage")),
                "du": start.date().isoformat(), "au": (end - timedelta(days=1)).date().isoformat()}

    def _read_heating_cost(self, now: datetime) -> None:
        """The heating's cost as Hestia Heating counts it (1.0.1b1, « un seul coût » : shown as it is, never counted a
        second time here): today so far, yesterday, and the month from the 1st. Read from its memory, every 10 minutes
        (it counts today's every 10 minutes). None without Hestia Heating 1.1 or later."""
        self._heating_cost_at = now
        self.data["cout_chauffage"] = heating_month_cost(self.hass, now.astimezone(self.tz).date()) if self.used("chauffage") else None

    @property
    def bill_day(self) -> int:
        """The day the electricity's bill month starts (issue 49): the household's, else the virtual battery's, else the 1st."""
        try:
            return min(28, max(1, int(self.settings.get("jour_facture") or self.settings.get("vbat_jour") or 1)))
        except (TypeError, ValueError):
            return 1

    @callback
    def _update_live(self) -> None:
        if not self.page or not self.data.get("pret"):
            return
        now = dt_util.utcnow()

        def imports(m):
            if m.power.rate:
                return [(m.power.rate, -1 if m.power.inverted else 1)]
            return [(m.power.rate_from, 1)] if m.power.rate_from else []

        def exports(m):
            if m.power.rate:
                return [(m.power.rate, 1 if m.power.inverted else -1)]
            return [(m.power.rate_to, 1)] if m.power.rate_to else []

        grid = self._candidate(self.page.imports, "Page Énergie", imports)
        sent = self._candidate(self.page.exports, "Page Énergie", exports)
        sun = [c for c in (self._candidate(self.page.solar, "Page Énergie", lambda m: [(m.power.rate, 1)] if m.power.rate else []),
                           self._inverter()) if c is not None]
        verdicts = {"achat": live.judge("achat", [grid] if grid else [], now),
                    "revente": live.judge("revente", [sent] if sent else [], now),
                    "soleil": live.judge("soleil", sun, now)}
        bought = _positive(verdicts["achat"].value)
        exported = _positive(verdicts["revente"].value)
        produced = _positive(verdicts["soleil"].value)
        period = self._period(now)
        change = tariff.next_change(self.offpeak, now, self.tz) if self.offpeak else None
        running = []
        for meter in self.page.devices:
            reading = self._reading(meter.power.rate)
            watts = reading.watts if reading else None
            if watts is not None and watts >= 50:
                kind = advice.kind_of_meter(meter)
                name = meter.name or meter.stat
                # On since: its whole hours in the statistics, plus the hour under way (it runs now).
                hours = self.run_hours.get(name, 0) + now.astimezone(self.tz).minute / 60
                running.append(advice.Running(name, kind, watts, hours))
        water = self.page.water[0] if self.page.water else None
        flow_reading = self._reading(water.power.rate) if water else None
        if flow_reading is not None:
            try:
                self.flow.update(float(flow_reading.state), now)
            except ValueError:
                pass
        kva = self.contract.kva if self.contract else None
        # The household's own limit for a kind (towel rail: 24 h), else the device's learned one (5.2).
        watched = {r.name: self.settings["watched"].get(r.kind) or self.run_limits.get(r.name) for r in running
                   if self.settings["watched"].get(r.kind) or self.run_limits.get(r.name)}
        tempo = self._tempo(now)
        driven = self.heater.found() and self.heater.mode != engine_heater.SIMULATION
        # Driven by Hestia, the water heater on the grid is its own plan, not a habit to change: the banner leaves it out.
        advised = [r for r in running if r.kind != "chauffe_eau"] if driven else running
        situation = advice.Situation(
            now=now, tz=self.tz, period=period, next_change=change,
            offpeak_end=change[0] if change and period == "hc" else None,
            bought_w=bought, sent_w=exported, sun_w=produced, subscribed_w=kva * 1000 if kva else None, running=advised,
            export_price=self.contract.export_price if self.contract else None,
            offpeak_price=self._price_of("hc", now) if self.contract and self.contract.option == tariff.HPHC else None,
            water_leak_min=self.flow.minutes(now), water_litres_per_day=self.flow.litres_per_day if self.flow.since else None,
            watched=watched, heater_gain=None if driven else habits.heater_gain(self.data.get("usage")),
            **tempo["advice"])
        banner = self.steady.update(advice.choose(situation), now)
        self._alert(banner)
        price = None
        if self.contract:
            # The register counting now says the price of the moment: its season, a peak day (issue 18).
            active = self._active_register(now)
            price = self.contract.meter_prices.get(active.stat) if active is not None else None
        if self.contract and price is None:
            price = tariff.price_at(self.contract, self.table, now, self.tz, None if period in (None, "base") else period,
                                    tempo["couleur"])
        heat_now = heating.now(reader.thermostats(self.hass) if self.used("vt") else [])
        battery = self._battery_now(now)
        # What the battery takes is not the home's, what it gives is (HACF, 26 Nov. 2026: its charge counted in « Maison »).
        stored = 0.0 if not battery else (battery["decharge_w"] or 0) - (battery["charge_w"] or 0)
        self.data["direct"] = {
            "achat_w": bought, "revente_w": exported, "soleil_w": produced,
            "maison_w": None if bought is None else max(0.0, bought + (produced or 0.0) - (exported or 0.0) + stored),
            "batterie": battery,
            "periode": period, "prochain_changement": None if not change else {"a": change[0].isoformat(), "periode": change[1]},
            "prix": price, "couleur": tempo["couleur"], "couleur_demain": tempo["couleur_demain"],
            "en_marche": [{"nom": r.name, "type": r.kind, "w": round(r.watts)} for r in running],
            "fuite": {"minutes": self.flow.minutes(now), "debit": self.flow.rate},
            "chauffage": None if heat_now is None else heat_now.as_dict(price),
            "bandeau": banner, "sources": {k: _verdict(v) for k, v in verdicts.items()}, "a": now.isoformat(),
        }
        if now - getattr(self, "_heating_cost_at", now - timedelta(hours=1)) >= timedelta(minutes=10):
            self._read_heating_cost(now)
        try:
            self.data["chauffe_eau"] = self.heater.update(now)
        except Exception:  # noqa: BLE001 - the water heater's trouble never stops the rest of the brick
            _LOGGER.exception("Hestia Énergie : plan du chauffe-eau non refait")
        self._notify()

    def _tempo(self, now: datetime) -> dict:
        """The Tempo colours read now, and what the banner needs of them. The red days' advice speaks only to a Tempo
        contract: a colour read in the home of another contract says nothing."""
        def colour(key: str) -> str | None:
            entity = self.extras.get(key)
            return reader.colour_of(getattr(self.hass.states.get(entity), "state", None)) if entity else None

        today, tomorrow = colour("tempo_today"), colour("tempo_tomorrow")
        out = {"couleur": today, "couleur_demain": tomorrow, "advice": {}}
        if self.contract is None or self.contract.option != tariff.TEMPO:
            return out
        red_hp = tariff.price_at(self.contract, self.table, now, self.tz, tariff.HP, "rouge")
        red_hc = tariff.price_at(self.contract, self.table, now, self.tz, tariff.HC, "rouge")
        # What can wait for the night: the machines and the water heater of the Energy page.
        names = [(self._name_of(m), m) for m in (self.page.devices if self.page else [])]
        out["advice"] = {"colour_now": today, "colour_next": tomorrow,
                         "red_factor": red_hp / red_hc if red_hp and red_hc else None,
                         "shiftable": [n for n, m in names if advice.kind_of_meter(m, n) in ("machine", "chauffe_eau")]}
        return out

    def _name_of(self, meter) -> str:
        """A device as the household calls it: its name in the Energy page, else its sensor's."""
        return meter.name or self.device_names.get(meter.stat) or meter.stat

    def _period(self, now: datetime) -> str | None:
        """The period from the meter (TIC) first, then the register counting now, then the learned hours (3.1 arbiter)."""
        state = self.hass.states.get(self.extras["period"]) if self.extras.get("period") else None
        if state is not None and (period := reader.period_of(state.state)):
            return period
        active = self._active_register(now)
        if active is not None and active.period:
            return active.period
        if self.contract and self.contract.option == tariff.BASE:
            return "base"
        if self.offpeak is not None:
            return "hc" if self.offpeak.contains(now, self.tz) else "hp"
        return None


def _merge(old: dict, fresh: dict, start: datetime) -> dict:
    return {sid: merge_rows(old.get(sid), fresh.get(sid), start) for sid in set(old) | set(fresh)}


def _learn_offpeak(imports: list, tz) -> tariff.OffPeak | None:
    """The off-peak hours shown by the peak and off-peak registers, each period's registers as one (issue 18)."""
    peak = _together([r.series for r in imports if r.meter.period == "hp"])
    offpeak = _together([r.series for r in imports if r.meter.period == "hc"])
    return tariff.learn_offpeak(peak, offpeak, tz) if peak and offpeak else None


def _together(series: list[stats.Series]) -> stats.Series | None:
    """Several registers of one period as one meter (one register stays itself)."""
    if not series:
        return None
    return series[0] if len(series) == 1 else stats.merge(*series)


def _recent_kwh(series: stats.Series | None, start: datetime, end: datetime) -> float:
    """The energy a meter counted between two instants (0 when not known)."""
    if series is None:
        return 0.0
    return sum(h.kwh for h in series.between(start, end) if h.kwh is not None)


def _number(state) -> float | None:
    try:
        return float(state.state) if state is not None else None
    except (TypeError, ValueError):
        return None


def _positive(value: float | None) -> float | None:
    return None if value is None else max(0.0, value)


def _with_devices(found: list[dict], devices: list[dict]) -> list[dict]:
    """The water heater and the machines (maquette D) among the other advices, the most euros first, as
    daily.advices ranks them: the unusual day (news) stays first."""
    news = [a for a in found if a["id"] == "jour_inhabituel"]
    rest = [a for a in found if a["id"] != "jour_inhabituel"] + devices
    return news + sorted(rest, key=lambda a: -(a.get("euros_an") or 0))


def _level(level: sources.Level | None) -> dict:
    if level is None:
        return {}
    return {"facture": level.bill, "direct": level.live, "appareils": level.devices, "soleil": level.sun,
            "heure_par_heure": level.hourly, "manque": list(level.missing)}


def _plain(values: dict) -> dict:
    out = {}
    for key, value in values.items():
        if isinstance(value, (datetime, date)):
            out[key] = value.isoformat()
        elif isinstance(value, list):
            out[key] = [v.isoformat() if isinstance(v, (datetime, date)) else v for v in value]
        else:
            out[key] = value
    return out


def _finding(f, now: datetime | None = None) -> dict:
    values = _plain(f.values)
    ident = "p_capteur_fige_stats" if f.id == "p_capteur_fige" and "heures" in f.values else f.id
    shown = dict(values)
    if isinstance(f.values.get("date"), date):
        d = f.values["date"]
        shown["date"] = f"{d.day} {phrases.month_name(d.month)} {d.year}"
    for key in ("valeur", "facteur", "page", "enedis"):
        if isinstance(f.values.get(key), (int, float)):
            shown[key] = phrases.number(f.values[key], 0 if abs(f.values[key]) >= (10 if key in ("page", "enedis") else 100) else 1)
    mend = f.id in phrases.TO_MEND
    if f.id == "p_capteur_fige" and isinstance(f.values.get("debut"), datetime) and now is not None:
        # A sensor frozen long ago and moving again is history, not something to mend now.
        mend = now - f.values["debut"] < timedelta(days=7)
    return {"id": f.id, "stat": f.stat, "valeurs": values, "texte": phrases.panel(ident, shown),
            # the same, without the meter's name, in the hub's card of that source or device (H6)
            "court": phrases.short(ident, shown), "niveau": "regler" if mend else "info"}


def _hours(home, day: date) -> list[dict]:
    """Each hour of a local day: bought, sun and sent (kWh), None where unknown."""
    start, end = tariff.day_bounds(day, home.tz)
    out = [{"h": h, "achat": None, "soleil": None, "revente": None} for h in range(24)]
    for key, series in (("achat", home.bought), ("soleil", home.sun), ("revente", home.sent)):
        for hour in series.between(start, end) if series else []:
            if hour.kwh is not None:
                out[hour.start.astimezone(home.tz).hour][key] = round(hour.kwh, 3)
    return out


def _baseloads(home, day: date, days: int = 30) -> list[dict]:
    standby = baseline.standby(home)
    if standby is None:
        return []
    out = []
    for k in range(days - 1, -1, -1):
        b = baseline.baseload(standby, home.tz, day - timedelta(days=k))
        if b is not None:
            out.append({"jour": b.end.isoformat(), "w": b.watts})
    return out


def _water(home, now: datetime, price_m3: float | None = None) -> dict | None:
    reading = next(iter(home.of("water")), None)
    if reading is None:
        return None
    local = now.astimezone(home.tz)
    start, _ = tariff.day_bounds(local.date(), home.tz)
    month = datetime(local.year, local.month, 1, tzinfo=home.tz)
    day_l, month_l = stats.total(reading.series, start, now).kwh, stats.total(reading.series, month, now).kwh
    price = price_m3 if price_m3 is not None else reading.meter.price.number
    return {"jour_l": round(day_l), "mois_l": round(month_l), "mois_euros": None if price is None else round(month_l / 1000 * price, 2),
            "prix_m3": price, **cards.water_days(reading.series, home.tz, now, price)}


def _verdict(v: live.Verdict) -> dict:
    return {"retenu": None if v.chosen is None else v.chosen.name, "valeur": v.value,
            "ecartes": [{"source": c.name, "raison": why, "valeurs": _plain(values)} for c, why, values in v.set_aside]}


def _friendly(hass, entity_id: str) -> str:
    """An entity's own name (« Sud CH1 Power » → the name the household gave), never its id when a name exists."""
    state = hass.states.get(entity_id)
    return (state.attributes.get("friendly_name") if state else None) or entity_id.split(".", 1)[-1]


def _device_name(name: str) -> str:
    """« Salon prise TV Énergie » → « Salon prise TV »: the device, without the meter's word."""
    text = re.sub(r"[\s_-]*(énergie|energie|energy|consommation|conso|total)$", "", name.strip(), flags=re.I).replace("_", " ")
    return (text[:1].upper() + text[1:]) if text else name


def _hourly(imports, now: datetime) -> bool:
    """At least a week of whole hours among the last four weeks (HA Linky: its last seven days come by the half-hour)."""
    days = set()
    for reading in imports:
        for hour in reading.series.hours:
            if hour.hours == 1 and hour.kwh is not None and now - hour.start <= timedelta(days=28):
                days.add(hour.start.date())
    return len(days) >= 7
