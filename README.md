# Hestia Énergie — intégration

[![release](https://img.shields.io/github/v/release/hestiaFB/hestia-energy-integration?cacheSeconds=3600)](https://github.com/hestiaFB/hestia-energy-integration/releases)
[![Validate](https://github.com/hestiaFB/hestia-energy-integration/actions/workflows/validate.yml/badge.svg)](https://github.com/hestiaFB/hestia-energy-integration/actions/workflows/validate.yml)
[![HACS](https://img.shields.io/badge/HACS-Custom-orange)](https://hacs.xyz)
[![License](https://img.shields.io/badge/license-MIT-blue)](LICENSE)

[![Sponsor](https://img.shields.io/badge/Sponsor-GitHub-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/hestiaFB)
[![Buy me a coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-frankblemont-FFDD00?logo=buymeacoffee&logoColor=black)](https://www.buymeacoffee.com/frankblemont)
[![PayPal](https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white)](https://paypal.me/frankblemont)

<img src="docs/images/icon.png" alt="" width="96" align="right">

**Le conseiller énergie de la maison.** Hestia Énergie lit ce que votre Home Assistant sait déjà de votre consommation. Elle dit en euros où part l’argent de l’électricité, du gaz et de l’eau, ce qui tourne la nuit, et ce qui ferait économiser.

Elle donne le résultat à **sa carte**, fournie avec elle, et à vos automatisations.

> Elle tourne chaque jour sur une vraie maison depuis début novembre 2026. Certains cas n’ont pas encore pu être vérifiés : voir [les limites](#limites).

![Hestia Énergie — l’électricité de la maison, expliquée en euros : la carte complète, avec l’horloge de la journée et son conseil « Lancez une machine », entre les conseils notés et la veille de nuit](docs/images/hestia-energy-banner.png)

## Pourquoi

Votre compteur donne des kWh. Votre facture arrive tous les deux mois. Entre les deux, on ne sait pas ce qui coûte.

Hestia Énergie répond aux questions de tous les jours :

- **Combien ?** « Hier, la maison a coûté 3,72 €. » « Ce mois-ci, 64 € prévus. »
- **Où part l’argent ?** Le chauffage, l’eau chaude, les appareils, ce qui tourne la nuit.
- **Qu’est-ce qui cloche ?** Une journée bien plus chère que d’habitude, une fuite d’eau, un appareil oublié.
- **Comment payer moins ?** « Quand tout dort, la maison consomme encore 190 W : environ 320 € par an. »

Elle part de votre contrat et de ce qu’Enedis mesure. Elle conseille ; elle ne commande jamais rien.

## Ce qu’il faut

- Home Assistant **2026.7** ou plus récent.
- **Une source de consommation électrique** dans la page Énergie de Home Assistant. C’est la seule chose obligatoire. Les plus courantes :
  - [HA Linky](https://github.com/bokub/ha-linky) ou [MyElectricalData](https://www.myelectricaldata.fr/) : sans matériel, la consommation de la veille, envoyée par Enedis ;
  - [un module sur le Linky](https://github.com/hekmon/linkytic) (LiXee / ZLinky, linkytic) : la consommation en direct ;
  - tout autre compteur déjà déclaré dans la page Énergie (Shelly EM, pince, onduleur…).
- En plus, si vous en avez : des prises mesurées, des panneaux solaires, un compteur d’eau ou de gaz, Hestia Chauffage pour le coût du chauffage (radiateurs, poêle, gaz). Voir [les extensions](docs/extensions.md).

## Installation

1. Ajoutez le dépôt personnalisé `https://github.com/hestiaFB/hestia-energy-integration`, catégorie **Intégration** :
   - Home Assistant 2026.11 ou plus récent : dans le **Marketplace** (Paramètres → Marketplace). Il demande d’abord de relier un compte GitHub.
   - Avant 2026.11 : dans HACS, ⋮ → **Dépôts personnalisés**.
2. Installez **Hestia Energy** (son nom dans HACS), puis redémarrez Home Assistant.
3. Vérifiez que la page Énergie de Home Assistant (**Paramètres → Tableaux de bord → Énergie**) a au moins un compteur de consommation dans **Réseau électrique**.
4. **Paramètres → Appareils et services → Ajouter une intégration → Hestia Energy**, puis **Valider**.
5. Relisez votre contrat dans **Hestia-FB → Énergie → Réglages** : tout est déjà rempli, vous comparez avec votre facture.
6. Sur un tableau de bord : **Ajouter une carte → Hestia Énergie**. La carte est fournie par l’intégration : rien d’autre à installer.

[![Ouvrir dans HACS](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=hestiaFB&repository=hestia-energy-integration&category=integration)

Chaque étape, avec ce que vous devez voir à la fin : [l’installation pas à pas](docs/installation.md).

**Quand les chiffres arrivent** : les euros du jour, du mois et de l’année tout de suite, si l’historique existe déjà dans Home Assistant ; ce qui tourne la nuit et le conseil sur l’option du contrat après 7 nuits mesurées heure par heure. Le chauffage, lui, est compté par Hestia Chauffage.

## Ce qu’Énergie fait selon votre équipement

Énergie se contente de ce que vous avez. Chaque équipement de plus ajoute des réponses ; le panneau dit lesquelles.

| Vous avez | Énergie vous dit |
| --- | --- |
| **Un Linky lu par HA Linky ou MyElectricalData** (sans matériel) | Les euros de chaque jour, de chaque mois, de l’année. Ce qui tourne la nuit. La journée qui sort de l’ordinaire. Le mois plus cher que l’an dernier. Si l’option heures creuses vous rapporte vraiment. |
| **Un compteur en direct** (module sur le Linky, Shelly EM, pince…) | En plus : ce que consomme la maison en ce moment, le prix de l’heure, le prochain passage en heures creuses, la pointe proche du disjoncteur. |
| **Des prises mesurées** | En plus : chaque appareil en euros, rangé par usage (chauffage, eau chaude, cuisine et linge, le reste), et l’appareil oublié allumé. |
| **Des panneaux solaires** | En plus : la part du soleil, ce qu’il a fait économiser, la revente, et un panneau qui produit moins que d’habitude. |
| **Un compteur d’eau** | En plus : les litres et les euros, jour par jour, et la fuite d’eau. |
| **Un compteur de gaz** | En plus : les m³ ou les kWh et les euros du mois, abonnement compris, et la fin du mois prévue. |
| **Une batterie virtuelle** (Urban Solar, MyLight…) | En plus : ce que votre fournisseur garde de côté, ce que vos achats ont repris, et la date où elle serait vide. |

Enedis fait foi : quand HA Linky ou MyElectricalData est là, les bilans sont calés sur ses chiffres, même si vos propres compteurs disent un peu autre chose.

## Configuration

Tout se règle dans le panneau **Hestia-FB** de la barre latérale, onglet **Énergie**. Pas de YAML, pas de nom d’entité à connaître. Chaque valeur est déjà remplie avec ce que Home Assistant connaît, et dit d’où elle vient : vous vérifiez, vous corrigez si besoin, **Rétablir** remet la valeur trouvée.

- **Vue d’ensemble** : si tout fonctionne. Ce qui reste à régler, chaque source et quand elle a donné des nouvelles, ce qu’Énergie peut calculer avec votre équipement.
- **Sources** : chaque chose mesurée, d’où elle vient, comparée à Enedis.
- **Bilan** : les euros du mois, les derniers bilans, les 12 derniers mois.
- **Appareils**, **Chauffe-eau**, **Extensions**, **À propos**.
- **Réglages** : le contrat (Base, heures creuses ou Tempo), les plages d’heures creuses, la puissance, les prix, l’eau, le gaz, la batterie virtuelle, les notifications.

**Ma maison**, sur le panneau Hestia, se remplit une fois pour toutes les briques. Énergie y prend le nombre d’habitants, la surface chauffée, l’eau chaude et le chauffage : les chiffres par personne et par m² du Bilan, l’étiquette de la maison sur l’échelle du DPE, le premier besoin du chauffe-eau, et la réponse pour un poêle déclaré en gaz. Ce que vous dites dans Énergie passe toujours en premier.

Les tarifs réglementés d’EDF (Tarif Bleu) sont dans l’intégration, depuis 2012 : chaque jour passé est compté au prix de son époque. Une autre offre ? Recopiez les prix de votre facture. Un prix inconnu reste inconnu : Énergie n’invente jamais un euro. [L’onglet Énergie en détail](docs/panneau.md) · [Le contrat et les prix](docs/contrat.md).

## Les cartes

Une seule carte, **Hestia Énergie**, en dix-neuf formats. Dans l’éditeur, on choisit d’abord la taille :

- **Grandes** : la **Complète**, qui dit tout, et l’**Horloge**, la journée heure par heure avec son conseil.
- **À la carte** : une seule question par carte. En ce moment, Aujourd’hui, Ce mois-ci, Conseils, Soleil, Chauffage, Veille, Eau, Gaz, Appareils, Pointe, Contrat, Chauffe-eau, Étiquette et Batterie virtuelle.
- **Petites** : la **Tuile**, une phrase et un chiffre, et la **Mini**, une seule ligne.

En haut de la Complète, de l’Horloge, de la Tuile et d’En ce moment, **le conseil du moment est écrit en grand**, et sa couleur dit s’il y a quelque chose à faire : **bleu**, rien à faire ; **vert**, un bénéfice à saisir, comme le soleil en trop ; **orange**, un geste conseillé ; **rouge**, une urgence, comme une fuite d’eau.

![Hestia Énergie — six formats de la carte : la Complète sur un téléphone, les Conseils avec leur note, la Tuile, la Mini, Pointe et Ce mois-ci](docs/images/hestia-energy-cartes.png)

**Pour économiser** note hier, la semaine ou le mois, de **A à E**. Appareil par appareil, il dit ce qui s’est passé, ce qui aurait été mieux et ce que ça aurait évité, puis quoi changer pour passer en A.

Chaque carte se règle dans l’éditeur, sans YAML : ce qu’elle montre et dans quel ordre, ce que fait un appui, des couleurs normales ou tamisées. [Les cartes en détail : formats, réglages, couleurs, YAML](docs/cartes.md).

## Les capteurs et les automatisations

Les entités disent ce que dit la carte : coût du jour et du mois, prix du moment, heures creuses, puissance de la maison, pointe proche du disjoncteur, veille de nuit, part du soleil, soleil en trop, conseil et sa couleur, couleur Tempo. Une entité n’est créée que si votre équipement permet de la remplir.

Par exemple : lancer le chauffe-eau quand **Soleil en trop** passe à oui, ou couper un radiateur quand **Pointe proche du disjoncteur** s’allume. [Toutes les entités](docs/entites.md).

## Le chauffe-eau piloté

Hestia fait le plan de chauffe d’un chauffe-eau sur une prise connectée. Au soleil quand il y en aura, en heures creuses sinon, selon le temps de demain, sans jamais manquer d’eau chaude. Elle ne le commande pas elle-même : un capteur dit quand chauffer, et votre automatisation (un blueprint est fourni) allume la prise. Il démarre en **Simulation** : rien n’est commandé tant que vous ne passez pas en Automatique. [Le chauffe-eau en détail](docs/chauffe-eau.md).

Hestia Énergie reconnaît seule HA Linky, linkytic, RTE Tempo, OpenDTU, Comwatt, Versatile Thermostat, Hestia Weather et Hestia Chauffage. Elle les lit, ne les commande jamais, et chacune se coupe d’un interrupteur. [Les extensions](docs/extensions.md).

## Langues

Hestia Énergie parle **français**. L’assistant d’installation et les noms des entités existent aussi en anglais ; les cartes et l’onglet Énergie sont en français pour l’instant.

Les valeurs des entités (Conseil, Période…) restent en français, pour que vos automatisations ne changent pas avec la langue.

> **In English.** Hestia Energy is a home energy advisor for Home Assistant, made for French homes: it reads your Energy page and your Linky meter, and explains your bill in euros. The cards and the panel speak French; the setup and entity names are also in English.

## Documentation

| Page | Ce qu’elle explique |
| --- | --- |
| [L’installation pas à pas](docs/installation.md) | Les six étapes et ce que vous devez voir à chacune, quand les chiffres arrivent, ce qu’Énergie fait selon votre équipement |
| [La carte](docs/cartes.md) | Les dix-neuf formats, leurs réglages, la carte complète de haut en bas, la frise d’un appareil, les couleurs, le YAML |
| [L’onglet Énergie](docs/panneau.md) | Les pages du panneau Hestia-FB et les notifications |
| [Le contrat et les prix](docs/contrat.md) | Le Tarif Bleu intégré, une autre offre, les heures creuses, la revente |
| [Les extensions](docs/extensions.md) | Ce que chaque intégration reconnue apporte |
| [Le chauffe-eau piloté](docs/chauffe-eau.md) | Le plan de chauffe, les modes, le blueprint, les entités |
| [Les entités](docs/entites.md) | Chaque entité et ce qu’elle dit, pour vos automatisations |
| [Pour les développeurs](docs/technique.md) | Les tests, le moteur, la table des tarifs |
| [Le plan d’optimisation](docs/PLAN-OPTIMISATION.md) | Les mesures sur un vrai Home Assistant et ce qui a été allégé |

## Limites

Hestia Énergie conseille. Elle n’allume, n’éteint et ne règle rien : même pour le chauffe-eau, c’est votre automatisation qui commande la prise.

Pas encore vérifié sur une vraie maison :

- **Le chauffe-eau piloté** : il démarre en Simulation, pour regarder ses plans avant de lui confier la prise.
- **Tempo** : les couleurs et leurs prix sont comptés, mais aucune maison en Tempo n’a encore servi d’essai.
- **Le gaz** : compté comme l’électricité, quantités, euros et abonnement, d’après les compteurs de la page Énergie. Aucune maison au gaz n’a encore servi d’essai. La part qui chauffe la maison est dite par Hestia Chauffage.
- **Bois, fioul** : pas encore comptés. Le poêle à granulés l’est par Hestia Chauffage, qui lit Suivi Stock Pellet.
- **Pompe à chaleur** : sa consommation est comptée avec le reste de l’électricité, mais aucune maison équipée n’a encore servi d’essai.

À savoir aussi :

- **Le conseil « Passez en option Base »** se décide sur les 7 derniers jours connus heure par heure (HA Linky n’en garde pas plus). Prenez-le comme une piste et comparez avec votre facture avant de changer de contrat.
- **Avec un Linky seul**, Énergie voit la maison le lendemain, jamais en direct : pas de geste « en ce moment ».
- **Avec une batterie virtuelle**, le coût du jour et le Bilan comptent encore les achats au prix normal ; ce qu’elle fait économiser est sur sa carte.
- **Avec une autre offre que le Tarif Bleu**, les jours passés sont comptés aux prix d’aujourd’hui, faute d’en connaître l’historique.

Prévu ensuite :

- la prévision de production des panneaux, recalée sur ce qu’ils produisent vraiment ;
- la répartition de la consommation par usage ;
- le simulateur de contrat : ce que vous auriez payé avec une autre offre (aujourd’hui, seule l’option Base est comparée).

Un souci, une idée ? [Ouvrez une issue](https://github.com/hestiaFB/hestia-energy-integration/issues). Pour un chiffre qui semble faux, joignez-y les diagnostics : **Paramètres → Appareils et services → Hestia Energy → ⋮ → Télécharger les diagnostics**. Le fichier ne contient ni relevé, ni prix, ni adresse.

## Noms techniques

Le nom technique de l’intégration est `hestia_energy` : la carte `custom:hestia-energy-card`, les entités `sensor.hestia_energy_…` et `binary_sensor.hestia_energy_…`, l’onglet `/hestia/energie`.

Hestia Énergie partage le panneau **Hestia-FB** et la même charte qu’[Hestia Weather](https://github.com/hestiaFB/hestia-weather-integration), [Hestia Confort](https://github.com/hestiaFB/hestia-comfort-integration) et [Hestia Chauffage](https://github.com/hestiaFB/hestia-heating-integration).

## Licence

[MIT](LICENSE) — hestiaFB.
