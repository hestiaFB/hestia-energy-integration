"""« L'étiquette de votre maison » (1.1.0b1, Frank on 3 Dec. 2026): the home's real use over twelve months, on the scale
of the French energy label (DPE). Plain Python, no Home Assistant import.

What is counted, as the DPE counts it: the electricity bought (×1.9, its primary energy factor from 1 January 2026),
the gas and the pellets (×1), over the last twelve whole months, divided by the heated surface of « Ma maison ». The DPE
leaves out cooking, washing and the screens: the devices of those groups measured on the Energy page are taken out (the
letter), and the whole home is said beside it. It is never called a DPE: the DPE is computed for a standard use, this is
the home's own. No letter at all, rather than a flattering one, while a heating is not counted (wood, oil, a stove not
yet counted over a year) or a year is not known.
"""
from __future__ import annotations

ELECTRICITY_FACTOR = 1.9          # primary energy factor of electricity in the DPE since 1 January 2026
PELLETS_KWH_PER_KG = 4.6          # lower heating value of wood pellets, about
GAS_KWH_PER_M3 = 11.2             # natural gas in France, about (the bills' conversion factor)
SCALE = (("A", 70), ("B", 110), ("C", 180), ("D", 250), ("E", 330), ("F", 420), ("G", None))
COVERED = 0.9                     # share of the year's hours (or days) a figure needs to stand for the year
SMALL = 40                        # below, the DPE raises its thresholds: no letter
# Groups of the Appareils page the DPE does not count (its five uses: heating, hot water, cooling, lighting, fans).
OUTSIDE_DPE = ("cuisine_linge", "reste")
# The letters a home of each period has most often (an indication, from the DPE seen in France; never a judgement).
PERIODS = {"avant_1948": ("d’avant 1948", ("E", "F")), "1948_1974": ("de 1948 à 1974", ("E", "F")),
           "1975_2000": ("de 1975 à 2000", ("D", "E")), "2001_2012": ("de 2001 à 2012", ("C", "D")),
           "apres_2012": ("d’après 2012", ("B", "C"))}
HOMES = {"maison": "Une maison", "mitoyenne": "Une maison mitoyenne", "appartement": "Un appartement"}


def letter(value: float) -> str:
    return next(name for name, top in SCALE if top is None or value <= top)


def following(value: float) -> dict | None:
    """The better letter and how many kWh/m² are missing to reach it; None in A."""
    names = [name for name, _ in SCALE]
    i = names.index(letter(value))
    if i == 0:
        return None
    name, top = SCALE[i - 1]
    return {"lettre": name, "ecart": max(1, round(value - top))}


def period(house: dict) -> dict | None:
    """« Une maison de 2001 à 2012 est le plus souvent en C ou en D. », from the type and the period of « Ma maison »."""
    found = PERIODS.get(house.get("annee"))
    if not found:
        return None
    words, letters = found
    home = HOMES.get(house.get("type"), "Une maison")
    return {"lettres": list(letters), "texte": f"{home} {words} est le plus souvent en {letters[0]} ou en {letters[1]}."}


def _no(kind: str, title: str, text: str, **more) -> dict:
    return {"pret": False, "manque": {"id": kind, "titre": title, "texte": text}, **more}


def compute(year: dict | None, house: dict) -> dict:
    """The label from the year's figures (coordinator, engine-side: `year`) and « Ma maison » (engine/house.py)."""
    base = {"epoque": period(house), "dpe": house.get("dpe")}
    surface = house.get("surface")
    heating, extra = house.get("chauffage"), house.get("appoint") or []
    if not isinstance(surface, (int, float)) or surface <= 0:
        return _no("surface", "Il manque la surface chauffée", "Dites-la dans Ma maison : l’étiquette se calcule aussitôt.", **base)
    if surface < SMALL:
        return _no("petite", "Moins de 40 m²", "Sous 40 m², le DPE relève ses seuils : Hestia ne pose pas de lettre.", **base)
    burnt = [word for key, word in (("fioul", "le fioul"), ("bois", "le bois")) if heating == key or key in extra]
    if burnt:
        return _no("non_compte", f"{burnt[0].capitalize()} n’est pas compté",
                   "Hestia ne le mesure pas : une lettre sans lui flatterait la maison.", **base)
    year = year or {}
    electricity = year.get("electricite_kwh")
    if electricity is None:
        months = year.get("mois_connus") or 0
        return _no("annee", "Il faut un an de mesures", f"Encore {max(1, 12 - months)} mois : un hiver manquant fausserait tout.",
                   mois_connus=months, **base)
    pellets = year.get("granules_kwh")
    if pellets is None and (heating == "poele_granules" or "poele" in extra or year.get("poele")):
        return _no("granules", "Le poêle n’est pas encore compté",
                   "Hestia Chauffage donne les granulés de chaque jour : l’étiquette viendra après un an."
                   if year.get("chauffage_present") else "Avec Hestia Chauffage, ses granulés seront comptés.", **base)
    gas = year.get("gaz_kwh")
    if (year.get("gaz") and gas is None) or (heating == "gaz" and not year.get("gaz")):
        return _no("gaz", "Le gaz n’est pas compté sur un an",
                   "Il faut le compteur de gaz dans la page Énergie, avec un an de mesures.", **base)
    appliances = min(year.get("appareils_kwh") or 0.0, electricity)
    parts = [{"id": "electricite", "nom": "Électricité", "kwh": round(electricity - appliances),
              "ep": round((electricity - appliances) * ELECTRICITY_FACTOR)}]
    if gas:
        parts.append({"id": "gaz", "nom": "Gaz", "kwh": round(gas), "ep": round(gas)})
    if pellets:
        parts.append({"id": "granules", "nom": "Granulés", "kwh": round(pellets), "ep": round(pellets)})
    counted = sum(p["ep"] for p in parts)
    value = round(counted / surface)
    whole = round((counted + appliances * ELECTRICITY_FACTOR) / surface)
    return {"pret": True, "lettre": letter(value), "kwh_m2": value, "suivante": following(value), "surface": surface,
            "parts": parts, "compte_kwh": counted, "appareils_kwh": round(appliances),
            "appareils_ep": round(appliances * ELECTRICITY_FACTOR),
            "maison": {"kwh_m2": whole, "lettre": letter(whole)}, "du": year.get("du"), "au": year.get("au"), **base}
