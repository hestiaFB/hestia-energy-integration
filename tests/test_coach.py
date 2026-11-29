"""« Pour économiser », noté (engine/coach.py, Frank 29 Nov. 2026): yesterday, the seven days and the month, each device's
lines (what happened, better, the gain) and a mark on Hestia Comfort's scale. An invented home, no real reading."""
from datetime import datetime, timedelta
from types import SimpleNamespace
import unittest
from zoneinfo import ZoneInfo

from replay import ROOT  # noqa: F401 - puts the engine on the path
from engine import coach, tariff
from engine.stats import Hour, Series

PARIS = ZoneInfo("Europe/Paris")
NOW = datetime(2026, 11, 29, 9, tzinfo=PARIS)
DAYS = 70


def home(washer_hour=10, night_w=190, panels=True, heater_hour=3, heating_w=0):
    """The washing machine (1 kWh) every day at `washer_hour`; the water heater (2 kWh) at `heater_hour`; the baseload
    `night_w` all day. With panels, 2 kWh sent from 11 h to 15 h every day (nothing taken by the house then)."""
    start = (NOW - timedelta(days=DAYS)).replace(hour=0)
    hours = [start + timedelta(hours=k) for k in range(DAYS * 24 + 9)]
    local = lambda t: t.astimezone(PARIS).hour                                 # noqa: E731
    sunny = lambda t: panels and 11 <= local(t) < 15                           # noqa: E731
    washer = lambda t: 1.0 if local(t) == washer_hour else 0.0                 # noqa: E731
    heater = lambda t: 2.0 if local(t) == heater_hour else 0.0                 # noqa: E731
    base = night_w / 1000
    cold = lambda t: heating_w / 1000 if t >= NOW - timedelta(days=2) else 0.0  # noqa: E731 - a cold night, yesterday
    use = lambda t: base + washer(t) + heater(t) + cold(t)                     # noqa: E731
    sun_kwh = lambda t: 2.0 + (use(t) if sunny(t) else 0.0) if sunny(t) else 0.0  # noqa: E731
    bought = Series("sensor.achat", [Hour(t, 0.0 if sunny(t) else use(t)) for t in hours])
    sent = Series("sensor.revente", [Hour(t, 2.0 if sunny(t) else 0.0) for t in hours]) if panels else None
    sun = Series("sensor.soleil", [Hour(t, sun_kwh(t)) for t in hours]) if panels else None

    def reading(stat, name, series):
        return SimpleNamespace(meter=SimpleNamespace(stat=stat, name=name, included_in=None, kind="device"), series=series)
    devices = [reading("sensor.lave_linge", "Lave-linge", Series("sensor.lave_linge", [Hour(t, washer(t)) for t in hours])),
               reading("sensor.chauffe_eau", "Chauffe-eau", Series("sensor.chauffe_eau", [Hour(t, heater(t)) for t in hours])),
               reading("sensor.frigo", "Frigo", Series("sensor.frigo", [Hour(t, 0.05) for t in hours]))]
    return SimpleNamespace(tz=PARIS, bought=bought, sent=sent, sun=sun, metered=lambda: [(bought, None)],
                           of=lambda kind: devices if kind == "device" else [])


class TheMark(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.table = tariff.load_regulated()
        cls.contract = tariff.Contract(tariff.HPHC, 9, tariff.parse_offpeak("0:13-8:20"), export_price=0.1276)

    def found(self, kind="jour", **kw):
        return coach.summary(kind, home(**kw), self.contract, self.table, NOW)

    def test_the_letters_are_comforts(self):
        self.assertEqual([coach.letter(s) for s in (100, 85, 84.6, 70, 55, 40, 39)], ["A", "A", "A", "B", "C", "D", "E"])
        self.assertIsNone(coach.letter(None))

    def test_yesterday_a_washing_at_10_h_costs_and_says_better(self):
        f = self.found()
        self.assertEqual((f["titre"], f["jours"], f["du"]), ("Hier", 1, "2026-11-28"))
        washer = next(r for r in f["appareils"] if r["nom"] == "Lave-linge")
        self.assertIn("Lancé à 10 h, au prix fort", washer["passe"])
        # That day had sun to spare from 11 h: the sun is cheaper than the night.
        self.assertTrue(washer["mieux"].startswith("Au soleil, entre 11 h et 15 h"), washer["mieux"])
        self.assertGreater(washer["gain"], 0.05)
        moments = next(t for t in f["tuiles"] if t["id"] == "moments")
        self.assertEqual(moments["valeur"], "0 %")
        self.assertEqual(moments["lettre"], "E")

    def test_without_sun_the_night_is_the_better_moment(self):
        washer = next(r for r in self.found(panels=False)["appareils"] if r["nom"] == "Lave-linge")
        self.assertIn("départ différé à 0 h 30", washer["mieux"])

    def test_a_washing_in_the_sun_is_well_played(self):
        f = self.found(washer_hour=12)
        washer = next(r for r in f["appareils"] if r["nom"] == "Lave-linge")
        self.assertIn("au soleil", washer["passe"])
        self.assertEqual(washer["mieux"], "Bien joué, rien de mieux à faire.")
        self.assertIsNone(washer["gain"])
        self.assertEqual(next(t for t in f["tuiles"] if t["id"] == "moments")["lettre"], "A")

    def test_the_baseload_tile(self):
        f = self.found(night_w=190)
        veille = next(t for t in f["tuiles"] if t["id"] == "veille")
        self.assertEqual(veille["valeur"], "190 W")
        self.assertEqual(veille["note"], round(100 * (300 - 190) / 250))
        self.assertEqual(next(t for t in self.found(night_w=40)["tuiles"] if t["id"] == "veille")["note"], 100)
        self.assertEqual(next(t for t in self.found(night_w=400)["tuiles"] if t["id"] == "veille")["note"], 0)

    def test_a_night_of_heating_is_not_the_baseload(self):
        # The « Veille » card reads 191 W while one cold night's lowest hour read 659 W: the mark reads as the card.
        veille = next(t for t in self.found(heating_w=470)["tuiles"] if t["id"] == "veille")
        self.assertEqual(veille["valeur"], "190 W")

    def test_the_water_heater_at_night_is_at_its_best(self):
        f = self.found()
        heater = next(t for t in f["tuiles"] if t["id"] == "chauffe_eau")
        self.assertEqual(heater["lettre"], "A")
        row = next(r for r in f["appareils"] if r["nom"] == "Chauffe-eau")
        self.assertEqual(row["mieux"], "Déjà au mieux.")
        at_noon = next(t for t in self.found(heater_hour=18)["tuiles"] if t["id"] == "chauffe_eau")
        self.assertLess(at_noon["note"], 85)
        # The same reference as the « Chauffe-eau » card: the same water in the off-peak hours only.
        late = next(r for r in self.found(heater_hour=18)["appareils"] if r["nom"] == "Chauffe-eau")
        self.assertTrue(late["mieux"].startswith("En heures creuses seules : "), late["mieux"])

    def test_the_sun_kept(self):
        sun = next(t for t in self.found()["tuiles"] if t["id"] == "soleil")
        self.assertEqual(sun["nom"], "Soleil gardé")
        self.assertNotIn("soleil", {t["id"] for t in self.found(panels=False)["tuiles"]})

    def test_the_mark_weighs_the_tiles_by_their_euros(self):
        f = self.found()
        tiles = [t for t in f["tuiles"] if t["note"] is not None and t["enjeu"] > 0]
        mean = sum(t["note"] * t["enjeu"] for t in tiles) / sum(t["enjeu"] for t in tiles)
        self.assertAlmostEqual(f["note"], mean, delta=1)
        self.assertEqual(f["lettre"], coach.letter(f["note"]))

    def test_the_sentence_and_how_to_reach_a(self):
        f = self.found()
        self.assertTrue(f["resume"].startswith("Hier, "), f["resume"])
        self.assertIn("auraient pu être évités", f["resume"])
        self.assertIn("par an", f["pour_a"])
        good = self.found(washer_hour=12, night_w=40)
        self.assertIsNone(good["pour_a"])
        self.assertIn("Rien n'aurait pu être évité", good["resume"])

    def test_the_week_and_the_month(self):
        week, month = self.found("semaine"), self.found("mois")
        self.assertEqual((week["jours"], week["titre"]), (7, "Ces 7 jours"))
        self.assertEqual((month["du"], month["titre"]), ("2026-11-01", "Depuis le 1er novembre"))
        washer = next(r for r in week["appareils"] if r["nom"] == "Lave-linge")
        self.assertIn("7 lavages, dont 7 au prix fort", washer["passe"])
        # The same home every day: the mark is the same as the week before.
        self.assertEqual(week["ecart"], 0)

    def test_the_heating_is_never_judged(self):
        ids = {t["id"] for k in coach.PERIODS for t in self.found(k)["tuiles"]}
        self.assertFalse({"chauffage"} & ids)


if __name__ == "__main__":
    unittest.main()
