"""« Pour économiser », noté (Frank, 29 Nov. 2026): what happened yesterday, these seven days or this month, what would
have been better and what it would have saved, and a mark to do better, on the scale of Hestia Comfort.

The mark (out of 100, then a letter: A from 85, B from 70, C from 55, D from 40, E below; Comfort's engine/review.py,
the same for Hestia Heating) only judges what the household can change, never the price of a kWh or the weather. It is
the mean of the tiles, each weighed by the euros at stake; a tile without data does not count, it never lowers the mark:

- « Bons moments »: the share of the machines' energy (washing machine, dishwasher, dryer) taken in the sun or in
  off-peak hours; 100 % is 100 points. Not said with neither off-peak hours nor panels (nothing better to aim at).
- « Veille »: what the home draws when everything sleeps (the night's lowest hour, the period's median night): 100 points
  at 50 W or less, 0 at 300 W or more.
- « Soleil gardé », with panels: the share of the production the home used: 100 points at 80 % or more, 0 at 20 % or
  less. Its stake is what the surplus sent would have saved used at home (nothing when the resale pays as much).
- « Chauffe-eau »: what it cost against the same energy at the cheapest price (its sun kept as it was).

The heating is never judged here: it is Hestia Heating's.

Each device of the period says what happened (its starts, the euros), what would have been better (in the sun when that
day had sun to spare, else at the start of the off-peak hours) and the euros it would have saved.

Plain Python, no Home Assistant: one pass over the period's hours (a month: about 720 an hour series), made once a
refresh in the worker thread.
"""
from __future__ import annotations

from dataclasses import dataclass, field
from datetime import date, datetime, timedelta

from . import baseline, phrases, report, tariff
from .advice import kind_of_meter

LETTERS = ((85, "A"), (70, "B"), (55, "C"), (40, "D"))
CYCLE_KWH = 0.2            # an hour above this: the device runs (engine/habits.py)…
CALM_HOURS = 2             # …and a run ends after two hours below it
SPARE_KWH = 1.0            # an hour sending this much: enough sun for a machine…
SPARE_HOURS = 2            # …two hours of it in the day at least
MIN_NIGHTS = 7             # nights known hour by hour before the baseload is marked (as engine/daily.py)
QUIET_W, LOUD_W = 50, 300  # the baseload's 100 and 0 points
STEP_W = 50                # the baseload's gain: 50 W less (engine/daily.py's BASELOAD_STEP_W), never all of it
KEPT_HIGH, KEPT_LOW = 0.8, 0.2
MIN_GAIN = 0.01            # less than a centime is not worth a word
MIN_SUN_KWH = 1.0
PERIODS = ("jour", "semaine", "mois")
_WORDS = {"seche": "séchage", "sèche": "séchage", "lave": "lavage"}


def letter(score: float | None) -> str | None:
    if score is None:
        return None
    return next((name for floor, name in LETTERS if round(score) >= floor), "E")


def bounds(kind: str, today: date) -> tuple[date, date]:
    """The period's first day and the day after its last: always whole days, never today."""
    yesterday = today - timedelta(days=1)
    if kind == "jour":
        return yesterday, today
    if kind == "semaine":
        return today - timedelta(days=7), today
    return yesterday.replace(day=1), today


def previous(kind: str, first: date, end: date) -> tuple[date, date]:
    """The period before, as long (a month: the same days of the month before)."""
    if kind == "mois":
        before = (first - timedelta(days=1)).replace(day=1)
        length = (end - first).days
        stop = min(before + timedelta(days=length), first)
        return before, stop
    length = end - first
    return first - length, first


@dataclass
class Prices:
    peak: float | None          # a kWh outside the off-peak hours (Base: the one price)
    night: float | None         # a kWh in the off-peak hours (None without them)
    sun: float                  # a kWh of sun used: the resale it no longer brings
    offpeak: object = None
    night_start: int | None = None   # the minute a delayed start aims at

    def at(self, start: datetime, tz) -> tuple[float | None, bool]:
        """The price of a bought kWh in that hour, and whether it is off-peak."""
        if self.offpeak is not None and self.offpeak.contains(start + timedelta(minutes=30), tz):
            return self.night, True
        return self.peak, False

    @property
    def cheapest(self) -> float | None:
        known = [p for p in (self.peak, self.night) if p is not None]
        return min(known) if known else None


def prices_of(contract, table: dict, now: datetime, tz) -> Prices:
    """Today's prices (a Tempo day as a blue one: the advice is about the hour, not the colour)."""
    colour = "bleu" if contract.option == tariff.TEMPO else None
    if contract.option == tariff.BASE:
        peak, night = tariff.price_at(contract, table, now, tz), None
    else:
        peak = tariff.price_at(contract, table, now, tz, tariff.HP, colour)
        night = tariff.price_at(contract, table, now, tz, tariff.HC, colour) if contract.offpeak is not None else None
    start = None
    if night is not None and contract.offpeak.ranges_on(now.astimezone(tz).date()):
        first = max(contract.offpeak.ranges_on(now.astimezone(tz).date()), key=lambda r: r.minutes).start
        start = (first + 29) // 30 * 30 % 1440
    return Prices(peak, night, contract.export_price or 0.0, contract.offpeak if night is not None else None, start)


@dataclass
class _Run:
    start: datetime
    kwh: float = 0.0
    sun: float = 0.0
    night: float = 0.0
    peak: float = 0.0
    euros: float = 0.0
    unpriced: bool = False


@dataclass
class _Device:
    name: str
    kind: str
    runs: list[_Run] = field(default_factory=list)

    @property
    def kwh(self) -> float:
        return sum(r.kwh for r in self.runs)

    @property
    def euros(self) -> float:
        return sum(r.euros for r in self.runs)


def _hour_map(series, start: datetime, end: datetime) -> dict[datetime, float]:
    if series is None:
        return {}
    return {h.start: h.kwh for h in series.between(start, end) if h.kwh is not None and h.hours == 1}


def _spare_days(sent: dict[datetime, float], tz) -> dict[date, tuple[int, int]]:
    """The days with sun to spare, and their first and last such hour (« entre 11 h et 16 h »)."""
    hours: dict[date, list[int]] = {}
    for start, kwh in sent.items():
        if kwh >= SPARE_KWH:
            local = start.astimezone(tz)
            hours.setdefault(local.date(), []).append(local.hour)
    return {d: (min(h), max(h) + 1) for d, h in hours.items() if len(h) >= SPARE_HOURS}


def _runs(hours, sent, grid, prices: Prices, tz) -> list[_Run]:
    """A device's runs (an hour above 0.2 kWh starts one, two calm hours end it), each split sun / night / peak."""
    runs: list[_Run] = []
    run, calm, last = None, 0, None
    for hour in hours:
        if hour.kwh is None or hour.hours != 1:
            continue
        kwh = max(0.0, hour.kwh)
        if run is not None and last is not None and hour.start - last > timedelta(hours=1):
            runs.append(run)
            run, calm = None, 0
        last = hour.start
        if kwh > CYCLE_KWH and run is None:
            run = _Run(hour.start.astimezone(tz))
        if run is None:
            continue
        bought = grid.get(hour.start)
        sun = min(kwh, max(0.0, sent.get(hour.start, 0.0) + kwh - bought)) if bought is not None else 0.0
        price, off = prices.at(hour.start, tz)
        rest = kwh - sun
        run.kwh += kwh
        run.sun += sun
        run.night += rest if off else 0.0
        run.peak += 0.0 if off else rest
        if price is None and rest > 0:
            run.unpriced = True
        run.euros += sun * prices.sun + rest * (price or 0.0)
        if kwh > CYCLE_KWH:
            calm = 0
        else:
            calm += 1
            if calm >= CALM_HOURS:
                runs.append(run)
                run, calm = None, 0
    if run is not None:
        runs.append(run)
    return [r for r in runs if r.kwh > CYCLE_KWH]


def _hour(minute: int) -> str:
    h, m = divmod(minute, 60)
    return f"{h} h {m:02d}" if m else f"{h} h"


def _better(run: _Run, prices: Prices, spare: dict) -> tuple[float, str | None]:
    """What the run would have cost at its best moment that day, and that moment in words."""
    bought = run.kwh - run.sun
    options = []
    window = spare.get(run.start.date())
    if window is not None:
        options.append((run.sun * prices.sun + bought * prices.sun, f"au soleil, entre {window[0]} h et {window[1]} h"))
    if prices.night is not None:
        options.append((run.sun * prices.sun + bought * prices.night,
                        f"en départ différé à {_hour(prices.night_start)}" if prices.night_start is not None else "en heures creuses"))
    if not options:
        return run.euros, None
    return min(options, key=lambda o: o[0])


def _score_tile(ident: str, name: str, score: float | None, value: str, text: str, stake: float) -> dict:
    return {"id": ident, "nom": name, "note": None if score is None else round(score), "lettre": letter(score),
            "valeur": value, "texte": text, "enjeu": round(stake, 2)}


def _clip(x: float) -> float:
    return max(0.0, min(100.0, x))


def judge(home, contract, table: dict, start: datetime, end: datetime, prices: Prices, names: dict | None = None) -> dict:
    """One period: the tiles, the mark, each device's lines (what happened, better, the gain)."""
    tz = home.tz
    days = max(1, round((end - start).total_seconds() / 86400))
    sent = _hour_map(home.sent, start, end)
    grid = _hour_map(home.bought, start, end)
    spare = _spare_days(sent, tz) if home.sent is not None else {}

    devices: list[_Device] = []
    for reading in home.of("device"):
        if reading.meter.included_in:
            continue
        name = (reading.meter.name or (names or {}).get(reading.meter.stat) or reading.meter.stat).strip()
        kind = kind_of_meter(reading.meter, name)
        if kind not in ("machine", "chauffe_eau"):
            continue
        found = _runs(reading.series.between(start, end), sent, grid, prices, tz)
        if found:
            devices.append(_Device(name, kind, found))

    tiles, rows, gains = [], [], {}
    machines = [d for d in devices if d.kind == "machine"]
    can_aim = prices.night is not None or home.sent is not None
    if machines and can_aim:
        kwh = sum(d.kwh for d in machines)
        good = sum(r.sun + r.night for d in machines for r in d.runs)
        euros = sum(d.euros for d in machines)
        share = good / kwh if kwh > 0 else 0.0
        tiles.append(_score_tile("moments", "Bons moments", share * 100, f"{round(share * 100)} %",
                                 "des machines au soleil ou en heures creuses", euros))
        gain = 0.0
        for d in machines:
            row, g = _machine_row(d, prices, spare)
            rows.append(row)
            gain += g
        gains["moments"] = gain

    heater = next((d for d in devices if d.kind == "chauffe_eau"), None)
    if heater is not None and heater.euros > 0:
        # Against the same water « en heures creuses seules », as the « Chauffe-eau » card (a plain off-peak contactor):
        # every kWh at the contract's cheapest price. The sun, cheaper, can only do better (the note is then 100).
        best = heater.kwh * (prices.cheapest or 0.0)
        score = _clip(100 * best / heater.euros) if prices.cheapest is not None else None
        gain = max(0.0, heater.euros - best) if prices.cheapest is not None else 0.0
        night = sum(r.night for r in heater.runs) + sum(r.sun for r in heater.runs)
        text = "tout au soleil ou en heures creuses" if heater.kwh and night / heater.kwh >= 0.95 else \
            f"{round(100 * night / heater.kwh)} % au soleil ou en heures creuses" if heater.kwh else ""
        tiles.append(_score_tile("chauffe_eau", "Chauffe-eau", score, f"{phrases.euros(heater.euros)} €", text, heater.euros))
        hours = [r.start.hour for r in heater.runs]
        usual = max(set(hours), key=lambda h: (hours.count(h), -h))
        when = f"à {_hour(usual * 60)}" if len(hours) == 1 else f"surtout vers {_hour(usual * 60)}"
        rows.append({"nom": heater.name, "type": "chauffe_eau",
                     "passe": f"Chauffé {_times(len(heater.runs))}, {when} : {phrases.euros(heater.euros)} €.",
                     "mieux": "Déjà au mieux." if gain < MIN_GAIN else f"En heures creuses seules : {phrases.euros(heater.euros - gain)} €.",
                     "gain": round(gain, 2) if gain >= MIN_GAIN else None})
        gains["chauffe_eau"] = gain

    night_w = _baseload(baseline.standby(home), tz, start, end)
    average = baseline.average_price(prices.peak, prices.night)       # the « Veille » card's price of a constant power
    if night_w is not None and average is not None:
        euros = night_w / 1000 * 24 * days * average
        gain = min(STEP_W, max(0.0, night_w - QUIET_W)) / 1000 * 24 * days * average
        score = _clip(100 * (LOUD_W - night_w) / (LOUD_W - QUIET_W))
        tiles.append(_score_tile("veille", "Veille", score, f"{night_w} W", "quand tout dort", euros))
        if gain >= MIN_GAIN:
            rows.append({"nom": "Veille", "type": "veille",
                         "passe": f"{night_w} W toute la nuit et toute la journée : {phrases.euros(euros)} €.",
                         "mieux": f"Faites le tour avec les prises : {round(gain * 1000 / (24 * days * average))} W de moins, {phrases.euros(euros - gain)} €.",
                         "gain": round(gain, 2)})
        gains["veille"] = gain

    if home.sun is not None and home.sent is not None:
        produced = sum(h.kwh for h in home.sun.between(start, end) if h.kwh is not None)
        sent_kwh = sum(sent.values())
        if produced >= MIN_SUN_KWH:
            kept = max(0.0, min(1.0, (produced - sent_kwh) / produced))
            stake = sent_kwh * max(0.0, (prices.cheapest or 0.0) - prices.sun)
            score = _clip(100 * (kept - KEPT_LOW) / (KEPT_HIGH - KEPT_LOW))
            tiles.append(_score_tile("soleil", "Soleil gardé", score, f"{round(kept * 100)} %",
                                     "de la production prise par la maison", stake))

    weighed = [(t["note"], t["enjeu"]) for t in tiles if t["note"] is not None and t["enjeu"] > 0]
    total_w = sum(w for _, w in weighed)
    mark = sum(n * w for n, w in weighed) / total_w if total_w > 0 else None
    period = report.period(home, contract, table, start, end)
    rows.sort(key=lambda r: -(r["gain"] or 0.0))
    return {"du": start.date().isoformat(), "au": (end - timedelta(days=1)).date().isoformat(), "jours": days,
            "euros": None if period.energy_eur is None else round(period.energy_eur, 2),
            "evitable": round(sum(gains.values()), 2),
            "note": None if mark is None else round(mark), "lettre": letter(mark),
            "tuiles": tiles, "appareils": rows, "_gains": gains}


def _times(n: int) -> str:
    return "une fois" if n == 1 else f"{n} fois"


def _machine_row(d: _Device, prices: Prices, spare: dict) -> tuple[dict, float]:
    word = next((w for k, w in _WORDS.items() if k in d.name.lower()), "cycle")
    paid = [r for r in d.runs if r.peak >= r.kwh / 2]
    gain, moments = 0.0, []
    for r in d.runs:
        cost, when = _better(r, prices, spare)
        if r.euros - cost >= MIN_GAIN and when:
            gain += r.euros - cost
            moments.append(when)
    if len(d.runs) == 1:
        r = d.runs[0]
        where = "au soleil" if r.sun >= r.kwh / 2 else "en heures creuses" if r.night >= r.kwh / 2 else "au prix fort"
        passe = f"Lancé à {_hour(r.start.hour * 60)}, {where} : {phrases.euros(r.euros)} €."
    else:
        plural = word + "s" if word != "cycle" else "cycles"
        passe = (f"{len(d.runs)} {plural}, dont {len(paid)} au prix fort : {phrases.euros(d.euros)} €." if paid
                 else f"{len(d.runs)} {plural}, tous au soleil ou en heures creuses : {phrases.euros(d.euros)} €.")
    if gain < MIN_GAIN:
        mieux = "Bien joué, rien de mieux à faire."
    else:
        moment = max(set(moments), key=moments.count)
        mieux = f"{moment[0].upper()}{moment[1:]} : {phrases.euros(d.euros - gain)} €."
    return {"nom": d.name, "type": "machine", "passe": passe, "mieux": mieux,
            "gain": round(gain, 2) if gain >= MIN_GAIN else None}, gain


def _baseload(series, tz, start: datetime, end: datetime) -> int | None:
    """The baseload at the period's last night, read as the « Veille » card reads it (engine/baseline.py: the 5th
    centile of the night hours of the 28 nights before). Not each night's lowest hour: winter heating lifts it (a
    night of heating read 659 W on Frank's home, a baseload of 191 W), and the mark would blame the heating."""
    if series is None:
        return None
    last = (end - timedelta(hours=12)).astimezone(tz).date()
    found = baseline.baseload(series, tz, end=last, min_nights=MIN_NIGHTS)
    return None if found is None else round(found.watts)


ADVICE = {"moments": "lancez les machines au soleil ou en heures creuses",
          "veille": "coupez 50 W de veille",
          "chauffe_eau": "chauffez l'eau en heures creuses"}


def summary(kind: str, home, contract, table: dict, now: datetime, names: dict | None = None) -> dict | None:
    """One period for the card: its mark, its tiles, its devices, the sentence, how to reach A, the mark before."""
    tz = home.tz
    prices = prices_of(contract, table, now, tz)
    first, end = bounds(kind, now.astimezone(tz).date())
    span = (tariff.day_bounds(first, tz)[0], tariff.day_bounds(end - timedelta(days=1), tz)[1])
    found = judge(home, contract, table, *span, prices, names)
    if not found["tuiles"] and found["euros"] is None:
        return None
    before = previous(kind, first, end)
    old = judge(home, contract, table, tariff.day_bounds(before[0], tz)[0],
                tariff.day_bounds(before[1] - timedelta(days=1), tz)[1], prices, names) if before[1] > before[0] else None
    gains = found.pop("_gains")
    found["ecart"] = None if old is None or old["note"] is None or found["note"] is None else found["note"] - old["note"]
    found["titre"] = {"jour": "Hier", "semaine": "Ces 7 jours"}.get(kind) or f"Depuis le 1er {phrases.month_name(first.month)}"
    found["resume"] = _sentence(found)
    found["pour_a"] = _to_a(found, gains)
    found["periode"] = kind
    return found


def _sentence(f: dict) -> str:
    title = "Hier" if f["jours"] == 1 else f"Ces {f['jours']} jours"
    head = f"{title}, {phrases.euros(f['euros'])} € d'électricité." if f["euros"] is not None else f"{title}."
    rows = [r for r in f["appareils"] if r["gain"]]
    if not rows:
        return head + " Rien n'aurait pu être évité."
    parts = ", ".join(f"{r['nom']} {phrases.euros(r['gain'])} €" for r in rows[:3])
    return f"{head} {phrases.euros(f['evitable'])} € auraient pu être évités : {parts}."


def _to_a(f: dict, gains: dict) -> str | None:
    if f["note"] is None or f["note"] >= LETTERS[0][0]:
        return None
    steps = [ADVICE[k] for k, g in sorted(gains.items(), key=lambda kv: -kv[1]) if g >= MIN_GAIN and k in ADVICE][:2]
    if not steps:
        return None
    text = " et ".join(steps)
    yearly = f["evitable"] * 365 / f["jours"]
    tail = f" À ce rythme, environ {phrases.euros(yearly)} € de moins par an." if yearly >= 1 else ""
    return f"{text[0].upper()}{text[1:]}.{tail}"


def all_periods(home, contract, table: dict, now: datetime, names: dict | None = None) -> dict:
    return {kind: summary(kind, home, contract, table, now, names) for kind in PERIODS}
