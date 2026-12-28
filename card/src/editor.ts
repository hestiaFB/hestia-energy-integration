import {LitElement,html,css,nothing} from 'lit';
import {KINDS,FORMAT_INFO,PARTS,NOW_PARTS,USAGE_PARTS,RUBRIC_DEFAULT,RUBRIC_NAMES,MINI_VALUES,MINI_DEFAULT,kindOf,type Config,type Kind} from './formats';

/* The card's editor, built like Hestia Weather's (maquette « Éditeur des cartes Énergie », validated by Frank on 27 Dec.
   2026): the kind first (large, à la carte, small), its formats as tiles, then the card's own settings in groups that
   fold. Only what the household changes is written: a setting left at its default stays out of the YAML. */
type Hass={language?:string};
type Field=Record<string,unknown>;

const KIND_NAMES:[Kind,string][]=[['large','Grande'],['piece','À la carte'],['small','Petite']];
const KIND_NOTE:Record<Kind,string>={
 large:'Une grande carte montre beaucoup à la fois. La complète ouvre chaque rubrique en détail.',
 piece:'Une partie de la carte complète, seule : cochez ce qu’elle montre, dans l’ordre voulu.',
 small:'Une petite carte tient sur une ligne ou dans une tuile, pour un tableau chargé.',
};

const opts=(list:[string,string][])=>list.map(([value,label])=>({value,label}));
const pick=(list:[string,string][]):Field=>({select:{mode:'dropdown',options:opts(list)}});
const many=(list:[string,string][]):Field=>({select:{multiple:true,reorder:true,mode:'list',options:opts(list)}});
const yes:Field={boolean:{}};
const group=(title:string,icon:string,schema:Field[],expanded=false):Field=>({type:'expandable',name:'',title,icon,flatten:true,expanded,schema});

const PRESS:[string,string][]=[['rien','Rien'],['complete','Ouvrir la carte complète'],['onglet','Ouvrir l’onglet Énergie'],['page','Ouvrir une page']];
const SPAN:[string,string][]=[['jour','Hier'],['semaine','La semaine'],['mois','Le mois']];

/** Every setting's default: a value equal to it is not written. */
const DEFAULTS:Record<string,unknown>={
 tap_action:'rien',hold_action:'rien',page:'',titres:true,couleurs:'normales',bandeau:true,
 tete:'horloge',date:true,hier:true,
 section_maintenant:true,maintenant:NOW_PARTS.map(([id])=>id),unite:'auto',bulles:true,
 section_aujourdhui:true,section_mois:true,chiffre:'euros',comparer:true,
 section_usage:true,usage:USAGE_PARTS.map(([id])=>id),
 section_economiser:true,periode:'jour',note:true,pour_a:true,
 rubriques:RUBRIC_DEFAULT,grises:false,
 appareils:'top',cout:'semaine',marche_forcee:true,
 valeur:'puissance',phrase:'conseil',pastille:true,valeurs:MINI_DEFAULT,mots:true,
};

const LABELS:Record<string,string>={
 name:'Titre facultatif',tap_action:'Un appui',hold_action:'Un appui long',page:'La page à ouvrir',
 couleurs:'Couleurs',bandeau:'Le conseil en grand en haut',contenu:'Ce que montre la carte',titres:'Le titre de chaque partie',
 tete:'En haut',date:'L’heure et la date',hier:'Hier en pâle sur l’horloge',
 section_maintenant:'Montrer « En ce moment »',maintenant:'Ce qu’elle montre',unite:'L’unité',bulles:'Les bulles qui coulent',
 section_aujourdhui:'Montrer « Aujourd’hui »',section_mois:'Montrer « Ce mois-ci »',chiffre:'Le chiffre en grand',comparer:'Face à hier et à l’an dernier',
 section_usage:'Montrer « Votre contrat, bien utilisé »',usage:'Ce qu’elle montre',
 section_economiser:'Montrer « Pour économiser »',periode:'La période au départ',note:'La note de A à E',pour_a:'Pour passer en A',
 rubriques:'Les rubriques, dans l’ordre',grises:'Les rubriques sans données, en gris',
 appareils:'Les appareils',cout:'Le coût au départ',marche_forcee:'Le bouton « Marche forcée »',
 valeur:'Le chiffre',phrase:'La phrase',pastille:'La pastille du moment',valeurs:'Les valeurs, dans l’ordre',mots:'Le nom et la pastille',
};
const HELPERS:Record<string,string>={
 name:'Vide : « Maison ».',
 tap_action:'Hors des boutons de la carte, qui gardent le leur.',
 page:'Par exemple /lovelace/energie.',
 contenu:'Décochez ce qui ne vous sert pas, glissez pour changer l’ordre.',
 titres:'Éteint : les parties s’enchaînent sans titre.',
 couleurs:'Tamisées : le haut de la carte en couleurs plus douces, pour un écran toujours allumé ou le soir.',
 bandeau:'Éteint : la carte comme avant la 1.3.0, sans le conseil du moment en grand.',
 hier:'Les heures à venir montrent la même heure hier.',
 unite:'Automatique : des W sous 1 kW, puis des kW.',
 comparer:'La même heure hier, le même mois l’an dernier.',
 rubriques:'Une rubrique décochée n’apparaît plus. L’étiquette n’y est que si vous la cochez.',
 grises:'Sinon, une rubrique sans données est cachée.',
 periode:'Le choix Hier, Semaine ou Mois reste sur la carte.',
 marche_forcee:'Il n’apparaît qu’aux administrateurs.',
 phrase:'Ce qu’il faut faire maintenant, ou le conseil qui rapporte le plus quand il n’y a rien à faire.',
};

/** The settings of a card: its groups, as in the mock-up. */
function schemaOf(card:string,cfg:Config):Field[]{
 const press=[{name:'tap_action',selector:pick(PRESS)},{name:'hold_action',selector:pick(PRESS)},
  ...(cfg.tap_action==='page'||cfg.hold_action==='page'?[{name:'page',selector:{text:{}}}]:[])];
 const features=group('Fonctionnalités','mdi:gesture-tap',press);
 // « Couleurs » (palette « Crépuscule », 27 Dec. 2026): right under the name, on every card.
 const name:Field={type:'grid',name:'',schema:[{name:'name',selector:{text:{}}},{name:'couleurs',selector:pick([['normales','Normales'],['tamisees','Tamisées']])}]};
 const content=(extra:Field[]=[])=>PARTS[card]?[group('Contenu','mdi:format-list-checks',[{name:'contenu',selector:many(PARTS[card])},
  ...(card==='horloge'||card==='mois'?[]:[{name:'titres',selector:yes}]),...extra],true)]:[];
 switch(card){
  case 'complete':return [name,
   group('Haut de la carte','mdi:page-layout-header',[{name:'tete',selector:pick([['horloge','L’horloge 24 h'],['bandeau','Le bandeau du moment'],['rien','Rien']])},
    {name:'bandeau',selector:yes},{name:'date',selector:yes},{name:'hier',selector:yes}],true),
   group('En ce moment','mdi:home-lightning-bolt-outline',[{name:'section_maintenant',selector:yes},{name:'maintenant',selector:many(NOW_PARTS)},
    {name:'unite',selector:pick([['auto','Automatique'],['w','Toujours en W']])},{name:'bulles',selector:yes}]),
   group('Aujourd’hui et ce mois-ci','mdi:calendar-today',[{name:'section_aujourdhui',selector:yes},{name:'section_mois',selector:yes},
    {name:'chiffre',selector:pick([['euros','Les euros'],['kwh','Les kWh']])},{name:'comparer',selector:yes}]),
   group('Votre contrat, bien utilisé','mdi:file-document-outline',[{name:'section_usage',selector:yes},{name:'usage',selector:many(USAGE_PARTS)}]),
   group('Pour économiser','mdi:piggy-bank-outline',[{name:'section_economiser',selector:yes},{name:'periode',selector:pick(SPAN)},
    {name:'note',selector:yes},{name:'pour_a',selector:yes}]),
   group('En détail','mdi:view-grid-outline',[{name:'rubriques',selector:many(RUBRIC_NAMES)},{name:'grises',selector:yes}]),
   features];
  case 'horloge':return [name,...content(),group('Affichage','mdi:palette-outline',[{name:'bandeau',selector:yes},{name:'date',selector:yes},{name:'hier',selector:yes}]),features];
  case 'maintenant':return [name,...content(),group('Affichage','mdi:palette-outline',[{name:'bandeau',selector:yes},{name:'unite',selector:pick([['auto','Automatique'],['w','Toujours en W']])},{name:'bulles',selector:yes}]),features];
  case 'aujourdhui':return [name,...content(),group('Affichage','mdi:palette-outline',[{name:'chiffre',selector:pick([['euros','Les euros'],['kwh','Les kWh']])}]),features];
  case 'conseils':return [name,...content(),group('Affichage','mdi:palette-outline',[{name:'periode',selector:pick(SPAN)}]),features];
  case 'appareils':return [name,...content(),group('Affichage','mdi:palette-outline',[{name:'appareils',selector:pick([['top','Les 5 plus gros, et ceux en marche'],['tous','Tous']])}]),features];
  case 'chauffe_eau':return [name,...content(),group('Affichage','mdi:palette-outline',[{name:'cout',selector:pick([['jour','Aujourd’hui'],['semaine','La semaine'],['mois','Le mois']])},
   {name:'marche_forcee',selector:yes}]),features];
  case 'tuile':return [name,group('Affichage','mdi:palette-outline',[{name:'bandeau',selector:yes},{name:'valeur',selector:pick([['puissance','La puissance du moment'],['euros','Les euros du jour'],['kwh','Les kWh du jour']])},
   {name:'phrase',selector:pick([['conseil','Le moment, ou un conseil'],['faire','Seulement ce qu’il faut faire'],['rien','Aucune phrase']])},{name:'pastille',selector:yes}],true),features];
  case 'mini':return [name,group('Affichage','mdi:palette-outline',[{name:'valeurs',selector:many(MINI_VALUES)},{name:'mots',selector:yes}],true),features];
  default:return [name,...content(),features];
 }
}

const follow=(e:MouseEvent)=>{e.preventDefault();history.pushState(null,'',(e.currentTarget as HTMLAnchorElement).getAttribute('href')??'/hestia/energie');
 window.dispatchEvent(new CustomEvent('location-changed',{bubbles:true,composed:true}));};
const same=(a:unknown,b:unknown)=>JSON.stringify(a)===JSON.stringify(b);

export class EnergyEditor extends LitElement {
 static properties={hass:{attribute:false},config:{state:true},_kind:{state:true}};
 hass?:Hass;
 config?:Config;
 declare _kind?:Kind;
 static styles=css`.note{color:var(--secondary-text-color);font-size:12px;line-height:1.6;margin:4px 0 16px}a{color:var(--primary-color)}
  .formats{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:12px 0 8px}
  .formats button{all:unset;box-sizing:border-box;display:flex;flex-direction:column;gap:4px;padding:10px 12px;border:1px solid var(--divider-color);border-radius:12px;cursor:pointer;color:var(--primary-text-color);font-size:12px;line-height:1.45}
  .formats button:hover{border-color:var(--secondary-text-color)}
  .formats button:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
  .formats button.on{border:2px solid var(--primary-color);padding:9px 11px}
  .formats ha-icon{--mdc-icon-size:20px;color:var(--secondary-text-color)}.formats button.on ha-icon{color:var(--primary-color)}
  .formats b{font-size:14px;font-weight:500}.formats span{color:var(--secondary-text-color)}`;
 setConfig(config:Config){this.config={...config};}
 private _emit(next:Config){
  this.config=next;
  this.dispatchEvent(new CustomEvent('config-changed',{detail:{config:next},bubbles:true,composed:true}));
 }
 /** A new format: its own list of parts goes, the rest stays (a setting the new card does not read does nothing). */
 private _format(card:string){
  const next:Config={...this.config!,card};
  delete next.contenu;
  if(card==='complete')delete next.card;      // the default format is not written
  this._emit(next);
 }
 private _changed(value:Record<string,unknown>){
  const next:Record<string,unknown>={...this.config!};
  for(const [k,v] of Object.entries(value)){
   const blank=v===undefined||v===''||(k==='name'&&typeof v==='string'&&!v.trim());
   if(blank||(k in DEFAULTS&&same(v,DEFAULTS[k]))||(k==='contenu'&&same(v,(PARTS[this.config!.card??'complete']??[]).map(([id])=>id))))delete next[k];
   else next[k]=k==='name'?String(v).trim():v;
  }
  this._emit(next as Config);
 }
 protected render(){
  if(!this.config)return nothing;
  const card=this.config.card??'complete',kind=this._kind??kindOf(card);
  const parts=PARTS[card]?.map(([id])=>id);
  const data={...DEFAULTS,...(parts?{contenu:parts}:{}),...this.config};
  return html`
   <ha-form .hass=${this.hass} .data=${{kind}} .schema=${[{name:'kind',selector:{select:{mode:'list',options:KIND_NAMES.map(([value,label])=>({value,label}))}}}]}
    .computeLabel=${()=>'Taille de la carte'}
    @value-changed=${(e:CustomEvent<{value:{kind?:Kind}}>)=>{e.stopPropagation();const k=e.detail.value.kind;if(!k||k===kind)return;
     this._kind=k;if(!KINDS[k].includes(card))this._format(KINDS[k][0]);}}></ha-form>
   <div class="formats" role="radiogroup" aria-label="Format">${KINDS[kind].map(value=>{const [icon,name,text]=FORMAT_INFO[value];
    return html`<button type="button" role="radio" aria-checked=${value===card} class=${value===card?'on':''}
     @click=${()=>{if(value!==card)this._format(value);}}><ha-icon icon=${icon}></ha-icon><b>${name}</b><span>${text}</span></button>`;})}</div>
   <p class="note">${KIND_NOTE[kind]} Le contrat, les réglages et les extensions se règlent dans <a href="/hestia/energie" @click=${follow}>l’onglet Énergie</a>.</p>
   <ha-form .hass=${this.hass} .data=${data} .schema=${schemaOf(card,this.config)}
    .computeLabel=${(s:{name:string})=>LABELS[s.name]??s.name} .computeHelper=${(s:{name:string})=>HELPERS[s.name]}
    @value-changed=${(e:CustomEvent<{value:Record<string,unknown>}>)=>{e.stopPropagation();this._changed(e.detail.value);}}></ha-form>`;
 }
}
if(!customElements.get('hestia-energy-card-editor'))customElements.define('hestia-energy-card-editor',EnergyEditor);
