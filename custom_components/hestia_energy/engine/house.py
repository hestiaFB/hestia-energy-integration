"""« Ma maison » (socle 1.25) as Énergie reads it: what the household said once, for every brick, on the hub.

Plain Python, no Home Assistant import. Énergie takes from the sheet only what it needs, and only where it has not been
told already: its own answers and what it finds on the Energy page come first, nothing of its own is removed (Frank,
3 Dec. 2026: « le socle commun est une base, chaque brique vient puiser si nécessaire »). What it takes:
- the stove's fuel: a « gas » source of the Energy page named like a stove is pellets or gas, from the heating said on
  the sheet, so that the question is not asked a second time in Sources;
- the hot water: an electric tank (or a heat pump one) is worth measuring and driving; a boiler or the sun is not;
- the people living here: the water heater's first need, until it has learned its own;
- the people and the heated surface: the last twelve months per person and per m².
- the type, the period and the real DPE letter: beside the home's label (engine/label.py), as a reference only.
"""
from __future__ import annotations

# What Énergie keeps of the sheet (socle.async_home): the answers it reads, and the heated surface.
KEYS = ("chauffage", "appoint", "eau", "habitants", "type", "annee", "dpe")
ELECTRIC_WATER = ("ballon", "thermodynamique")
OTHER_WATER = ("chaudiere", "solaire")
# The water heater's need before it is learned: a few litres of hot water a person, and the tank's own losses. Two
# people make about the 5 kWh Énergie took for every home until 1.1.0b1, five people 9 kWh.
NEED_PER_PERSON_KWH = 1.6
NEED_LOSSES_KWH = 1.0
NEED_BOUNDS = (2.5, 15.0)


def of_sheet(home: dict | None) -> dict:
    """What Énergie keeps of the sheet: the answers it reads and the heated surface; {} for a sheet not read."""
    if not isinstance(home, dict):
        return {}
    said = home.get("house") or {}
    out = {k: said[k] for k in KEYS if said.get(k) is not None}   # an empty list is an answer: « Aucun »
    if isinstance(home.get("surface"), (int, float)) and home["surface"] > 0:
        out["surface"] = home["surface"]
    return out


def stove_fuel(own: str | None, house: dict) -> str | None:
    """What a stove declared as gas burns: Énergie's own answer first (Sources), else the sheet's heating when it says
    only one of them (pellets, or a gas boiler), else None (still to be asked)."""
    if own in ("pellets", "gas"):
        return own
    pellets = house.get("chauffage") == "poele_granules" or "poele" in (house.get("appoint") or [])
    gas = house.get("chauffage") == "gaz"
    if pellets != gas:
        return "pellets" if pellets else "gas"
    return None


def hot_water(house: dict) -> str | None:
    """« electrique » for a tank on electricity, « autre » for a boiler or the sun, None when not said."""
    water = house.get("eau")
    return "electrique" if water in ELECTRIC_WATER else "autre" if water in OTHER_WATER else None


def starting_need(house: dict) -> float | None:
    """The water heater's daily need in kWh before it is learned, from the people living here; None when not said."""
    people = house.get("habitants")
    if not isinstance(people, (int, float)) or people <= 0:
        return None
    low, high = NEED_BOUNDS
    return round(min(high, max(low, NEED_LOSSES_KWH + NEED_PER_PERSON_KWH * people)), 1)


def per_home(house: dict, twelve: dict | None) -> dict | None:
    """The last twelve months per person and per m² heated, and the water heater's share, from what is known."""
    if not twelve or not twelve.get("kwh"):
        return None
    kwh, euros = twelve["kwh"], twelve.get("euros")
    out: dict = {}
    people, surface = house.get("habitants"), house.get("surface")
    if isinstance(people, (int, float)) and people > 0:
        out["par_personne"] = {"habitants": people, "kwh": round(kwh / people),
                               "euros": None if euros is None else round(euros / people)}
    if isinstance(surface, (int, float)) and surface > 0:
        out["par_m2"] = {"surface": surface, "kwh": round(kwh / surface, 1),
                         "euros": None if euros is None else round(euros / surface, 2)}
    heater = twelve.get("chauffe_eau_kwh")
    if heater:
        out["eau_chaude"] = {"kwh": round(heater), "part": round(min(100.0, heater / kwh * 100))}
    return out or None
