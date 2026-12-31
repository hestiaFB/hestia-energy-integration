# L’onglet Énergie du panneau Hestia-FB

Tout se règle dans le panneau **Hestia-FB** de la barre latérale, onglet **Énergie**. Pas de YAML, pas de nom d’entité à connaître.

- **Vue d’ensemble** : si tout fonctionne. Trois chiffres (les sources à jour, les entités qui ont une valeur, les jours d’historique lus), ce qui reste à régler, chaque source et quand elle a donné des nouvelles pour la dernière fois, ce qu’Énergie peut calculer avec votre équipement (et ce qu’il faudrait en plus), ce qu’Hestia a corrigé, et le dernier calcul.
- **Sources** : une ligne par chose mesurée (électricité achetée, revendue, soleil, poêle, gaz, eau), d’où elle vient, comparée à Enedis, et ce qu’Hestia a corrigé.
- **Appareils** : les appareils de la page Énergie, rangés par usage (modifiable), avec les euros du mois dernier. Cette page n’apparaît que si vous en avez.
- **Chauffe-eau** : le plan de chauffe, le mode (Simulation par défaut), les réglages du chauffe-eau, le blueprint à importer, et ce qu’il a coûté chaque jour. Voir [le chauffe-eau](chauffe-eau.md). Cette page n’apparaît qu’avec un chauffe-eau (on y arrive aussi par Réglages).
- **Réglages** : le contrat, les prix, l’eau, le gaz (prix du kWh, abonnement par mois CTA comprise, kWh dans un m³), la batterie virtuelle (le fournisseur, le niveau sur la dernière facture, le prix d’un kWh repris), les notifications. Chaque valeur est pré-remplie, avec **Rétablir**, et chaque réglage dit à quoi il sert. Ce que dit **Ma maison** (panneau Hestia) n’est pas redemandé ici : « Lu dans « Ma maison » » montre chaque réponse qu’Énergie y prend et à quoi elle sert.
- **Extensions** : une ligne par extension, avec un interrupteur pour celles qu’Énergie lit.
- **Bilan** : les euros depuis le 1er, la prévision du mois, les derniers bilans, puis les 12 derniers mois en euros, le soleil et la revente, le chauffage, l’eau et le gaz (le mois, la fin du mois prévue, les 12 derniers mois, abonnement compris). « Votre maison » y donne les 12 derniers mois par personne et par m² chauffé, d’après Ma maison (panneau Hestia), et la part de l’eau chaude quand le chauffe-eau est mesuré depuis un an. « L’étiquette de votre maison » pose les 12 derniers mois sur l’échelle du DPE : l’électricité achetée ×1,9, le gaz et les granulés ×1, divisés par la surface chauffée. La lettre ne compte pas la cuisine, le linge et les écrans mesurés, que le DPE ne compte pas ; la maison entière est dite à côté, avec le repère de l’époque et votre DPE officiel s’il est dit dans Ma maison. Ce n’est pas un DPE : c’est votre consommation réelle sur la même échelle. Pas de lettre tant qu’un chauffage n’est pas compté (bois, fioul, poêle sans un an de granulés) ou sans un an de mesures.
- **À propos** : les versions, la date des tarifs, les liens.

## Les notifications

Aucune par défaut. Dans **Réglages**, choisissez à qui les envoyer et à quelle heure (8 h par défaut), puis cochez celles que vous voulez :

- le bilan d’hier, chaque matin : « Hier : 3,72 € — 18 kWh · le soleil a couvert 17 % » ;
- le bilan de la semaine, le lundi ; celui du mois, le jour où commence celui de votre facture (le 1er par défaut) ;
- la fuite d’eau et l’appareil oublié, envoyés tout de suite.

[← Retour au README](../README.md)
