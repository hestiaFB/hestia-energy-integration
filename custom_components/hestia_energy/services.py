"""The `hestia_energy.set_settings` action: the contract's settings an automation may change. For an administrator
only, like the hub that changes them (review of 3 Dec. 2026: any account could)."""
from __future__ import annotations

import voluptuous as vol
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.exceptions import HomeAssistantError
from homeassistant.helpers.service import async_register_admin_service

from .const import DOMAIN
from .websocket import SETTINGS, _coordinator

# The contract's settings an automation may change (issue 18: an offer Hestia does not know, its hours and prices
# set by the household's own automation). The same checks as the hub's.
SERVICE_KEYS = ("option", "offer", "offpeak", "offpeak_weekend", "price_hp", "price_hc", "price_base", "subscription",
                "kva", "export_price", "battery_soc", "battery_kwh")
SERVICE_SCHEMA = vol.Schema({
    **{vol.Optional(k): SETTINGS.schema[vol.Optional(k)] for k in SERVICE_KEYS},
    # an automation's number may come as « 9 » or 9.0
    vol.Optional("kva"): vol.Any(None, vol.All(vol.Coerce(int), vol.In((3, 6, 9, 12, 15, 18, 24, 30, 36)))),
})


def async_setup_services(hass: HomeAssistant) -> None:
    async def set_settings(call: ServiceCall) -> None:
        c = _coordinator(hass)
        if c is None:
            raise HomeAssistantError("Hestia Énergie n'est pas activée.")
        await c.async_save_settings(dict(call.data), wait=False)

    async_register_admin_service(hass, DOMAIN, "set_settings", set_settings, schema=SERVICE_SCHEMA)
