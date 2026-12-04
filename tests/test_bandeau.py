"""« Aujourd'hui », the clock's tiles (1.1.0, Frank on 4 Dec. 2026): one tile per energy measured, the quantity first and
the euros under it. An invented home only."""
from __future__ import annotations

import unittest

from replay import ROOT  # noqa: F401  (puts the engine on the path)
from engine import cards

DAY = {"kwh_achetes": 9.4, "euros": 2.38, "euros_energie": 1.83, "soleil_kwh": 5.8, "revendu_kwh": 1.2,
       "revendu_euros": 0.05, "soleil_garde": 79}


class Banner(unittest.TestCase):
    def test_one_tile_per_energy_measured(self):
        water = {"jour_l": 136, "prix_m3": 4.2}
        gas = {"aujourdhui": {"q": 2.9, "kwh": 32.5, "euros": 4.05}}
        tiles = cards.banner_today(DAY, True, 0.21, water, gas)
        self.assertEqual([t["id"] for t in tiles], ["soleil", "electricite", "gaz", "eau"])
        sun, power, burnt, tap = tiles
        self.assertEqual((sun["kwh"], sun["utilise_kwh"], sun["revendu_kwh"]), (5.8, 4.6, 1.2))
        self.assertEqual(sun["euros"], round(4.6 * 0.21 + 0.05, 2))
        self.assertEqual((power["kwh"], power["euros"]), (9.4, 2.38))
        self.assertEqual((burnt["kwh"], burnt["euros"]), (32.5, 4.05))
        self.assertEqual((tap["litres"], tap["euros"]), (136, 0.57))

    def test_without_panels_gas_or_water_only_the_electricity(self):
        tiles = cards.banner_today({**DAY, "soleil_kwh": None}, False, 0.21, None, None)
        self.assertEqual([t["id"] for t in tiles], ["electricite"])

    def test_the_sun_without_a_price_is_said_without_euros(self):
        # Tempo: no single price avoided, the day's mean price of a kWh bought stands for it.
        sun = cards.banner_today(DAY, True, None, None, None)[0]
        self.assertEqual(sun["euros"], round(4.6 * 1.83 / 9.4 + 0.05, 2))
        sun = cards.banner_today({**DAY, "euros_energie": None}, True, None, None, None)[0]
        self.assertIsNone(sun["euros"])

    def test_more_sent_than_produced_says_no_share(self):
        sun = cards.banner_today({**DAY, "soleil_garde": None}, True, 0.21, None, None)[0]
        self.assertIsNone(sun["utilise_kwh"])
        self.assertIsNone(sun["euros"])


if __name__ == "__main__":
    unittest.main()
