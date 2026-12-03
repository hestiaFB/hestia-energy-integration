# Le chauffe-eau piloté par Hestia Énergie

*Nouveau dans la 1.0.1b1. Il démarre en **Simulation** : rien n’est commandé tant que vous ne le décidez pas.*

Un chauffe-eau électrique (un cumulus) est souvent le plus gros consommateur de la maison après le chauffage. Le chauffer au bon moment fait économiser sans rien changer au confort : au soleil quand les panneaux en donnent, en heures creuses sinon, jamais au moment où la maison tire déjà beaucoup.

Hestia Énergie fait le plan. **Elle ne commande jamais le chauffe-eau elle-même** : elle allume ou éteint un capteur, `binary_sensor.hestia_energy_chauffe_eau` (« Chauffe-eau : chauffer »). C’est **votre automatisation** qui suit ce capteur et commande la prise. Un blueprint tout prêt est fourni.

## Ce qu’il faut

- Le chauffe-eau dans la page Énergie de Home Assistant (« Consommation individuelle »), avec sa consommation en kWh. Hestia le trouve par son nom (« chauffe-eau », « cumulus », « ballon »…), ou vous le choisissez dans l’onglet Énergie, page **Chauffe-eau**.
- Pour le piloter : une prise ou un contacteur connecté (`switch`, `input_boolean` ou `light`). Le chauffe-eau doit garder son thermostat : la prise ne fait qu’autoriser la chauffe.
- Facultatif : sa contenance (sur la plaque), et une sonde de température d’eau. Sans sonde, la réserve est estimée.

Sans chauffe-eau mesuré, indiquez sa prise et sa puissance dans la page Chauffe-eau : Hestia fait le plan avec ces deux chiffres.

## Comment Hestia décide

Toutes les 5 minutes, Hestia refait le plan des 36 prochaines heures, quart d’heure par quart d’heure. Elle cherche la façon la moins chère d’avoir assez d’eau chaude pendant les plages où vous en tirez (par défaut de 6 h à 9 h et de 19 h à 23 h).

Ces plages se règlent dans la page Chauffe-eau, sous « Quand on tire l’eau chaude » : par exemple le matin de 6 h à 9 h pour les douches, le soir de 19 h à 23 h. Le ballon doit être assez chaud dès le début de chacune : à l’heure du début, la réserve garde son minimum **plus** l’eau de la plage, chauffée avant. Si le minimum tient déjà, ce complément ne se paie jamais en heures pleines : seulement au prix le plus bas du contrat ou au soleil (depuis la 1.0.1b5). L’eau du jour est partagée à parts égales entre les plages et tirée régulièrement tout au long de chacune. Un quart du besoin compte comme les pertes du ballon, réparties sur toute la journée. Une heure seule (réglée avant la 1.0.1b3) compte comme une plage d’une heure.

### Une chauffe complète par jour (depuis la 1.0.3b1)

Sans sonde, le pourcentage n’est qu’une estimation. Le seul repère sûr : **le thermostat coupe, le ballon est plein**. Hestia s’assure donc d’un plein au moins une fois par jour, au moment le moins cher. Dans l’ordre :

1. **Le soleil, s’il y a des panneaux.** Seulement le soleil **mesuré**, jamais la prévision. Hestia démarre quand le soleil en trop dépasse 60 % de la puissance du chauffe-eau pendant 10 minutes, continue tant que le kWh coûte moins cher que la nuit, et s’arrête si le soleil reste sous ce seuil pendant 15 minutes (un nuage plus court ne l’arrête pas). Un plein au soleil compte comme la chauffe du jour.
2. **Sinon, le moment le moins cher du contrat.** Heures pleines et creuses : les heures creuses. Tempo : les heures creuses bleues ou blanches, jamais un jour rouge si l’eau tient. Base : les 6 heures avant la première plage du matin. Toujours fini avant la première plage du matin, et chauffé le plus tard possible dans ce créneau (l’eau attend moins).
3. **Le filet : pas de plein depuis 24 heures.** La chauffe des heures creuses va **jusqu’à la coupure du thermostat**, quel que soit le pourcentage estimé. Une chauffe au soleil arrêtée par les nuages ne compte pas. « Chauffe du jour en heures creuses, jusqu’à la coupure du thermostat (au plus tard 6 h). »
4. **L’eau chaude d’abord.** Si l’estimation passe sous le minimum (30 % par défaut) avant le prochain moment bon marché, il chauffe tout de suite, même au prix fort. Le pourcentage se recale au plein suivant.

Les trois réglages du soleil (60 %, 10 minutes, 15 minutes) se changent dans la page Chauffe-eau, partie « Le soleil ».

Pour chaque quart d’heure, Hestia connaît aussi :

- **le prix** : heures pleines, heures creuses, base, la couleur Tempo du jour ;
- **le soleil prévu**, seulement pour le dessin de la carte : la prévision de la page Énergie (Forecast.Solar, Solcast…), sinon les nuages annoncés par Hestia Météo, sinon le soleil habituel. Le plan ne compte jamais dessus : le 28 novembre et le 1er décembre 2026, un soleil prévu qui n’est pas venu a laissé un ballon presque vide ;
- **le reste de la maison** : ce qu’elle consomme d’habitude à cette heure, pour ne garder au chauffe-eau que le soleil en trop ;
- **le disjoncteur** : jamais de chauffe qui ferait dépasser la puissance souscrite, marge comprise.

Quelques exemples :

- **Pas de panneaux** : chaque nuit sans plein, une chauffe en heures creuses jusqu’à la coupure.
- **Une belle journée** : le soleil mesuré remplit le ballon vers midi, la nuit suivante ne chauffe que si l’eau manque.
- **Les nuages arrivent** : après 15 minutes sous le seuil, la chauffe au soleil s’arrête ; la nuit finit le travail. « Les nuages sont arrivés : la chauffe au soleil s’arrête. »
- **Il ne reste presque plus d’eau chaude avant la douche** : l’eau chaude passe d’abord, même en heures pleines. « Chauffe maintenant en heures pleines… »

Les autres règles :

- une chauffe dure au moins 30 minutes, et le chauffe-eau démarre au plus 4 fois par jour (réglable) ;
- deux chauffes proches sont réunies en une, même pour quelques centimes de plus (1 centime le kWh au plus) ;
- une fois par semaine, le ballon est chauffé jusqu’au plein (hygiène) ;
- un jour rouge Tempo, la chauffe attend la nuit ;
- si la maison approche du disjoncteur, la chauffe s’arrête tout de suite.

## La réserve

Hestia estime l’eau chaude qui reste, en kWh et en pourcentage : la chauffe la remplit, les douches et les pertes la vident. Le besoin de chaque jour (semaine et week-end) s’apprend sur les 4 dernières semaines de mesures du chauffe-eau : c’est une journée **chargée**, celle que 8 jours sur 10 ne dépassent pas (une journée moyenne laissait le ballon vide un soir sur deux).

Depuis la 1.0.3b3, la réserve compte **l’eau chaude** : 0 %, c’est l’eau qui sort tiède au robinet (le ballon en moyenne vers 35 °C), pas l’eau froide. Un ballon de 200 litres réglé à 65 °C garde environ 11,6 kWh au-dessus de l’eau froide, mais seulement 7 kWh d’eau chaude. Le minimum à garder se compte sur cette eau chaude. Il faut pour ça la contenance du ballon (sur sa plaque) et la température de son thermostat (page Chauffe-eau ; 60 °C si elle est laissée vide). Sans contenance, la réserve se compte comme avant.

Depuis la 1.0.3b1, le besoin se lit aussi **entre deux coupures du thermostat** : ce qui a été chauffé pour revenir au plein, c’est ce que la maison a tiré entre les deux. Hestia garde le plus grand des deux besoins. Et tant qu’elle lit le chauffe-eau sur sa prise, l’estimation ne dit jamais « plein » avant la coupure (elle s’arrête à 97 %) : le 29 novembre, l’estimation disait 100 % une minute avant la vraie coupure, Hestia avait arrêté, et la coupure n’avait jamais été vue.

Sans sonde, c’est une **estimation** : Hestia ne voit pas l’eau tirée, seulement ce que le chauffe-eau consomme pour la réchauffer. Le minimum à garder (30 % par défaut) est une marge sur cette estimation.

Quand le chauffe-eau est piloté, Hestia voit aussi qu’il est **plein** : la prise est allumée depuis un moment mais il ne tire plus rien (son thermostat a coupé). Avec une sonde, la réserve vient de la température.

En **Simulation**, Hestia suit deux ballons : **le vôtre**, d’après ce que le chauffe-eau consomme vraiment (plein quand il s’arrête tout seul en heures creuses, pas quand les heures creuses finissent), et **celui du plan**, qu’il aurait s’il était piloté. La carte, la page et l’entité « Chauffe-eau : réserve » montrent le vôtre ; celui du plan est à côté (attribut `reserve_plan` de l’entité).

## La marche forcée

Le bouton **Chauffer maintenant** (page Chauffe-eau, carte, ou l’entité « Chauffe-eau : chauffer maintenant ») fait chauffer le ballon jusqu’au plein, 4 heures au plus, puis le plan reprend. **Arrêter** l’interrompt. Comme le reste, il passe par « Chauffe-eau : chauffer » et votre automatisation : en Simulation, rien n’est commandé.

## Les modes

Le mode se choisit dans la page Chauffe-eau, ou par l’entité **Chauffe-eau : mode**.

| Mode | Ce qu’il fait |
| --- | --- |
| **Simulation** (par défaut) | Hestia montre ce qu’elle ferait. Le capteur suit le plan, mais le blueprint ne touche pas à la prise. Hestia continue de conseiller les heures du chauffe-eau. |
| **Apprentissage** | Chauffe en heures creuses, comme avant, sans plan, le temps que Hestia apprenne le ballon : une semaine pour l’eau du jour, et un plein vu (son thermostat coupe). La page dit où il en est et propose de passer en Automatique. |
| **Automatique** | Hestia décide des chauffes ; votre automatisation allume et éteint la prise. |
| **Heures creuses** | Chauffe pendant les heures creuses, sans plan, comme un contacteur jour/nuit. |
| **Vacances** | Ne chauffe plus, sauf la chauffe complète de la semaine pour l’hygiène. |

Conseil : passez une semaine en Apprentissage (ou en Simulation), regardez le plan et « Les derniers jours » (ce que le chauffe-eau a coûté, ce que le plan aurait coûté), puis passez en Automatique.

## Le blueprint

Dans la page Chauffe-eau, **Importer** ouvre le blueprint « Piloter le chauffe-eau avec Hestia Énergie ». Choisissez la prise, puis enregistrez l’automatisation. Elle :

- allume ou éteint la prise comme le dit `binary_sensor.hestia_energy_chauffe_eau` ;
- ne fait **rien** tant que le mode est sur Simulation ;
- vérifie toutes les 5 minutes et au démarrage de Home Assistant ;
- en option (éteinte par défaut), revient aux heures creuses que vous lui donnez si Hestia Énergie ne répond plus depuis 15 minutes.

Vous pouvez aussi écrire votre propre automatisation : suivez l’état du capteur, et son attribut `simulation`.

## Les entités

| Entité | Ce qu’elle dit |
| --- | --- |
| **Chauffe-eau : chauffer** | Oui quand le chauffe-eau doit chauffer. Attributs : la raison, la phrase, le mode, `simulation`, la fin de la chauffe, la prochaine chauffe, la réserve, le plan |
| **Chauffe-eau : réserve** | L’eau chaude qui reste, en % |
| **Chauffe-eau : prochaine chauffe** | L’heure de la prochaine chauffe prévue |
| **Chauffe-eau : mode** | Simulation, Automatique, Heures creuses, Vacances |
| **Chauffe-eau : chauffer maintenant** | Un bouton : une chauffe jusqu’au plein |

Ces entités n’existent que si Hestia a trouvé un chauffe-eau (ou sa prise et sa puissance).

## La carte

Le format **Chauffe-eau** de la carte Hestia Énergie montre la réserve, « Plein il y a… » (la dernière coupure du thermostat), la phrase du moment, puis le dessin sur 48 heures (depuis la 1.0.3b1) : à gauche les 24 dernières heures telles qu’elles se sont passées (la réserve, les chauffes par couleur, le soleil en trop mesuré, les coupures du thermostat), « maintenant » au milieu, à droite les 24 prochaines heures du plan (la réserve en pointillés, les chauffes prévues plus claires, le soleil prévu). Puis les prochaines chauffes et le bilan des derniers jours.

```yaml
type: custom:hestia-energy-card
card: chauffe_eau
```

## Pour les autres briques

L’interface `hass.data["hestia_energy_api"]` (version 1) gagne `water_heater()` : chauffer ou non, la raison, la réserve, la prochaine chauffe, le plan, le mode. C’est un ajout : rien ne change pour Hestia Chauffage.

[← Retour au README](../README.md)
