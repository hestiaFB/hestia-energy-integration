"""The review before the stable 1.0.4 (3 Dec. 2026): what it found, kept from coming back. An invented home only."""
from __future__ import annotations

from datetime import datetime, timedelta, timezone
import re
import sys
from types import SimpleNamespace
import unittest
from unittest.mock import patch
from zoneinfo import ZoneInfo

from replay import ROOT
from engine import cards, tariff

PARIS = ZoneInfo("Europe/Paris")
ENGINE = ROOT / "custom_components" / "hestia_energy"


class OffPeakTyped(unittest.TestCase):
    def test_all_day_is_all_day(self):
        found = tariff.parse_offpeak("00:00-24:00")
        self.assertEqual(found.ranges[0].minutes, 1440)
        for hour in (0, 7, 12, 23):
            self.assertTrue(found.contains(datetime(2026, 12, 3, hour, 30, tzinfo=PARIS), PARIS))
        self.assertIsNone(tariff.next_change(found, datetime(2026, 12, 3, 10, tzinfo=PARIS), PARIS))

    def test_up_to_midnight(self):
        found = tariff.parse_offpeak("14:00-24:00")
        self.assertTrue(found.contains(datetime(2026, 12, 3, 23, 59, tzinfo=PARIS), PARIS))
        self.assertFalse(found.contains(datetime(2026, 12, 3, 0, 10, tzinfo=PARIS), PARIS))
        self.assertEqual(found.ranges[0].label(), ("14 h", "24 h"))

    def test_an_impossible_time_is_no_range(self):
        self.assertIsNone(tariff.parse_offpeak("22:75-06:00"))
        self.assertIsNone(tariff.parse_offpeak("25:00-06:00"))
        self.assertEqual(len(tariff.parse_offpeak("22:00-06:00, 12:61-14:00").ranges), 1)

    def test_the_usual_hours_stay_as_they_were(self):
        found = tariff.parse_offpeak("22:00-06:00")
        self.assertEqual((found.ranges[0].start, found.ranges[0].end, found.ranges[0].minutes), (1320, 360, 480))


class BaseSimulated(unittest.TestCase):
    """The Base option has one price: a register's own price (issue 18) must not follow it there."""

    def test_the_month_as_base_forgets_the_registers_prices(self):
        seen = []

        def period(home, contract, table, start, end):
            seen.append(contract)
            return SimpleNamespace(eur=10.0)
        contract = tariff.Contract(tariff.HPHC, 9, None, {"hp": 0.27, "hc": 0.2068},
                                   meter_prices={"sensor.linky_easf02": 0.14949})
        home = SimpleNamespace(tz=PARIS, metered=lambda: [])
        now = datetime(2026, 12, 3, 9, tzinfo=timezone.utc)
        month = SimpleNamespace(start=now - timedelta(days=2), end=now)
        with patch.object(cards.report, "period", side_effect=period), \
                patch.object(cards.tariff, "regulated_price", return_value=0.1952), \
                patch.object(cards.tariff, "subscription", return_value=None):
            cards.contract_month(home, contract, {}, now, month)
        base = [c for c in seen if c.option == tariff.BASE]
        self.assertTrue(base)
        self.assertEqual(base[0].meter_prices, {})

    def test_every_base_simulation_says_so(self):
        for path in (ENGINE / "engine").glob("*.py"):
            for call in re.findall(r"dataclasses\.replace\(contract, option=tariff\.BASE[^)]*\)", path.read_text(), re.S):
                self.assertIn("meter_prices={}", call, path.name)


class StatisticsNotRead(unittest.IsolatedAsyncioTestCase):
    """A failed read raises: the coordinator keeps its last figures (an empty answer wiped the year)."""

    async def asyncSetUp(self):
        try:
            sys.path.insert(0, str(ROOT))
            from custom_components.hestia_energy import reader
        except ImportError:
            self.skipTest("Home Assistant is not installed")
        self.reader = reader

    async def test_hourly_and_metadata_raise(self):
        class Recorder:
            async def async_add_executor_job(self, job, *args):
                raise RuntimeError("base de données occupée")
        with patch.object(self.reader, "get_instance", return_value=Recorder()):
            with self.assertRaises(RuntimeError):
                await self.reader.hourly(None, {"sensor.maison_hp"}, datetime(2026, 12, 1, tzinfo=timezone.utc))
            with self.assertRaises(RuntimeError):
                await self.reader.metadata(None, {"sensor.maison_hp"})

    async def test_nothing_asked_is_still_empty(self):
        self.assertEqual(await self.reader.hourly(None, set(), datetime(2026, 12, 1, tzinfo=timezone.utc)), {})


class Alerts(unittest.TestCase):
    def setUp(self):
        try:
            sys.path.insert(0, str(ROOT))
            from custom_components.hestia_energy import coordinator
            from custom_components.hestia_energy.engine import phrases
        except ImportError:
            self.skipTest("Home Assistant is not installed")
        self.phrases = phrases
        c = coordinator.EnergyCoordinator.__new__(coordinator.EnergyCoordinator)
        self.sent = []

        def task(coro):
            self.sent.append(coro)
            coro.close()
        c.hass = SimpleNamespace(async_create_task=task)
        c.settings = {"notify_service": "notify.telephone"}
        c._alerted = set()
        self.c = c

    def test_a_leak_is_said_once_while_it_lasts(self):
        for minutes in (41, 42, 43, 75):
            self.c._alert(self.phrases.banner("fuite_eau", {"duree": f"{minutes} min", "litres_par_jour": 300}))
        self.assertEqual(len(self.sent), 1)

    def test_a_forgotten_device_once_each_device(self):
        for hours in (3, 4):
            self.c._alert(self.phrases.banner("oublie", {"appareil": "Le fer", "duree": f"{hours} h"}))
        self.c._alert(self.phrases.banner("oublie", {"appareil": "Le radiateur", "duree": "5 h"}))
        self.assertEqual(len(self.sent), 2)

    def test_again_after_it_stopped(self):
        leak = self.phrases.banner("fuite_eau", {"duree": "41 min", "litres_par_jour": 300})
        self.c._alert(leak)
        self.c._alert(None)
        self.c._alert(leak)
        self.assertEqual(len(self.sent), 2)


class AdminOnly(unittest.TestCase):
    def test_the_action_is_for_an_administrator(self):
        try:
            sys.path.insert(0, str(ROOT))
            from custom_components.hestia_energy import services
        except ImportError:
            self.skipTest("Home Assistant is not installed")
        with patch.object(services, "async_register_admin_service") as admin:
            services.async_setup_services(SimpleNamespace())
        self.assertEqual(admin.call_args.args[1:3], ("hestia_energy", "set_settings"))
        self.assertIn("async_register_admin_service", (ENGINE / "services.py").read_text())
        self.assertNotIn("services.async_register(", (ENGINE / "services.py").read_text())


if __name__ == "__main__":
    unittest.main()
