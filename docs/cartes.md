# Les cartes

![Les formats de la carte Hestia Énergie : la carte complète sur un téléphone, les conseils, la tuile et une carte de détail (Pointe)](images/hestia-energy-cartes.png)

Une seule carte, **Hestia Énergie**, en plusieurs formats. Chacun répond à une question, sur une seule période :

| Format | Ce qu’il montre |
| --- | --- |
| **Complète** (par défaut) | Tout sur une carte : l’horloge de la journée, en ce moment, aujourd’hui, ce mois-ci, votre contrat bien utilisé, les conseils « Pour économiser », puis « En détail » : un appui sur un encart ouvre sa carte de détail. Voir [ci-dessous](#la-carte-complète). |
| **Tuile** | En ce moment : une phrase, un chiffre. « La maison consomme 1,3 kW. » Quand il n’y a rien à faire, le meilleur conseil. |
| **Conseils** | Ce qui ferait économiser, en euros par an, du plus rentable au moins rentable. |
| **Soleil** | Ce que les panneaux ont produit aujourd’hui, groupe par groupe. |
| **Chauffage** | Le coût que compte Hestia Chauffage (1.1 ou plus récente) : aujourd’hui, hier et ce mois-ci, radiateurs, poêle et gaz. Sans elle, la carte est cachée (elle n’apparaît qu’en modifiant le tableau de bord), comme la tuile et la partie du Bilan : Énergie compte l’énergie, pas ce à quoi elle a servi. |
| **Veille** | Ce qui tourne la nuit, sur les 30 dernières nuits, et ce que ça coûte par an. |
| **Eau** | Les litres et les euros du mois, jour par jour. |
| **Appareils** | Ce que chaque appareil a consommé aujourd’hui, en kWh et en euros. |
| **Pointe** | La plus forte puissance prise aujourd’hui, face à votre abonnement. |
| **Contrat** | Vos heures creuses et vos prix ce mois-ci, et ce qu’aurait coûté l’option Base. |
| **Gaz** | Les m³ (ou les kWh) et les euros du mois, abonnement compris, jour par jour. Voir [ci-dessous](#les-cartes-de-détail). |
| **Étiquette** | La maison sur l’échelle du DPE (A à G), sur les 12 derniers mois : sa vraie consommation par m² chauffé, l’époque et votre DPE officiel à côté. Seulement dans ce format, pas dans la carte complète. Voir [le panneau](panneau.md). |
| **Chauffe-eau** | Le chauffe-eau piloté : sa réserve, son plan des prochaines heures, ses chauffes et ce qu’elles ont coûté. Voir [le chauffe-eau](chauffe-eau.md). |

## La carte complète

De haut en bas :

- **L’horloge de la journée** : un trait par heure, de 0 h en haut à 12 h en bas. Sa couleur dit ce qui a été acheté et quand : rouge en heures pleines, bleu en heures creuses, jaune pour le soleil, gris pour hier aux heures à venir. L’aiguille marque l’heure qu’il est. À côté, le conseil du moment, la couleur Tempo du jour et de demain (avec l’option Tempo), le prix du kWh maintenant, l’heure la plus chargée et ce que les panneaux ont produit. Un appui sur une heure donne ses chiffres.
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

Une carte de détail répond d’abord en une phrase, avec son chiffre en gras, puis dit pourquoi. Exemple, la carte Veille : « Quand tout dort, la maison consomme 190 W. Cela fait environ 330 € par an. »

Un format que votre maison ne peut pas remplir le dit simplement : sans panneaux, la carte Soleil n’a rien à montrer.

La carte **Gaz** montre le gaz comme la carte Eau montre l’eau : les m³ (ou les kWh, selon le compteur) et les euros du mois, abonnement compris quand il est réglé, la fin du mois prévue, le jour par jour et la facture du mois. Elle ne dit pas à quoi sert le gaz : chauffage, cuisine et eau chaude sont ensemble. La part du chauffage, c’est Hestia Chauffage qui la compte.

## En YAML

Si vous préférez :

```yaml
type: custom:hestia-energy-card
card: tuile
```

`card` vaut `complete`, `tuile`, `conseils`, `soleil`, `chauffage`, `veille`, `eau`, `gaz`, `appareils`, `pointe`, `contrat`, `chauffe_eau` ou `etiquette`. `name` (facultatif) change le titre.

## Les couleurs

La couleur dit s’il y a quelque chose à faire :

- **bleu** : rien à faire, tout va bien ;
- **vert** : un bénéfice à saisir (le soleil produit, c’est le bon moment) ;
- **orange** : un geste conseillé maintenant (avec l’option Tempo : la veille d’un jour rouge, et le jour rouge jusqu’à 22 h) ;
- **rouge** : urgent (l’eau coule sans s’arrêter).

[← Retour au README](../README.md)
