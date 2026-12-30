"""The electricity's month from the bill's day (issue 49, 1.4.0b2): from the 12th to the 11th with a bill from the 12th.
Only dates, no real reading."""
from datetime import date, datetime
from types import SimpleNamespace
import unittest
from unittest import mock
from zoneinfo import ZoneInfo

from replay import ROOT  # noqa: F401 - puts the engine on the path
from engine import report

PARIS = ZoneInfo("Europe/Paris")
HOME = SimpleNamespace(tz=PARIS)


def bounds(_home, _contract, _table, start, end):
    """report.period replaced by its two instants."""
    return SimpleNamespace(start=start, end=end)


class TheBillMonth(unittest.TestCase):
    def test_the_start(self):
        self.assertEqual(report.bill_start(date(2026, 12, 30)), date(2026, 12, 1), "the 1st by default")
        self.assertEqual(report.bill_start(date(2026, 12, 30), 12), date(2026, 12, 12))
        self.assertEqual(report.bill_start(date(2026, 12, 12), 12), date(2026, 12, 12), "the day itself starts it")
        self.assertEqual(report.bill_start(date(2026, 12, 11), 12), date(2026, 11, 12))
        self.assertEqual(report.bill_start(date(2027, 1, 5), 12), date(2026, 12, 12), "across the new year")

    def test_the_next_one(self):
        self.assertEqual(report.bill_after(date(2026, 12, 12)), date(2027, 1, 12))
        self.assertEqual(report.bill_after(date(2026, 1, 28)), date(2026, 2, 28))
        self.assertEqual(report.bill_after(date(2026, 12, 1)), date(2027, 1, 1))

    def test_a_month_from_the_12th(self):
        with mock.patch.object(report, "period", bounds):
            m = report.month(HOME, None, {}, 2026, 12, None, 12)
            self.assertEqual((m.start, m.end), (datetime(2026, 12, 12, tzinfo=PARIS), datetime(2027, 1, 12, tzinfo=PARIS)))
            m = report.month(HOME, None, {}, 2026, 12)
            self.assertEqual((m.start, m.end), (datetime(2026, 12, 1, tzinfo=PARIS), datetime(2027, 1, 1, tzinfo=PARIS)))

    def test_the_months_of_the_review_page(self):
        with mock.patch.object(report, "period", bounds):
            found = report.periods(HOME, None, {}, date(2025, 12, 1), date(2026, 11, 30), "mois", 12)
        starts = [p.start.date() for p in found]
        self.assertEqual(starts[0], date(2025, 11, 12), "the first one starts on the bill's day before")
        self.assertEqual(starts[1], date(2025, 12, 12))
        self.assertEqual(found[-1].start.date(), date(2026, 11, 12))
        self.assertEqual(found[-1].end.date(), date(2026, 12, 1), "cut at the end asked")
        with mock.patch.object(report, "period", bounds):
            plain = report.periods(HOME, None, {}, date(2025, 12, 1), date(2026, 11, 30), "mois")
        self.assertEqual([p.start.date().day for p in plain], [1] * 12, "the 1st by default, as before")

    def test_the_forecast_over_the_bill_month(self):
        so_far = SimpleNamespace(eur=10.0, start=datetime(2026, 12, 12, tzinfo=PARIS))
        now = datetime(2026, 12, 22, tzinfo=PARIS)
        self.assertAlmostEqual(report.projection(so_far, now, 31), 31.0)
        self.assertAlmostEqual(report.projection(so_far, now), 31.0, msg="December has 31 days too")


if __name__ == "__main__":
    unittest.main()
