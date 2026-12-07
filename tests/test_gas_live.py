"""The gas meters read live (1.2.0b1, engine/gas_live.py): what the boiler burns now, and today's hours."""
import unittest
from datetime import datetime, timedelta, timezone

from custom_components.hestia_energy.engine import gas_live

# A made-up meter: a pulse every 10 litres, 11.2 kWh in a m³.
STEP, KWH = 0.01, 11.2
H = timedelta(hours=1)


def pulses(*seconds):
    return [(float(at), 100 + n * STEP) for n, at in enumerate(seconds)]


class TheBoilerNow(unittest.TestCase):
    def test_the_power_comes_from_the_last_two_steps(self):
        self.assertAlmostEqual(gas_live.power_kw(pulses(0, 60), 70, KWH), 6.72)
        self.assertAlmostEqual(gas_live.power_kw(pulses(0, 60, 90), 95, KWH), 13.44)

    def test_a_late_step_says_it_burns_less(self):
        self.assertAlmostEqual(gas_live.power_kw(pulses(0, 60), 180, KWH), 3.36)

    def test_a_long_silence_says_it_does_not_burn(self):
        self.assertEqual(gas_live.power_kw(pulses(0, 60), 60 + gas_live.IDLE_S + 1, KWH), 0.0)
        self.assertGreater(gas_live.power_kw(pulses(0, 240), 240 + 600, KWH), 0.0)
        self.assertEqual(gas_live.power_kw(pulses(0, 240), 240 + 721, KWH), 0.0)

    def test_the_first_step_after_a_stop_says_nothing_yet(self):
        self.assertIsNone(gas_live.power_kw(pulses(0, 7200), 7230, KWH))
        self.assertEqual(gas_live.power_kw(pulses(0, 7200), 7200 + 400, KWH), 0.0)
        self.assertIsNone(gas_live.power_kw(pulses(0), 30, KWH))
        self.assertIsNone(gas_live.power_kw([], 10, KWH))
        self.assertIsNone(gas_live.power_kw(pulses(0, 60), 70, None))

    def test_the_units_read(self):
        self.assertEqual(gas_live.in_unit("1500", "L", "m³"), 1.5)
        self.assertEqual(gas_live.in_unit("2", "MWh", "kWh"), 2000.0)
        self.assertIsNone(gas_live.in_unit("2", "m³", "kWh"), "never a volume read as energy")
        self.assertIsNone(gas_live.in_unit("unavailable", "m³", "m³"))


class TodaysHours(unittest.TestCase):
    first = datetime(2026, 12, 7, 23, tzinfo=timezone.utc)
    last = first + 24 * H

    def test_the_statistics_then_the_meter(self):
        now = self.first + 3 * H + timedelta(minutes=20)
        stats = {self.first: 0.1, self.first + H: 0.2}
        marks = {self.first + 2 * H: 10.0, self.first + 3 * H: 10.5}
        hours = gas_live.day_hours(stats, marks, 10.75, self.first, self.last, now)
        self.assertEqual([(q, live) for _, q, live in hours], [(0.1, False), (0.2, False), (0.5, True), (0.25, True)])

    def test_an_hour_not_known(self):
        now = self.first + H + timedelta(minutes=5)
        hours = gas_live.day_hours({}, {self.first + H: 3.0}, 3.1, self.first, self.last, now)
        self.assertIsNone(hours[0][1], "no statistics and no mark when the hour began")
        self.assertAlmostEqual(hours[1][1], 0.1)

    def test_a_meter_going_back_is_not_counted(self):
        now = self.first + timedelta(minutes=30)
        self.assertIsNone(gas_live.day_hours({}, {self.first: 5.0}, 1.0, self.first, self.last, now)[0][1])


if __name__ == "__main__":
    unittest.main()
