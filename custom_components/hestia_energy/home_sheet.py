"""« Ma maison » (socle 1.25): Énergie reads the sheet at start and each time it changes (engine/house.py says what for).

Énergie writes nothing to it and keeps all its own sources: the sheet only fills what Énergie has not been told. A sheet
that cannot be read leaves Énergie as it was, never stopped.
"""
from __future__ import annotations

import logging

from homeassistant.helpers.dispatcher import async_dispatcher_connect

from . import socle
from .engine import house

_LOGGER = logging.getLogger(__name__)


async def async_read(hass) -> dict:
    try:
        return house.of_sheet(await socle.async_home(hass))
    except Exception:  # noqa: BLE001 - the sheet never keeps Énergie from working
        _LOGGER.warning("Fiche « Ma maison » illisible : Énergie continue sans elle", exc_info=True)
        return {}


async def async_follow(hass, coordinator):
    """The sheet now, then at each change (SIGNAL_HOME). Returns what stops listening."""
    coordinator.take_house(await async_read(hass))

    async def heard() -> None:
        coordinator.take_house(await async_read(hass))

    return async_dispatcher_connect(hass, socle.SIGNAL_HOME, heard)
