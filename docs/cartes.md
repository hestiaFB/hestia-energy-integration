# Les cartes

![Six formats de la carte Hestia Énergie : la Complète sur un téléphone, les Conseils avec leur note, la Tuile, la Mini, Pointe et Ce mois-ci](images/hestia-energy-cartes.png)

Une seule carte, **Hestia Énergie**, en dix-neuf formats rangés en trois tailles. Chacun répond à une question, sur une seule période.

## Les grandes

| Format | Ce qu’il montre |
| --- | --- |
| **Complète** (par défaut) | Tout sur une carte : l’horloge de la journée et son conseil, en ce moment, aujourd’hui, ce mois-ci, votre contrat bien utilisé, les conseils « Pour économiser », puis « En détail » : un appui sur un encart ouvre sa carte de détail. Voir [ci-dessous](#la-carte-complète). |
| **Horloge** | Le haut de la complète, seul : l’horloge de 24 heures, le conseil du moment et les chiffres du jour. |

## À la carte

| Format | Ce qu’il montre |
| --- | --- |
| **En ce moment** | Le soleil, la maison et le réseau, reliés par ce qui passe de l’un à l’autre, et la batterie s’il y en a une. |
| **Aujourd’hui** | Les euros depuis minuit, face à hier à la même heure, une tuile par énergie, et heure par heure. |
| **Ce mois-ci** | Les euros depuis le 1er, la fin du mois prévue et le même mois l’an dernier. |
| **Conseils** | « Pour économiser » : la note de A à E, appareil par appareil, et quoi changer. |
| **Soleil** | Ce que les panneaux ont produit aujourd’hui, groupe par groupe. |
| **Chauffage** | Le coût que compte Hestia Chauffage (1.1 ou plus récente) : aujourd’hui, hier et ce mois-ci, radiateurs, poêle et gaz. Sans elle, la carte est cachée (elle n’apparaît qu’en modifiant le tableau de bord), comme la tuile et la partie du Bilan : Énergie compte l’énergie, pas ce à quoi elle a servi. |
| **Veille** | Ce qui tourne la nuit, sur les 30 dernières nuits, et ce que ça coûte par an. |
| **Eau** | Les litres et les euros du mois, jour par jour. |
| **Gaz** | Les m³ (ou les kWh) et les euros du mois, abonnement compris, jour par jour. Voir [ci-dessous](#les-cartes-de-détail). |
| **Appareils** | Ce que chaque appareil a consommé aujourd’hui, en kWh et en euros. |
| **Pointe** | La plus forte puissance prise aujourd’hui, face à votre abonnement. |
| **Contrat** | Vos heures creuses et vos prix ce mois-ci, et ce qu’aurait coûté l’option Base. |
| **Chauffe-eau** | Le chauffe-eau piloté : sa réserve, son plan des prochaines heures, ses chauffes et ce qu’elles ont coûté. Voir [le chauffe-eau](chauffe-eau.md). |
| **Étiquette** | La maison sur l’échelle du DPE (A à G), sur les 12 derniers mois : sa vraie consommation par m² chauffé, l’époque et votre DPE officiel à côté. Dans la complète, seulement si vous la cochez. Voir [le panneau](panneau.md). |
| **Batterie virtuelle** | Le soleil revendu que votre fournisseur garde de côté (Urban Solar, MyLight…) : le niveau, ce qui est entré et repris, mois par mois. Voir [ci-dessous](#les-cartes-de-détail). |

## Les petites

| Format | Ce qu’il montre |
| --- | --- |
| **Tuile** | Le conseil du moment en grand, avec le chiffre en cause dans un anneau. Quand il n’y a rien à faire, le meilleur conseil pour économiser. |
| **Mini** | Une seule ligne : la puissance et le prix du moment, ou les valeurs de votre choix. |

## Régler une carte

Dans l’éditeur, on choisit la taille, puis le format, puis ses réglages, rangés dans des groupes qui se replient :

- **ce que la carte montre** : on coche ses parties, dans l’ordre voulu. La complète se règle partie par partie ;
- **« Le conseil en grand en haut »** (Complète, Horloge, Tuile, En ce moment) : allumé par défaut ;
- **les couleurs** : Normales, ou Tamisées pour un écran toujours allumé ou le soir ;
- **un appui et un appui long** : rien, la carte complète par-dessus la page, l’onglet Énergie ou une page de votre choix.

## La carte complète

De haut en bas :

- **L’horloge de la journée** : un trait par heure, de 0 h en haut à 12 h en bas. Sa couleur dit ce qui a été acheté et quand : rouge en heures pleines, bleu en heures creuses, jaune pour le soleil, gris pour hier aux heures à venir. L’aiguille marque l’heure qu’il est. À côté, le conseil du moment en grand, avec une petite jauge quand un chiffre est en jeu (le soleil en trop, la puissance, le débit d’une fuite), la couleur Tempo du jour et de demain (avec l’option Tempo), et une tuile par énergie mesurée : soleil, électricité, gaz, eau, depuis minuit. Un appui sur une heure donne ses chiffres.
- **En ce moment** : trois cercles, la production, la maison, le réseau, reliés par ce qui passe de l’un à l’autre (« 829 W revendus », ou « injectés » quand la revente ne rapporte rien). Avec une batterie dans la page Énergie, un quatrième cercle sous la maison : sa charge en anneau, ce qu’elle prend ou donne, et, à ce rythme, jusqu’à quand elle tient ou quand elle sera pleine. Une phrase le redit en mots. Il faut un compteur en direct.
- **Aujourd’hui** et **Ce mois-ci** : les euros depuis minuit et depuis le 1er, comparés à hier à la même heure et à l’an dernier.
- **Votre contrat, bien utilisé** (en heures creuses) : sur 12 mois, la part de vos achats tombée la nuit, à partir de quand l’option rapporte, et ce que vous auriez payé en Base.
- **Pour économiser**, noté : hier, la semaine ou le mois, au choix. Une note sur 100 et sa lettre, sur l’échelle de Hestia Confort (A à partir de 85, puis B dès 70, C dès 55, D dès 40, E en dessous), une phrase qui résume, et l’écart avec la période d’avant. Puis des tuiles notées : **Bons moments** (la part des machines lancées au soleil ou en heures creuses), **Veille** (la même que la carte Veille, lue sur les 28 dernières nuits pour qu’une nuit de chauffage ne compte pas ; 100 points à 50 W ou moins, 0 à 300 W ou plus), **Soleil gardé** (avec des panneaux : 100 points dès 80 % de la production prise par la maison, 0 à 20 %), **Chauffe-eau** (son coût face à la même eau chauffée au moins cher). La note de la maison pèse chaque tuile selon les euros en jeu ; une tuile sans données ne compte pas. Ensuite, appareil par appareil : ce qui s’est passé, ce qui aurait été mieux (au soleil quand ce jour-là en avait en trop, sinon en départ différé), et ce que ça aurait évité. Enfin « Pour passer en A » : quoi changer, et combien sur un an à ce rythme. Le chauffage n’est jamais noté ici : c’est Hestia Chauffage qui le juge.
- **En détail** : un encart par carte de détail (Soleil, Eau, Pointe, Contrat…). Un appui l’ouvre.

### La frise d’un appareil

Pour le chauffe-eau et chaque machine (lave-linge, sèche-linge, lave-vaisselle), le conseil a sa frise de 24 heures, de 0 h à 24 h :

- **la bande du bas** dit le prix de chaque moment de la journée : bleu pour les heures creuses, jaune pour le soleil (les heures où vos panneaux produisent le plus), rouge pour les heures pleines ;
- **l’icône de l’appareil**, au-dessus, marque ses départs habituels, avec leur heure ;
- **la pastille verte** marque l’heure à viser.

Les départs habituels sont comptés sur vos derniers mois (la ligne sous la frise dit combien). Pour le chauffe-eau, la frise ne montre que les heures creuses et pleines : son conseil porte sur les mois sans soleil.

## Les cartes de détail

Une carte de détail répond d’abord en une phrase, avec son chiffre en gras, puis dit pourquoi. Exemple, la carte Veille : « Quand tout dort, la maison consomme 190 W. Cela fait environ 320 € par an. »

Un format que votre maison ne peut pas remplir le dit simplement : sans panneaux, la carte Soleil n’a rien à montrer.

La carte **Gaz** montre le gaz comme la carte Eau montre l’eau : les m³ (ou les kWh, selon le compteur) et les euros du mois, abonnement compris quand il est réglé, la fin du mois prévue, le jour par jour et la facture du mois. Elle ne dit pas à quoi sert le gaz : chauffage, cuisine et eau chaude sont ensemble. La part du chauffage, c’est Hestia Chauffage qui la compte.

La carte **Batterie virtuelle** demande un réglage : **Énergie → Réglages → Batterie virtuelle**, avec le niveau et la date de votre dernière facture. Énergie ajoute ensuite chaque heure ce que vous revendez et retire vos achats. Un capteur qui donne déjà le niveau peut servir à la place.

## En YAML

Si vous préférez :

```yaml
type: custom:hestia-energy-card
card: tuile
```

`card` vaut `complete`, `horloge`, `maintenant`, `aujourdhui`, `mois`, `conseils`, `soleil`, `chauffage`, `veille`, `eau`, `gaz`, `appareils`, `pointe`, `contrat`, `chauffe_eau`, `etiquette`, `batterie_virtuelle`, `tuile` ou `mini`.

Quelques réglages, tous facultatifs : `name` change le titre, `couleurs: tamisees` adoucit les couleurs, `bandeau: false` enlève le conseil en grand, `contenu` liste les parties à montrer. L’éditeur n’écrit que ce que vous changez.

## Les couleurs

La couleur dit s’il y a quelque chose à faire :

- **bleu** : rien à faire, tout va bien ;
- **vert** : un bénéfice à saisir (le soleil produit, c’est le bon moment) ;
- **orange** : un geste conseillé maintenant (avec l’option Tempo : la veille d’un jour rouge, et le jour rouge jusqu’à 22 h) ;
- **rouge** : urgent (l’eau coule sans s’arrêter).

[← Retour au README](../README.md)
