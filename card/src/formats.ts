/* The card's formats and what each one can show (maquette « Éditeur des cartes Énergie », validated by Frank on 27 Dec.
   2026), shared by the card and its editor. Three kinds, as in Hestia Weather: the large cards, the cards « à la carte »
   (each one a part of the complete card), the small ones. Every setting is optional: a card without it shows what it
   showed before. A list of parts is ticked and ordered by the household; a part it leaves out is hidden. */

export type Kind='large'|'piece'|'small';
export type Press='rien'|'complete'|'onglet'|'page';

export type Config={type:string;card?:string;name?:string;
 // What a tap and a long press do, away from a button; `page` the path to open.
 tap_action?:Press;hold_action?:Press;page?:string;
 // The parts of the card, ticked and in order; the panels' titles.
 contenu?:string[];titres?:boolean;couleurs?:string;
 // The complete card.
 tete?:'horloge'|'bandeau'|'rien';bandeau?:boolean;date?:boolean;hier?:boolean;
 section_maintenant?:boolean;maintenant?:string[];
 section_aujourdhui?:boolean;section_mois?:boolean;chiffre?:'euros'|'kwh';comparer?:boolean;
 section_usage?:boolean;usage?:string[];
 section_economiser?:boolean;periode?:'jour'|'semaine'|'mois';note?:boolean;pour_a?:boolean;
 rubriques?:string[];grises?:boolean;
 // En ce moment.
 unite?:'auto'|'w';bulles?:boolean;
 // Appareils, Chauffe-eau.
 appareils?:'top'|'tous';cout?:'jour'|'semaine'|'mois';marche_forcee?:boolean;
 // The tile and the mini line.
 valeur?:'puissance'|'euros'|'kwh';phrase?:'conseil'|'faire'|'rien';pastille?:boolean;valeurs?:string[];mots?:boolean};

/** The detail cards (« En détail » of the complete card, or alone). */
export const RUBRICS=['soleil','chauffage','veille','eau','gaz','appareils','pointe','contrat','chauffe_eau','etiquette','batterie_virtuelle'] as const;
export type Rubric=typeof RUBRICS[number];

export const KINDS:Record<Kind,string[]>={
 large:['complete','horloge'],
 piece:['maintenant','aujourdhui','mois','conseils',...RUBRICS],
 small:['tuile','mini'],
};
export const FORMATS=Object.values(KINDS).flat();
export const kindOf=(card='complete'):Kind=>(Object.keys(KINDS) as Kind[]).find(k=>KINDS[k].includes(card))??'large';

/** Each format: its icon, its name, what it shows. */
export const FORMAT_INFO:Record<string,[string,string,string]>={
 complete:['mdi:page-layout-body','Complète','en ce moment, aujourd’hui, ce mois-ci, puis le détail'],
 horloge:['mdi:clock-outline','Horloge','l’horloge 24 h et ce qui se passe maintenant'],
 maintenant:['mdi:home-lightning-bolt-outline','En ce moment','le soleil, la maison et le réseau, et ce que ça coûte'],
 aujourdhui:['mdi:calendar-today','Aujourd’hui','le soleil et l’électricité depuis minuit'],
 mois:['mdi:calendar-month-outline','Ce mois-ci','les euros du mois et la fin du mois prévue'],
 conseils:['mdi:piggy-bank-outline','Conseils','ce qui ferait économiser, en euros'],
 soleil:['mdi:solar-power-variant','Soleil','ce que les panneaux ont produit aujourd’hui'],
 chauffage:['mdi:fire','Chauffage','avec Hestia Chauffage : ce qu’a coûté le chauffage ce mois-ci'],
 veille:['mdi:weather-night','Veille','ce qui tourne la nuit, les 30 dernières nuits'],
 eau:['mdi:water','Eau','les litres et les euros du mois'],
 gaz:['mdi:fire','Gaz','les m³ ou kWh et les euros du mois'],
 appareils:['mdi:power-plug','Appareils','ce que chaque appareil a consommé aujourd’hui'],
 pointe:['mdi:transmission-tower','Pointe','la plus forte puissance prise aujourd’hui'],
 contrat:['mdi:file-document-outline','Contrat','vos heures creuses et vos prix'],
 chauffe_eau:['mdi:water-boiler','Chauffe-eau','son plan de chauffe et sa réserve d’eau chaude'],
 etiquette:['mdi:home-lightning-bolt-outline','Étiquette','la maison sur l’échelle du DPE'],
 batterie_virtuelle:['mdi:battery-heart-variant','Batterie virtuelle','le surplus gardé par votre fournisseur'],
 tuile:['mdi:dock-window','Tuile','une phrase, un chiffre'],
 mini:['mdi:minus','Mini','une ligne : la puissance et le prix du moment'],
};

/** The parts each card can show, in their usual order: [id, words]. The card's answer (its title and its figure)
    always stays. */
export const PARTS:Record<string,[string,string][]>={
 horloge:[['phrase','La phrase du moment'],['tempo','La couleur Tempo'],['tuiles','Les tuiles d’aujourd’hui'],['legende','La légende']],
 maintenant:[['flux','Les flux : soleil, maison, réseau'],['phrase','La phrase du moment'],['eau','L’eau du jour sous la maison'],['batterie','La batterie, s’il y en a une']],
 aujourdhui:[['comparer','Face à hier à la même heure'],['tuiles','Une tuile par énergie : soleil, électricité, gaz, eau'],['heures','Heure par heure']],
 mois:[['fin','La fin du mois prévue'],['an_dernier','Le même mois l’an dernier']],
 conseils:[['note','La note de A à E'],['tuiles','Les tuiles'],['appareils','Appareil par appareil'],['pour_a','Pour passer en A'],['autres','Les autres conseils']],
 soleil:[['heures','Heure par heure'],['destination','Où est parti le soleil'],['groupes','Chaque groupe de panneaux']],
 chauffage:[['jours','Aujourd’hui et hier'],['qui','Qui chauffe'],['poele','Le poêle fait gagner']],
 veille:[['nuit','Ce qui tourne la nuit'],['nuits','Nuit après nuit']],
 eau:[['jours','Jour par jour']],
 gaz:[['jours','Jour par jour'],['facture','La facture du mois']],
 appareils:[['appareils','Appareil par appareil']],
 pointe:[['heures','Heure par heure']],
 contrat:[['prix','Vos prix'],['rentable','Les heures creuses rapportent-elles ?'],['journee','Votre journée'],['machines','Quand tournent vos machines'],['soleil_mois','Du soleil en trop, mois par mois']],
 chauffe_eau:[['aujourdhui','Aujourd’hui'],['prochaines','Les prochaines chauffes'],['cout','Ce qu’il a coûté'],['reglages','Réglages'],['plan','Ce qui s’est passé, ce qui est prévu']],
 etiquette:[['echelle','L’échelle du DPE'],['maison','Toute la maison']],
 batterie_virtuelle:[['reservoir','Le réservoir'],['aujourdhui','Aujourd’hui'],['mois','Mois par mois'],['annee','L’année']],
};
/** The complete card's « En ce moment » and « Votre contrat, bien utilisé ». */
export const NOW_PARTS=PARTS.maintenant;
export const USAGE_PARTS:[string,string][]=[['prix','Le kWh maintenant'],['jauge','Vos achats en heures creuses'],['option','Base ou heures creuses'],['puissance','La puissance souscrite']];
/** « En détail »: the rubrics in their usual order. The label is a card of its own until it is ticked. */
export const RUBRIC_DEFAULT=['soleil','chauffage','veille','eau','gaz','appareils','pointe','chauffe_eau','batterie_virtuelle','contrat'];
export const RUBRIC_NAMES:[string,string][]=[...RUBRIC_DEFAULT,'etiquette'].map(r=>[r,FORMAT_INFO[r][1]]);
/** The values of the mini line. */
export const MINI_VALUES:[string,string][]=[['puissance','La puissance du moment'],['prix','Le prix de l’heure'],['soleil','Le soleil du moment'],['jour','Les euros du jour'],['periode','Heures pleines ou creuses']];
export const MINI_DEFAULT=['puissance','prix'];

/** A list as the household left it: only known parts, in its order; none given, all of them. */
export function picked(list:string[]|undefined,all:[string,string][]):string[]{
 const known=all.map(([id])=>id);
 return list?list.filter(id=>known.includes(id)):known;
}
