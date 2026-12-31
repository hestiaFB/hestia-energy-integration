"""The Extensions pages of the hub: what is found at home for each extension, Hestia Heating among them, and the
switches (an extension switched off is not read; Confort, which reads nothing here yet, has none)."""
from pathlib import Path
import re
import sys
from types import SimpleNamespace
import unittest

try:
    import homeassistant  # noqa: F401
except ImportError:
    raise unittest.SkipTest("Home Assistant is not installed")

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from custom_components.hestia_energy import hub_view  # noqa: E402
from custom_components.hestia_energy.api import HestiaEnergyApi  # noqa: E402
from custom_components.hestia_energy.coordinator import EnergyCoordinator  # noqa: E402
from custom_components.hestia_energy.engine import tariff  # noqa: E402


def hass_with(*components, climates=()):
    return SimpleNamespace(data={}, config=SimpleNamespace(components=set(components)),
                           states=SimpleNamespace(get=lambda _id: None, async_all=lambda _domain: list(climates)))


def coordinator(switched=None, data=None, extras=None, weather=None, option="hphc"):
    switched = switched or {}
    return SimpleNamespace(found_extras=extras or {}, extras={}, reference={}, page=None, data=data or {}, weather=weather,
                           weather_cold="non", contract=SimpleNamespace(option=option),
                           used=lambda key: switched.get(key, True) is not False)


def pages(hass, c, devices=()):
    return {e["id"]: e for e in hub_view.build_extensions(hass, c, list(devices))}


class Extensions(unittest.TestCase):
    def test_nothing_installed(self):
        found = pages(hass_with(), coordinator())
        self.assertEqual(list(found)[:3], ["meteo", "chauffage", "confort"])
        self.assertFalse(any(e["installee"] or e["trouve"] or e["domaine"] for e in found.values()))

    def test_hestia_heating_is_read_once_it_gives_its_cost(self):
        hass = hass_with("hestia_heating")
        self.assertEqual((pages(hass, coordinator())["chauffage"]["installee"], pages(hass, coordinator())["chauffage"]["trouve"]),
                         (True, False))
        found = pages(hass, coordinator(data={"cout_chauffage": {"mois": {}}}))["chauffage"]
        self.assertTrue(found["trouve"])
        self.assertEqual(found["domaine"], "hestia_heating")

    def test_confort_is_never_said_read(self):
        found = pages(hass_with("hestia_comfort"), coordinator())["confort"]
        self.assertTrue(found["installee"])
        self.assertFalse(found["trouve"])
        self.assertIn("pas encore", found["note"])

    def test_tempo_without_the_tempo_contract_says_so(self):
        extras = {"tempo_today": "sensor.rte_tempo"}
        self.assertIn("option Tempo", pages(hass_with(), coordinator(extras=extras))["tempo"]["note"])
        self.assertIsNone(pages(hass_with(), coordinator(extras=extras, option=tariff.TEMPO))["tempo"]["note"])

    def test_the_domain_only_when_loaded(self):
        """A meter's module by Zigbee is found without linkytic: no version to ask Home Assistant."""
        found = pages(hass_with(), coordinator(extras={"period": "sensor.periode"}))["tic"]
        self.assertTrue(found["trouve"])
        self.assertIsNone(found["domaine"])
        self.assertEqual(pages(hass_with("linkytic"), coordinator(extras={"period": "x"}))["tic"]["domaine"], "linkytic")

    def test_every_extension_has_its_page(self):
        texts = (ROOT / "frontend" / "extensions-info.ts").read_text(encoding="utf-8")
        self.assertEqual(set(re.findall(r"^ (\w+):\{", texts, re.M)), {e[0] for e in hub_view.EXTENSIONS})


class Switches(unittest.IsolatedAsyncioTestCase):
    async def test_hestia_heating_switched_off_is_not_read(self):
        from datetime import datetime, timezone
        from unittest.mock import patch
        now = datetime(2026, 12, 30, 12, tzinfo=timezone.utc)
        c = SimpleNamespace(hass=None, tz=timezone.utc, data={}, pellets={}, used=lambda key: key != "chauffage")
        with patch("custom_components.hestia_energy.reader.heating_cost") as read:
            EnergyCoordinator._read_heating_cost(c, now)
            await EnergyCoordinator._keep_pellets(c, now)
        read.assert_not_called()
        self.assertIsNone(c.data["cout_chauffage"])

    def test_confort_has_no_switch_and_an_old_one_left_off_cuts_nothing(self):
        found = pages(hass_with("hestia_comfort"), coordinator({"confort": False}))
        self.assertEqual({k for k, e in found.items() if not e["interrupteur"]}, {"confort"})
        self.assertTrue(found["confort"]["utilisee"])
        api = HestiaEnergyApi(hass_with("hestia_comfort"))
        api.coordinator = coordinator({"confort": False})
        self.assertTrue(api._ready)


if __name__ == "__main__":
    unittest.main()
