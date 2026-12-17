"""The virtual battery (1.2.0b2, issue 49): the surplus sent to the grid kept by the supplier (Urban Solar, MyLight…),
and taken back by the purchases, which then cost only the network's share.

Pure Python. Nothing new is measured: each hour, what the Energy page sent fills the battery and what it bought empties
it, down to zero; past zero the purchases are paid in full. The level is known at one instant (the anchor): the last
bill's level at its date, typed in Réglages, or a sensor's level now (an integration of the supplier, the household's
own). From there it is followed forward to now and back over the year: an hour back, the level was the one after it,
less what came in, plus what went out (never below zero).
"""
from __future__ import annotations

from dataclasses import dataclass
from datetime import date, datetime, timedelta, tzinfo

from . import tariff
from .stats import Series

HOUR = timedelta(hours=1)
# How far ahead the level is foretold, from the same days a year before.
AHEAD_DAYS = 200
PROVIDERS = ("urban_solar", "mylight", "autre")


@dataclass(frozen=True)
class Setting:
    provider: str
    level_kwh: float | None = None     # on the last bill
    on: date | None = None             # the bill's date (its level at midnight that day)
    price: float | None = None         # a kWh taken back: the network's share and taxes, TTC
    sensor_kwh: float | None = None    # a sensor's level now, which comes first

    @classmethod
    def of(cls, settings: dict, sensor_kwh: float | None) -> Setting | None:
        provider = settings.get("vbat_provider")
        if provider not in PROVIDERS:
            return None
        try:
            on = date.fromisoformat(settings["vbat_date"]) if settings.get("vbat_date") else None
        except ValueError:
            on = None
        return cls(provider, settings.get("vbat_kwh"), on, settings.get("vbat_price"), sensor_kwh)


def _hourly(series: Series | None, start: datetime, end: datetime) -> dict[datetime, float]:
    """kWh by hour; a step covering several hours spread over them, an hour unknown left out."""
    out: dict[datetime, float] = {}
    for h in series.between(start - timedelta(days=2), end) if series else []:
        if h.kwh is None:
            continue
        for i in range(h.hours):
            at = h.start + i * HOUR
            if start <= at < end:
                out[at] = out.get(at, 0.0) + h.kwh / h.hours
    return out


def _levels(sent: dict, bought: dict, hours: list[datetime], anchor: datetime, level: float):
    """Each hour: (start, in, out, level at its end), followed from `level` at the `anchor` instant."""
    rows: dict[datetime, tuple[float, float, float]] = {}
    current = level
    for at in [h for h in hours if h >= anchor]:
        s, b = sent.get(at, 0.0), bought.get(at, 0.0)
        current += s
        take = min(current, b)
        current -= take
        rows[at] = (s, take, current)
    current = level
    for at in reversed([h for h in hours if h < anchor]):
        s, b = sent.get(at, 0.0), bought.get(at, 0.0)
        end = current
        # An empty battery tells nothing of the hour before: it was empty too, the purchases paid in full (issue 49).
        # Before 1.2.0b4 it was taken as full of that hour's purchases, and a whole winter piled up going back
        # (a highest level of thousands of kWh in January).
        before = max(0.0, end - s + b) if end > 0.005 else 0.0
        take = min(before + s, b)
        rows[at] = (s, take, end)
        current = before
    return rows


def follow(setting: Setting, sent_series: Series | None, bought_series: Series | None, sun_series: Series | None,
           contract: tariff.Contract, table: dict, tz: tzinfo, now: datetime) -> dict | None:
    """What the card and the hub show. None without an anchor (no level typed and no sensor) or without the sending."""
    if sent_series is None:
        return None
    local = now.astimezone(tz)
    year = datetime(local.year, 1, 1, tzinfo=tz)
    start = min(year, local.replace(hour=0, minute=0, second=0, microsecond=0) - timedelta(days=366))
    end = now.replace(minute=0, second=0, microsecond=0)
    if setting.sensor_kwh is not None:
        anchor, level = end, setting.sensor_kwh
    elif setting.level_kwh is not None and setting.on is not None:
        anchor, level = max(start, min(end, datetime.combine(setting.on, datetime.min.time(), tz))), setting.level_kwh
    else:
        return None
    sent, bought = _hourly(sent_series, start, end), _hourly(bought_series, start, end)
    hours, at = [], start
    while at < end:
        hours.append(at)
        at += HOUR
    rows = _levels(sent, bought, hours, anchor, level)
    now_level = rows[hours[-1]][2] if hours and anchor < end else level

    def price_of(at: datetime) -> float | None:
        return tariff.price_at(contract, table, at, tz,
                               color=(contract.colors or {}).get((at.astimezone(tz) - timedelta(hours=6)).date()))

    def sums(first: datetime, last: datetime) -> dict:
        got = {k: v for k, v in rows.items() if first <= k < last}
        taken = sum(v[1] for v in got.values())
        full = [v[1] * p for k, v in got.items() if v[1] and (p := price_of(k)) is not None]
        paid = None if setting.price is None else taken * setting.price
        saved = None if paid is None or len(full) < sum(1 for v in got.values() if v[1]) else sum(full) - paid
        return {"entre_kwh": round(sum(v[0] for v in got.values()), 2), "repris_kwh": round(taken, 2),
                "repris_euros": None if paid is None else round(paid, 2),
                "economise_euros": None if saved is None else round(saved, 2)}

    midnight = local.replace(hour=0, minute=0, second=0, microsecond=0)
    in_year = {k: v for k, v in rows.items() if k >= year}
    top = max(in_year.items(), key=lambda kv: kv[1][2], default=None)
    months, first = [], year
    for _ in range(12):
        last = datetime(first.year + first.month // 12, first.month % 12 + 1, 1, tzinfo=tz)
        if first > local:
            break
        got = [rows[k] for k in hours if first <= k < last]
        months.append({"mois": first.date().isoformat(), "entre_kwh": round(sum(v[0] for v in got), 1),
                       "repris_kwh": round(sum(v[1] for v in got), 1),
                       "niveau_kwh": round(got[-1][2], 1) if got else None})
        first = last
    # Bought in full against all the home used, with and without the battery (the sun measured, else unknown).
    bought_year = sum(v for k, v in bought.items() if k >= year)
    used = None if sun_series is None else bought_year + sum(_hourly(sun_series, year, end).values()) \
        - sum(v for k, v in sent.items() if k >= year)
    taken_year = sum(v[1] for v in in_year.values())
    shares = None
    if used:
        shares = {"sans": round(min(1.0, bought_year / used) * 100), "avec": round(min(1.0, (bought_year - taken_year) / used) * 100)}
    return {
        "fournisseur": setting.provider, "source": "capteur" if setting.sensor_kwh is not None else "facture",
        "depuis": None if setting.sensor_kwh is not None else setting.on.isoformat(),
        "niveau_kwh": round(now_level, 1),
        "plus_haut": None if top is None else {"kwh": round(top[1][2], 1), "jour": top[0].astimezone(tz).date().isoformat()},
        "aujourdhui": sums(midnight, end + HOUR),
        "annee": {**sums(year, end + HOUR),
                  "charge_max_kw": round(max((v[0] for v in in_year.values()), default=0.0), 1),
                  "reprise_max_kw": round(max((v[1] for v in in_year.values()), default=0.0), 1),
                  "achats_plein_tarif": shares},
        "mois": months,
        "prevision": _ahead(sent, bought, now_level, end, tz),
    }


def _ahead(sent: dict, bought: dict, level: float, end: datetime, tz: tzinfo) -> dict | None:
    """The level ahead, from the same days a year before: the day it would be empty, else its lowest point. None
    without those days."""
    year_ago = end - timedelta(days=364)       # same weekday
    known = [k for k in sent if k >= year_ago]
    if len(known) < 24 * 30:
        return None
    current, low, low_at, at = level, level, end, end
    while at < end + timedelta(days=AHEAD_DAYS):
        past = at - timedelta(days=364)
        if past >= end:
            break
        current += sent.get(past, 0.0)
        current -= min(current, bought.get(past, 0.0))
        if current < low:
            low, low_at = current, at
        if current <= 0.05:
            return {"vide_le": at.astimezone(tz).date().isoformat(), "bas_kwh": 0.0, "bas_le": at.astimezone(tz).date().isoformat()}
        at += HOUR
    return {"vide_le": None, "bas_kwh": round(low, 0), "bas_le": low_at.astimezone(tz).date().isoformat()}
