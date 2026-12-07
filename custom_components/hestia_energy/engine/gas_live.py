"""The gas meters of the Energy page read live (1.2.0b1): what the boiler burns now, and today's gas hour by hour
before the statistics have it.

From Yann Le Gall's proposal for Hestia Heating (its PR 72); Frank, 7 Dec. 2026: what concerns the cost is Hestia
Energy's, which gives it to Hestia Heating (api.gas_day, api.gas_now). A gas meter moves by steps: a pulse of the
meter (10 litres), or a figure sent every minute. What the boiler burns is told from its last two steps: when the
next step is late it burns less, after a long silence it does not burn, and a step that follows a long silence says
nothing yet (the boiler was stopped in between). Pure Python.
"""
from __future__ import annotations

from datetime import datetime, timedelta

# No step for this long, and for three times the last gap between two steps: the boiler does not burn.
IDLE_S = 300
# Two steps further apart than this say nothing of the power: the boiler stopped in between.
RESTART_S = 1800
# The units a gas meter's state may come in, and what one of them is worth in m³ or in kWh.
VOLUME = {"m³": 1.0, "L": 0.001}
ENERGY = {"Wh": 0.001, "kWh": 1.0, "MWh": 1000.0}
HOUR = timedelta(hours=1)


def in_unit(value, unit: str | None, wanted: str) -> float | None:
    """A meter's state in the unit its statistics count (« m³ » or « kWh »); None when it cannot be read so."""
    factor = (VOLUME if wanted == "m³" else ENERGY).get(unit or "")
    try:
        return None if factor is None else float(value) * factor
    except (TypeError, ValueError):
        return None


def power_kw(steps: list[tuple[float, float]], now: float, kwh_per_unit: float | None) -> float | None:
    """The gas burnt now, in kW. `steps`: the meter's last values, oldest first, each (seconds, value), one for each
    time it moved; `kwh_per_unit`: the kWh of one unit of the meter. None while it cannot be told (one step only, or
    the first step after a stop); 0 after a long silence."""
    if kwh_per_unit is None or not steps:
        return None
    last_at, last = steps[-1]
    silence = max(0.0, now - last_at)
    if len(steps) < 2:
        return 0.0 if silence > IDLE_S else None
    before_at, before = steps[-2]
    gap, moved = last_at - before_at, last - before
    if gap <= 0 or moved <= 0:
        return None
    if gap > RESTART_S:
        return 0.0 if silence > IDLE_S else None
    if silence > max(IDLE_S, 3 * gap):
        return 0.0
    return round(moved * kwh_per_unit * 3600 / max(gap, silence), 3)


def day_hours(stats: dict[datetime, float | None], marks: dict[datetime, float], value: float | None,
              first: datetime, last: datetime, now: datetime) -> list[tuple[datetime, float | None, bool]]:
    """Each hour of a day (UTC hours from `first` to `last`, excluded, stopped at `now`): (start, quantity, live).
    The statistics' hour when they have it; else what the meter moved between its values at the hour's start and end
    (`marks`, taken as each hour began; its value now for the hour going on), then `live` is True; else None."""
    out, start = [], first
    while start < last and start <= now:
        end = start + HOUR
        if start in stats:
            out.append((start, stats[start], False))
        else:
            a, b = marks.get(start), value if end > now else marks.get(end)
            out.append((start, None if a is None or b is None or b < a else round(b - a, 4), True))
        start = end
    return out
