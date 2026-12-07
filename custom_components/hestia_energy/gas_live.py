"""The gas meters of the Energy page, read live (1.2.0b1): what the boiler burns now, and today's gas before the
statistics have it, for Hestia Heating (api.gas_now, api.gas_day).

Cheap (rule 5 of CLAUDE.md): only the gas meters that are sensors are followed, their last steps and the value they
had as each hour began are kept in memory, nothing is stored and nothing is ever sent. The statistics' hours come from
the hourly reports already read (coordinator.home); the meter fills in the hours after them.
"""
from __future__ import annotations

import time
from collections import deque
from datetime import date, datetime, timedelta

from homeassistant.core import callback
from homeassistant.helpers.event import async_track_state_change_event, async_track_time_change
from homeassistant.util import dt as dt_util

from . import hub_view
from .engine import gas, gas_live
from .engine.sources import GAS_VOLUME

STEPS = 6
MARK_HOURS = 50


class _Meter:
    def __init__(self, entity: str, unit: str) -> None:
        self.entity, self.unit = entity, unit
        self.steps: deque[tuple[float, float]] = deque(maxlen=STEPS)
        self.last: float | None = None
        self.since = time.time()
        self.marks: dict[datetime, float] = {}


class GasLive:
    def __init__(self, coordinator) -> None:
        self.c = coordinator
        self.hass = coordinator.hass
        self.meters: dict[str, _Meter] = {}
        self._unsubs: list = []

    # --- life ----------------------------------------------------------------------------------------------------

    def follow(self) -> None:
        """Follow the page's gas meters that are sensors (a stove's left out), all in the same unit; called after
        each reading of the page. The steps of a meter already followed are kept."""
        page = self.c.page
        found = [m for m in (page.gas if page else []) if "." in m.stat and ":" not in m.stat
                 and not hub_view._stove(m, self.c)]
        unit = gas.unit_of([m.stat for m in found], self.c.gas_units)
        wanted = {m.stat: unit for m in found if unit and self.c.gas_units.get(m.stat) == unit}
        if wanted == {e: m.unit for e, m in self.meters.items()} and (self._unsubs or not wanted):
            return
        self.stop()
        self.meters = {e: _Meter(e, u) for e, u in wanted.items()}
        if not self.meters:
            return
        for meter in self.meters.values():
            meter.last = self._value(meter, self.hass.states.get(meter.entity))
        self._unsubs.append(async_track_state_change_event(self.hass, sorted(self.meters), self._moved))
        self._unsubs.append(async_track_time_change(self.hass, self._hour, minute=0, second=0))

    def stop(self) -> None:
        for unsub in self._unsubs:
            unsub()
        self._unsubs.clear()
        self.meters = {}

    @staticmethod
    def _value(meter: _Meter, state) -> float | None:
        if state is None:
            return None
        return gas_live.in_unit(state.state, state.attributes.get("unit_of_measurement"), meter.unit)

    @callback
    def _moved(self, event) -> None:
        meter = self.meters.get(event.data.get("entity_id"))
        if meter is None:
            return
        value = self._value(meter, event.data.get("new_state"))
        if value is None:
            return
        if meter.last is not None and value < meter.last:
            # The meter started again from zero: its last steps and marks say nothing any more.
            meter.steps.clear()
            meter.marks.clear()
        elif meter.last is not None and value > meter.last:
            meter.steps.append((time.time(), value))
        meter.last = value

    @callback
    def _hour(self, now: datetime) -> None:
        """The value of each meter as the hour begins, for the hours the statistics do not have yet."""
        start = dt_util.as_utc(now).replace(minute=0, second=0, microsecond=0)
        for meter in self.meters.values():
            if meter.last is not None:
                meter.marks[start] = meter.last
            for old in [t for t in meter.marks if t < start - timedelta(hours=MARK_HOURS)]:
                del meter.marks[old]

    # --- what the interface gives --------------------------------------------------------------------------------

    def _unit(self) -> str | None:
        return next(iter(self.meters.values())).unit if self.meters else None

    def kwh_per_unit(self) -> float | None:
        unit = self._unit()
        return None if unit is None else self.c.gas_contract().kwh_in(unit)

    def now_kw(self) -> float | None:
        """All the meters together, in kW; None while one of them cannot tell."""
        factor = self.kwh_per_unit()
        if factor is None:
            return None
        total, now = 0.0, time.time()
        for meter in self.meters.values():
            if meter.last is None:
                return None
            kw = (0.0 if now - meter.since > gas_live.IDLE_S else None) if not meter.steps \
                else gas_live.power_kw(list(meter.steps), now, factor)
            if kw is None:
                return None
            total += kw
        return round(total, 2)

    def day(self, when: date) -> dict | None:
        """A day's gas hour by hour, all the meters together: the statistics, then the meters for the hours after."""
        unit, home = self._unit(), self.c.home
        if unit is None or home is None:
            return None
        tz = self.c.tz
        first = dt_util.as_utc(datetime.combine(when, datetime.min.time(), tz))
        last = dt_util.as_utc(datetime.combine(when + timedelta(days=1), datetime.min.time(), tz))
        now = dt_util.utcnow()
        scale = 0.001 if unit == GAS_VOLUME else 1.0     # the statistics of a volume are read in litres
        readings = {r.meter.stat: r for r in home.of("gas")}
        together: list | None = None
        for meter in self.meters.values():
            reading = readings.get(meter.entity)
            stats = {} if reading is None else {
                dt_util.as_utc(h.start): (None if h.kwh is None or h.hours != 1 else h.kwh * scale)
                for h in reading.series.between(first, last)}
            hours = gas_live.day_hours(stats, meter.marks, meter.last, first, last, now)
            if together is None:
                together = [list(h) for h in hours]
            else:
                for row, (_, q, live) in zip(together, hours):
                    row[1] = None if row[1] is None or q is None else row[1] + q
                    row[2] = row[2] or live
        return {"unit": unit, "hours": together or []}
