"""The top of the card (palette « Crépuscule », 27 Dec. 2026): every situation of the banner has its short words, and
they keep the values of the long sentence."""
from __future__ import annotations

import re
import unittest

from replay import ROOT  # noqa: F401 - puts the engine on the path
from engine import phrases


def _values(id: str) -> dict:
    keys = set()
    for text in (*phrases.BANNER[id][1:], *(t for t in phrases.SHORT_BANNER.get(id, ()) if t)):
        keys |= set(re.findall(r"\{(\w+)\}", text))
    return {k: "le lave-linge" if k in ("machine", "appareil") else "3" for k in keys}


class ShortBanner(unittest.TestCase):
    def test_every_situation(self):
        for id in phrases.BANNER:
            with self.subTest(id=id):
                b = phrases.banner(id, _values(id))
                self.assertTrue(b["court"], id)
                self.assertTrue(b["rubrique"], id)
                self.assertIn("ligne", b)
                self.assertLessEqual(len(b["court"]), 36, "a short title stays short")
                self.assertEqual(b["court"][:1], b["court"][:1].upper())
                self.assertEqual(b["rubrique"][:1], b["rubrique"][:1].upper())

    def test_machine_capitalised(self):
        b = phrases.banner("machine_heures_pleines", {"machine": "le lave-linge", "heure_hc": "22 h"})
        self.assertEqual(b["rubrique"], "Le lave-linge · heures pleines")
        self.assertEqual(b["court"], "Attendez 22 h la prochaine fois")

    def test_values_of_the_line(self):
        b = phrases.banner("fuite_eau", {"duree": "2 h 10", "litres_par_jour": "180"})
        self.assertEqual(b["rubrique"], "L'eau coule depuis 2 h 10")
        self.assertIn("180 L", b["ligne"])

    def test_nothing_to_do(self):
        b = phrases.banner("rien_hc", {"heure_fin": "6 h"})
        self.assertEqual((b["rubrique"], b["court"]), ("En ce moment", "Rien à faire"))
        self.assertIn("6 h", b["ligne"])


if __name__ == "__main__":
    unittest.main()
