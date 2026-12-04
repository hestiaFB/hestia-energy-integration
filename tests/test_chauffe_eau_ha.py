"""The water heater driven by Hestia Energy in a real Home Assistant core, on an invented home (no real reading of any
house): two meters (peak, off-peak), panels, a 2,4 kW water heater on a plug, six weeks of statistics. Skipped
without Home Assistant."""
from __future__ import annotations

from datetime import datetime, timedelta
import math
from pathlib import Path
import sys
import tempfile
import time
import unittest
from unittest.mock import AsyncMock, patch
from zoneinfo import ZoneInfo

try:
    from homeassistant import loader
    from homeassistant.config_entries import ConfigEntries, ConfigEntry
    from homeassistant.core import HomeAssistant
    from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er, frame, issue_registry as ir
    from homeassistant.util import dt as dt_util
except ImportError:
    raise unittest.SkipTest("Home Assistant is not installed")

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from custom_components.hestia_energy import reader  # noqa: E402
from custom_components.hestia_energy.const import API_KEY, DOMAIN  # noqa: E402

PARIS = ZoneInfo("Europe/Paris")
PREFS = {"energy_sources": [
    {"type": "grid", "name": "Heures pleines", "stat_energy_from": "sensor.maison_hp", "number_energy_price": 0.27,
     "power_config": {"stat_rate": "sensor.maison_reseau_w"}},
    {"type": "grid", "name": "Heures creuses", "stat_energy_from": "sensor.maison_hc", "number_energy_price": 0.2068},
    {"type": "grid", "name": "Revente", "stat_energy_to": "sensor.maison_revente", "number_energy_price_export": 0.04},
    {"type": "solar", "stat_energy_from": "sensor.panneaux_kwh", "stat_rate": "sensor.panneaux_w"}],
    "device_consumption": [{"stat_consumption": "sensor.chauffe_eau_kwh", "name": "Chauffe-eau", "stat_rate": "sensor.chauffe_eau_w"}]}


def invented_year(now: datetime) -> dict[str, list[dict]]:
    """Six weeks of an invented home: 0,5 kW all day, the water heater 2 hours each night (23 h - 1 h, 2,4 kW), panels
    of 3 kW peak one day in two."""
    start = (now - timedelta(days=42)).replace(minute=0, second=0, microsecond=0)
    sums = {k: 0.0 for k in ("sensor.maison_hp", "sensor.maison_hc", "sensor.maison_revente", "sensor.panneaux_kwh", "sensor.chauffe_eau_kwh")}
    rows: dict[str, list[dict]] = {k: [] for k in sums}
    hour = start
    while hour < now.replace(minute=0, second=0, microsecond=0):
        local = hour.astimezone(PARIS)
        t = local.hour + 0.5
        sun = 3.0 * math.sin(math.pi * (t - 8.5) / 8.5) ** 1.6 if 8.5 < t < 17 and local.toordinal() % 2 else 0.0
        heater = 2.4 if local.hour in (23, 0) else 0.0
        used = 0.5 + heater
        own = min(sun, used)
        bought, sent = used - own, sun - own
        offpeak = local.hour >= 22 or local.hour < 6
        sums["sensor.maison_hc" if offpeak else "sensor.maison_hp"] += bought
        sums["sensor.maison_revente"] += sent
        sums["sensor.panneaux_kwh"] += sun
        sums["sensor.chauffe_eau_kwh"] += heater
        for k, v in sums.items():
            rows[k].append({"start": hour, "sum": v, "state": v, "mean": None, "min": None, "max": None})
        hour += timedelta(hours=1)
    return rows


class InventedHome(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.directory = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        config = Path(self.directory.name)
        (config / "custom_components").mkdir()
        (config / "custom_components" / DOMAIN).symlink_to(ROOT / "custom_components" / DOMAIN)
        hass = HomeAssistant(str(config))
        await hass.config.async_set_time_zone("Europe/Paris")
        frame.async_setup(hass)
        loader.async_setup(hass)
        hass.config_entries = ConfigEntries(hass, {})
        await hass.config_entries.async_initialize()
        await ar.async_load(hass)
        dr.async_setup(hass)
        await dr.async_load(hass)
        await er.async_load(hass)
        await ir.async_load(hass)
        self.hass = hass
        self.rows = invented_year(dt_util.utcnow())
        for entity, value in (("sensor.maison_reseau_w", 600), ("sensor.panneaux_w", 0), ("sensor.chauffe_eau_w", 0)):
            hass.states.async_set(entity, str(value), {"unit_of_measurement": "W", "device_class": "power"})
        hass.states.async_set("switch.prise_chauffe_eau", "off")
        # The plug's own services: Hestia Energy must never call them.
        self.commands = []
        for service in ("turn_on", "turn_off", "toggle"):
            hass.services.async_register("switch", service, lambda call: self.commands.append(call))
        self.patches = [patch.object(reader, name, side) for name, side in (
            ("energy_prefs", self._prefs), ("metadata", self._metadata), ("hourly", self._hourly),
            ("listen_prefs", self._listen), ("is_local", self._local))]
        for p in self.patches:
            p.start()

    async def asyncTearDown(self):
        for p in self.patches:
            p.stop()
        await self.hass.async_stop()
        self.directory.cleanup()

    async def _prefs(self, hass):
        return PREFS

    async def _metadata(self, hass, ids):
        return {i: {"statistic_id": i, "unit_of_measurement": "kWh", "has_sum": True} for i in ids if i in self.rows}

    async def _hourly(self, hass, ids, start, end=None):
        return {i: [r for r in v if r["start"] >= start] for i, v in self.rows.items() if i in ids}

    async def _listen(self, hass, callback):
        return lambda: None

    async def _local(self, hass, entity_id):
        return True

    async def setup(self, settings: dict | None = None):
        from custom_components.hestia_energy import async_setup
        await async_setup(self.hass, {})
        entry = ConfigEntry(domain=DOMAIN, title="Maison inventée", data={}, options={}, unique_id="hestia_energy_home", version=1,
                            minor_version=1, source="user", discovery_keys={}, subentries_data=None)
        self.hass.config_entries._entries[entry.entry_id] = entry
        from homeassistant.helpers.storage import Store
        await Store(self.hass, 1, f"{DOMAIN}.settings").async_save({"offpeak": "22:00-06:00", "option": "hphc", "kva": 6,
                                                                     **(settings or {})})
        with patch("homeassistant.setup.async_process_deps_reqs", return_value=None):
            await self.hass.config_entries.async_setup(entry.entry_id)
        await self.hass.async_block_till_done()
        self.assertTrue(hasattr(entry, "runtime_data"), f"{entry.state} {entry.reason}")
        coordinator = entry.runtime_data
        await coordinator.async_refresh(full=True)
        await self.hass.async_block_till_done()
        return entry, coordinator

    async def test_its_entities_start_in_simulation(self):
        _, c = await self.setup()
        self.assertIsNotNone(self.hass.states.get("binary_sensor.hestia_energy_chauffe_eau"))
        self.assertEqual(self.hass.states.get("select.hestia_energy_chauffe_eau_mode").state, "simulation")
        self.assertIsNotNone(self.hass.states.get("button.hestia_energy_chauffe_eau_boost"))
        reserve = self.hass.states.get("sensor.hestia_energy_chauffe_eau_reserve")
        self.assertNotIn(reserve.state, ("unknown", "unavailable"))
        found = c.data["chauffe_eau"]
        self.assertTrue(found["simulation"])
        self.assertTrue(found["phrase"])
        self.assertAlmostEqual(found["puissance_kw"], 2.4, places=1)
        self.assertAlmostEqual(found["besoin_kwh"], 4.8, places=1)
        self.assertTrue(found["courbe"])
        attributes = self.hass.states.get("binary_sensor.hestia_energy_chauffe_eau").attributes
        self.assertTrue(attributes["simulation"])

    async def test_nothing_is_ever_commanded(self):
        _, c = await self.setup({"chauffe_eau": {"prise": "switch.prise_chauffe_eau"}})
        await self.hass.services.async_call("button", "press", {"entity_id": "button.hestia_energy_chauffe_eau_boost"}, blocking=True)
        await self.hass.services.async_call("select", "select_option", {"entity_id": "select.hestia_energy_chauffe_eau_mode",
                                                                        "option": "automatique"}, blocking=True)
        await self.hass.async_block_till_done()
        c._update_live()
        await self.hass.async_block_till_done()
        self.assertEqual(self.commands, [])
        self.assertEqual(c.heater.mode, "automatique")
        self.assertEqual(c.settings["chauffe_eau"]["prise"], "switch.prise_chauffe_eau")
        self.assertEqual(self.hass.states.get("binary_sensor.hestia_energy_chauffe_eau").state, "on")
        self.assertEqual(c.data["chauffe_eau"]["raison"], "boost")

    async def test_the_interface_gives_the_plan(self):
        _, c = await self.setup()
        found = self.hass.data[API_KEY].water_heater()
        self.assertIn(found["heating"], (True, False))
        self.assertEqual(found["mode"], "simulation")
        self.assertIsInstance(found["plan"], list)

    async def test_the_diagnostics_give_no_reading_and_no_price(self):
        from custom_components.hestia_energy.diagnostics import async_get_config_entry_diagnostics
        import json
        entry, _ = await self.setup({"price_hp": 0.27, "notify_service": "notify.telephone"})
        found = await async_get_config_entry_diagnostics(self.hass, entry)
        self.assertEqual(found["reglages"]["price_hp"], "**REDACTED**")
        self.assertEqual(found["reglages"]["notify_service"], "**REDACTED**")
        self.assertIn("sensor.maison_hp", found["statistiques"])
        self.assertGreater(found["statistiques"]["sensor.maison_hp"]["heures"], 24 * 40)
        self.assertTrue(found["pret"])
        text = json.dumps(found, default=str)
        self.assertNotIn("0.27", text)
        self.assertNotIn("telephone", text)

    async def test_a_minute_is_quick(self):
        _, c = await self.setup()
        c.heater.replan()
        began = time.perf_counter()
        c._update_live()
        self.assertLess(time.perf_counter() - began, 0.05)

    async def test_the_advice_to_program_it_goes_once_driven(self):
        _, c = await self.setup({"chauffe_eau": {"mode": "automatique"}})
        self.assertFalse(any(p["id"] == "chauffe_eau_heures" for p in c.data.get("pistes") or []))

    async def test_in_simulation_the_household_tank_is_followed_from_the_heater(self):
        """Frank, 26 Nov. 2026: « hier soir plus d'eau chaude ». In Simulation the reserve shown is his own tank, full
        when the heater stops by itself in the off-peak hours, emptied by the day's draws; the plan's is apart."""
        _, c = await self.setup()
        h, tz = c.heater, c.tz
        night = datetime(2026, 11, 26, 23, 0, tzinfo=tz)
        h.real.kwh, h.real.at = 2.0, night
        h._follow_real(night, tz, 2400.0, 4.8, [(7 * 60, 60), (20 * 60, 60)], 10.0, None)
        for minute in range(1, 8):
            h._follow_real(night + timedelta(minutes=minute), tz, 0.0, 4.8, [(7 * 60, 60), (20 * 60, 60)], 10.0, None)
        self.assertGreater(h.real.kwh, 9.9)
        self.assertIsNotNone(h.real.full_at)
        # Stopped by the end of the off-peak hours (its contactor), not full.
        h.real.kwh, h.real.full_at = 4.0, None
        six = datetime(2026, 11, 27, 5, 55, tzinfo=tz)
        h.real.at = six
        h._follow_real(six, tz, 2400.0, 4.8, [(7 * 60, 60)], 10.0, None)
        for minute in range(6, 14):
            h._follow_real(six + timedelta(minutes=minute), tz, 0.0, 4.8, [(7 * 60, 60)], 10.0, None)
        self.assertLess(h.real.kwh, 10.0)
        self.assertIsNone(h.real.full_at)
        c._update_live()
        self.assertIn("reserve_reelle", c.data["chauffe_eau"])

    async def test_once_driven_there_is_no_second_tank(self):
        _, c = await self.setup({"chauffe_eau": {"mode": "automatique"}})
        self.assertIsNone(c.data["chauffe_eau"]["reserve_reelle"])

    async def test_the_forced_heating_starts_and_stops_from_the_panel(self):
        from custom_components.hestia_energy import websocket
        _, c = await self.setup({"chauffe_eau": {"prise": "switch.prise_chauffe_eau"}})

        class Connection:
            def __init__(self):
                self.results = []

            def send_result(self, _id, result):
                self.results.append(result)

            def send_error(self, _id, code, text):
                self.results.append({"erreur": code})
        handler = websocket.ws_heater_force.__wrapped__ if hasattr(websocket.ws_heater_force, "__wrapped__") else websocket.ws_heater_force
        conn = Connection()
        handler(self.hass, conn, {"id": 1, "type": "hestia_energy/chauffe_eau_force", "arret": False})
        self.assertIsNotNone(conn.results[-1]["force_jusqu_a"])
        self.assertEqual(c.data["chauffe_eau"]["raison"], "boost")
        handler(self.hass, conn, {"id": 2, "type": "hestia_energy/chauffe_eau_force", "arret": True})
        self.assertIsNone(conn.results[-1]["force_jusqu_a"])
        self.assertNotEqual(c.data["chauffe_eau"]["raison"], "boost")
        self.assertEqual(self.commands, [])

    async def test_the_forced_heating_is_counted_apart(self):
        """Frank, 26 Nov. 2026: a forced heating at peak price made « Ce que le plan a coûté » dearer than the off-peak
        hours. It is the household's choice: counted apart, never in the plan nor in its off-peak comparison."""
        _, c = await self.setup({"chauffe_eau": {"mode": "automatique"}})
        h = c.heater
        now = datetime(2026, 11, 26, 20, 0, tzinfo=c.tz)
        h.boost(now)
        h._ledger_at = now
        h._ledger(now + timedelta(minutes=15), 2400.0, 2400.0, {"prix": 0.27})
        day = h.ledger["2026-11-26"]
        self.assertAlmostEqual(day["force_kwh"], 0.6, places=3)
        self.assertAlmostEqual(day["force_eur"], 0.162, places=3)
        self.assertEqual(day["hestia_kwh"], 0.0)
        self.assertEqual(day["hc_eur"], 0.0)
        h.stop_boost()
        h._ledger(now + timedelta(minutes=30), 2400.0, 2400.0, {"prix": 0.27})
        self.assertAlmostEqual(h.ledger["2026-11-26"]["hestia_kwh"], 0.6, places=3)

    async def test_the_plan_is_counted_on_the_heaters_meter(self):
        """Frank, 29 Nov. 2026: the card's bilan read more than the heater took. Driven by Hestia, the plan is counted on
        the heater's own meter, not on its power set: a tank whose thermostat has cut heats nothing."""
        from types import SimpleNamespace
        _, c = await self.setup({"chauffe_eau": {"mode": "automatique", "prise": "switch.prise_chauffe_eau"}})
        h = c.heater
        watts = {"w": 0.0}
        h.meter = lambda: SimpleNamespace(power=SimpleNamespace(rate="sensor.chauffe_eau_w"))
        c._reading = lambda _rate: SimpleNamespace(watts=watts["w"])
        h.on, h.tank.kwh = True, 1.0
        now = datetime(2026, 11, 28, 12, 0, tzinfo=c.tz)
        h._ledger_at = now
        h.update(now + timedelta(minutes=5))
        self.assertEqual(h.ledger.get("2026-11-28", {}).get("hestia_kwh", 0.0), 0.0)
        watts["w"] = 1800.0
        h.on = True
        h.update(now + timedelta(minutes=10))
        self.assertAlmostEqual(h.ledger["2026-11-28"]["hestia_kwh"], 0.15, places=3)

    async def test_a_run_in_the_sun_is_not_kept_on_once_the_clouds_come(self):
        """Frank, 29 Nov. 2026: begun in the sun at 10 h 49, the heater went on until the tank was full at 13 h 53, at
        peak price at the end. Only a plug just switched on is kept on a few minutes more."""
        _, c = await self.setup({"chauffe_eau": {"mode": "automatique", "prise": "switch.prise_chauffe_eau"}})
        h = c.heater
        now = datetime(2026, 11, 28, 12, 0, tzinfo=c.tz)
        h.on, h._changed_at = True, now - timedelta(minutes=5)
        self.assertTrue(h._keep_on(now, True, False))
        h._changed_at = now - timedelta(hours=1)
        self.assertFalse(h._keep_on(now, True, False))
        self.assertFalse(h._keep_on(now - timedelta(minutes=55), False, False))   # full: nothing to keep
        h.on = False
        self.assertFalse(h._keep_on(now, True, False))

    async def test_a_full_tank_is_not_kept_on(self):
        _, c = await self.setup({"chauffe_eau": {"mode": "automatique", "prise": "switch.prise_chauffe_eau"}})
        h = c.heater
        h.on = True
        h.tank.kwh = 1000.0     # above any capacity: full
        h.replan()
        c._update_live()
        self.assertNotEqual(c.data["chauffe_eau"]["raison"], "eau_chaude_d_abord")
        self.assertFalse(h.plan.on[0] and h.plan.energy[0] <= 0.01)

    async def test_learning_heats_off_peak_and_says_what_is_left(self):
        _, c = await self.setup({"chauffe_eau": {"mode": "apprentissage", "prise": "switch.prise_chauffe_eau"}})
        found = c.data["chauffe_eau"]
        self.assertFalse(found["simulation"])
        learning = found["apprentissage"]
        self.assertFalse(learning["plein_vu"])
        self.assertFalse(learning["pret"])
        self.assertIn("ballon plein", learning["phrase"])
        self.assertEqual(found["phrase"], learning["phrase"])
        c.heater.tank.full_at = dt_util.utcnow()
        c._update_live()
        self.assertTrue(c.data["chauffe_eau"]["apprentissage"]["pret"])
        self.assertIn("Automatique", c.data["chauffe_eau"]["phrase"])
        self.assertEqual(self.commands, [])


    async def test_the_sun_measured_waits_then_holds_then_stops(self):
        """1.0.3b1: on at 60 % of the heater's power for 10 minutes, off once under it for 15 minutes."""
        _, c = await self.setup({"chauffe_eau": {"mode": "automatique"}})
        h = c.heater
        t0 = datetime(2026, 11, 28, 12, 0, tzinfo=c.tz)
        self.assertFalse(h._sun_measured(t0, "automatique", True, 1.8, 2.4, False))
        self.assertFalse(h._sun_measured(t0 + timedelta(minutes=9), "automatique", True, 1.8, 2.4, False))
        self.assertTrue(h._sun_measured(t0 + timedelta(minutes=10), "automatique", True, 1.7, 2.4, False))
        self.assertTrue(h._sun_on)
        # A cloud of 14 minutes: still on.
        for m in range(11, 25):
            h._sun_measured(t0 + timedelta(minutes=m), "automatique", True, 0.4, 2.4, False)
        self.assertTrue(h._sun_on)
        h._sun_measured(t0 + timedelta(minutes=25), "automatique", True, 2.0, 2.4, False)
        for m in range(26, 41):
            h._sun_measured(t0 + timedelta(minutes=m), "automatique", True, 0.4, 2.4, False)
        self.assertTrue(h._sun_on)
        h._sun_measured(t0 + timedelta(minutes=41), "automatique", True, 0.4, 2.4, False)
        self.assertFalse(h._sun_on)
        # Full, or no panels, or not driven: never.
        h._sun_on = True
        h._sun_measured(t0 + timedelta(minutes=50), "automatique", True, 2.4, 2.4, True)
        self.assertFalse(h._sun_on)
        h._sun_measured(t0 + timedelta(minutes=51), "heures_creuses", True, 2.4, 2.4, False)
        self.assertFalse(h._sun_on)

    async def test_the_last_24_hours_are_kept_for_the_card(self):
        _, c = await self.setup({"chauffe_eau": {"mode": "automatique"}})
        h = c.heater
        h.past, h._past_at = {}, None
        t0 = datetime(2026, 11, 28, 12, 0, tzinfo=c.tz)
        h.tank.kwh = 5.0
        for m in range(0, 31):
            h._remember(t0 + timedelta(minutes=m), 2400.0, 2.4, 3.0, 10.0)
        for m in range(31, 61):
            h._remember(t0 + timedelta(minutes=m), 0.0, 2.4, 0.0, 10.0)
        curve = h._past_curve(t0 + timedelta(minutes=61))
        self.assertEqual(len(curve), 48)
        sunny = [p for p in curve if p[4] == "soleil"]
        self.assertEqual(len(sunny), 1)
        # 1.1.0: the kWh heated, for the card's clock: 2.4 kW over 30 minutes.
        self.assertAlmostEqual(sunny[0][6], 1.2, places=1)
        self.assertEqual(sunny[0][1], 50)
        self.assertGreater(sunny[0][2], 2.5)
        self.assertIsNone(curve[0][1])
        # Kept within a day.
        h._remember(t0 + timedelta(days=2), 0.0, 2.4, 0.0, 10.0)
        h._remember(t0 + timedelta(days=2, minutes=1), 0.0, 2.4, 0.0, 10.0)
        self.assertLessEqual(len(h.past), 2)
        c._update_live()
        found = c.data["chauffe_eau"]
        for key in ("passe", "pleins", "soleil_maintenant", "besoin_coupures_kwh", "plein_reel_le", "mois"):
            self.assertIn(key, found)
        self.assertEqual(len(found["passe"]), 48)

    async def test_a_forced_heating_shows_even_when_the_tank_takes_nothing(self):
        # 3 Dec. 2026: « Chauffer maintenant » on a tank already full drew nothing, and the card showed no trace of it.
        _, c = await self.setup({"chauffe_eau": {"mode": "automatique"}})
        h = c.heater
        h.past, h._past_at = {}, None
        t0 = datetime(2026, 11, 28, 9, 0, tzinfo=c.tz)
        h.tank.kwh = 5.0
        h._boost_until = t0 + timedelta(hours=4)
        for m in range(0, 20):
            h._remember(t0 + timedelta(minutes=m), 0.0, 2.4, 0.0, 10.0)
        h._boost_until = None
        for m in range(20, 61):
            h._remember(t0 + timedelta(minutes=m), 0.0, 2.4, 0.0, 10.0)
        curve = h._past_curve(t0 + timedelta(minutes=61))
        forced = [p for p in curve if p[5]]
        self.assertEqual(len(forced), 1)
        self.assertIsNone(forced[0][4])   # nothing heated: no bar, but the forced heating is there
        self.assertEqual(sum(p[5] for p in curve), 1)

    async def test_the_quarter_hours_kept_before_1_1_0b2_are_read(self):
        _, c = await self.setup({"chauffe_eau": {"mode": "automatique"}})
        h = c.heater
        h.store.async_load = AsyncMock(return_value={"passe": {"2026-11-28T08:00:00+00:00": [80, 0.5, 0.0, 0.0, 0.25, 1],
                                                              "bad": [1, 2]}})
        await h.async_load()
        self.assertEqual(h.past, {"2026-11-28T08:00:00+00:00": [80, 0.5, 0.0, 0.0, 0.25, 1, 0]})

    async def test_the_reserve_counts_hot_water(self):
        """1.0.3b3: 200 L at 65 °C hold 11,6 kWh above the cold water, 7 of it as hot water."""
        _, c = await self.setup({"chauffe_eau": {"mode": "automatique", "litres": 200, "consigne": 65}})
        h = c.heater
        h.tank.kwh = 11.63 - 3.5
        h.replan()
        c._update_live()
        found = c.data["chauffe_eau"]
        self.assertAlmostEqual(found["capacite_totale_kwh"], 11.63, places=1)
        self.assertAlmostEqual(found["capacite_kwh"], 6.98, places=1)
        self.assertEqual(found["reserve"], 50)
        self.assertAlmostEqual(found["reserve_kwh"], 3.5, places=1)
        self.assertEqual(found["consigne"], 65)

if __name__ == "__main__":
    unittest.main()
