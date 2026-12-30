/** The page of one extension, on the model of Hestia Chauffage's (validated by Frank on 21 Dec. 2026): a page on the
 *  extension itself, what it is, why Énergie uses it, what it reads there, what it never does with it, and its links.
 *  Texts only: what is found at home (installed, used, read, its version) comes from the brick (hub_view.py,
 *  build_extensions) and from Home Assistant. Each line of `lit` is something the code really reads. */

export type ExtInfo={
 /** Who makes it, as its project says. */
 auteur?:string;
 /** One line under the title. */
 resume:string;
 /** What the extension is and how it works, a few short paragraphs (`<b>` allowed: fixed text, never data). */
 extension:string[];
 /** Why Énergie uses it. */
 pourquoi:string[];
 /** What Énergie reads there: [what, what for]. */
 lit:[string,string][];
 /** What Énergie never does with it. */
 jamais:[string,string];
 /** Its GitHub repository (owner/name): the project, its issues, and HACS. */
 depot?:string;
 /** Installed by HACS (not built into Home Assistant). */
 hacs?:boolean;
 /** How it is added, when it is not simply by HACS. */
 installer?:string;
 /** A tip, when there is one. */
 astuce?:string;
};

export const EXT_INFO:Record<string,ExtInfo>={
 meteo:{auteur:'Hestia-FB',depot:'hestiaFB/hestia-weather-integration',hacs:true,
  resume:'La brique météo de Hestia-FB : le temps local, les prévisions, les vigilances.',
  extension:['Hestia Weather décrit le temps de votre maison : la mesure de votre station si vous en avez une, les prévisions heure par heure, et les degrés-jours, le froid d’une journée en un seul chiffre.'],
  pourquoi:['Une facture qui monte ne dit pas pourquoi. Avec le froid de chaque jour, Énergie sait si vous avez <b>plus chauffé parce qu’il faisait plus froid</b>, ou si autre chose a consommé.'],
  lit:[
   ['Degrés-jours','Le chauffage comparé au froid, dans le Bilan et sur la carte, et un jour froid qui n’est pas pris pour un jour inhabituel.'],
   ['Nuages, heure par heure','Le soleil prévu pour le chauffe-eau, quand la page Énergie n’a pas de prévision solaire.']],
  jamais:['Une brique, une décision','Énergie ne lit que ce que Weather publie pour les autres briques, jamais ses réglages, et ne lui envoie rien.'],
  astuce:'Pour comparer aussi les jours passés, choisissez un capteur de température extérieure dans les réglages de Hestia Weather.'},

 chauffage:{auteur:'Hestia-FB',depot:'hestiaFB/hestia-heating-integration',hacs:true,
  resume:'La brique chauffage de Hestia-FB : radiateurs, clim, poêle à granulés et planning.',
  extension:['Hestia Chauffage suit chaque pièce sur ses thermostats, Versatile Thermostat d’abord : ce qui chauffe, pourquoi, et ce que cela coûte. Elle tient les plannings, et peut conduire un poêle à granulés connecté.'],
  pourquoi:['Énergie compte, Chauffage dit ce qui chauffe. Deux briques qui calculeraient chacune le coût du chauffage donneraient deux chiffres : Énergie <b>montre celui de Chauffage</b>, tel quel, sans le recompter.'],
  lit:[
   ['Coût du chauffage','Aujourd’hui, hier et ce mois-ci, sur la carte et dans le Bilan : radiateurs, granulés, et gaz quand Chauffage le compte.'],
   ['Granulés brûlés','Leur énergie, ajoutée à l’électricité et au gaz pour l’étiquette de la maison.']],
  jamais:['Aucun chauffage commandé','Énergie n’allume, n’éteint et ne règle rien. En retour, Chauffage lit dans Énergie le prix du moment, le gaz et la consommation de chaque jour ; cela se coupe dans les extensions de Chauffage.']},

 confort:{auteur:'Hestia-FB',depot:'hestiaFB/hestia-comfort-integration',hacs:true,
  resume:'La brique confort de Hestia-FB : quoi faire dans chaque pièce, et pourquoi.',
  extension:['Hestia Confort dit en une phrase quoi faire pour chaque pièce : ouvrir, fermer, attendre. Il juge la température, l’humidité et l’air avec les capteurs que vous avez.'],
  pourquoi:['Aérer un quart d’heure en hiver a un prix, laisser une fenêtre ouverte aussi. Énergie <b>tient le prix du moment prêt</b> pour Confort. Confort ne le lit pas encore : ses gestes en euros viendront avec une prochaine version.'],
  lit:[['Rien pour l’instant','C’est Confort qui lira Énergie : le prix du kWh, et ce que coûte une aération.']],
  jamais:['Une brique, une décision','Énergie ne donne aucun conseil d’aération et ne change rien dans Confort.']},

 tic:{depot:'hekmon/linkytic',
  installer:'Il faut un module branché sur le compteur : par USB avec linkytic, ou en Zigbee (LiXee ZLinky). Énergie le reconnaît ensuite seul.',
  resume:'Un petit module branché sur le compteur Linky, qui le lit en direct.',
  extension:[
   'Le compteur Linky a une sortie, la <b>téléinformation</b>, où il dit sans cesse ce qu’il mesure : la puissance, les index, la période tarifaire. Un module s’y branche et l’envoie à Home Assistant.',
   'En USB, c’est l’intégration linkytic, de hekmon, qui lit le module. En Zigbee (LiXee ZLinky), il passe par votre réseau Zigbee. Dans les deux cas tout reste chez vous, sans passer par internet.'],
  pourquoi:['Enedis donne les chiffres le lendemain : trop tard pour choisir l’heure d’une machine. En direct, Énergie dit <b>ce que coûte le kWh maintenant</b>, ce que la maison tire, et prévient avant que le compteur ne disjoncte.'],
  lit:[
   ['Période en cours','Heures pleines ou creuses, dites par le compteur : le prix de l’heure, et le bon moment pour une machine.'],
   ['Puissance achetée','Quand elle est dans la page Énergie : « En direct », la pointe du jour, et l’alerte près de la puissance souscrite.'],
   ['Index du compteur','Les kWh de chaque heure, en pleines et en creuses, pour les euros du jour.'],
   ['Puissance souscrite','Lue quand le nom d’une entité la porte (« 9 kVA ») ; sinon, elle se règle dans Votre contrat.']],
  jamais:['Rien n’est envoyé au compteur','La téléinformation ne fait que parler : ni Énergie ni le module ne peuvent changer quoi que ce soit au Linky.'],
  astuce:'Ajoutez la puissance du module à votre compteur dans la page Énergie de Home Assistant : c’est là qu’Énergie la prend.'},

 linky:{auteur:'bokub',depot:'bokub/ha-linky',
  installer:'C’est une application de Home Assistant, pas une intégration HACS : ajoutez son dépôt dans la boutique des applications.',
  resume:'Les relevés d’Enedis dans Home Assistant, sans matériel.',
  extension:[
   'HA Linky va chercher chaque matin la consommation de la veille chez Enedis, par le service Conso API, et la range dans les statistiques de Home Assistant. Au premier lancement, il reprend jusqu’à un an.',
   'C’est une application de Home Assistant (on disait « module complémentaire »). Elle demande votre accord Enedis et un jeton Conso API ; aucun module à brancher.'],
  pourquoi:['La facture suit les chiffres d’Enedis, pas ceux d’une pince ou d’un module. Quand les deux sont là, Énergie garde <b>la forme de la journée</b> donnée par votre compteur et <b>le total du jour</b> donné par Enedis.'],
  lit:[
   ['Électricité achetée','Le total de chaque jour, qui cale vos euros sur la facture.'],
   ['Électricité revendue','La même chose pour le surplus solaire, si Enedis la donne.'],
   ['Écart avec vos compteurs','Un compteur de la page Énergie qui s’éloigne d’Enedis est signalé dans Sources.']],
  jamais:['Rien n’est demandé à Enedis','Énergie lit les statistiques déjà rangées dans Home Assistant : ni votre jeton, ni votre numéro de compteur.'],
  astuce:'Le chiffre d’hier arrive dans la matinée. D’ici là, vos euros suivent votre propre compteur, s’il y en a un.'},

 tempo:{auteur:'hekmon',depot:'hekmon/rtetempo',hacs:true,
  resume:'La couleur des jours Tempo, donnée par RTE.',
  extension:['Avec l’option Tempo, le prix dépend de la couleur du jour : bleu, blanc ou rouge. RTE Tempo prend ces couleurs chez RTE et les met dans Home Assistant : aujourd’hui, demain, et le compte des jours. Elle demande un compte gratuit sur le portail de données de RTE.'],
  pourquoi:['Un jour rouge, l’heure pleine coûte plusieurs fois le prix d’un jour bleu. Sans la couleur, impossible de compter vos euros ni de <b>prévenir la veille</b>.'],
  lit:[
   ['Couleur du jour','Le prix de l’heure, et les euros de la journée.'],
   ['Couleur de demain','Le conseil de la veille : ce qu’il vaut mieux lancer aujourd’hui.'],
   ['Couleurs des jours passés','Home Assistant les oublie au bout d’une dizaine de jours. Énergie les garde, pour que les anciens bilans restent justes.']],
  jamais:['Seulement avec l’option Tempo','Avec un autre contrat, la couleur est lue mais ne change ni vos euros ni vos conseils.']},

 opendtu:{auteur:'tbnobody',depot:'tbnobody/OpenDTU',
  installer:'OpenDTU s’annonce à Home Assistant par MQTT (découverte automatique). Énergie le reconnaît ensuite seul.',
  resume:'Les micro-onduleurs Hoymiles lus chez vous, sans le cloud.',
  extension:['OpenDTU est un petit boîtier à base d’ESP32 qui parle par radio aux micro-onduleurs Hoymiles, TSUN et Solenso. Il donne la production de chaque onduleur et de chacune de ses entrées, donc souvent de <b>chaque panneau</b>, sans passer par le cloud du fabricant.'],
  pourquoi:['Un compteur de production dit combien, pas quel panneau. OpenDTU montre <b>le panneau qui produit moins que les autres</b>, et sert de secours quand le compteur de la page Énergie se tait.'],
  lit:[
   ['Puissance des onduleurs','La production en direct, quand le compteur de la page Énergie ne répond plus.'],
   ['Production de chaque entrée','Le graphique panneau par panneau, un panneau en retrait, et les heures que le compteur a manquées.'],
   ['Silence de l’onduleur','En plein soleil, un onduleur muet depuis 30 minutes est dit sur la carte.']],
  jamais:['Aucun onduleur commandé','Énergie ne limite pas la production, et n’allume ni n’éteint aucun onduleur.']},

 comwatt:{auteur:'MateoGreil',depot:'MateoGreil/homeassistant-comwatt',hacs:true,
  installer:'Elle s’installe par HACS, comme dépôt personnalisé, et demande un boîtier Comwatt de 4e génération.',
  resume:'Le boîtier Comwatt et ses appareils dans Home Assistant.',
  extension:['Un boîtier Comwatt mesure la maison et ses gros appareils par des pinces et des prises, pour profiter du soleil. L’intégration lit le cloud de Comwatt et donne à Home Assistant la puissance et les kWh de chaque appareil.'],
  pourquoi:['Beaucoup de gros appareils n’ont pas de prise : plaque, four, chauffe-eau, clim. Les pinces de Comwatt les mesurent, et Énergie peut dire <b>ce que coûte chacun</b>.'],
  lit:[
   ['Appareils de la page Énergie','Leurs kWh et leurs euros, dans Appareils et sur la carte.'],
   ['Leur puissance','« En marche » en ce moment, et un appareil oublié.'],
   ['Leur retard','Le cloud arrive parfois une heure plus tard : l’appareil compte dans les bilans, pas dans le direct.']],
  jamais:['Aucun appareil commandé','Énergie n’allume et n’éteint aucune prise Comwatt. Même pour le chauffe-eau, elle ne donne qu’un capteur : c’est votre automatisation qui le suit.'],
  astuce:'Un appareil Comwatt n’apparaît ici que s’il est dans les appareils de la page Énergie de Home Assistant.'},

 vt:{auteur:'jmcollin78',depot:'jmcollin78/versatile_thermostat',hacs:true,
  resume:'Le thermostat de chaque pièce, pour radiateurs, clims et vannes.',
  extension:['Versatile Thermostat crée un thermostat par pièce au-dessus de ce qui chauffe vraiment : un radiateur sur une prise ou un fil pilote, une clim, une tête thermostatique. Il dose la chauffe, réagit à une fenêtre ouverte, et sait couper des radiateurs quand la maison tire trop : c’est le <b>délestage</b>.'],
  pourquoi:['Le chauffage est souvent la plus grosse part de la facture, et un radiateur n’a presque jamais de compteur. Versatile Thermostat connaît sa puissance et son temps de chauffe : Énergie en tire <b>ce que le chauffage coûte en ce moment</b>.'],
  lit:[
   ['Ce qui chauffe','Les pièces en chauffe, sur la carte et en direct.'],
   ['Puissance et part de chauffe','Les watts et les euros par heure du chauffage, même sans compteur.']],
  jamais:['Aucun thermostat commandé','Énergie ne change ni consigne, ni préréglage, ni allumage. Pour le délestage, elle publie deux chiffres ; c’est Versatile Thermostat qui coupe et rallume.'],
  astuce:'Pour délester, choisissez dans la configuration centrale de Versatile Thermostat les entités « Puissance de la maison » et « Puissance maximale autorisée » d’Énergie. La marge se règle dans Réglages.'},
};

/** HACS's page of a repository, opened in the user's Home Assistant. */
export const hacsLink=(repo:string)=>{const [owner,name]=repo.split('/');return `https://my.home-assistant.io/redirect/hacs_repository/?owner=${encodeURIComponent(owner)}&repository=${encodeURIComponent(name)}&category=integration`;};
