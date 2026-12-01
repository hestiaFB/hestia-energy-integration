"""Issue 40: a heat pump named « PAC », put in « Chauffage » by the household, was asked « Oublié ? » all day and
counted as standby. The household's group wins over the name everywhere, and the heating is no standby. An invented
home, no real reading."""
from datetime import datetime, timedelta
from types import SimpleNamespace
import unittest
from zoneinfo import ZoneInfo

from replay import ROOT  # noqa: F401 - puts the engine on the path
from engine import advice, baseline, cards, hub, sources
from engine.stats import Hour, Series

PARIS = ZoneInfo("Europe/Paris")
END = datetime(2026, 11, 30, 0, tzinfo=PARIS)
DAYS = 30


def home(pump_group="chauffage", pump_name="PAC"):
    """A home drawing 150 W all the time (box, fridge), a heat pump drawing 1.2 kW all night and 400 W by day, and a
    fridge measured at 60 W."""
    start = END - timedelta(days=DAYS)
    hours = [start + timedelta(hours=k) for k in range(DAYS * 24)]
    pump = lambda t: 1.2 if t.astimezone(PARIS).hour < 6 else 0.4             # noqa: E731
    bought = Series("sensor.achat", [Hour(t, 0.15 + pump(t)) for t in hours])

    def reading(stat, name, values, group=None):
        meter = sources.Meter("device", stat, name, group=group)
        return SimpleNamespace(meter=meter, series=Series(stat, [Hour(t, values(t)) for t in hours]))
    devices = [reading("sensor.pac_energie", pump_name, pump, pump_group),
               reading("sensor.frigo_energie", "Frigo", lambda t: 0.06)]
    return SimpleNamespace(tz=PARIS, bought=bought, of=lambda kind: devices if kind == "device" else [])


class TheGroupWins(unittest.TestCase):
    def test_pac_and_heat_pump_are_heating_by_their_name(self):
        for name in ("PAC", "PAC salon", "Pompe à chaleur", "Heat pump", "sensor.pac_energy"):
            self.assertEqual(advice.kind_of(name), "chauffage", name)
        # Not inside another word.
        self.assertEqual(advice.kind_of("Espace jeux"), "autre")
        self.assertEqual(advice.kind_of("Pack batterie"), "autre")

    def test_the_households_group_wins_over_the_name(self):
        self.assertEqual(advice.kind_of("Prise 3", "sensor.prise_3", "chauffage"), "chauffage")
        self.assertEqual(advice.kind_of("Prise 3", "sensor.prise_3", "eau_chaude"), "chauffe_eau")
        # A radiator the household put in « Le reste » is no longer heating; a group that agrees keeps the kind.
        self.assertEqual(advice.kind_of("Radiateur bureau", "", "reste"), "autre")
        self.assertEqual(advice.kind_of("Lave-linge", "", "cuisine_linge"), "machine")
        self.assertEqual(advice.kind_of("Lave-linge", "", None), "machine")

    def test_the_page_carries_the_households_groups(self):
        page = sources.EnergyPage("2026", devices=[sources.Meter("device", "sensor.prise_3", "Prise 3")])
        page = sources.with_groups(page, {"sensor.prise_3": "chauffage"})
        self.assertEqual(advice.kind_of_meter(page.devices[0]), "chauffage")
        self.assertEqual(hub.guess_group("Prise 3"), "reste")   # the hub still shows its guess beside the choice


class TheHeatingIsNoStandby(unittest.TestCase):
    def test_the_baseload_leaves_the_heat_pump_out(self):
        h = home()
        self.assertEqual(baseline.baseload(h.bought, PARIS).watts, 1350)        # before: the heat pump read as standby
        self.assertEqual(baseline.baseload(baseline.standby(h), PARIS).watts, 150)

    def test_without_any_heating_measured_the_series_is_the_bought_one(self):
        h = home(pump_group="reste", pump_name="Prise 3")
        self.assertIs(baseline.standby(h), h.bought)

    def test_the_night_card_lists_no_heating(self):
        h = home()
        found = cards.night_devices(h, (END - timedelta(days=1)).date(), 150, 0.2)
        self.assertEqual([r["nom"] for r in found["appareils"]], ["Frigo"])
        self.assertEqual(found["sans_prise_w"], 90)

    def test_an_hour_whose_heating_is_unknown_is_unknown(self):
        h = home()
        pump = h.of("device")[0].series
        pump.hours[2] = Hour(pump.hours[2].start, None)
        self.assertIsNone(baseline.standby(h).hours[2].kwh)


if __name__ == "__main__":
    unittest.main()
