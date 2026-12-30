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
    day: int = 1                       # the day the bill's month starts (1.2.0b6, issue 49): the 12th, from 12 to 11


    @classmethod
    def of(cls, settings: dict, sensor_kwh: float | None) -> Setting | None:
        provider = settings.get("vbat_provider")
        if provider not in PROVIDERS:
            return None
        try:
            on = date.fromisoformat(settings["vbat_date"]) if settings.get("vbat_date") else None
        except ValueError:
            on = None
        try:
            day = min(28, max(1, int(settings.get("vbat_jour") or settings.get("jour_facture") or 1)))
        except (TypeError, ValueError):
            day = 1
        return cls(provider, settings.get("vbat_kwh"), on, settings.get("vbat_price"), sensor_kwh, day)


def _month_after(first: datetime, day: int, tz: tzinfo) -> datetime:
    """The start of the bill's month after the one starting at `first`, on `day` (1 to 28)."""
    return datetime(first.year + first.month // 12, first.month % 12 + 1, day, tzinfo=tz)


def _bill_months(year: datetime, local: datetime, day: int, tz: tzinfo) -> list[tuple[datetime, datetime]]:
    """The bill's months from the one holding the 1st of January to the one holding now: from the 1st to the 1st by
    default, from the 12th to the 11th with `day` 12 (issue 49). 13 at most."""
    first = datetime(year.year - 1, 12, day, tzinfo=tz) if day > 1 else year
    out = []
    while first <= local:
        last = _month_after(first, day, tz)
        out.append((first, last))
        first = last
    return out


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


def _forward(sent: dict, bought: dict, hours: list[datetime], level: float, rows: dict | None = None) -> float:
    """Follow the battery hour by hour from `level`: what is sent fills it, the purchases empty it down to zero.
    Fills `rows` with (in, out, level at the end) when given; returns the level at the end."""
    current = level
    for at in hours:
        s, b = sent.get(at, 0.0), bought.get(at, 0.0)
        current += s
        take = min(current, b)
        current -= take
        if rows is not None:
            rows[at] = (s, take, current)
    return current


def _levels(sent: dict, bought: dict, hours: list[datetime], anchor: datetime, level: float):
    """Each hour: (start, in, out, level at its end), so that the level is `level` at the `anchor` instant.

    After the anchor, followed forward. Before it, the battery is also followed forward, from the lowest level at the
    start of the window that still reaches `level` at the anchor (issue 49). Going back hour by hour cannot tell an
    empty battery from a full one: until 1.2.0b4 a winter piled up (thousands of kWh), and in 1.2.0b4 an empty battery
    stayed empty, so nothing was ever taken back. Forward, every hour is one a battery could have lived. When even an
    empty start ends above the bill's level, the start is empty and the level drops to the bill's at the anchor."""
    before = [h for h in hours if h < anchor]
    after = [h for h in hours if h >= anchor]
    rows: dict[datetime, tuple[float, float, float]] = {}
    if before:
        flows = [(sent.get(h, 0.0), bought.get(h, 0.0)) for h in before]

        def end_of(start: float) -> float:
            current = start
            for s, b in flows:
                current += s
                current -= b if b < current else current
            return current

        low, high = 0.0, max(level, 1.0)
        if end_of(low) < level:
            while end_of(high) < level:
                high *= 2
            for _ in range(24):     # to a millionth of the range: far below a meter's step
                mid = (low + high) / 2
                low, high = (mid, high) if end_of(mid) < level else (low, mid)
            low = high
        _forward(sent, bought, before, low, rows)
    _forward(sent, bought, after, level, rows)
    return rows


def follow(setting: Setting, sent_series: Series | None, bought_series: Series | None, sun_series: Series | None,
           contract: tariff.Contract, table: dict, tz: tzinfo, now: datetime) -> dict | None:
    """What the card and the hub show. None without an anchor (no level typed and no sensor) or without the sending."""
    if sent_series is None:
        return None
    local = now.astimezone(tz)
    year = datetime(local.year, 1, 1, tzinfo=tz)
    # From the bill's month that holds the 1st of January (it may start in December), and a whole year back at least.
    start = min(_bill_months(year, year, setting.day, tz)[0][0],
                local.replace(hour=0, minute=0, second=0, microsecond=0) - timedelta(days=366))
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
    months = []
    for first, last in _bill_months(year, local, setting.day, tz):
        got = [rows[k] for k in hours if first <= k < last]
        months.append({"mois": first.date().isoformat(), "au": (last - timedelta(days=1)).date().isoformat(),
                       "entre_kwh": round(sum(v[0] for v in got), 1), "repris_kwh": round(sum(v[1] for v in got), 1),
                       "niveau_kwh": round(got[-1][2], 1) if got else None})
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
        "mois": months, "jour_facture": setting.day,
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
