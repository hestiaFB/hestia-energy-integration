## 1.4.2b1 — Moins de réglages, et à quoi ils servent

### 🚀 Nouveautés
- Chaque réglage dit à quoi il sert (#81)
- « Lu dans Ma maison », dans Réglages : ce qu'Énergie y prend, et à quoi ça sert (#81)
- « Le poêle brûle » n'est plus demandé quand Ma maison le dit (#81)
- Un seul « Début du mois de la facture », dans Votre contrat ; un autre jour déjà choisi pour la batterie virtuelle est gardé (#81)
- Page Chauffe-eau plus courte tant qu'aucun chauffe-eau n'est trouvé, et sans la partie « Le soleil » sans panneaux (#81)
- Plus d'interrupteur pour Hestia Confort, qui ne lit encore rien dans Énergie (#81)
- Ma maison dit à quoi sert chaque réponse (#80)

### 🐛 Corrections
- « Le mois : le 1er » affiché dans les notifications alors que le bilan part le jour de la facture (#81)
- Mauvais numéro de version dans « À propos » (#81)

## 1.4.1 — Une vraie page pour chaque extension

### 🚀 Nouveautés
- Une page par extension : ce qu'elle est, sa version chez vous, ce qu'Énergie y lit, ce qu'Énergie n'y fait jamais, une astuce et les liens (#79)
- Hestia Chauffage dans la liste des extensions, avec son interrupteur (#79)

### 🐛 Corrections
- Hestia Chauffage privé des prix quand Hestia Confort était coupé dans les extensions (#79)

## 1.4.0 — Les heures creuses d'été et le mois de la facture

### 🚀 Nouveautés
- Des heures creuses différentes du 1er avril au 31 octobre (Réglages › Votre contrat, « D'autres heures l'été ») ; prix, bilans, conseils et chauffe-eau suivent la saison (#77, issue 66)
- « Début du mois de la facture » : avec le 12, « Ce mois-ci », la fin du mois prévue, l'an dernier et le Bilan vont du 12 au 11 ; le gaz, l'eau et le chauffage restent au 1er (#78, issue 49)

## 1.3.2 — Un seul cercle en haut des cartes

### 🚀 Nouveautés
- Horloge 24 h, conseil et chiffres du jour réunis en haut de la carte (#71)
- Petite jauge sous le conseil : soleil en trop, puissance ou débit d'une fuite (#71)
- Anneau plus fin, à gauche du conseil, sur la tuile et « En ce moment » (#71)

### 🐛 Corrections
- Rond presque noir derrière l'horloge et l'anneau (#71)
- Couleurs peu lisibles avec un thème sombre sans « mode sombre » (#71)

## 1.3.1 — Le conseil en haut des cartes, au choix

### Améliorations

- **« Le conseil en grand en haut »**, un nouveau réglage dans l'éditeur des cartes « En ce moment », Horloge, Tuile et Complète. Allumé par défaut, comme en 1.3.0. Éteint, la carte redevient comme avant la 1.3.0, sans le grand « Rien à faire » ni le conseil en couleur en haut.

## 1.3.0 — Le haut des cartes en couleur (palette Crépuscule)

Les cartes prennent la palette « Crépuscule », la même que les autres briques Hestia.

### Nouveautés

- **Le conseil du moment en grand, en haut de la carte**, dans sa couleur : vert quand le soleil est en trop, orange pour un geste, rouge pour une urgence, bleu quand il n'y a rien à faire. Une petite ligne au-dessus dit de quoi il s'agit, une phrase en dessous dit pourquoi. Sur la carte complète, l'horloge, la tuile et « En ce moment ».
- **Un anneau à droite** montre le chiffre en cause : les kW de soleil qui partent au réseau (et la part que la maison garde), la puissance face à l'abonnement, le débit d'une fuite d'eau. Une coche quand tout va bien.
- **Couleurs : Normales ou Tamisées**, dans l'éditeur de chaque carte. Tamisées : des couleurs plus douces, pour un écran toujours allumé ou le soir. Normales par défaut.

### Améliorations

- L'horloge 24 h est posée sur un rond foncé, plus lisible en thème clair.
- Les cartes suivent le thème clair ou sombre de Home Assistant.

## 1.2.0 — Des cartes à choisir, la batterie virtuelle et le gaz en direct

Tout ce qui a changé depuis la 1.1.1, la dernière stable : les bêtas 1.2.0b1 à 1.2.0b6, et le nouvel éditeur des cartes.

### En bref

- **Plus de cartes, rangées en trois tailles** : grandes, à la carte, petites. Chaque carte se règle finement, comme dans Hestia Weather. Une nouvelle carte « En ce moment ».
- **La batterie virtuelle** (Urban Solar, MyLight…) : le soleil revendu mis de côté, puis repris par vos achats.
- **Le compteur de gaz lu en direct**, donné à Hestia Chauffage.
- **L'app Home Assistant pour Mac ne se ferme plus** quand on tape une heure.

### Nouveautés

- **L'éditeur de la carte refait comme celui de Hestia Weather.** On choisit d'abord la taille, puis la carte, puis ses réglages, rangés dans des groupes qui se replient :
  - **Grandes** : la Complète, et l'Horloge (l'horloge 24 h seule, avec sa phrase et les tuiles du jour).
  - **À la carte** : chaque partie de la complète, seule. Nouvelles : En ce moment, Aujourd'hui, Ce mois-ci. Et toujours Conseils, Soleil, Chauffage, Veille, Eau, Gaz, Appareils, Pointe, Contrat, Chauffe-eau, Étiquette et Batterie virtuelle.
  - **Petites** : la Tuile, et la Mini, une seule ligne avec la puissance et le prix du moment.
- **Dans chaque carte à la carte, on coche ce qu'elle montre**, dans l'ordre voulu (pour Contrat, par exemple : vos prix, votre journée, vos machines…). On peut aussi cacher le titre de chaque partie.
- **La complète se règle partie par partie** :
  - en haut : l'horloge, le bandeau du moment ou rien, avec ou sans l'heure, et avec ou sans hier en pâle ;
  - « En ce moment » : ce qu'elle montre, toujours en W si on veut, avec ou sans les bulles qui coulent ;
  - « Aujourd'hui » et « Ce mois-ci » : les euros ou les kWh en grand, avec ou sans la comparaison à hier et à l'an dernier ;
  - « Votre contrat, bien utilisé » et « Pour économiser » : la période au départ, la note, « Pour passer en A » ;
  - « En détail » : les rubriques dans l'ordre voulu, l'étiquette en plus si on la coche, et les rubriques sans données en gris si on préfère les voir.
- **Un appui et un appui long** sur la carte peuvent ouvrir la carte complète par-dessus la page, l'onglet Énergie ou une page de votre choix.
- **D'autres réglages par carte** :
  - Tuile : le chiffre (la puissance du moment, ou les euros ou les kWh du jour), la phrase, la pastille.
  - Mini : les valeurs dans l'ordre voulu (puissance, prix de l'heure, soleil, euros du jour, heures pleines ou creuses).
  - Appareils : les 5 plus gros, ou tous.
  - Chauffe-eau : la période du coût au départ, et le bouton « Marche forcée » ou non.
- **La batterie virtuelle** (issue 49), comme celle d'Urban Solar ou de MyLight. Le soleil revendu est mis de côté chez le fournisseur, puis vos achats le reprennent, en ne payant que l'acheminement et les taxes.
  - Réglages › Batterie virtuelle : le fournisseur, le niveau sur la dernière facture et sa date, le prix d'un kWh repris, et le jour où commence le mois de la facture. Rien de nouveau à mesurer : chaque heure, Énergie ajoute la revente de la page Énergie et retire les achats, jusqu'à zéro. Si un capteur donne déjà le niveau, on peut le choisir : il passe avant le calcul.
  - La carte « Batterie virtuelle », dans le détail de la complète ou seule :
    - le niveau du moment et le plus haut de l'année ;
    - la date où elle serait vide au rythme de l'an dernier ;
    - ce qui a été mis de côté, repris et économisé aujourd'hui ;
    - mois par mois, ce qui est entré et sorti, du jour de la facture au même jour du mois suivant ;
    - l'année : la charge et la reprise les plus fortes, et la part des achats payés au prix plein, avec et sans la batterie.
  - Dans le bandeau de la complète, la tuile Soleil dit « mis de côté » au lieu de « revendus ».
  - Les autres chiffres d'Énergie, comme le coût du jour et le Bilan, comptent encore les achats au prix normal.
- **Le compteur de gaz suivi en direct**, d'après la proposition de Yann Le Gall. Si un compteur de gaz de la page Énergie est un capteur (des impulsions Gazpar, par exemple), Énergie le suit pendant la journée. Elle ne fait que le lire, et ne garde rien. Hestia Chauffage le lit par deux ajouts compatibles de l'interface (version 1) :
  - `gas_now()` : ce que la chaudière brûle en ce moment, en kW ;
  - `gas_day()` : le gaz d'aujourd'hui heure par heure, avec son coût.

### Améliorations

- **« Ma maison »** (copie du socle commun 1.28, issues 54 et 55) :
  - une réponse « Aucun » pour les travaux d'isolation et pour l'appoint ;
  - le choix « Une pompe à chaleur eau-eau ou géothermique » ;
  - les fenêtres sur huit côtés, avec leur azimut en degrés si on le connaît.

### Corrections

- **L'app Home Assistant pour Mac ne se ferme plus** (issue 52). Cliquer dans une heure creuse, une plage du chauffe-eau ou la date de la batterie virtuelle fermait l'application. On tape maintenant « 22:00 » (ou « 22h », « 22h30 », « 2230 ») et une date comme « 31/12/2026 ». Une heure impossible est refusée, et l'ancienne revient.
- **Plus d'avertissement dans le journal avec Home Assistant 2026.12** (issue 60). La marque et le modèle d'un compteur se lisent maintenant sur l'appareil parent.
- **Batterie virtuelle** (issue 49) : le plus haut niveau de l'année est juste, ce que le soleil met de côté le jour est bien repris le soir, et la revente garde le nom de son capteur au lieu de prendre celui des achats.

Une carte déjà en place ne change pas. Un réglage qu'on ne touche pas garde ce que la carte montrait avant, et seul ce qu'on change s'écrit dans la carte.

## 1.2.0b6 — Les mois de la batterie virtuelle suivent la facture

### Nouveautés

- **Batterie virtuelle : le mois commence le jour de votre facture** (issue 49). Dans Réglages › Batterie virtuelle, « Début du mois de la facture » : avec le 12, la carte compte chaque mois du 12 au 11 du mois suivant, comme la facture, et le dit sous « Mois par mois ». Sans rien régler, rien ne change (du 1er au dernier jour du mois). Le niveau, le plus haut niveau et l'année ne bougent pas : seul le découpage des mois change.

## 1.2.0b5 — La batterie virtuelle reprend de nouveau

### Corrections

- **Batterie virtuelle : plus rien de « repris » depuis la 1.2.0b4** (issue 49). Pour les mois d'avant la facture, Énergie remontait le temps heure par heure, et ne savait pas dire si la batterie était vide ou pleine : la 1.2.0b3 empilait tout un hiver, la 1.2.0b4 la laissait vide, donc sans rien reprendre. Maintenant, Énergie suit la batterie dans le bon sens, du début de l'année jusqu'à la facture, en partant du plus petit niveau qui retombe sur celui de la facture. Ce que le soleil met de côté le jour est bien repris le soir, et le plus haut niveau reste juste.
- **L'électricité revendue ne prend plus le nom des achats** (issue 49). Avec Home Assistant 2026.12, un compteur du réseau a un seul nom pour les deux sens (par exemple « Import réseau »). Ce nom reste celui des achats ; la revente garde le nom de son capteur.

## 1.2.0b4 — Le plus haut niveau de la batterie virtuelle corrigé

### Corrections

- **Batterie virtuelle : un plus haut niveau trop grand** (issue 49). Pour retrouver l'année passée, Énergie remonte le temps depuis le niveau de la facture. Quand la batterie était vide, il supposait pourtant qu'elle avait payé tous les achats d'avant : tout un hiver s'empilait, et le plus haut niveau de l'année montait à des milliers de kWh en janvier. Une batterie vide l'était aussi juste avant : les achats de ces heures-là sont payés au prix plein, et le plus haut niveau revient à la fin de l'été.

## 1.2.0b3 — L'app Home Assistant pour Mac ne se ferme plus

### Corrections

- **Plus d'avertissement dans le journal avec Home Assistant 2026.12** (issue 60) : pour dire d'où vient un compteur, Énergie lisait la marque et le modèle de son appareil. Les « appareils enfants » de Home Assistant 2026.12 n'en ont plus : ce sont ceux de l'appareil parent. Énergie les lit maintenant là, sans avertissement, et continuera de marcher après Home Assistant 2027.9.
- **Les heures se tapent dans une simple case** (issue 52) : dans l'app Home Assistant pour Mac, cliquer dans une heure creuse, une plage du chauffe-eau ou la date de la batterie virtuelle fermait l'application. Ces champs ouvraient la roue d'heures de l'iPhone, que macOS refuse. On tape maintenant « 22:00 » (ou « 22h », « 22h30 », « 2230 ») et une date comme « 31/12/2026 ». Une heure impossible est refusée et l'ancienne revient. Rien ne change dans les navigateurs ni sur téléphone, à part le clavier de chiffres.

## 1.2.0b2 — La batterie virtuelle

Pour l'issue 49 : une batterie virtuelle comme celle d'Urban Solar ou de MyLight. Le soleil revendu est mis de côté chez le fournisseur, puis vos achats le reprennent, en ne payant que l'acheminement et les taxes.

### Nouveautés

- **Réglages › Batterie virtuelle** : le fournisseur, le niveau sur la dernière facture et sa date, le prix d'un kWh repris. Rien de nouveau à mesurer : chaque heure, Énergie ajoute la revente de la page Énergie et retire les achats, jusqu'à zéro. Si un capteur donne déjà le niveau (l'intégration d'un fournisseur ou le vôtre), on peut le choisir : son niveau passe avant le calcul.
- **La carte « Batterie virtuelle »**, dans le détail de la carte complète et en format de carte à part (`card: batterie_virtuelle`) :
  - le niveau du moment, avec le plus haut de l'année ;
  - la date où elle serait vide au rythme de l'an dernier ;
  - ce qui a été mis de côté, repris et économisé aujourd'hui ;
  - mois par mois, ce qui est entré et ce qui est sorti ;
  - l'année : la charge et la reprise les plus fortes, et la part des achats payés au prix plein, avec et sans la batterie.
- Dans le bandeau de la carte complète, la tuile Soleil dit « mis de côté » au lieu de « revendus ».

### Améliorations

- **« Ma maison »** (nouvelle copie du socle commun, 1.28, issues 54 et 55) :
  - une réponse « Aucun » pour les travaux d'isolation et pour l'appoint ;
  - le choix « Une pompe à chaleur eau-eau ou géothermique » ;
  - les fenêtres sur huit côtés, avec leur azimut en degrés si on le connaît.

Les autres chiffres d'Énergie, comme le coût du jour et le Bilan, comptent encore les achats au prix normal.

## 1.2.0b1 — Le compteur de gaz lu en direct, pour Hestia Chauffage

D’après la proposition de Yann Le Gall pour Hestia Chauffage. Ce qui touche au gaz et à son coût reste dans Énergie, qui le donne à Chauffage. Chauffage n’a plus besoin d’un réglage à lui pour le compteur.

### Nouveautés

- **Le compteur de gaz suivi en direct** : si un compteur de gaz de la page Énergie est un capteur (par exemple des impulsions Gazpar, un pas de 10 litres), Énergie le suit pendant la journée. Elle ne fait que le lire et ne garde rien.
- **Pour Hestia Chauffage**, deux nouveautés dans l’interface (ajout compatible, version 1) :
  - `gas_now()` : ce que la chaudière brûle en ce moment, en kW.
  - `gas_day()` : le gaz d’aujourd’hui heure par heure, avec son coût, sans attendre la fin du jour.

Rien ne change sans compteur de gaz, ni sur les cartes.

## 1.1.1 — Une cuisine ouverte sur le salon

### Améliorations

- **« Ma maison » : relier deux pièces ouvertes.** À l’étape des pièces, « Relier deux pièces ouvertes » dit qu’une cuisine est ouverte sur le salon : les deux comptent comme un seul espace, avec une seule surface à donner. « Séparer » défait le lien. Nouvelle copie du socle commun (1.27), partagée avec Weather, Confort et Chauffage.
- La question des pièces dit maintenant qu’elle est lue par Confort et Chauffage ; celle sur l’occupation ne se dit plus lue, aucune brique ne s’en sert encore.

## 1.1.0 — Le bandeau du haut et la nouvelle carte Chauffe-eau

### Nouveautés

- **Carte complète, à côté de l’horloge** : sous « Aujourd’hui », une tuile par énergie mesurée, depuis minuit. En gros, la quantité (kWh, litres), dessous l’argent, puis le détail. **Soleil** : produit, utilisé à la maison et revendu, et ce qu’il vous a fait gagner. **Électricité** : achetée, son coût, et ce qui l’a été en heures pleines ou creuses. **Gaz** et **eau** : seulement si leur compteur est dans la page Énergie, avec leur coût.
- **Carte Chauffe-eau, refaite comme la carte complète** : une horloge qui tourne avec l’heure (en haut, maintenant ; à gauche, les 9 dernières heures ; à droite, les 15 prochaines), avec les chauffes et l’eau chaude en réserve. À côté, en une phrase, ce qui se passe, puis trois tuiles du jour : **Eau chaude** (la réserve), **Chauffé** (kWh, coût, au soleil ou en heures creuses) et **Prévu** (la prochaine chauffe).
- **« Ce qu’il a coûté »**, sur la carte Chauffe-eau : aujourd’hui, la semaine ou le mois, au choix, avec les marches forcées à part. Le graphique des 48 heures reste en bas de la carte.

### Améliorations

- Le prix du kWh du moment passe dans « Votre contrat, bien utilisé ». « Heure la plus chargée » reste dans sa carte.
- La légende de l’horloge est plus courte : heures pleines, heures creuses, soleil produit, hier à la même heure.

Cette version reprend aussi tout ce qu’apportaient les bêtas 1.1.0b1 (Énergie lit « Ma maison », l’étiquette de votre maison) et 1.1.0b2 (la marche forcée se voit sur le graphique du chauffe-eau).

## 1.1.0b2 — La marche forcée se voit sur le graphique du chauffe-eau

### Corrections

- **Chauffe-eau, « Ce qui s’est passé, ce qui est prévu »** : une marche forcée (« Chauffer maintenant ») apparaît maintenant sur le graphique, encadrée en pointillés, même quand le ballon ne prend presque rien. Si le ballon était déjà plein, la légende le dit : « le ballon était déjà plein, il n’a presque rien pris ». Avant, une marche forcée sur un ballon déjà chaud ne laissait aucune trace, seulement le retour de la réserve à 100 %.

## 1.1.0b1 — Énergie lit « Ma maison »

« Ma maison », sur le panneau Hestia, se remplit une fois pour toutes les briques. Énergie y prend ce qui lui sert, sans rien perdre de ce qu’elle sait déjà : ce que vous avez dit dans Énergie et ce qu’elle trouve dans la page Énergie passent toujours en premier.

### Nouveautés

- **Bilan, « Votre maison »** : les 12 derniers mois par personne et par m² chauffé, d’après le nombre d’habitants et la surface de Ma maison. Avec un chauffe-eau mesuré depuis un an, la part de l’eau chaude dans l’électricité de la maison.
- **Le chauffe-eau part du nombre d’habitants** : tant qu’il n’a pas appris le besoin de la maison, Hestia compte environ 1,6 kWh par personne et par jour, plus les pertes du ballon, au lieu de 5 kWh pour toutes les maisons.
- **Un ballon électrique pas encore mesuré** : si Ma maison dit que l’eau chaude vient d’un ballon électrique et que la page Énergie n’en a pas, « À améliorer » propose de le mesurer. Avec une chaudière ou un chauffe-eau solaire, Énergie ne propose plus de mesurer le chauffe-eau.

- **L’étiquette de votre maison**, dans le Bilan et dans un nouveau format de carte, « Étiquette » : les 12 derniers mois sur l’échelle du DPE, de A à G. Elle compte l’électricité achetée (×1,9), le gaz et les granulés, par m² chauffé, sans la cuisine, le linge et les écrans mesurés, que le DPE ne compte pas. À côté : la maison entière, la lettre la plus courante pour l’époque de la maison et votre DPE officiel. Ce n’est pas un DPE, mais votre vraie consommation sur la même échelle. Les granulés viennent d’un poêle de la page Énergie compté en kWh, sinon de Hestia Chauffage, jour après jour (il faut alors un an).
- La fiche « Ma maison » passe en version 1.26 du socle commun : elle demande aussi votre DPE officiel, la ventilation et l’ancienneté des travaux.

### Améliorations

- **Le poêle n’est plus demandé deux fois** : un poêle déclaré en gaz dans la page Énergie suit le chauffage dit dans Ma maison (poêle à granulés, ou chaudière gaz). Votre réponse dans Sources reste prioritaire, et se change toujours là.
- Les diagnostics disent quelles réponses de Ma maison Énergie utilise, sans les valeurs.

## 1.0.5 — Le poêle à granulés laissé à Hestia Chauffage

- Hestia Énergie ne lit plus Suivi Stock Pellet. Hestia Chauffage le lit déjà, et donne à Énergie ce que le poêle a coûté : c’est ce chiffre que montrent la carte Chauffage et le Bilan, comme avant.
- Le « Prix du sac de granulés » quitte les Réglages d’Énergie : il se règle dans Hestia Chauffage, qui le lit aussi dans Suivi Stock Pellet. L’extension disparaît de la page Extensions, et le stock de granulés de la carte Chauffage d’Énergie, puisque Chauffage le montre sur ses propres cartes.
- Un poêle déclaré en gaz dans la page Énergie reste reconnu : il n’est jamais compté comme le gaz de la maison.

## 1.0.4 — La première version stable

Hestia Énergie sort de bêta. À partir de la page Énergie de Home Assistant, elle dit en euros ce que coûte la maison, ce qui tourne la nuit et ce qui ferait économiser. Tout est expliqué dans le [README](https://github.com/hestiaFB/hestia-energy-integration#readme).

Depuis la 1.0.3b3 :

- Une fuite d’eau n’est plus notifiée chaque minute.
- Une lecture ratée des statistiques ne fait plus disparaître les chiffres.
- Le coût en option Base est juste avec plusieurs index, et « 00:00-24:00 » compte toute la journée en heures creuses.
- L’action `hestia_energy.set_settings` est réservée aux administrateurs.
- La carte ne redemande plus en boucle quand Énergie ne répond pas, et sa fiche de détail se ferme au clavier.
- Nouveau : « Télécharger les diagnostics », un fichier à joindre à une issue, sans aucun relevé ni prix.

## 1.0.3b3 — La réserve du chauffe-eau en eau chaude

### Corrections

- **La réserve du chauffe-eau compte l’eau chaude, pas l’eau tiède.** 0 % veut dire maintenant « l’eau sort tiède au robinet », et non « le ballon est à la température de l’eau froide ». Un ballon de 200 litres à 65 °C garde environ 7 kWh d’eau chaude sur ses 11,6 : la réserve disait encore 55 % quand l’eau sortait tiède. Le minimum à garder (30 % par défaut) se compte sur cette eau chaude, donc la chauffe arrive avant l’eau tiède. Seulement quand la contenance du ballon est réglée ; sinon, rien ne change.
- **La température du thermostat se règle sans sonde**, dans la page Chauffe-eau. Avec la contenance, elle dit combien d’eau chaude le ballon garde (60 °C si elle est laissée vide).
- **Le plein de la nuit prochaine se prévoit dès le matin.** Avant, après un plein de nuit, le plan ajoutait ou retirait toutes les 5 minutes une petite chauffe le lendemain matin, en pleine plage d’eau chaude, et « Prochaine chauffe » changeait sans cesse.

## 1.0.3b2 — La pompe à chaleur n'est plus une veille

### Corrections

- **Le groupe choisi sur la page Appareils compte partout** (issue 40). Avant, il ne servait qu'à l'affichage : ailleurs, Hestia devinait encore l'appareil à son nom. Une pompe à chaleur appelée « PAC », rangée dans « Chauffage », recevait « Oublié ? » toute la journée.
- Le chauffage n'est plus compté dans « Ce qui tourne la nuit » ni dans le chiffre de la veille : un appareil qui chauffe la nuit n'est pas une veille. Hestia retire ce que mesurent ses prises de la consommation de la maison la nuit.
- « PAC » et « heat pump » sont reconnus comme du chauffage.

### Pour les autres briques

- L'interface donne aussi, pour chaque jour, ce que les appareils du groupe « Chauffage » ont mesuré (`heating_measured_kwh`, ajout compatible). Hestia Chauffage le lit pour compter une pompe à chaleur mesurée par une prise.

## 1.0.3b1 — Une chauffe complète par jour

### Nouveautés

- **Le chauffe-eau est chauffé jusqu’au plein au moins une fois par jour.** Sans sonde, le pourcentage n’est qu’une estimation ; le seul repère sûr, c’est le thermostat qui coupe. Chaque nuit sans plein depuis 24 heures, la chauffe des heures creuses va jusqu’à la coupure, quel que soit le pourcentage affiché, et finit avant la première plage du matin. Sur un contrat Base, dans les heures qui précèdent le matin.
- **Le soleil d’abord, mais seulement le soleil mesuré.** Hestia démarre quand le soleil en trop dépasse 60 % de la puissance du chauffe-eau pendant 10 minutes, et s’arrête s’il reste sous ce seuil 15 minutes. Un plein au soleil compte comme la chauffe du jour. Ces trois chiffres se règlent dans la page Chauffe-eau, partie « Le soleil ».
- **Le dessin de la carte montre aussi ce qui s’est passé** : les 24 dernières heures à gauche (la réserve, les vraies chauffes et leur couleur, le soleil mesuré, les coupures du thermostat), « maintenant » au milieu, le plan des 24 prochaines heures à droite.
- La carte dit depuis quand le ballon est plein (« Plein il y a 4 h 25 »).

### Corrections

- **Plus de matin sans eau chaude parce que l’estimation disait 50 %.** Le besoin de la maison se lit maintenant aussi entre deux coupures du thermostat. Avant, il pouvait être appris deux fois trop bas, et le ballon se vidait sans que le plan le voie.
- Le plan ne compte plus sur le soleil prévu : un soleil annoncé qui ne venait pas laissait la nuit sans chauffe.
- L’estimation ne dit plus « plein » avant la vraie coupure du thermostat. Elle disait 100 % une minute trop tôt, Hestia arrêtait, et le plein n’était jamais vu.
- Le 1er du mois, la consommation de gaz par jour s’affiche de nouveau (moyenne de la semaine passée).

## 1.0.2b3 — Ma maison, une fiche pour toutes les briques

### Nouveautés

- « Ma maison », dans le menu Hestia-FB, sous « Accueil Hestia-FB » : la maison décrite une seule fois, lue par toutes les briques. Onze questions, une à la fois : le logement, son époque, l'isolation, le vitrage, les murs, le chauffage, l'eau chaude, les habitants, les pièces et la surface chauffée. Chaque question accepte « Je ne sais pas ».
- Les pièces sont les zones de Home Assistant, avec leur surface, leur hauteur sous plafond, les côtés de leurs fenêtres et une case « Chauffée ». « Ajouter une pièce » peut créer la zone dans Home Assistant. Hestia ne renomme et ne supprime jamais une zone.

### Améliorations

- Le passage de l'ancien nom au nom Hestia est le même dans toutes les briques.

## 1.0.2b2 — La veille et le chauffe-eau notés comme leurs cartes

### Corrections

- **« Pour économiser » lit la veille comme la carte Veille** : sur les heures les plus calmes des 28 dernières nuits, et plus sur l’heure la plus basse de la seule nuit d’hier. Une nuit de chauffage faisait monter la veille (659 W au lieu de 191 W) et tirait la note vers E, alors que le chauffage n’est pas jugé ici.
- Le coût de la veille prend le même prix moyen du kWh que la carte Veille.
- **Le chauffe-eau dit la même chose dans les deux cartes.** « Pour économiser » le compare maintenant, comme la carte Chauffe-eau, à la même eau chauffée en heures creuses seules.
- **Une chauffe au soleil s’arrête quand le soleil s’en va.** Une fois allumé, le chauffe-eau restait allumé jusqu’au plein, même au prix fort quand les nuages arrivaient (samedi 28 : de 10 h 49 à 13 h 53, les panneaux à 485 W à la fin). Maintenant, toutes les 5 minutes, Hestia compare le soleil vraiment mesuré au prix des heures creuses de la nuit, et coupe dès qu’il ne vaut plus le coup (après 10 minutes au moins, pour ne pas faire clignoter la prise).
- **« Ce que le plan a coûté » compte ce que le chauffe-eau a vraiment pris** quand Hestia le pilote, lu sur sa prise. Avant, il comptait la puissance réglée tant que la prise était allumée, même après l’arrêt du chauffe-eau par son thermostat (ballon plein) : le plan paraissait plus cher qu’il ne l’était.

## 1.0.2b1 — Pour économiser, noté

### Nouveautés

- **« Pour économiser » devient un bilan noté**, sur hier, la semaine ou le mois (au choix, en haut de la partie). Une note sur 100 et sa lettre, sur la même échelle que Hestia Confort : A à partir de 85, puis B, C, D, E. Une phrase résume la période (« Hier, 3,42 € d’électricité. 0,47 € auraient pu être évités… ») et dit si la note monte ou baisse.
- Quatre tuiles notées : les **bons moments** (machines lancées au soleil ou en heures creuses), la **veille**, le **soleil gardé** (avec des panneaux) et le **chauffe-eau**. La note de la maison pèse chacune selon les euros en jeu ; une tuile sans données ne la fait jamais baisser.
- Appareil par appareil : ce qui s’est passé, ce qui aurait été mieux (au soleil quand ce jour-là en avait en trop, sinon en départ différé) et ce que ça aurait évité. Puis « Pour passer en A » : quoi changer, et combien sur un an à ce rythme.
- La note ne juge que ce que vous pouvez changer, jamais le prix du kWh ni le temps. Le chauffage n’y est pas : c’est Hestia Chauffage qui le juge.
- La carte « Conseils » montre ce même bilan.

## 1.0.1b8 — Le chauffage compté par Hestia Chauffage seulement

### Changements

- Énergie ne devine plus le chauffage. L’« électricité due au froid » (les radiateurs estimés d’après le froid de chaque jour), le prix d’un degré et le conseil « Baissez le chauffage d’un degré » sont retirés : ce qui concerne le chauffage, c’est Hestia Chauffage qui le dit. Elle lit chaque jour d’électricité et de gaz par l’interface d’Énergie (1.0.1b7) et en tire la part du chauffage.
- La carte Chauffage, sa tuile et la partie « Le chauffage » du Bilan montrent le coût que compte Hestia Chauffage, comme avant, et seulement avec elle. Sans Hestia Chauffage, elles sont cachées : la carte n’apparaît qu’en modifiant le tableau de bord, avec une ligne qui dit pourquoi.
- Hestia Weather sert toujours : un jour froid n’est pas pris pour un jour inhabituel.

## 1.0.1b7 — Le gaz compté comme l’électricité

### Nouveautés

- **Le gaz de la page Énergie est compté**, comme l’électricité : ce que la maison brûle chaque jour, en m³ ou en kWh selon le compteur, et ce que ça coûte. Une nouvelle carte **Gaz** (comme la carte Eau) : le mois, abonnement compris, la fin du mois prévue, le jour par jour et la facture du mois. Dans le Bilan, « Le gaz » : le mois et les 12 derniers mois.
- Réglages, « Le gaz » : trois lignes de la facture, taxes comprises. Le prix du kWh (vide : celui de la page Énergie), l’abonnement par mois (CTA comprise) et, pour un compteur en m³, les kWh dans un m³ (11,2 si vide).
- Énergie ne dit pas à quoi sert le gaz : chauffage, cuisine et eau chaude sont ensemble. La part du chauffage sera comptée par Hestia Chauffage, qui lit chaque jour d’énergie par l’interface d’Énergie (`days`) avec le prix du kWh de gaz (`gas_price`), deux ajouts compatibles.
- Merci à Yann Le Gall, dont la proposition (PR 23) a donné les unités, la facture et la méthode que reprendra Hestia Chauffage.

## 1.0.1b6 — Le soleil gardé quand il coûte moins que la nuit, la marche forcée comptée à part

### Améliorations

- Chauffe-eau : le soleil en trop remplit le ballon dès qu’il coûte moins cher que la chauffe de nuit qu’il évite, même quand le ballon n’en a pas besoin tout de suite. Le soleil gardé coûte ce que vous auriez touché en le revendant ; il est pris tant qu’il reste sous le prix des heures creuses, moins 10 % pour les pertes du ballon. Avant, il fallait qu’il coûte moins du tiers des heures creuses : avec une revente à 0,13 € et des heures creuses à 0,16 €, Hestia revendait le soleil et rachetait la nuit. Quand la revente rapporte plus, Hestia revend toujours.

### Corrections

- Chauffe-eau : après « Chauffer maintenant », une fois le ballon plein, la page ne dit plus « Chauffe maintenant en heures pleines… sinon l’eau chaude manquerait » avec une chauffe de 0 kWh. Hestia laissait la prise allumée quelques minutes de plus, pour ne pas la faire claquer : elle ne le fait plus quand le ballon est plein, et ces quelques minutes ne passent jamais pour une urgence.
- « Ce que le plan a coûté » ne compte plus la marche forcée : c’est votre choix, pas celui du plan. Elle est montrée à part, sur la carte et dans les derniers jours de la page Chauffe-eau. Avant, une marche forcée en heures pleines rendait le plan plus cher que les heures creuses seules. Les jours d’avant cette version gardent l’ancien calcul.

## 1.0.1b5 — Le chauffe-eau prêt avant chaque plage, votre vrai ballon en Simulation

### Nouveautés

- Chauffe-eau : mode **Apprentissage**. Le chauffe-eau chauffe en heures creuses, comme avant, sans le plan, le temps que Hestia l’apprenne : une semaine pour l’eau du jour, et un plein vu quand son thermostat coupe. La page montre où il en est et propose de passer en Automatique quand c’est prêt. Le blueprint le pilote comme en Heures creuses.
- Chauffe-eau : **marche forcée**. Un bouton « Chauffer maintenant » dans la page Chauffe-eau et sur la carte : le chauffe-eau chauffe jusqu’au plein (4 heures au plus), puis le plan reprend. « Arrêter » l’interrompt. Pratique pour une eau chaude tout de suite, ou pour que Hestia voie le ballon plein. En Simulation, rien n’est commandé.

### Corrections

- Chauffe-eau : le ballon est prêt **avant** chaque plage d’eau chaude, comme promis. Avant, le plan ne gardait que le minimum (30 %) : il pouvait arriver au plus bas à 6 h 30 et chauffer pendant la douche. Maintenant, au début de chaque plage, il y a le minimum plus l’eau de la plage. Si le minimum tient déjà, ce complément ne se paie jamais en heures pleines : seulement en heures creuses ou au soleil.
- La nuit, une seule chauffe au lieu de deux : deux chauffes proches sont réunies, même pour quelques centimes de plus. Avant, un peu de soleil prévu à 8 h suffisait à repousser une partie de la chauffe dans la plage du matin.
- Le soir, quand il faut de l’eau pour 19 h, le soleil de midi est choisi s’il coûte moins cher que les heures creuses.
- En Simulation, la réserve montrée est celle de **votre ballon**, suivie d’après ce que le chauffe-eau consomme vraiment : plein quand il s’arrête tout seul en heures creuses, vidé par l’eau du jour. Avant, c’était le ballon que Hestia aurait eu en le pilotant : il ne voyait pas un soir sans eau chaude. Celui du plan reste affiché à côté.
- L’eau du jour est apprise sur une journée **chargée** (celle que 8 jours sur 10 ne dépassent pas), plus sur une journée moyenne : un soir avec plus de douches ne vide plus le ballon sans que Hestia l’ait prévu.

## 1.0.1b4 — Les plages d’eau chaude se règlent sans se mélanger

### Corrections

- Page Chauffe-eau : changer l’heure d’une plage ne change plus celle d’une autre ligne. Les plages restent dans l’ordre où on les a écrites.

## 1.0.1b3 — La batterie dans « En ce moment », des plages d’eau chaude

### Nouveautés

- **La batterie de la maison** dans « En ce moment » : un cercle sous la maison, avec sa charge en % en anneau, et ce qu’elle prend (en charge) ou donne à la maison. La phrase en parle : « Le soleil couvre toute la maison et charge la batterie : 0,4 kW. Elle est à 18 % : pleine vers 18 h 10 à ce rythme. » ou « Le soleil en couvre 27 %, la batterie le reste. Elle est à 78 % : à ce rythme, elle couvre les heures pleines jusqu’à 22 h. » Un jour rouge Tempo, elle dit si la batterie tiendra jusqu’à la fin des heures pleines.
- La charge en % est trouvée toute seule, sur l’appareil de la batterie (son onduleur). La capacité est apprise au fil des charges. Les deux se corrigent par l’action `hestia_energy.set_settings` (`battery_soc`, `battery_kwh`) si Hestia s’est trompée.

### Améliorations

- Chauffe-eau : les moments d’eau chaude deviennent des **plages** (par défaut de 6 h à 9 h et de 19 h à 23 h), réglées dans la page Chauffe-eau sous « Quand on tire l’eau chaude ». On ne sait jamais à la minute quand on prend sa douche : le ballon est assez chaud dès le début de chaque plage, et l’eau du jour est tirée tout au long de la plage. Une heure seule, réglée avant, compte comme une plage d’une heure.

- Carte Chauffe-eau refaite : le graphique se lit à toutes les largeurs (les textes gardent leur taille, plus rien ne se chevauche), les plages d’eau chaude sont des bandes, et la légende dit tout, ligne pointillée « jamais sous 30 % » comprise. Les prochaines chauffes tiennent sur deux lignes sans texte coupé (« demain, 14 h – 14 h 45 », « en partie au soleil »). Le bilan dit clairement « sans Hestia » et « avec le plan », jour par jour, avec l’écart en euros.

### Corrections

- La charge de la batterie n’est plus comptée dans « Maison » : avec 735 W de soleil et 449 W qui vont dans la batterie, la maison consomme 286 W, plus 735 W.
- Plus de « le reste vient du réseau : 0,00 € de l’heure » quand rien ne vient du réseau.
- Quand la revente ne rapporte rien (prix à 0 €), le surplus est dit « injecté » dans le réseau, plus « revendu », sur la carte et dans la carte Soleil.

## 1.0.1b2 — Choisir la prise et la sonde du chauffe-eau

### Corrections

- Page Chauffe-eau : la prise et la sonde se choisissent avec le sélecteur de Home Assistant, comme dans Hestia Confort, avec sa recherche. La liste ne montre plus que ce qui peut servir : pas les réglages ni les diagnostics des autres appareils (les options d’une caméra, par exemple), pas les entités masquées.

## 1.0.1b1 — Le chauffe-eau piloté

### Nouveautés

- Hestia Énergie sait piloter un chauffe-eau électrique branché sur une prise connectée. Toutes les 5 minutes, elle refait le plan des 36 prochaines heures : au soleil quand les panneaux en donneront, en heures creuses sinon, jamais quand la maison tire déjà beaucoup, et toujours assez d’eau chaude aux heures des douches. Le soir, elle regarde le temps de demain : beau, elle chauffe juste assez la nuit et garde le reste pour le soleil ; gris, elle remplit le ballon la nuit. Si les nuages arrivent en journée, la chauffe au soleil s’arrête et le manque est rattrapé plus tard, au moins cher.
- Elle ne commande jamais le chauffe-eau elle-même : un nouveau capteur, « Chauffe-eau : chauffer », dit quand chauffer, et c’est votre automatisation qui allume la prise. Un blueprint est fourni (« Piloter le chauffe-eau avec Hestia Énergie »).
- **Mode Simulation par défaut** : Hestia montre ce qu’elle ferait, et le blueprint ne touche à rien. On passe en Automatique quand on veut, dans l’onglet Énergie ou par l’entité « Chauffe-eau : mode ». Aussi : Heures creuses (comme un contacteur jour/nuit) et Vacances.
- La réserve d’eau chaude estimée (ou mesurée avec une sonde), la prochaine chauffe, et un bouton « Chauffer maintenant » jusqu’au plein.
- Une chauffe complète par semaine pour l’hygiène, au plus 4 démarrages par jour, jamais au-dessus du disjoncteur, et un jour rouge Tempo la chauffe attend la nuit.
- Le soleil prévu vient de la prévision de la page Énergie (Forecast.Solar, Solcast…), sinon des nuages annoncés par Hestia Météo, sinon du soleil de ces derniers jours.
- Une page **Chauffe-eau** dans l’onglet Énergie : la phrase du moment, le plan, le mode, les réglages (compteur, prise, contenance, puissance, sonde, heures d’eau chaude), le blueprint, et ce que le chauffe-eau a coûté chaque jour comparé au plan de Hestia.
- Un format **Chauffe-eau** pour la carte, avec le plan des prochaines heures dessiné à l’échelle.
- Pour les autres briques : `water_heater()` dans l’interface v1 (un ajout, rien ne change pour Hestia Chauffage).

- **Un seul coût du chauffage** : avec Hestia Chauffage 1.1 ou plus récente, la carte Chauffage et le Bilan montrent le coût du chauffage tel que Hestia Chauffage le compte (radiateurs au prix de chaque heure, poêle au prix de ses sacs) : aujourd’hui, hier et depuis le 1er du mois, avec ce que le poêle fait gagner. Énergie ne le recompte pas de son côté. Sans Hestia Chauffage, rien ne change : les radiateurs restent estimés d’après le froid.

### Améliorations

- Quand le chauffe-eau est piloté par Hestia, le conseil « programmez le chauffe-eau » disparaît : il n’a plus lieu d’être.

### Documentation

- Une page pour le chauffe-eau : [docs/chauffe-eau.md](docs/chauffe-eau.md).

## 1.0.0b10 — Les heures creuses tapées s’enregistrent

### Corrections

- Réglages, heures creuses : sans heures lues sur le compteur (un seul compteur, comme HA Linky), l’heure de début tapée s’effaçait dès qu’on passait à l’heure de fin, et le bouton Enregistrer n’apparaissait jamais. La plage reste maintenant à l’écran pendant qu’on la tape, et Enregistrer apparaît dès qu’elle est complète.

## 1.0.0b9 — Les jours rouges Tempo

### Nouveautés

- Avec l’option Tempo, le conseil du moment parle des jours rouges. La veille d’un jour rouge, dès que RTE a donné la couleur (vers 11 h) : « Demain jour rouge : préparez ce soir », avec les machines et le chauffe-eau à lancer cette nuit, en heures creuses. Le jour rouge, de 6 h à 22 h : « Jour rouge jusqu’à 22 h : l’électricité coûte 4,8 fois plus » (le prix des heures pleines d’un jour rouge, comparé à celui de la nuit). Le soleil en trop garde son conseil : une machine au soleil ne coûte rien, même un jour rouge. Avant, ces deux phrases existaient mais n’étaient jamais dites.
- La carte montre la couleur Tempo du jour et celle de demain, à côté du prix du kWh. Quand demain est rouge, c’est elle qui vient en premier.
- Dans l’onglet Énergie du panneau, la ligne « La couleur Tempo » dit les deux couleurs (« Aujourd’hui bleu · demain rouge »).

## 1.0.0b8 — Les offres à plusieurs registres, le week-end en heures creuses

### Nouveautés

- Le week-end et les jours fériés en heures creuses toute la journée (Enercoop « 2 saisons », par exemple). Hestia le voit seule sur les compteurs, ou on le choisit dans Réglages. Les onze jours fériés français sont connus. L’heure de la fin des heures creuses est alors juste le samedi (« lundi à 7 h »).
- Une action `hestia_energy.set_settings` pour régler le contrat depuis une automatisation : heures creuses, week-end, prix, option. Utile pour suivre les saisons d’une offre qu’Hestia ne connaît pas.

### Corrections

- Les offres avec un registre du Linky par saison et par période (comme Enercoop « 2 saisons » avec ses jours de pointe) : chaque registre garde son prix. Avant, Énergie ne gardait qu’un prix d’heures pleines et un d’heures creuses, ceux du dernier registre lu : en hiver, le prix d’été en heures creuses et le prix de pointe en heures pleines. Les euros des jours passés et le prix du moment sont maintenant justes.
- Le prix du moment et la période en cours suivent le registre qui compte en ce moment, et le libellé du Linky « H CREUSE HIVER », « H POINTE »… est maintenant reconnu.
- Les heures creuses apprises lisent tous les registres d’une période, pas seulement le premier.

### Documentation

- La page du contrat explique comment sont comptés les jours passés quand la page Énergie a un compteur par période.

## 1.0.0b7 — Une nouvelle page d’accueil Hestia-FB

### Améliorations

- La page d’accueil du panneau Hestia-FB est refaite. Chaque brique installée (Météo, Confort, Énergie) y a sa porte : sa couleur, son icône, son chiffre clé (par exemple « 75 € depuis le 1er novembre »), son état et sa version. Un clic sur la porte ouvre la brique. Un petit schéma montre les briques reliées entre elles.
- Les autres briques n’ont rien à changer : elles s’affichent dans ce nouvel accueil telles quelles.

## 1.0.0b6 — Une vue d’ensemble technique, et la documentation

### Améliorations

- La vue d’ensemble du panneau devient technique : elle dit si tout fonctionne. Trois chiffres (les sources à jour, les entités qui ont une valeur, les jours d’historique lus), chaque source avec l’heure de ses dernières nouvelles (« il y a 8 s », « en retard »), ce qu’Énergie peut calculer avec votre équipement, ce qu’Hestia a corrigé, et l’heure du dernier calcul. Une source qui se tait depuis plusieurs heures passe dans « À régler ».
- Les euros du mois et les derniers bilans passent dans la page Bilan. Les conseils pour économiser restent sur la carte.

### Documentation

- Une vraie documentation pour la première version stable, sur le modèle de Hestia Weather : un bandeau en haut de la page, une icône qui s’affiche dans le Marketplace, HACS et la page des intégrations, et des pages pour chaque sujet (installation pas à pas, la carte, l’onglet Énergie, le contrat, les extensions, les entités).

## 1.0.0b5 — Une frise par appareil

### Améliorations

- « Pour économiser » : une seule frise par appareil, à la manière de la frise des événements de Weather. La journée y est dessinée avec ses prix (heures creuses, soleil, heures pleines), l'icône de l'appareil marque ses départs habituels avec leur heure, et une pastille verte marque l'heure à viser. Sous la frise, une ligne dit sur quelle durée sont comptés les départs (les 2 derniers mois).
- « Aujourd'hui » devient « D'habitude » pour le chauffe-eau et les machines : ce sont des habitudes, pas la journée en cours.

## 1.0.0b4 — Des frises qui disent l'heure

### Améliorations

- « Pour économiser » : les frises disent l'heure. Un repère marque l'heure où l'appareil démarre le plus souvent (« Il démarre le plus souvent à 19 h ») et celle où le lancer (« Lancez-le à 0 h 30 ou au soleil »). Les heures où il tourne sont des blocs d'une seule couleur (rouge en heures pleines, bleu en heures creuses, jaune au soleil), et chaque bloc est dit en mots sous la frise (« de 19 h à 23 h, en heures pleines »).
- « En ce moment » ne liste plus ce qui est en marche : la carte Appareils le dit déjà.

## 1.0.0b3 — Pour économiser, en trois temps

### Améliorations

- « Pour économiser » dit chaque conseil en trois temps : ce qui se fait aujourd'hui, ce qui serait mieux, et ce que ça rapporte. Le chauffe-eau et chaque machine y ont leur ligne, rangée par euros avec la veille et le chauffage.
- Pour le chauffe-eau et les machines, une frise de 24 heures montre quand ils tournent aujourd'hui, et quand ils tourneraient mieux.
- Le chauffe-eau : Hestia voit s'il est programmé à heure fixe et à quelle heure. Avec des panneaux, elle dit les mois où le soleil ne l'atteint pas et conseille la nuit pour ces mois-là seulement.
- Les machines : l'heure où elles démarrent le plus souvent, combien de cycles sur 10 tombent au prix fort, et le gain par lavage ou par séchage. Un départ différé déjà utilisé est salué.
- La veille : le gain est dit pour 50 W coupés, pas pour toute la veille.
- « Votre contrat, bien utilisé » garde la jauge des heures creuses et le verdict de l'option.
- « En ce moment » : les flux redessinés d'après le modèle de Frank. Un léger halo de couleur entoure chaque cercle, plus vif quand la puissance monte : jaune orangé pour la production, et pour la maison et le réseau la couleur de l'heure (rouge en heures pleines, bleu en heures creuses). Sur chaque trait, des bulles grossissent au milieu, et elles vont plus vite quand la puissance monte. La tuile garde la hauteur des deux autres colonnes : l'eau du jour tient en une petite ligne sous la maison.

### Corrections

- Le soleil pris par un appareil : quand le chauffe-eau mange tout le surplus des panneaux, la maison ne revend plus rien. Hestia comptait alors ces heures en heures pleines. Elle compte maintenant le soleil qu'il y aurait eu sans l'appareil.

## 1.0.0b2 — Votre contrat, bien utilisé

### Nouveautés

- « Votre contrat, bien utilisé », dans la carte complète : sur les 12 derniers mois, la part de vos achats en heures creuses face à la part à partir de laquelle elles rapportent, et si votre option est la bonne (ce qu'aurait coûté la Base). Jamais sur un seul mois : en hiver, la part des heures creuses baisse.
- Pour le chauffe-eau et les machines (lave-linge, lave-vaisselle, sèche-linge) : ce qu'ils prennent au soleil, la nuit et en heures pleines, et ce que rapporterait de décaler les heures pleines, en euros par an. Avec des panneaux, le conseil dit « au soleil d'abord, sinon la nuit ».
- La puissance souscrite : chaque jour, la plus forte pointe achetée sur 12 mois, face à la puissance juste en dessous. Hestia dit de la garder, ou ce que la puissance plus basse ferait gagner sur l'abonnement.
- Dans la carte Contrat : « Quand tournent vos machines », et les jours de chaque mois où le soleil en trop suffit pour une machine.
- Le bandeau « Le chauffe-eau chauffe en partie au réseau » dit ce qu'il y a à gagner par an.

### Corrections

- « Un compteur compte double » ne parle plus d'un jour ancien : un saut de compteur passé dans l'historique ne se corrige pas. Le message n'apparaît que si les appareils dépassent la maison au moins 3 jours sur les 30 derniers.
- Quand il apparaît, il dit le dernier jour en chiffres et le compteur à regarder (deux appareils qui comptent pareil, ou les plus gros ce jour-là), et il ouvre la page Énergie de Home Assistant, où cela se corrige. Avant, il renvoyait vers la page où on était déjà.
- La nuit, les panneaux à 0 W qui se taisent ne sont plus pris pour un capteur en panne : « Donnée douteuse » ne s'allume plus chaque nuit.
- La carte ne dit plus « Un capteur ne répond plus » pour un point déjà réglé (le poêle déclaré en granulés) ou qu'on ne peut pas régler. Elle renvoie vers « À régler » seulement quand il y a vraiment quelque chose à faire.
- Quand la revente dépasse la production (une partie de la production n'a pas été mesurée), la part du soleil n'est plus affichée à 0 % : la carte dit que la production manque.

## 1.0.0b1 — Le conseiller énergie de la maison

### Nouveautés

- Première préversion d’Hestia Énergie, la troisième brique d’Hestia-FB, avec Hestia Météo et Hestia Confort.
- Il suffit d’une source de consommation dans la page Énergie de Home Assistant : HA Linky, MyElectricalData, un module sur le Linky ou tout autre compteur. Sans elle, l’assistant montre les trois chemins les plus courts.
- Les euros de chaque jour, de chaque mois et des 12 derniers mois, même avec un Linky seul. Quand Enedis est lu, il fait foi.
- Les tarifs réglementés (Tarif Bleu d’EDF : Base, heures pleines / heures creuses, Tempo) sont dans l’intégration, depuis 2012 : chaque jour passé est compté au prix de son époque.
- Le contrat est trouvé tout seul : option, heures creuses lues sur le compteur ou apprises sur la courbe, puissance souscrite. Tout reste modifiable, avec « Rétablir ».
- Des conseils pour économiser, avec les euros en jeu : ce qui tourne la nuit, un degré de chauffage en moins (avec Hestia Météo), l’option Base quand les heures creuses ne rapportent pas, la journée qui sort de l’ordinaire, le mois plus cher que l’an dernier.
- Avec Hestia Météo, le froid de chaque jour pour le chauffage. Avec plusieurs lieux, celui de la maison se choisit dans Extensions › Hestia Météo ; si le froid manque, Énergie dit pourquoi dans « À régler ».
- Avec un compteur en direct : ce que consomme la maison, le prix de l’heure, le prochain passage en heures creuses, la pointe proche du disjoncteur.
- La fuite d’eau et l’appareil oublié allumé sont signalés.
- Le soleil : la part couverte par les panneaux, la revente, et un panneau qui produit moins que d’habitude.
- Le chauffage de la saison : radiateurs, et poêle à granulés avec Suivi Stock Pellet.
- La carte Hestia Énergie : complète, tuile, conseils, et sept cartes de détail (soleil, chauffage, veille, eau, appareils, pointe, contrat). Chacune répond en une phrase, sur une seule période.
- La carte complète s’ouvre sur l’horloge de la journée : un trait par heure, ce que la maison a acheté (heures pleines et creuses) et ce que le soleil a donné, une aiguille sur l’heure, et à côté le prix du moment, l’heure la plus chargée et le soleil du jour. Avec un Linky lu le lendemain, elle montre la veille.
- L’onglet Énergie du panneau Hestia-FB : vue d’ensemble, sources, appareils, réglages, extensions, bilan, à propos.
- Les bilans d’hier, de la semaine et du mois, et les alertes, en notification si vous le voulez (aucune par défaut).
- Des entités pour vos automatisations : coût du jour et du mois, prix du moment, heures creuses, veille de nuit, soleil en trop, pointe proche, conseil et sa couleur.
