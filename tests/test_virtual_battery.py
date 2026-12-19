"""The virtual battery (1.2.0b2, issue 49, engine/virtual_battery.py): the surplus kept by the supplier, taken back by
the purchases. An invented home, no real reading."""
from datetime import date, datetime, timedelta, timezone
import unittest
from zoneinfo import ZoneInfo

from replay import ROOT  # noqa: F401 - puts the engine on the path
from engine import tariff, virtual_battery as vb
from engine.stats import Hour, Series

PARIS = ZoneInfo("Europe/Paris")
NOW = datetime(2026, 12, 7, 18, 30, tzinfo=PARIS)
CONTRACT = tariff.Contract(option=tariff.BASE, prices={tariff.BASE: 0.20})


def series(name, kwh, days=420):
    """`kwh(t)` every hour for `days` days up to now."""
    end = NOW.astimezone(timezone.utc).replace(minute=0, second=0, microsecond=0)
    start = end - timedelta(days=days)
    return Series(name, [Hour(start + timedelta(hours=k), kwh(start + timedelta(hours=k))) for k in range(days * 24)])


# 2 kWh sent each hour from 11 h to 15 h in summer (May to August), 0.5 kWh bought each hour of the night all year.
def summer(t):
    local = t.astimezone(PARIS)
    return 2.0 if 5 <= local.month <= 8 and 11 <= local.hour < 15 else 0.0


def night(t):
    return 0.5 if t.astimezone(PARIS).hour < 6 else 0.0


SENT, BOUGHT = series("sent", summer), series("bought", night)


def run(**kw):
    setting = vb.Setting(**{"provider": "urban_solar", "level_kwh": 100.0, "on": date(2026, 12, 1), "price": 0.05, **kw})
    return vb.follow(setting, SENT, BOUGHT, None, CONTRACT, {}, PARIS, NOW)


class TheLevel(unittest.TestCase):
    def test_the_purchases_empty_it_from_the_bill(self):
        found = run()
        # Seven nights since the 1st (tonight's not yet): 3 kWh a night, nothing sent in December.
        self.assertAlmostEqual(found["niveau_kwh"], 100 - 7 * 3, delta=0.2)
        self.assertEqual(found["source"], "facture")

    def test_never_below_zero(self):
        found = run(level_kwh=10.0)
        self.assertEqual(found["niveau_kwh"], 0.0)
        self.assertEqual(found["aujourdhui"]["repris_kwh"], 0.0, "empty since the 4th night: today's purchases are paid in full")

    def test_a_sensor_comes_first(self):
        found = run(sensor_kwh=250.0, level_kwh=None, on=None)
        self.assertEqual(found["niveau_kwh"], 250.0)
        self.assertEqual(found["source"], "capteur")

    def test_the_year_back_from_the_bill(self):
        found = run()
        months = {m["mois"][:7]: m for m in found["mois"]}
        self.assertEqual(months["2026-06"]["entre_kwh"], 30 * 8)
        # Higher in summer than in winter: filled by the sun, emptied by the nights.
        self.assertGreater(months["2026-08"]["niveau_kwh"], months["2026-04"]["niveau_kwh"])
        self.assertEqual(found["plus_haut"]["jour"][:7], "2026-08")
        self.assertEqual(found["annee"]["charge_max_kw"], 2.0)
        self.assertEqual(found["annee"]["reprise_max_kw"], 0.5)

    def test_an_empty_battery_was_empty_before(self):
        """Issue 49: going back from the bill, once the battery is empty it stays empty. Before 1.2.0b4, the winter
        before it piled up as if the battery had paid every purchase: a highest level of thousands of kWh in January."""
        found = run()
        jan = next(m for m in found["mois"] if m["mois"].startswith("2026-01"))
        self.assertEqual(jan["niveau_kwh"], 0.0)
        self.assertEqual(jan["repris_kwh"], 0.0, "empty in winter: purchases paid in full")
        # The highest level is the end of summer: 4 months of 8 kWh a day, less the nights.
        self.assertTrue(found["plus_haut"]["jour"].startswith("2026-0"), found["plus_haut"])
        self.assertLess(found["plus_haut"]["kwh"], 4 * 31 * 8)

    def test_a_home_that_buys_a_lot_takes_back_what_it_sends(self):
        """Issue 49, 1.2.0b4: a home buying all day and night took back nothing at all. What the sun sends in the day
        goes out at night: each summer month takes back about what it sent."""
        heavy = series("bought", lambda t: 1.0)
        setting = vb.Setting("urban_solar", 0.0, date(2026, 12, 1), None)
        found = vb.follow(setting, SENT, heavy, None, CONTRACT, {}, PARIS, NOW)
        june = next(m for m in found["mois"] if m["mois"].startswith("2026-06"))
        self.assertEqual(june["entre_kwh"], 240.0)
        self.assertAlmostEqual(june["repris_kwh"], 240.0, delta=8.0)
        self.assertLess(found["plus_haut"]["kwh"], 10.0, "emptied every evening")

    def test_what_it_saves(self):
        today = run()["aujourdhui"]
        # Last night's six hours, 3 kWh taken back at 0,05 € instead of 0,20 €.
        self.assertAlmostEqual(today["repris_kwh"], 3.0)
        self.assertAlmostEqual(today["repris_euros"], 0.15)
        self.assertAlmostEqual(today["economise_euros"], 0.45)

    def test_without_a_price_no_euros(self):
        today = run(price=None)["aujourdhui"]
        self.assertIsNone(today["repris_euros"])
        self.assertIsNone(today["economise_euros"])

    def test_the_level_ahead(self):
        ahead = run()["prevision"]
        self.assertIsNotNone(ahead["vide_le"], "79 kWh, 3 a night, nothing sent before May: empty in about four weeks")
        self.assertTrue("2026-12-30" <= ahead["vide_le"] <= "2027-01-05", ahead["vide_le"])

    def test_nothing_without_an_anchor_or_a_sending(self):
        self.assertIsNone(run(level_kwh=None))
        setting = vb.Setting("urban_solar", 100.0, date(2026, 12, 1), 0.05)
        self.assertIsNone(vb.follow(setting, None, BOUGHT, None, CONTRACT, {}, PARIS, NOW))

    def test_the_settings(self):
        self.assertIsNone(vb.Setting.of({"vbat_provider": None}, None))
        found = vb.Setting.of({"vbat_provider": "mylight", "vbat_kwh": 12.0, "vbat_date": "2026-10-01"}, None)
        self.assertEqual((found.provider, found.on), ("mylight", date(2026, 10, 1)))
        self.assertIsNone(vb.Setting.of({"vbat_provider": "autre", "vbat_date": "hier"}, None).on)
        self.assertEqual(found.day, 1, "the 1st unless told")
        self.assertEqual(vb.Setting.of({"vbat_provider": "autre", "vbat_jour": 12}, None).day, 12)
        self.assertEqual(vb.Setting.of({"vbat_provider": "autre", "vbat_jour": 31}, None).day, 28)


class TheBillMonth(unittest.TestCase):
    """Issue 49, 1.2.0b6: the months of the bill, from the 12th to the 11th when it starts on the 12th."""

    def test_from_the_1st_by_default(self):
        found = run()
        self.assertEqual(found["jour_facture"], 1)
        self.assertEqual([m["mois"] for m in found["mois"]][:2], ["2026-01-01", "2026-02-01"])
        self.assertEqual(found["mois"][0]["au"], "2026-01-31")
        self.assertEqual(found["mois"][-1]["mois"], "2026-12-01")

    def test_from_the_12th_to_the_11th(self):
        found = run(day=12)
        months = found["mois"]
        self.assertEqual(found["jour_facture"], 12)
        # The one holding the 1st of January starts in December; the last holds today (the 7th: from 12 November).
        self.assertEqual((months[0]["mois"], months[0]["au"]), ("2025-12-12", "2026-01-11"))
        self.assertEqual((months[-1]["mois"], months[-1]["au"]), ("2026-11-12", "2026-12-11"))
        self.assertEqual(len(months), 12)
        # The summer split at the 12th: 20 days of May's sun (12 to 31) and 11 of June's in the one from 12 May.
        may = next(m for m in months if m["mois"] == "2026-05-12")
        self.assertEqual(may["entre_kwh"], (20 + 11) * 8)
        june = next(m for m in months if m["mois"] == "2026-06-12")
        self.assertEqual(june["entre_kwh"], (19 + 11) * 8, "19 days of June, 11 of July")

    def test_the_level_does_not_change(self):
        """Only the cut changes: the level now, the year and the highest level stay the same."""
        first, twelfth = run(), run(day=12)
        for key in ("niveau_kwh", "plus_haut", "aujourdhui", "annee"):
            self.assertEqual(first[key], twelfth[key], key)

    def test_after_the_12th_a_new_month(self):
        late = datetime(2026, 12, 19, 20, 0, tzinfo=PARIS)
        setting = vb.Setting("urban_solar", 100.0, date(2026, 12, 1), 0.05, day=12)
        found = vb.follow(setting, SENT, BOUGHT, None, CONTRACT, {}, PARIS, late)
        self.assertEqual(found["mois"][-1]["mois"], "2026-12-12")
        self.assertEqual(len(found["mois"]), 13, "from 12 December 2025 to 12 December 2026")
        self.assertIsNotNone(found["mois"][0]["niveau_kwh"], "the first one is known: the window starts with it")


if __name__ == "__main__":
    unittest.main()
