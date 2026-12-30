"""« Télécharger les diagnostics »: what Hestia Énergie found and how fresh it is, in one file to share in an issue.

The meters of the Energy page and what they count, the extensions found, the off-peak hours, how the last report went
and how many hours of each statistic were read, so that a strange figure can be explained without access to the home.
No reading is given (no kWh, no euros): only counts and dates. The prices, the subscription, the place and the phone
to notify are removed from the settings.
"""
from __future__ import annotations

import math
from typing import Any

from homeassistant.components.diagnostics import async_redact_data
from homeassistant.core import HomeAssistant
from homeassistant.loader import async_get_integration
from homeassistant.util import dt as dt_util

from .const import DOMAIN

TO_REDACT = {"price_hp", "price_hc", "price_base", "subscription", "export_price", "gas_price", "gas_subscription",
             "weather_place", "notify_service", "prix", "abonnement", "vbat_kwh", "vbat_price"}


def _series(rows: dict) -> dict[str, dict[str, Any]]:
    """How many hours of each statistic were read, and up to when: enough to see a gap, without the values."""
    out = {}
    for sid, r in (rows or {}).items():
        ts = getattr(r, "ts", None)
        last = ts[-1] if ts else None
        out[sid] = {"heures": len(ts) if ts is not None else None,
                    "derniere": dt_util.utc_from_timestamp(last).isoformat() if last is not None and math.isfinite(last) else None}
    return out


async def async_get_config_entry_diagnostics(hass: HomeAssistant, entry) -> dict[str, Any]:
    c = entry.runtime_data
    integration = await async_get_integration(hass, DOMAIN)
    page = c.page
    meters = [{"type": m.kind, "statistique": m.stat, "periode": m.period, "inclus_dans": m.included_in, "groupe": m.group,
               "puissance": list(m.power.entities)} for m in (page.meters if page else [])]
    heater = c.heater
    offpeak = c.offpeak
    return {
        "version": integration.version,
        "reglages": async_redact_data(dict(c.settings), TO_REDACT),
        "compteurs": meters,
        "equipement": None if c.level is None else repr(c.level),
        "extensions": {k: (v if isinstance(v, (bool, int, str, type(None))) else bool(v)) for k, v in (c.extras or {}).items()},
        "heures_creuses": None if offpeak is None else {"source": offpeak.source, "plages": [r.label() for r in offpeak.ranges],
                                                         "ete": [r.label() for r in offpeak.summer],
                                                         "week_end_creux": offpeak.weekend_all},
        "dernier_calcul_s": None if c.last_duration is None else round(c.last_duration, 2),
        "dernier_calcul_complet": None if c._last_full is None else c._last_full.isoformat(),
        "en_echec": c._failed,
        "statistiques": _series(c.rows),
        "chauffe_eau": {"trouve": heater.found(), "mode": heater.mode},
        # « Ma maison »: which answers Énergie takes from it (not the answers), and the stove's fuel it ends with.
        "maison": sorted(getattr(c, "house", None) or {}), "poele_brule": c.stove_fuel(),
        "pret": bool(c.data.get("pret")),
        "parties": sorted(c.data),
    }
