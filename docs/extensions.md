# Les extensions

Hestia Énergie fonctionne avec la seule page Énergie. Chaque extension installée ajoute des réponses. Elles sont reconnues toutes seules et se coupent une à une dans **Énergie → Extensions** : coupée, une extension est ignorée, sans rien désinstaller. Hestia Confort n’a pas d’interrupteur : elle ne lit encore rien dans Énergie.

Chaque extension a sa page : ce qu’elle est, si Énergie la lit chez vous et dans quelle version, pourquoi Énergie s’en sert, ce qu’elle y lit, ce qu’elle n’y fait jamais, et les liens pour l’installer ou signaler un problème.

| Extension | Ce qu’elle apporte |
| --- | --- |
| [Hestia Weather](https://github.com/hestiaFB/hestia-weather-integration) (3.3.0 ou plus récent) | Le froid de chaque jour : un jour froid n’est pas pris pour un jour inhabituel |
| [HA Linky](https://github.com/bokub/ha-linky) | Les chiffres d’Enedis, qui font foi pour la facture |
| [Linky en direct](https://github.com/hekmon/linkytic) (LiXee, linkytic) | Le prix de l’heure, la pointe, le bon moment pour une machine |
| [RTE Tempo](https://github.com/hekmon/rtetempo) | La couleur du jour et du lendemain, pour l’option Tempo |
| [OpenDTU](https://github.com/tbnobody/OpenDTU) | Chaque panneau, et un secours quand la production manque |
| [Comwatt](https://github.com/MateoGreil/homeassistant-comwatt) | Les appareils et les pinces mesurés en ligne |
| [Versatile Thermostat](https://github.com/jmcollin78/versatile_thermostat) | Le chauffage en direct ; pour délester, il lit deux entités d’Énergie (la puissance de la maison et la limite) |
| [Hestia Chauffage](https://github.com/hestiaFB/hestia-heating-integration) (1.1 ou plus récent) | Un seul coût du chauffage : celui qu’elle compte (radiateurs, poêle à granulés avec Suivi Stock Pellet, gaz), montré tel quel dans la carte Chauffage et le Bilan |

Hestia Énergie ne commande aucune de ces extensions : elle les lit.

[Hestia Confort](https://github.com/hestiaFB/hestia-comfort-integration) est reconnu, mais ne lit pas encore les prix d’Énergie : ses gestes en euros viendront plus tard.

[← Retour au README](../README.md)
