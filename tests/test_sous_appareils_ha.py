"""A meter on a child device (Home Assistant 2026.10, issue 60): a plug of an invented power strip. Its maker and model
are its parent's, read there without the deprecation warning; its own name stays the child's."""
from __future__ import annotations

from pathlib import Path
import sys
import tempfile
import unittest

try:
    from homeassistant import loader
    from homeassistant.config_entries import ConfigEntries, ConfigEntry
    from homeassistant.core import HomeAssistant
    from homeassistant.helpers import area_registry as ar, device_registry as dr, entity_registry as er, frame
except ImportError:
    raise unittest.SkipTest("Home Assistant is not installed")

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from custom_components.hestia_energy import reader  # noqa: E402
from custom_components.hestia_energy.const import DOMAIN  # noqa: E402

if not hasattr(dr.DeviceRegistry, "async_get_or_create_child"):
    raise unittest.SkipTest("Home Assistant without child devices")


class ChildDevice(unittest.IsolatedAsyncioTestCase):
    async def asyncSetUp(self):
        self.directory = tempfile.TemporaryDirectory(ignore_cleanup_errors=True)
        config = Path(self.directory.name)
        (config / "custom_components").mkdir()
        (config / "custom_components" / DOMAIN).symlink_to(ROOT / "custom_components" / DOMAIN)
        hass = HomeAssistant(str(config))
        frame.async_setup(hass)
        loader.async_setup(hass)
        hass.config_entries = ConfigEntries(hass, {})
        await hass.config_entries.async_initialize()
        await ar.async_load(hass)
        dr.async_setup(hass)
        await dr.async_load(hass)
        await er.async_load(hass)
        entry = ConfigEntry(domain="multiprise", title="Multiprise inventée", data={}, options={}, unique_id="multiprise",
                            version=1, minor_version=1, source="user", discovery_keys={}, subentries_data=None)
        hass.config_entries._entries[entry.entry_id] = entry
        devices = dr.async_get(hass)
        strip = devices.async_get_or_create(config_entry_id=entry.entry_id, identifiers={("multiprise", "bloc")},
                                            manufacturer="Fabricant inventé", model="Multiprise 4", name="Multiprise")
        plug = devices.async_get_or_create_child(config_entry_id=entry.entry_id, identifiers={("multiprise", "prise_2")},
                                                 name="Prise du lave-linge", parent_device_id=strip.id)
        lone = devices.async_get_or_create(config_entry_id=entry.entry_id, identifiers={("multiprise", "seule")},
                                           manufacturer="Autre fabricant", model="Prise seule", name="Prise seule")
        entities = er.async_get(hass)
        entities.async_get_or_create("sensor", "multiprise", "prise_2_energie", suggested_object_id="lave_linge_energie",
                                     config_entry=entry, device_id=plug.id)
        entities.async_get_or_create("sensor", "multiprise", "seule_energie", suggested_object_id="seule_energie",
                                     config_entry=entry, device_id=lone.id)
        self.hass = hass

    async def asyncTearDown(self):
        await self.hass.async_stop()
        self.directory.cleanup()

    def test_the_maker_and_model_come_from_the_parent_without_warning(self):
        with self.assertNoLogs(level="WARNING"):
            found = reader.origins(self.hass, ["sensor.lave_linge_energie"])["sensor.lave_linge_energie"]
        self.assertEqual(found["maker"], "Fabricant inventé")
        self.assertEqual(found["device"], "Fabricant inventé Multiprise 4")
        self.assertEqual(found["device_name"], "Prise du lave-linge")

    def test_a_device_without_parent_is_read_as_before(self):
        found = reader.origins(self.hass, ["sensor.seule_energie"])["sensor.seule_energie"]
        self.assertEqual((found["maker"], found["device"], found["device_name"]),
                         ("Autre fabricant", "Autre fabricant Prise seule", "Prise seule"))

    def test_an_imported_statistic_has_no_device(self):
        found = reader.origins(self.hass, ["linky:conso"])["linky:conso"]
        self.assertEqual((found["maker"], found["device"]), (None, None))


if __name__ == "__main__":
    unittest.main()
