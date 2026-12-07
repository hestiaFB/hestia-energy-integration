# Pour les développeurs

```sh
python -m unittest discover -s tests -p 'test_*.py'
cd frontend && npm ci && npm run validate
cd card && npm ci && npm run validate && npm run test:browser
```

Le test de la carte (`card/tests/card.browser.mjs`) l’ouvre dans Chromium avec Playwright, sur la vue d’une maison inventée (`card/tests/vue-inventee.json`).

Le moteur (`custom_components/hestia_energy/engine/`) n’importe rien de Home Assistant : il se teste seul, par rejeu de vraies statistiques. La table des tarifs se reconstruit avec `scripts/tarifs_cre.py` à chaque changement de prix (1er février, 1er août).

## Pour les autres briques

L’interface `hass.data["hestia_energy_api"]` (version 1) ne fait que s’agrandir : une méthode ajoutée ne change rien pour une brique qui ne la lit pas.

- `days(début, fin)` : une liste, une entrée par jour (`day` est une date Python, pas un texte) : chaque jour entier, l’électricité consommée par la maison et, avec un compteur de gaz, le gaz (`gas_kwh`, `gas_quantity` dans `gas_unit`, « kWh » ou « m³ »), et si la journée est complète. 400 jours au plus. Hestia Chauffage s’en sert pour trouver la part du chauffage selon le froid : Énergie compte, Chauffage dit à quoi l’énergie a servi.
- `gas_price()` : le prix d’un kWh de gaz, taxes comprises, en euros : celui de Réglages, sinon celui de la page Énergie (un prix au m³ divisé par les kWh d’un m³). `None` sans gaz ou sans prix, jamais zéro.
- `gas_now()` (1.2.0b1) : ce que la chaudière brûle en ce moment, en kW, d’après les deux derniers pas des compteurs de gaz de la page Énergie qui sont des capteurs (un pas de 10 litres, ou un chiffre chaque minute) ; `meters`, ces compteurs. `kw` vaut `None` tant qu’on ne peut pas le dire (un seul pas, le premier pas après un arrêt), 0 après un long silence. `None` sans un tel compteur.
- `gas_day(jour)` (1.2.0b1) : le gaz d’un jour heure par heure, aujourd’hui par défaut, sans attendre la fin du jour : les heures des statistiques, puis ce que les compteurs ont bougé depuis. Chaque heure : `start`, `quantity`, `kwh` (`None` si elle n’est pas connue), `live` (lue sur le compteur) ; et pour le jour : `quantity`, `kwh`, `euros`, `complete`, `unit`, `kwh_per_unit`. Tout le gaz de la maison : la part du chauffage, c’est Hestia Chauffage qui la fait.
- `water_heater()` : le chauffe-eau piloté (voir [le chauffe-eau](chauffe-eau.md)).

[← Retour au README](../README.md)
