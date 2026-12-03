"""The pellet stove is Hestia Heating's (1.0.5, Frank, 3 Dec. 2026): Énergie no longer reads Suivi Stock Pellet nor
keeps a price of the bag. The stove's euros come from Hestia Heating's `cout_chauffage`, shown as they are."""
from __future__ import annotations

import unittest

from replay import ROOT

BRICK = ROOT / "custom_components" / "hestia_energy"


class PelletsAreHeatings(unittest.TestCase):
    def test_suivi_stock_pellet_is_never_read(self):
        for path in [*BRICK.glob("*.py"), *(BRICK / "engine").glob("*.py")]:
            self.assertNotIn("suivi_stock_pellet", path.read_text(), path.name)

    def test_no_bag_price_to_set(self):
        for path in (BRICK / "websocket.py", BRICK / "coordinator.py", ROOT / "frontend" / "panel.ts"):
            text = path.read_text()
            self.assertNotIn("'bag_price'", text, path.name)
            self.assertNotIn('"bag_price": None', text, path.name)

    def test_no_extension_to_switch(self):
        self.assertNotIn('("pellets",', (BRICK / "hub_view.py").read_text())


if __name__ == "__main__":
    unittest.main()
