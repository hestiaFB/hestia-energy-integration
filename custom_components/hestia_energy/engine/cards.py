"""What the detail cards need beyond the reports (maquette des cartes 2, INTERFACE.md § 4.2): one period per card.

Soleil = today · Appareils = today · Pointe = today · Eau = this month · Contrat = this month · Veille = the last
nights · Chauffage = the season (from 1 October). Pure Python: the home's series come in, plain dicts go out (French
keys, rounded, None when unknown, never a guessed value).
"""
from __future__ import annotations

from calendar import monthrange
import dataclasses
from datetime import date, datetime, timedelta, tzinfo

from . import baseline, report, solar, stats, tariff
from .home import Home
from .rows import when
from .tariff import Contract

QUIET_SHARE = 0.2     # « quand tout dort »: the quietest fifth of the night hours of the window
QUIET_MIN_HOURS = 10
DEVICE_MIN_W = 2      # a device under this at night is not worth a line


def _name(reading, names: dict | None) -> str:
    """A device's name in the page, else its entity's own name (never « sensor.salon_prise_tv »)."""
    return reading.meter.name or (names or {}).get(reading.meter.stat) or reading.meter.stat


def _r(value: float | None, n: int = 2) -> float | None:
    return None if value is None else round(value, n)


# --- Soleil · aujourd'hui ---------------------------------------------------------------------------------------

def banner_today(today: dict, sun: bool, avoided: float | None, water: dict | None, gas: dict | None) -> list[dict]:
    """« Aujourd'hui », the card's banner (1.1.0, Frank on 4 Dec. 2026): one tile per energy measured, since midnight,
    the quantity first and the euros under it. The sun: produced, what the home used and what was sold, and what it
    gained (the purchase it avoided, at `avoided` or the day's mean price, plus the resale). The electricity bought and
    its cost, the subscription of the day included. The gas and the water when their meter is on the Energy page."""
    out = []
    produced, sent = today.get("soleil_kwh"), today.get("revendu_kwh") or 0.0
    if sun and produced is not None and produced >= 0.05:
        used = None if today.get("soleil_garde") is None else max(0.0, produced - sent)
        bought, energy = today.get("kwh_achetes") or 0.0, today.get("euros_energie")
        price = avoided if avoided is not None else (energy / bought if energy is not None and bought > 0.1 else None)
        resale = today.get("revendu_euros")
        gain = None if used is None or price is None else round(used * price + (resale or 0.0), 2)
        out.append({"id": "soleil", "kwh": round(produced, 1), "euros": gain,
                    "utilise_kwh": None if used is None else round(used, 1), "revendu_kwh": round(sent, 1)})
    if today.get("kwh_achetes") is not None:
        out.append({"id": "electricite", "kwh": round(today["kwh_achetes"], 1), "euros": today.get("euros")})
    found = (gas or {}).get("aujourdhui")
    if found is not None:
        out.append({"id": "gaz", "kwh": found["kwh"], "euros": found["euros"]})
    if water is not None and water.get("jour_l") is not None:
        price = water.get("prix_m3")
        out.append({"id": "eau", "litres": water["jour_l"],
                    "euros": None if price is None else round(water["jour_l"] / 1000 * price, 2)})
    return out


def sun_today(hours: list[dict]) -> dict | None:
    """The hour the sun gave most today (« entre 11 h et midi : 1,4 kWh »)."""
    best = max((h for h in hours if h.get("soleil")), key=lambda h: h["soleil"], default=None)
    return None if best is None else {"h": best["h"], "kwh": best["soleil"]}


def panel_groups(channel_rows: dict[str, list[dict]], names: dict[str, str], tz: tzinfo, day: date) -> list[dict]:
    """Each group of panels (an inverter's channels: « Sud · voie 1 » and « Sud · voie 2 » → « Sud ») today, in kWh
    from each channel's hourly mean power; the biggest first."""
    out: dict[str, float] = {}
    for channel, rows in channel_rows.items():
        group = (names.get(channel) or channel).split(" · ")[0]
        for start, mean in solar._means(rows):
            if when(start).astimezone(tz).date() != day:
                continue
            out[group] = out.get(group, 0.0) + max(0.0, mean) / 1000
    return [{"nom": n, "kwh": round(k, 2)} for n, k in sorted(out.items(), key=lambda x: -x[1])]


def night_devices(home: Home, end: date, baseload_w: float | None, price: float | None, names: dict | None = None) -> dict | None:
    """What each measured device draws when the home is at its quietest at night (the quietest fifth of the night
    hours of the last 28 nights, those the baseload is read on), and what is left « sans prise mesurée ». The heating
    is not a standby: neither listed nor counted (issue 40)."""
    standby = baseline.standby(home)
    if standby is None:
        return None
    tz = home.tz
    first = end - timedelta(days=baseline.WINDOW_DAYS)
    night = {}
    for hour in standby.hours:
        local = hour.start.astimezone(tz)
        if hour.kwh is not None and hour.hours == 1 and baseline.NIGHT[0] <= local.hour < baseline.NIGHT[1] and first < local.date() <= end:
            night[hour.start] = hour.kwh
    if len(night) < QUIET_MIN_HOURS:
        return None
    quiet = sorted(night, key=night.get)[:max(QUIET_MIN_HOURS, int(len(night) * QUIET_SHARE))]
    rows = []
    heating = {id(r) for r in baseline.heating_readings(home)}
    for reading in home.of("device"):
        if reading.meter.included_in or id(reading) in heating:
            continue
        values = {h.start: h.kwh for h in reading.series.hours if h.kwh is not None and h.hours == 1}
        seen = [values[t] for t in quiet if t in values]
        if len(seen) < len(quiet) / 2:
            continue
        watts = sum(seen) / len(seen) * 1000
        if watts >= DEVICE_MIN_W:
            rows.append({"nom": _name(reading, names), "w": round(watts), "euros_par_an": _r(baseline.yearly_euros(round(watts), price), 0)})
    rows.sort(key=lambda r: -r["w"])
    measured = sum(r["w"] for r in rows)
    rest = None if baseload_w is None else baseload_w - measured
    return {"appareils": rows, "mesure_w": measured,
            "sans_prise_w": None if rest is None or rest < DEVICE_MIN_W else round(rest),
            "sans_prise_euros_par_an": None if rest is None or rest < DEVICE_MIN_W else _r(baseline.yearly_euros(round(rest), price), 0)}


def night_drift(history: list[dict], price: float | None) -> dict | None:
    """From the first night of the history to the last one: « passée de 248 W à 194 W depuis le 10 octobre »."""
    if len(history) < 2:
        return None
    first, last = history[0], history[-1]
    gap = last["w"] - first["w"]
    return {"debut_w": first["w"], "debut": first["jour"], "ecart_w": gap,
            "ecart_euros_par_an": _r(baseline.yearly_euros(gap, price), 0)}


# --- Eau · ce mois-ci -------------------------------------------------------------------------------------------

def water_days(series: stats.Series, tz: tzinfo, now: datetime, price_m3: float | None) -> dict:
    """Each day of the month in litres, the biggest one and its cost, the average litres a day."""
    local = now.astimezone(tz)
    first = local.date().replace(day=1)
    days = stats.days(series, tz)
    out = []
    day = first
    while day <= local.date():
        t = days.get(day)
        out.append({"jour": day.isoformat(), "l": None if t is None else round(t.kwh)})
        day += timedelta(days=1)
    known = [d for d in out if d["l"] is not None]
    biggest = max(known, key=lambda d: d["l"], default=None)
    whole = [d["l"] for d in known if d["jour"] != local.date().isoformat()]
    euros = (lambda l: None if price_m3 is None else round(l / 1000 * price_m3, 2))  # noqa: E731
    return {"jours": out,
            "plus_gros": None if biggest is None else {**biggest, "euros": euros(biggest["l"])},
            "l_par_jour": round(sum(whole) / len(whole)) if whole else None,
            "euros_100_l": None if price_m3 is None else round(price_m3 / 10, 2)}


# --- Appareils · aujourd'hui ------------------------------------------------------------------------------------

def devices_today(home: Home, today: report.Period, names: dict | None = None) -> dict | None:
    """Each measured device since midnight, in kWh and in euros at the day's average price of a kWh used (the sun
    shared out equally: what was bought costs, the sun kept costs nothing); and what no plug measures."""
    devices = [r for r in home.of("device") if not r.meter.included_in]
    if not devices:
        return None
    used = today.used_kwh
    price = today.energy_eur / used if today.energy_eur is not None and used > 0 else None
    rows = []
    for reading in devices:
        total = stats.total(reading.series, today.start, today.end)
        if total.kwh > 0.005:
            rows.append({"nom": _name(reading, names), "kwh": round(total.kwh, 2),
                         "euros": None if price is None else round(total.kwh * price, 2)})
    rows.sort(key=lambda r: -r["kwh"])
    measured = sum(r["kwh"] for r in rows)
    return {"appareils": rows, "mesure_kwh": round(measured, 2), "maison_kwh": round(used, 2),
            "sans_prise_kwh": round(used - measured, 2) if used - measured >= 0.05 else None,
            "prix_moyen": _r(price, 4)}


# --- Pointe · aujourd'hui ---------------------------------------------------------------------------------------

def peak_today(hours: list[dict], kva: float | None) -> dict | None:
    """The busiest hour bought from the grid today (an hour's mean, in kW) and its share of the subscribed power."""
    best = max((h for h in hours if h.get("achat") is not None), key=lambda h: h["achat"], default=None)
    if best is None:
        return None
    return {"h": best["h"], "kw": best["achat"], "part": None if not kva else round(best["achat"] / kva, 3)}


# --- Contrat · ce mois-ci ---------------------------------------------------------------------------------------

def contract_month(home: Home, contract: Contract, table: dict, now: datetime, month: report.Period) -> dict:
    """The prices now, the subscription a month, the share of this month's purchases in off-peak hours, what the Base
    option would have cost this month, and the share from which off-peak hours pay off ((HP − Base) ÷ (HP − HC))."""
    tz = home.tz
    local = now.astimezone(tz)
    today = local.date()
    out: dict = {"prix_hp": None, "prix_hc": None, "prix_base": None, "abonnement_mois": None,
                 "part_hc": None, "base_euros": None, "seuil_hc": None}
    per_day = tariff.subscription(contract, table, today)
    if per_day is not None:
        out["abonnement_mois"] = round(per_day * monthrange(today.year, today.month)[1], 2)
    base_price = contract.prices.get(tariff.BASE) if contract.option == tariff.BASE else None
    base_price = base_price or tariff.regulated_price(table, today, tariff.BASE, contract.kva)
    out["prix_base"] = _r(base_price, 4)
    if contract.option != tariff.HPHC:
        return out
    hp = tariff.price_at(contract, table, now, tz, tariff.HP)
    hc = tariff.price_at(contract, table, now, tz, tariff.HC)
    out["prix_hp"], out["prix_hc"] = _r(hp, 4), _r(hc, 4)
    # This month's purchases in off-peak hours: by the meter's own period, else by the learned hours.
    kwh = {tariff.HP: 0.0, tariff.HC: 0.0}
    for series, period in home.metered():
        for hour in series.hours:
            if not (month.start <= hour.start < month.end) or hour.kwh is None:
                continue
            if period in kwh:
                kwh[period] += hour.kwh
            elif contract.offpeak is not None and hour.hours == 1:
                kwh[tariff.HC if contract.offpeak.contains(hour.start, tz) else tariff.HP] += hour.kwh
    total = kwh[tariff.HP] + kwh[tariff.HC]
    if total > 0:
        out["part_hc"] = round(kwh[tariff.HC] / total, 3)
    if base_price is not None:
        base = report.period(home, dataclasses.replace(contract, option=tariff.BASE, prices={}, colors={}, subscription_year=None,
                                                meter_prices={}), table, month.start, month.end)
        out["base_euros"] = _r(base.eur)
        if hp is not None and hc is not None and hp > hc:
            out["seuil_hc"] = round(max(0.0, (hp - base_price) / (hp - hc)), 3)
    return out
