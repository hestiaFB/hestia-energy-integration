"""Every setting asked is read by something, and what « Ma maison » says is not asked again (Frank, 30 Dec. 2026)."""
from pathlib import Path
import re
import sys
from types import SimpleNamespace
import unittest
import unittest.mock

try:
    import homeassistant  # noqa: F401
except ImportError:
    raise unittest.SkipTest("Home Assistant is not installed")

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from custom_components.hestia_energy import hub_view, socle, websocket  # noqa: E402
from custom_components.hestia_energy.engine import house, water_heater as wh  # noqa: E402
from custom_components.hestia_energy.engine.sources import Meter  # noqa: E402

BRICK = ROOT / "custom_components" / "hestia_energy"
# Where a setting is only checked, listed, defaulted, hidden or shown: that is not using it.
NOT_A_USE = {"websocket.py", "services.py", "diagnostics.py", "hub_view.py"}
# Read with a built name (« price_ » + the period).
BUILT = {"price_hp": "price_{k}", "price_hc": "price_{k}", "price_base": "price_{k}"}


def code() -> str:
    text = "\n".join(p.read_text(encoding="utf-8") for p in sorted(BRICK.rglob("*.py")) if p.name not in NOT_A_USE)
    return re.sub(r"^DEFAULTS = \{.*?\n(?=\n)", "", text, flags=re.S | re.M)


class EverySettingIsUsed(unittest.TestCase):
    def test_each_setting_is_read_by_the_code(self):
        text = code()
        unused = [k for k in websocket.KEYS if BUILT.get(k, k) not in text
                  or (k not in BUILT and not re.search(rf"""(get\(|\[)["']{k}["']|["']{k}["']\)?[,}}]""", text))]
        self.assertEqual(unused, [])

    def test_each_water_heater_setting_is_read_by_the_code(self):
        text = code()
        self.assertEqual([k for k in wh.DEFAULTS if not re.search(rf"""(get\(|settings\[|s\[)["']{k}["']""", text)], [])


class FromMaMaison(unittest.TestCase):
    def source(self, own, sheet):
        stove = Meter("gas", "sensor.poele_granules", "Poêle")
        page = SimpleNamespace(meters=[stove], gas=[stove], imports=[], exports=[], solar=[], water=[], batteries_in=[],
                               batteries_out=[], empty=False)
        c = SimpleNamespace(page=page, settings={"stove_fuel": own}, house=house.of_sheet({"house": sheet}), data={}, level=None,
                            reference={}, extras={}, rows={}, contract=None, weather=None, weather_cold="non",
                            used=lambda _key: True)
        hass = SimpleNamespace(states=SimpleNamespace(get=lambda _id: None))
        with unittest.mock.patch.object(hub_view, "todos", return_value=[]), \
                unittest.mock.patch.object(hub_view.reader, "origins", return_value={}), \
                unittest.mock.patch.object(hub_view, "contract_supposed", return_value=[]):
            return hub_view.build_sources(hass, c)[0]

    def test_the_sheets_answer_is_given_even_beside_an_own_one(self):
        self.assertEqual(self.source(None, {"chauffage": "poele_granules"})["fiche"], "pellets")
        kept = self.source("gas", {"chauffage": "poele_granules"})
        self.assertEqual((kept["id"], kept["fiche"]), ("gaz", "pellets"))   # an answer already saved still wins
        self.assertIsNone(self.source(None, {})["fiche"])

    def test_the_panel_shows_every_answer_taken_in_the_sheets_words(self):
        panel = (ROOT / "frontend" / "panel.ts").read_text(encoding="utf-8")
        block = panel[panel.index("private readInSheet("):panel.index("/* ── Extensions (H8)")]
        for key in (*house.KEYS, "surface"):
            self.assertTrue(f"said('{key}')" in block or f"f.{key}" in block, key)
        words = panel[panel.index("const SHEET_WORDS"):panel.index("/** « L’étiquette de votre maison »")]
        for key, values in (*socle.HOUSE_CHOICES.items(), *socle.HOUSE_MULTI.items()):
            if key in house.KEYS and key != "dpe":
                line = re.search(rf"^ {key}:\{{(.*?)\}}", words, flags=re.S | re.M).group(1)
                self.assertEqual(re.findall(r"'?(\w+)'?:'", line), list(values), key)


if __name__ == "__main__":
    unittest.main()
