"""The virtual battery in a running Home Assistant (1.2.0b2, issue 49): the settings, the level from the bill or from
a sensor, and the card's view. The invented home of test_chauffe_eau_ha, which sends to the grid."""
from __future__ import annotations

import unittest

import test_chauffe_eau_ha as base
from test_chauffe_eau_ha import InventedHome

VBAT = {"vbat_provider": "urban_solar", "vbat_kwh": 300.0, "vbat_price": 0.057}


class VirtualBatteryHome(InventedHome):
    async def test_none_by_default(self):
        _, c = await self.setup()
        self.assertIsNone(c.data["batterie_virtuelle"])

    async def test_from_the_bill(self):
        day = (base.dt_util.now().date().replace(day=1)).isoformat()
        _, c = await self.setup({**VBAT, "vbat_date": day})
        found = c.data["batterie_virtuelle"]
        self.assertEqual(found["source"], "facture")
        self.assertIsNotNone(found["niveau_kwh"])
        self.assertEqual(len(found["mois"]), base.dt_util.now().month)

    async def test_a_sensor_comes_first(self):
        self.hass.states.async_set("sensor.urban_solar_stock", "1.25", {"unit_of_measurement": "MWh"})
        _, c = await self.setup({**VBAT, "vbat_sensor": "sensor.urban_solar_stock"})
        found = c.data["batterie_virtuelle"]
        self.assertEqual((found["source"], found["niveau_kwh"]), ("capteur", 1250.0))

    async def test_the_level_is_asked_for(self):
        _, c = await self.setup({"vbat_provider": "mylight"})
        self.assertEqual(c.data["batterie_virtuelle"], {"fournisseur": "mylight", "manque": "niveau"})


if __name__ == "__main__":
    unittest.main()
