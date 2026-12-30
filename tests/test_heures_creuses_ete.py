"""Off-peak hours that move with the seasons (issue 66): winter from November to March, summer from April to October.
An invented contract, no real reading."""
from datetime import datetime
import unittest
from zoneinfo import ZoneInfo

from replay import ROOT  # noqa: F401 - puts the engine on the path
from engine import tariff

PARIS = ZoneInfo("Europe/Paris")
WINTER = "22:00-06:00"
SUMMER = "02:00-06:00, 11:00-15:00"


def hours(text_winter=WINTER, text_summer=SUMMER, weekend=None):
    return tariff.with_summer(tariff.with_weekend(tariff.parse_offpeak(text_winter), weekend), text_summer)


def at(*args):
    return datetime(*args, tzinfo=PARIS)


class TheSeasons(unittest.TestCase):
    def test_the_same_hours_all_year_without_a_summer(self):
        same = tariff.with_summer(tariff.parse_offpeak(WINTER), None)
        self.assertEqual(same.summer, ())
        self.assertTrue(same.contains(at(2026, 7, 14, 23, 0), PARIS))
        self.assertFalse(same.contains(at(2026, 7, 14, 12, 0), PARIS))

    def test_winter_and_summer(self):
        h = hours()
        self.assertTrue(h.contains(at(2026, 1, 15, 23, 0), PARIS))
        self.assertFalse(h.contains(at(2026, 1, 15, 12, 0), PARIS))
        self.assertTrue(h.contains(at(2026, 7, 15, 12, 0), PARIS))
        self.assertFalse(h.contains(at(2026, 7, 15, 23, 0), PARIS))

    def test_the_days_of_the_change(self):
        h = hours()
        # 31 March is winter, 1 April summer; 31 October summer, 1 November winter.
        self.assertTrue(h.contains(at(2026, 3, 31, 23, 0), PARIS))
        self.assertFalse(h.contains(at(2026, 4, 1, 23, 0), PARIS))
        self.assertTrue(h.contains(at(2026, 4, 1, 12, 0), PARIS))
        self.assertTrue(h.contains(at(2026, 10, 31, 12, 0), PARIS))
        self.assertFalse(h.contains(at(2026, 11, 1, 12, 0), PARIS))
        self.assertTrue(h.contains(at(2026, 11, 1, 23, 0), PARIS))
        self.assertEqual([r.label() for r in h.ranges_on(at(2026, 4, 1, 0, 0).date())], [("2 h", "6 h"), ("11 h", "15 h")])

    def test_the_next_change_follows_the_season(self):
        h = hours()
        when, period = tariff.next_change(h, at(2026, 7, 15, 9, 0), PARIS)
        self.assertEqual((when.hour, period), (11, tariff.HC))
        when, period = tariff.next_change(h, at(2026, 1, 15, 9, 0), PARIS)
        self.assertEqual((when.hour, period), (22, tariff.HC))

    def test_the_weekend_kept(self):
        h = hours(weekend=tariff.WEEKEND_ALL)
        self.assertTrue(h.weekend_all)
        self.assertTrue(h.contains(at(2026, 7, 18, 18, 0), PARIS), "a Saturday: off-peak all day")
        self.assertEqual(len(h.summer), 2)
        again = tariff.with_weekend(h, tariff.WEEKEND_SAME)
        self.assertEqual(again.summer, h.summer, "the weekend choice keeps the summer")

    def test_a_wrong_summer_is_left_out(self):
        self.assertEqual(hours(text_summer="").summer, ())
        self.assertIsNone(tariff.with_summer(None, SUMMER))


if __name__ == "__main__":
    unittest.main()
