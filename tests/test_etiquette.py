"""« L'étiquette de votre maison » (1.1.0b1, maquette validée par Frank le 3 déc. 2026): the real year on the DPE's
scale, without the devices the DPE leaves out, and no letter rather than a flattering one. An invented home only."""
from __future__ import annotations

from datetime import datetime, timedelta, timezone
import sys
from types import SimpleNamespace
import unittest

from replay import ROOT
from engine import label, stats
from engine.sources import Meter

HOUSE = {"surface": 120, "type": "maison", "annee": "2001_2012", "chauffage": "poele_granules", "appoint": ["radiateurs"]}
YEAR = {"electricite_kwh": 7200.0, "appareils_kwh": 1500.0, "gaz": False, "gaz_kwh": 0.0, "poele": True,
        "granules_kwh": 11040.0, "mois_connus": 12}


class Scale(unittest.TestCase):
    def test_the_dpe_thresholds(self):
        self.assertEqual([label.letter(v) for v in (70, 71, 110, 180, 181, 250, 330, 420, 421)],
                         ["A", "B", "B", "C", "D", "D", "E", "F", "G"])

    def test_the_better_letter(self):
        self.assertEqual(label.following(182), {"lettre": "C", "ecart": 2})
        self.assertIsNone(label.following(50))


class TheMaquettesHome(unittest.TestCase):
    def test_the_letter_without_the_devices_and_the_whole_home_beside(self):
        e = label.compute(YEAR, HOUSE)
        self.assertTrue(e["pret"])
        self.assertEqual((e["kwh_m2"], e["lettre"]), (182, "D"))
        self.assertEqual(e["suivante"], {"lettre": "C", "ecart": 2})
        self.assertEqual(e["maison"], {"kwh_m2": 206, "lettre": "D"})
        self.assertEqual([p["id"] for p in e["parts"]], ["electricite", "granules"])
        self.assertEqual(e["compte_kwh"], 10830 + 11040)
        self.assertEqual(e["epoque"]["lettres"], ["C", "D"])
        self.assertIn("Une maison de 2001 à 2012", e["epoque"]["texte"])

    def test_the_real_dpe_is_said(self):
        self.assertEqual(label.compute(YEAR, {**HOUSE, "dpe": "C"})["dpe"], "C")

    def test_an_appartment(self):
        self.assertIn("Un appartement d’après 2012", label.compute(YEAR, {**HOUSE, "type": "appartement", "annee": "apres_2012"})["epoque"]["texte"])


class NoFlatteringLetter(unittest.TestCase):
    def missing(self, year, house):
        e = label.compute(year, house)
        self.assertFalse(e["pret"])
        self.assertNotIn("lettre", e)
        return e["manque"]["id"]

    def test_each_thing_missing(self):
        self.assertEqual(self.missing(YEAR, {**HOUSE, "surface": None}), "surface")
        self.assertEqual(self.missing(YEAR, {**HOUSE, "surface": 32}), "petite")
        self.assertEqual(self.missing(YEAR, {**HOUSE, "appoint": ["bois"]}), "non_compte")
        self.assertEqual(self.missing(YEAR, {**HOUSE, "chauffage": "fioul"}), "non_compte")
        self.assertEqual(self.missing({**YEAR, "electricite_kwh": None, "mois_connus": 8}, HOUSE), "annee")
        self.assertEqual(self.missing({**YEAR, "granules_kwh": None}, HOUSE), "granules")
        self.assertEqual(self.missing({**YEAR, "granules_kwh": None, "poele": False}, {**HOUSE, "chauffage": "gaz"}), "gaz")

    def test_eight_months_say_four_more(self):
        e = label.compute({"electricite_kwh": None, "mois_connus": 8}, HOUSE)
        self.assertIn("Encore 4 mois", e["manque"]["texte"])

    def test_an_electric_home_needs_no_pellets(self):
        e = label.compute({**YEAR, "granules_kwh": None, "poele": False}, {**HOUSE, "chauffage": "pac", "appoint": []})
        self.assertTrue(e["pret"])
        self.assertEqual(e["kwh_m2"], round(5700 * 1.9 / 120))


sys.path.insert(0, str(ROOT))
try:
    from custom_components.hestia_energy import coordinator as coordinator_mod
except ImportError:
    coordinator_mod = None


@unittest.skipIf(coordinator_mod is None, "Home Assistant is not installed")
class TheYearRead(unittest.TestCase):
    """The coordinator's year (worker thread): the electricity bought, the devices the DPE leaves out, a stove in kWh."""

    def test_the_year_of_an_invented_home(self):
        from zoneinfo import ZoneInfo
        tz = ZoneInfo("Europe/Paris")
        now = datetime(2026, 12, 3, 9, tzinfo=timezone.utc)
        start = datetime(2025, 11, 1, tzinfo=tz)
        hours = int((datetime(2026, 12, 1, tzinfo=tz) - start).total_seconds() // 3600) + 48

        def series(stat, kwh):
            return stats.Series(stat, [stats.Hour(start + timedelta(hours=k), kwh, 1) for k in range(hours)])
        oven = Meter("device", "sensor.four", "Four")
        heater = Meter("device", "sensor.ballon", "Chauffe-eau")
        stove = Meter("gas", "sensor.poele_granules", "Poêle")
        page = SimpleNamespace(devices=[oven, heater], gas=[stove])
        readings = {"sensor.four": SimpleNamespace(meter=oven, series=series("sensor.four", 0.1)),
                    "sensor.ballon": SimpleNamespace(meter=heater, series=series("sensor.ballon", 0.2)),
                    "sensor.poele_granules": SimpleNamespace(meter=stove, series=series("sensor.poele_granules", 1.0))}
        home = SimpleNamespace(bought=series("import", 0.8), readings=readings,
                               of=lambda kind: [r for r in readings.values() if r.meter.kind == kind])
        c = coordinator_mod.EnergyCoordinator.__new__(coordinator_mod.EnergyCoordinator)
        c.tz, c.page, c.device_names, c.settings, c.house = tz, page, {}, {"stove_fuel": None}, {}
        c.gas_units, c.pellets, c.data = {"sensor.poele_granules": "kWh"}, {}, {}
        year = c._year_energy(home, now)
        span = (datetime(2026, 12, 1, tzinfo=tz) - datetime(2025, 12, 1, tzinfo=tz)).total_seconds() / 3600
        self.assertAlmostEqual(year["electricite_kwh"], 0.8 * span)
        self.assertAlmostEqual(year["appareils_kwh"], round(0.1 * span, 1))  # the oven, not the water heater
        self.assertAlmostEqual(year["granules_kwh"], 1.0 * span)
        self.assertTrue(year["poele"])
        self.assertFalse(year["gaz"])
        self.assertEqual(year["mois_connus"], 12)


if __name__ == "__main__":
    unittest.main()
