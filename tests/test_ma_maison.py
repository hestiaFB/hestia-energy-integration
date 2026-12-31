"""« Ma maison » read by Énergie (1.1.0b1, Frank on 3 Dec. 2026): the sheet is a base each brick draws from when it needs
to; Énergie keeps all its own sources and its own answers first. An invented home only."""
from __future__ import annotations

from datetime import datetime, timedelta, timezone
import sys
from types import SimpleNamespace
import unittest
from unittest.mock import AsyncMock, patch

from replay import ROOT
from engine import house, hub, stats
from engine.sources import Meter

sys.path.insert(0, str(ROOT))
try:
    from custom_components.hestia_energy import home_sheet, hub_view
    from custom_components.hestia_energy import coordinator as coordinator_mod
    from custom_components.hestia_energy.chauffe_eau import DEFAULT_NEED_KWH, WaterHeater
except ImportError:
    hub_view = None

SHEET = {"house": {"type": "maison", "annee": "2001_2012", "chauffage": "poele_granules", "appoint": ["radiateurs"],
                   "eau": "ballon", "habitants": 4, "vitrage": "double"},
         "asked": ["type"], "rooms": [], "aside": {}, "surface": 120, "surface_source": "rooms", "rooms_surface": 120,
         "volume": 300}


class WhatIsTaken(unittest.TestCase):
    def test_only_what_energie_reads(self):
        self.assertEqual(house.of_sheet(SHEET), {"chauffage": "poele_granules", "appoint": ["radiateurs"], "eau": "ballon",
                                                 "habitants": 4, "type": "maison", "annee": "2001_2012", "surface": 120})

    def test_no_sheet_is_nothing(self):
        self.assertEqual(house.of_sheet(None), {})
        self.assertEqual(house.of_sheet({"house": {}, "surface": None}), {})

    def test_no_extra_heating_is_an_answer(self):
        self.assertEqual(house.of_sheet({"house": {"appoint": []}}), {"appoint": []})
        self.assertEqual(house.stove_fuel(None, {"chauffage": "gaz", "appoint": []}), "gas")


class StoveFuel(unittest.TestCase):
    def test_energies_own_answer_comes_first(self):
        self.assertEqual(house.stove_fuel("gas", {"chauffage": "poele_granules"}), "gas")
        self.assertEqual(house.stove_fuel("pellets", {"chauffage": "gaz"}), "pellets")

    def test_the_sheet_answers_when_energie_was_not_told(self):
        self.assertEqual(house.stove_fuel(None, {"chauffage": "poele_granules"}), "pellets")
        self.assertEqual(house.stove_fuel(None, {"chauffage": "radiateurs", "appoint": ["poele"]}), "pellets")
        self.assertEqual(house.stove_fuel(None, {"chauffage": "gaz"}), "gas")

    def test_a_sheet_that_says_both_or_nothing_still_asks(self):
        self.assertIsNone(house.stove_fuel(None, {"chauffage": "gaz", "appoint": ["poele"]}))
        self.assertIsNone(house.stove_fuel(None, {"chauffage": "pac"}))
        self.assertIsNone(house.stove_fuel(None, {}))


class HotWaterAndPeople(unittest.TestCase):
    def test_hot_water(self):
        self.assertEqual(house.hot_water({"eau": "ballon"}), "electrique")
        self.assertEqual(house.hot_water({"eau": "thermodynamique"}), "electrique")
        self.assertEqual(house.hot_water({"eau": "chaudiere"}), "autre")
        self.assertIsNone(house.hot_water({}))

    def test_the_first_need_follows_the_people(self):
        self.assertIsNone(house.starting_need({}))
        self.assertEqual(house.starting_need({"habitants": 2}), 4.2)
        self.assertEqual(house.starting_need({"habitants": 5}), 9.0)
        self.assertEqual(house.starting_need({"habitants": 1}), 2.6)
        self.assertEqual(house.starting_need({"habitants": 20}), 15.0)

    def test_per_person_and_per_m2(self):
        twelve = {"kwh": 6000, "euros": 1500.0, "chauffe_eau_kwh": 1500.0}
        out = house.per_home({"habitants": 4, "surface": 120}, twelve)
        self.assertEqual(out["par_personne"], {"habitants": 4, "kwh": 1500, "euros": 375})
        self.assertEqual(out["par_m2"], {"surface": 120, "kwh": 50.0, "euros": 12.5})
        self.assertEqual(out["eau_chaude"], {"kwh": 1500, "part": 25})

    def test_nothing_said_nothing_shown(self):
        self.assertIsNone(house.per_home({}, {"kwh": 6000, "euros": None}))
        self.assertIsNone(house.per_home({"habitants": 4}, None))
        self.assertEqual(house.per_home({"habitants": 3}, {"kwh": 3000, "euros": None})["par_personne"]["euros"], None)


class HeaterOverAYear(unittest.TestCase):
    def test_the_heaters_kwh_only_over_a_year_known(self):
        start = datetime(2025, 12, 1, tzinfo=timezone.utc)
        end = datetime(2026, 12, 1, tzinfo=timezone.utc)
        hours = int((end - start).total_seconds() // 3600)
        series = stats.Series("sensor.ballon", [stats.Hour(start + timedelta(hours=k), 0.2, 1) for k in range(hours)])
        meter = Meter("device", "sensor.ballon")
        home = SimpleNamespace(readings={"sensor.ballon": SimpleNamespace(series=series)})
        self.assertAlmostEqual(hub._heater_kwh(home, meter, start, end), round(0.2 * hours, 1))
        half = stats.Series("sensor.ballon", series.hours[hours // 2:])
        home.readings["sensor.ballon"] = SimpleNamespace(series=half)
        self.assertIsNone(hub._heater_kwh(home, meter, start, end))
        self.assertIsNone(hub._heater_kwh(home, None, start, end))


@unittest.skipIf(hub_view is None, "Home Assistant is not installed")
class OnTheHub(unittest.TestCase):
    def coordinator(self, own=None, sheet=None, heater=False, devices=True):
        stove = Meter("gas", "sensor.poele_granules", "Poêle")
        page = SimpleNamespace(meters=[stove], gas=[stove], empty=False)
        return SimpleNamespace(page=page, settings={"stove_fuel": own}, house=house.of_sheet(sheet) if sheet else {},
                               level=SimpleNamespace(live=True, devices=devices), heater=SimpleNamespace(found=lambda: heater),
                               data={})

    def test_the_stove_is_not_asked_again(self):
        findings = [{"id": "p_fausse_source", "niveau": "regler", "stat": "sensor.poele_granules"}]
        self.assertEqual(hub_view.pending(self.coordinator(), findings), findings)
        self.assertEqual(hub_view.pending(self.coordinator(sheet=SHEET), findings), [])

    def test_a_gas_boiler_on_the_sheet_counts_the_stove_meter_as_gas(self):
        c = self.coordinator(sheet={"house": {"chauffage": "gaz"}})
        self.assertFalse(hub_view._stove(c.page.gas[0], c))
        self.assertTrue(hub_view._stove(c.page.gas[0], self.coordinator(sheet=SHEET)))
        # Énergie's own answer in Sources wins over the sheet.
        self.assertTrue(hub_view._stove(c.page.gas[0], self.coordinator(own="pellets", sheet={"house": {"chauffage": "gaz"}})))

    def test_an_electric_tank_not_measured_is_worth_measuring(self):
        titles = [b["titre"] for b in hub_view.better(None, self.coordinator(sheet=SHEET), [])]
        self.assertIn("Mesurer le chauffe-eau", titles)
        self.assertNotIn("Mesurer le chauffe-eau", [b["titre"] for b in hub_view.better(None, self.coordinator(sheet=SHEET, heater=True), [])])
        boiler = {"house": {"eau": "chaudiere"}}
        first = hub_view.better(None, self.coordinator(sheet=boiler, devices=False), [])
        self.assertNotIn("Mesurer le chauffe-eau", [b["titre"] for b in first])
        self.assertIn("congélateur", first[0]["texte"])


@unittest.skipIf(hub_view is None, "Home Assistant is not installed")
class WaterHeaterNeed(unittest.TestCase):
    def test_the_first_need_from_the_people(self):
        c = SimpleNamespace(house={}, settings={})
        heater = WaterHeater.__new__(WaterHeater)
        heater.c = c
        self.assertEqual(heater.default_need(), DEFAULT_NEED_KWH)
        c.house = {"habitants": 5}
        self.assertEqual(heater.default_need(), 9.0)


@unittest.skipIf(hub_view is None, "Home Assistant is not installed")
class FollowingTheSheet(unittest.IsolatedAsyncioTestCase):
    def coordinator(self):
        c = coordinator_mod.EnergyCoordinator.__new__(coordinator_mod.EnergyCoordinator)
        c.settings = {"stove_fuel": None}
        c.house = {}
        c.data = {"pret": True}
        c._listeners = []
        c.heater = SimpleNamespace(replan=lambda: setattr(c, "replanned", True))
        c.refreshed = []
        c._background = lambda coro, name: (c.refreshed.append(name), coro.close())
        c.async_refresh = AsyncMock()
        return c

    async def test_read_at_start_then_at_each_change(self):
        c = self.coordinator()
        heard = []
        with patch.object(home_sheet.socle, "async_home", AsyncMock(return_value=SHEET)), \
                patch.object(home_sheet, "async_dispatcher_connect", lambda hass, signal, target: heard.append((signal, target)) or "stop"):
            stop = await home_sheet.async_follow(None, c)
        self.assertEqual(stop, "stop")
        self.assertEqual(heard[0][0], "hestia_home_updated")
        self.assertEqual(c.house["habitants"], 4)
        self.assertEqual(c.stove_fuel(), "pellets")
        # The label follows the sheet at once: here, no year read yet.
        self.assertEqual(c.data["etiquette"]["manque"]["id"], "annee")
        # The stove's fuel changed: the reports are made again, in the background.
        self.assertEqual(c.refreshed, ["hestia_energy_home_sheet"])
        with patch.object(home_sheet.socle, "async_home", AsyncMock(return_value={**SHEET, "house": {**SHEET["house"], "habitants": 5}})):
            await heard[0][1]()
        self.assertEqual(c.house["habitants"], 5)
        self.assertEqual(c.refreshed, ["hestia_energy_home_sheet"])  # same fuel: no report again

    async def test_a_sheet_that_cannot_be_read_changes_nothing(self):
        c = self.coordinator()
        c.settings["stove_fuel"] = "gas"
        with patch.object(home_sheet.socle, "async_home", AsyncMock(side_effect=RuntimeError("stockage illisible"))), \
                patch.object(home_sheet, "async_dispatcher_connect", lambda *a: "stop"):
            await home_sheet.async_follow(None, c)
        self.assertEqual(c.house, {})
        self.assertEqual(c.stove_fuel(), "gas")
        self.assertEqual(c.refreshed, [])


if __name__ == "__main__":
    unittest.main()
