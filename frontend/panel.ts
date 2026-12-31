import {LitElement,html,nothing,css,type TemplateResult} from 'lit';
import {live} from 'lit/directives/live.js';
import {unsafeHTML} from 'lit/directives/unsafe-html.js';
import {customElement,property,state} from 'lit/decorators.js';
import {hubStyles,modernStyles,pageStyles,listSection,listRow,saveBar,segmented,toggle,moreRow,helpTip,aboutPage,kpis,SOCLE} from './socle/ui';
import {normHm,normDay,frDay} from './heures';
import {EXT_INFO,hacsLink} from './extensions-info';
// « À propos » says the version built, never one typed here (it stayed at 1.1.1 until 1.4.2).
import {version as VERSION} from './package.json';

/* The « Énergie » tab of the Hestia-FB panel, as validated by Frank on 8 Nov. 2026 (hestia-energie/docs/maquette-hub-energie.html,
   INTERFACE.md § 5): Vue d'ensemble · Sources · Appareils · Chauffe-eau (1.0.1b1) · Réglages · Extensions · Bilan · À propos.
   Everything shown comes from the integration (hestia_energy/hub, settings, periods); the tab computes nothing but sums. */

type Hass={callWS:<T>(msg:Record<string,unknown>)=>Promise<T>;states:Record<string,{state:string;attributes:Record<string,unknown>}>;language?:string;
 entities?:Record<string,{entity_category?:string|null;hidden?:boolean;platform?:string}>};
type Todo={titre:string;texte:string;page:string;sur?:string};
type Period={debut:string;kwh_achetes:number;euros:number|null;euros_energie:number|null;soleil_couvre:number|null;revendu_euros:number|null;soleil_kwh?:number|null};
type Source={id:string;groupe:string;nom:string;usage:string;etat:'ok'|'todo';sous?:string|null;chiffres:{texte:string;benefice?:boolean}[];
 origine:{nom:string;role:string;texte:string;entite:string;par?:string|null}[];corrige:string[];enedis?:{titre:string;texte:string}[];suit_enedis?:boolean;gaz_declare?:boolean;fiche?:'pellets'|'gas'|null;frais?:Fresh};
type Fresh={etat:'ok'|'retard'|'muet';vu:string|null};
type Tech={historique:{du:string;jours:number}|null;capacites:{id:string;nom:string;etat:'ok'|'attend'|'non';avec:string|null;page:string|null}[];
 calcul:{a:string|null;duree_s:number|null};appareils:{total:number;repondent:number}};
type Device={id:string;stat:string;nom:string;sans_nom:boolean;groupe:string;groupe_devine:string;kwh:number|null;euros:number|null;w:number|null;
 a_regler:string|null;a_regler_detail:string|null;via:string;corrige:string[];dans:string|null;puissance:string|null;
 mesure_par:string|null;integration:string|null;piece:string|null;nom_compteur:string;nom_puissance:string|null;w_direct:number|null};
type Ext={id:string;groupe:string;nom:string;usage:string;sans:string;lien:string|null;installee:boolean;utilisee:boolean;interrupteur?:boolean;ou:string[];trouve?:boolean;note?:string|null;domaine?:string|null;
 probleme?:{titre:string;texte:string}|null;lieu?:string|null;lieu_nom?:string|null;lieux?:{id:string;nom:string}[]};
type Hub={jour_facture?:number;pret:boolean;soleil:boolean;direct:boolean;vide:boolean;a_regler:Todo[];a_ameliorer:Todo[];veille:{w:number;euros_par_an:number|null}|null;
 mois:Period|null;projection:number|null;mois_an_dernier:Period|null;douze_mois:{euros:number|null;du:string;au:string;soleil_couvre:number|null;revendu_euros:number|null}|null;
 bilans:{id:string;titre:string;texte:string;euros:number|null;kwh:number}[];chauffage:{etat:string}|null;
 eau:{mois_l:number;mois_euros:number|null}|null;gaz?:Gas|null;sources:Source[];appareils:{liste:Device[];mois:string|null;part:number|null};extensions:Ext[];groupes:[string,string][];
 tarifs:string|null;notifie:boolean;maison?:House;etiquette?:Label|null;cout_chauffage?:{mois:{chauffage_eur:number|null;electrique_eur:number|null;granules_eur:number|null;electrique_kwh:number|null;granules_kg:number|null;jours:number}}|null;chauffe_eau?:Heater|null;chauffe_eau_appareils?:{stat:string;nom:string}[];mis_a_jour?:string;technique?:Tech;pistes:{id:string;titre:string;pourquoi:string;euros_an:number|null;unite:string|null}[]};
/** What Énergie takes of « Ma maison » (1.1.0b1, engine/house.py): the hot water said, and the year per person and per m². */
type House={eau:'electrique'|'autre'|null;dite:boolean;fiche?:Record<string,string|number|string[]>;chiffres:{par_personne?:{habitants:number;kwh:number;euros:number|null};
 par_m2?:{surface:number;kwh:number;euros:number|null};eau_chaude?:{kwh:number;part:number}}|null};
/** The answers of « Ma maison » Énergie reads (engine/house.py, KEYS), in the words of the sheet and in its order. */
const SHEET_WORDS:Record<string,Record<string,string>>={
 type:{maison:'Une maison individuelle',mitoyenne:'Une maison mitoyenne',appartement:'Un appartement'},
 annee:{avant_1948:'Avant 1948','1948_1974':'De 1948 à 1974','1975_2000':'De 1975 à 2000','2001_2012':'De 2001 à 2012',apres_2012:'Après 2012'},
 chauffage:{poele_granules:'Un poêle à granulés',radiateurs:'Des radiateurs électriques',plancher:'Un plancher chauffant électrique',pac:'Une pompe à chaleur air-eau',
  pac_geo:'Une pompe à chaleur eau-eau ou géothermique',clim:'Une clim réversible',gaz:'Une chaudière gaz',fioul:'Une chaudière fioul',bois:'Un poêle ou un insert à bois'},
 appoint:{radiateurs:'Des radiateurs électriques',clim:'Une clim réversible',poele:'Un poêle à granulés',bois:'Un poêle ou un insert à bois'},
 eau:{ballon:'Un ballon électrique',thermodynamique:'Un ballon thermodynamique',chaudiere:'La chaudière',solaire:'Un chauffe-eau solaire'}};
/** « L’étiquette de votre maison » (1.1.0b1, engine/label.py): the year on the DPE’s scale, or what it still needs. */
type Label={pret:boolean;lettre?:string;kwh_m2?:number;suivante?:{lettre:string;ecart:number}|null;surface?:number;parts?:{id:string;nom:string;kwh:number;ep:number}[];
 compte_kwh?:number;appareils_kwh?:number;appareils_ep?:number;maison?:{kwh_m2:number;lettre:string};epoque:{lettres:string[];texte:string}|null;dpe:string|null;
 manque?:{id:string;titre:string;texte:string}};
const SCALE:[string,number|null,string][]=[['A',70,'#009c6d'],['B',110,'#52b153'],['C',180,'#9cc23c'],['D',250,'#f2d51a'],['E',330,'#f0a92a'],['F',420,'#e8742e'],['G',null,'#d6261e']];
/** The water heater driven by Hestia (1.0.1b1, chauffe_eau.py): what the card shows, and its settings. */
type HeaterRun={debut:string;fin:string;source:string;kwh:number;euros:number};
type Heater={mode:string;simulation:boolean;chauffer:boolean;raison:string;phrase:string;jusqu_a:string|null;prochaine_chauffe:string|null;
 reserve:number|null;reserve_reelle?:number|null;sonde?:boolean;force_jusqu_a?:string|null;apprentissage?:{jours:number;sur:number;plein_vu:boolean;puissance:boolean;pret:boolean;phrase:string}|null;capacite_kwh:number;puissance_kw:number;besoin_kwh:number;besoin_depart?:'habitants'|'defaut';plan:HeaterRun[];kwh_prevus:number|null;cout_prevu:number|null;
 soleil_prevu:string|null;plein_le:string|null;bilan:{jour:string;reel_kwh:number;reel_eur:number;hestia_kwh:number;hestia_eur:number;hc_eur:number;prix_inconnu:boolean;force_kwh?:number;force_eur?:number}[];
 appris:{days?:number}|null;manque:string[];prise:string|null;prise_etat:string|null;suit:boolean|null};
type HeaterSettings={mode?:string;appareil?:string|null;prise?:string|null;sonde?:string|null;litres?:number|null;puissance_w?:number|null;heures?:string[];reserve_min?:number;demarrages?:number;consigne?:number;soleil_part?:number;soleil_attente_min?:number;soleil_arret_min?:number};
type Found<V>={valeur:V|null;source:string|null};
/** The gas of the Energy page, counted like the electricity (1.0.1b7, engine/gas.py): never what it is used for. */
type Gas={unite:string;prix:number|null;abonnement:number|null;mois:{q:number;euros:number|null;gaz_euros:number|null;abonnement_euros:number|null;fin_de_mois:number|null};
 douze_mois:{mois:string;q:number;euros:number|null}[];douze_mois_euros:number|null};
type Settings={reglages:Record<string,unknown>;trouve:{option:Found<string>;offpeak:Found<[string,string][]>;offpeak_weekend?:Found<string>;kva:Found<number>;offer:Found<string>;
 tarif_bleu:{hp?:number|null;hc?:number|null;base?:number|null;abonnement:number|null};prix_page:Record<string,number>;export_price:Found<number>;water_price:Found<number>;gas_price?:Found<number>;gas_unit?:string|null;vbat_capteurs?:{id:string;nom:string}[];
 margin:Found<number>;notify:{id:string;nom:string}[];a:{revente:boolean;eau:boolean;gaz?:boolean;soleil?:boolean;poele:boolean;delestage:boolean;un_compteur:boolean}}};

const REPO='https://github.com/hestiaFB/hestia-energy-integration';
const BLUEPRINT='https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url='+encodeURIComponent(REPO+'/blob/main/blueprints/automation/hestia_energy/piloter_chauffe_eau.yaml');
const HEATER_MODES:[string,string,string][]=[['simulation','Simulation','Hestia montre ce qu’il ferait. Votre automatisation ne touche pas au chauffe-eau.'],
 ['apprentissage','Apprentissage','Chauffe en heures creuses, comme avant, le temps que Hestia apprenne le ballon (une semaine, et un plein vu). Il dit quand passer en Automatique.'],
 ['automatique','Automatique','Hestia décide des chauffes ; votre automatisation allume et éteint la prise.'],
 ['heures_creuses','Heures creuses','Chauffe pendant les heures creuses, sans plan, comme un contacteur jour/nuit.'],
 ['vacances','Vacances','Ne chauffe plus, sauf une chauffe complète de la semaine pour l’hygiène.']];
const HEATER_SOURCE:Record<string,string>={soleil:'au soleil',soleil_partiel:'en partie au soleil',heures_creuses:'en heures creuses',heures_pleines:'en heures pleines',base:'au prix de base'};
const HEATER_NOW:Record<string,string>={soleil:'Chauffe au soleil',soleil_partiel:'Chauffe, en partie au soleil',heures_creuses:'Chauffe en heures creuses',
 heures_pleines:'Chauffe en heures pleines',eau_chaude_d_abord:'Chauffe : l’eau chaude d’abord',hygiene:'Chauffe complète de la semaine',boost:'Chauffe demandée'};
const HA_ENERGY='/config/energy';
const MONTHS=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
const DAYS=['dimanche','lundi','mardi','mercredi','jeudi','vendredi','samedi'];
const num=(v:number,d=0)=>v.toLocaleString('fr-FR',{minimumFractionDigits:d,maximumFractionDigits:d});
// Euros to the cent under 100 €, to the euro above (charte, C10).
const eur=(v:number|null|undefined)=>v==null?'—':(Math.abs(v)<100?num(v,2):num(v,0))+' €';
const kwh=(v:number)=>num(v,v<10?1:0)+' kWh';
const cap=(s:string)=>s.charAt(0).toUpperCase()+s.slice(1);
const monthOf=(iso:string|null|undefined)=>iso?MONTHS[new Date(iso+(iso.length===10?'T12:00':'')).getMonth()]:'';
// A time said the way the overview says it: « 14 h 32 », « il y a 8 s », « hier à 23 h », « le 18 novembre ».
const hm=(d:Date)=>`${d.getHours()} h ${String(d.getMinutes()).padStart(2,'0')}`;
const dayOf=(d:Date)=>`${d.getDate()===1?'1er':d.getDate()} ${MONTHS[d.getMonth()]}`;
function ago(iso:string|null|undefined){
 if(!iso)return 'jamais';
 const d=new Date(iso),now=new Date(),s=Math.max(0,Math.round((now.getTime()-d.getTime())/1000));
 if(s<60)return `il y a ${s} s`;
 if(s<3600)return `il y a ${Math.round(s/60)} min`;
 const y=new Date(now);y.setDate(y.getDate()-1);
 if(d.toDateString()===now.toDateString())return `à ${hm(d)}`;
 if(d.toDateString()===y.toDateString())return `hier à ${hm(d)}`;
 return `le ${dayOf(d)}`;
}
const parseHc=(s:unknown):[string,string][]|null=>typeof s==='string'&&s.trim()?s.split(',').map(r=>r.split('-').map(x=>x.trim().replace('h',':').padStart(5,'0')) as [string,string]):null;
const hcText=(l:[string,string][])=>l.filter(([a,b])=>a&&b).map(([a,b])=>`${a}-${b}`).join(', ')||null;
/** A plain text box for an hour or a date. Native time and date inputs close the Home Assistant app for Mac (an iPad
    app there: WebKit opens the iPhone's picker wheel, which macOS refuses; issue 52). Unreadable → the old value comes back. */
const textIn=(kind:'hm'|'day',label:string,value:string,set:(v:string)=>void)=>{const shown=kind==='day'?frDay(value):value;
 return html`<input type="text" class="nk-hm" inputmode=${kind==='hm'?'numeric':'text'} autocomplete="off" maxlength=${kind==='hm'?5:10} placeholder=${kind==='hm'?'22:00':'jj/mm/aaaa'}
  aria-label=${label} .value=${live(shown)} @input=${(e:Event)=>(e.target as HTMLInputElement).setCustomValidity('')}
  @change=${(e:Event)=>{const el=e.target as HTMLInputElement,v=kind==='hm'?normHm(el.value):normDay(el.value);
   if(v===null){el.value=shown;el.setCustomValidity(kind==='hm'?'Une heure comme 22:00':'Une date comme 31/12/2026');el.reportValidity();return;}
   el.value=kind==='day'?frDay(v):v;if(v!==value)set(v);}}>`;};

let pickerLoad:Promise<string|null>|undefined;
/** Home Assistant's own entity picker (filtered list with a search), as in Hestia Confort. HA loads it lazily: a card
    editor makes it available to this page. Without it, a plain list remains. */
function loadPicker():Promise<string|null>{
 pickerLoad??=(async()=>{
  const tag=()=>customElements.get('ha-selector')?'ha-selector':customElements.get('ha-entity-picker')?'ha-entity-picker':null;
  if(tag())return tag();
  try{const helpers=await (window as unknown as {loadCardHelpers?:()=>Promise<{createCardElement:(c:object)=>Promise<HTMLElement>}>}).loadCardHelpers?.();
   if(helpers)for(const config of [{type:'tile',entity:'sun.sun'},{type:'entities',entities:['sun.sun']}]){const card=await helpers.createCardElement(config);await (card.constructor as unknown as {getConfigElement?:()=>Promise<unknown>}).getConfigElement?.();if(tag())break;}}
  catch{/* the plain list remains */}
  for(let i=0;i<30&&!tag();i++)await new Promise(r=>setTimeout(r,100));
  return tag();
 })();
 return pickerLoad;
}

@customElement('hestia-energy-setup')
export class HestiaEnergySetup extends LitElement {
 static styles=[hubStyles,modernStyles,pageStyles,css`
  :host{--en-benefit:#8cc084}:host([data-theme=light]){--en-benefit:#3f7337}
  main{max-width:808px;margin:0 auto}
  .crumb{display:inline-flex;gap:6px;align-items:center;color:var(--nk-muted);font:inherit;font-size:var(--nw-fs-text,14px);margin:0 0 14px;cursor:pointer;background:none;border:0;padding:0;min-height:0}
  .crumb:hover{color:var(--primary-text-color)}
  h1{font-size:var(--nw-fs-case,21px);font-weight:650;letter-spacing:-.03em;line-height:1.25;margin:0}
  .lead{display:flex;flex-wrap:wrap;align-items:center;gap:8px 12px;margin:8px 0 26px;color:var(--nk-muted);font-size:var(--nw-fs-text,14px)}
  .lead p{margin:0;flex-basis:100%;color:var(--primary-text-color);max-width:640px}.lead p+p{color:var(--nk-muted)}
  .lead hestia-hub-help-v1{display:inline-flex}
  .pill{display:inline-flex;align-items:center;gap:6px;font-size:var(--nw-fs-small,12px);font-weight:600;border-radius:999px;padding:3px 10px;background:var(--nk-selected,var(--nk-surface));color:var(--primary-text-color);white-space:nowrap}
  .pill::before{content:"";width:7px;height:7px;border-radius:50%;background:var(--nk-muted)}
  .pill.ok::before{background:var(--nk-ok,var(--nk-accent))}.pill.todo::before{background:var(--nk-todo)}.pill.plain::before{display:none}
  .pill.wait::before{background:transparent;border:1.5px solid var(--nk-muted)}.off{color:var(--nk-muted)}.when{color:var(--nk-muted);font-size:var(--nw-fs-text,14px)}
  .pill.benefit::before{background:var(--en-benefit)}.pill.run::before{background:var(--nk-ok,var(--nk-accent));box-shadow:0 0 0 3px color-mix(in srgb,var(--nk-ok,var(--nk-accent)) 25%,transparent)}
  .chips{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0 18px;align-items:center}
  .m{background:var(--nk-selected,var(--nk-surface));border-radius:999px;padding:4px 12px;font-size:var(--nw-fs-text,14px);font-weight:600}
  .m small{font-weight:400;color:var(--nk-muted);margin-left:4px}.ben{color:var(--en-benefit)}
  .stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin:0 0 26px}
  .stat{background:var(--nk-surface);border:1px solid var(--nk-border);border-radius:16px;padding:14px 16px;text-align:left;font:inherit;color:inherit;margin:0;min-height:0}
  .stat b{display:block;font-size:var(--nw-fs-case,21px);font-weight:650;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
  .stat span{display:block;font-size:var(--nw-fs-small,12px);color:var(--nk-muted)}.stat small{display:block;font-size:var(--nw-fs-small,12px);color:var(--nk-muted);opacity:.8;margin-top:2px}
  button.stat{cursor:pointer}@media(hover:hover){button.stat:hover{border-color:var(--primary-color)}}
  .eid{font-family:ui-monospace,monospace;font-size:var(--nw-fs-label,11px);color:var(--nk-muted);word-break:break-all}
  .money{font-variant-numeric:tabular-nums}
  .lbl{display:grid;gap:5px;padding:16px 16px 8px}
  .lbl .st{display:grid;grid-template-columns:62px minmax(0,1fr);align-items:center;gap:10px}
  .lbl .lim{font-size:12px;color:var(--nk-muted);text-align:right;white-space:nowrap;font-variant-numeric:tabular-nums}
  .lbl .ar{position:relative;display:flex;align-items:center;gap:10px}
  .lbl .bar{height:26px;display:flex;align-items:center;justify-content:space-between;padding:0 18px 0 10px;color:#1c1d1f;font-weight:800;clip-path:polygon(0 0,calc(100% - 12px) 0,100% 50%,calc(100% - 12px) 100%,0 100%);opacity:.35}
  .lbl .on .bar{opacity:1;height:34px;font-size:18px}
  .lbl .bar small{font-size:12px;font-weight:700}
  .lbl .era{font-size:12px;color:var(--nk-muted);white-space:nowrap}
  .lsplit{display:flex;height:10px;border-radius:5px;overflow:hidden;margin:2px 16px 12px}
  .lsplit i{display:block;height:100%}
  .mbar{display:inline-block;height:6px;border-radius:99px;background:var(--nk-selected,var(--nk-border));width:90px;vertical-align:middle;margin-right:10px;overflow:hidden}
  .mbar i{display:block;height:100%;background:var(--nk-muted);opacity:.55}
  .hc{display:flex;flex-direction:column;align-items:flex-end;gap:6px}.hc span{display:flex;align-items:center;gap:6px}
  .nk-row-val input.nk-hm:not([type=checkbox]):not([type=radio]){width:116px;text-align:center;font-variant-numeric:tabular-nums}.nk-row-val input[type=number]:not([type=checkbox]):not([type=radio]){width:96px;text-align:right}
  .linkbtn{background:none;border:0;color:var(--nk-accent);cursor:pointer;padding:0;font:inherit;font-size:var(--nw-fs-text,14px);min-height:0;margin:0}
  .big{font-size:var(--nw-fs-case,21px);letter-spacing:-.02em;font-weight:650}
  .ext-box{padding:4px 18px}
  .ext-p{margin:12px 0;max-width:72ch;line-height:1.55}.ext-p b{font-weight:650}.ext-ok{color:var(--success-color,#2f7d4f);font-weight:650;white-space:nowrap}
  .ext-links{display:flex;flex-wrap:wrap;gap:10px;padding:14px 18px}
  .ext-btn{display:inline-flex;align-items:center;min-height:40px;padding:0 16px;border-radius:999px;border:1px solid var(--divider-color);background:transparent;color:var(--primary-text-color);font:inherit;font-weight:600;font-size:14px;text-decoration:none;cursor:pointer}
  .ext-btn.main{background:var(--nk-button,var(--primary-color));border-color:transparent;color:var(--nk-on-button,#fff)}
  .ext-act{display:inline-flex;align-items:center;min-height:32px;padding:5px 12px;border-radius:999px;background:var(--nk-button,var(--primary-color));color:var(--nk-on-button,#fff);font-weight:600;font-size:var(--nw-fs-small,12px);text-decoration:none;white-space:nowrap}
  .dlg{position:fixed;inset:0;z-index:70;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45);padding:16px}
  .dlg>div{background:var(--primary-background-color,var(--nk-surface));border:1px solid var(--nk-border);border-radius:20px;padding:22px;max-width:440px;width:100%}
  .dlg h2{margin:0 0 6px;font-size:var(--nw-fs-title,17px)}.dlg p{margin:0 0 16px;color:var(--nk-muted)}.dlg .act{display:flex;gap:10px;justify-content:flex-end;flex-wrap:wrap}
  @media(max-width:640px){.stats{gap:8px}.stat{padding:10px 12px}.stat b{font-size:var(--nw-fs-title,17px)}.hc{align-items:flex-start}}`];
 @property({attribute:false}) hass?:Hass;
 @property({attribute:false}) route?:{prefix?:string;path:string};
 @property({type:Boolean}) narrow=false;
 /** Versions of the installed extensions, read once from Home Assistant (`manifest/get`). */
 @state() private versions:Record<string,string|null>={};
 @state() private hub?:Hub;
 @state() private settings?:Settings;
 @state() private draft:Record<string,unknown>={};
 @state() private months?:Period[];
 @state() private error?:string;
 @state() private saving=false;
 @state() private saved=false;
 @state() private leaving?:string;
 // The off-peak rows as typed, a half-filled one included: kept here until both its ends are set (issue 21).
 @state() private hcRows?:[string,string][];
 @state() private hcSummerRows?:[string,string][];
 @state() private pickerTag:string|null=null;
 private loadedFor?:string;

 connectedCallback(){super.connectedCallback();window.addEventListener('beforeunload',this.beforeUnload);void this.load();void loadPicker().then(tag=>{this.pickerTag=tag;});}
 disconnectedCallback(){super.disconnectedCallback();window.removeEventListener('beforeunload',this.beforeUnload);}
 private beforeUnload=(e:BeforeUnloadEvent)=>{if(this.count()){e.preventDefault();e.returnValue='';}};
 // A new `hass` comes at every change of state in the home: the tab redraws only for its own data.
 shouldUpdate(changed:Map<string,unknown>){return !(changed.size===1&&changed.has('hass')&&this.hub);}
 private async load(){
  if(!this.hass)return;
  const at=this.route?.path??'';this.loadedFor=at;
  try{
   const [hub,settings]=await Promise.all([this.hass.callWS<Hub>({type:'hestia_energy/hub'}),this.hass.callWS<Settings>({type:'hestia_energy/settings'})]);
   this.hub=hub;this.settings=settings;this.error=undefined;
   // Just after a restart the reports are not ready yet: asked again a few seconds later.
   if(!hub.pret)setTimeout(()=>{if(this.isConnected)void this.load();},5000);
  }catch(e){this.error=(e as {message?:string}).message??'Hestia Énergie ne répond pas.';}
 }
 updated(changed:Map<string,unknown>){
  if(changed.has('hass')&&!this.hub&&!this.error)void this.load();
  // Each page shows fresh figures (a device running, a source just mended): read again when the page changes.
  if(changed.has('route')&&this.hub&&this.loadedFor!==(this.route?.path??''))void this.load();
  if((changed.has('route')||changed.has('hub'))&&this.page()==='bilan'&&!this.months&&this.hass)void this.loadMonths();
  // « Quitter sans enregistrer ? »: the focus goes to « Rester », stays in the question, and comes back after
  // (review of 3 Dec. 2026).
  if(changed.has('leaving')){
   if(this.leaving!==undefined&&changed.get('leaving')===undefined){
    const at=this.renderRoot instanceof ShadowRoot?this.renderRoot.activeElement:null;
    this.opener=at instanceof HTMLElement?at:undefined;
    this.renderRoot.querySelector<HTMLElement>('.dlg .act button')?.focus();
   }else if(this.leaving===undefined){this.opener?.focus();this.opener=undefined;}
  }
 }
 private opener?:HTMLElement;
 private leaveKey=(e:KeyboardEvent)=>{
  if(e.key==='Escape'){e.stopPropagation();this.leaving=undefined;return;}
  if(e.key!=='Tab')return;
  const all=[...this.renderRoot.querySelectorAll<HTMLElement>('.dlg button')];if(!all.length)return;
  const at=this.renderRoot instanceof ShadowRoot?this.renderRoot.activeElement:null,first=all[0],last=all[all.length-1];
  if(e.shiftKey&&at===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&at===last){e.preventDefault();first.focus();}
  else if(!all.includes(at as HTMLElement)){e.preventDefault();first.focus();}
 };
 private async loadMonths(){
  this.months=[];
  const now=new Date(),start=new Date(now.getFullYear()-1,now.getMonth(),1),end=new Date(now.getFullYear(),now.getMonth(),0);
  const iso=(d:Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  try{const r=await this.hass!.callWS<{periodes:Period[]}>({type:'hestia_energy/periods',du:iso(start),au:iso(end),pas:'mois'});this.months=r.periodes;}
  catch{this.months=undefined;setTimeout(()=>{if(this.page()==='bilan'&&!this.months)void this.loadMonths();},5000);}
 }
 private parts(){return (this.route?.path??'').replace(/^\//,'').split('/');}
 private page(){return this.parts()[0];}
 private scope(path:string){return path.split('/').slice(0,2).join('/');}
 // Leaving a page with changes not saved asks once (CAHIER-HUB.md § 6).
 private go(path:string){
  if(path==='ha'){this.openHa();return;}
  const here=this.parts().join('/');
  if(this.count()&&this.scope(path)!==this.scope(here)){this.leaving=path;return;}
  this.show(path);
 }
 private show(path:string){history.pushState(null,'',(this.route?.prefix??'/hestia/energie')+(path?'/'+path:''));window.dispatchEvent(new CustomEvent('location-changed'));window.scrollTo(0,0);}
 private openHa(path=HA_ENERGY){history.pushState(null,'',path);window.dispatchEvent(new CustomEvent('location-changed'));}

 /* ── The draft: one way to save everywhere ── */
 private stored(k:string){return this.settings?.reglages[k];}
 private val<T=unknown>(k:string):T{return (k in this.draft?this.draft[k]:this.stored(k)) as T;}
 private set(k:string,v:unknown){
  const d={...this.draft};
  if(JSON.stringify(v??null)===JSON.stringify(this.stored(k)??null))delete d[k];else d[k]=v;
  this.draft=d;this.saved=false;
 }
 private count(){return Object.keys(this.draft).length;}
 private async save(){
  this.saving=true;
  // Kept at once; the figures that follow a setting (prices, off-peak hours) come with the next reports, read again later.
  const before=this.hub?.mis_a_jour;
  try{await this.hass!.callWS({type:'hestia_energy/set_settings',reglages:this.draft});this.draft={};this.hcRows=undefined;this.hcSummerRows=undefined;this.saved=true;this.months=undefined;await this.load();
   void this.untilNewReports(before);}
  catch(e){this.error=(e as {message?:string}).message??'Réglages non enregistrés.';}
  finally{this.saving=false;}
 }
 /** The figures that follow a setting come with the next reports: read again as soon as they are made (every 2 s,
     a minute at most), never after a fixed wait that a slow Home Assistant would miss (audit of 9 Nov. 2026). */
 private async untilNewReports(before?:string){
  for(let i=0;i<30&&this.isConnected;i++){
   await new Promise(r=>setTimeout(r,2000));
   if(!this.isConnected)return;
   await this.load();
   if(this.hub?.mis_a_jour&&this.hub.mis_a_jour!==before){this.months=undefined;return;}
  }
 }
 private tag(k:string,why:string|null|undefined){
  return this.val(k)==null?(why?html`<span class="nk-def">${why}</span>`:nothing):html`<button type="button" class="nk-reset-s" @click=${()=>{if(k==='offpeak')this.hcRows=undefined;if(k==='offpeak_summer')this.hcSummerRows=undefined;this.hcSummerRows=undefined;this.set(k,null);}}>Rétablir</button>`;
 }

 render(){
  const h=this.hub;
  if(this.error)return html`<main>${this.head('Énergie',{pill:['todo',this.error]})}</main>`;
  if(!h||!h.pret)return html`<main>${this.head('Énergie',{lead:'Lecture de la page Énergie et de ses statistiques…'})}</main>`;
  const [p,sub]=this.parts();
  const pages:Record<string,()=>TemplateResult>={'':()=>this.overview(h),sources:()=>sub?this.sourcePage(h,sub):this.sourcesPage(h),
   appareils:()=>sub?this.devicePage(h,sub):this.devicesPage(h),'chauffe-eau':()=>this.heaterPage(h),reglages:()=>this.settingsPage(h),
   extensions:()=>sub?this.extensionPage(h,sub):this.extensionsPage(h),bilan:()=>this.reviewPage(h),'a-propos':()=>this.aboutPage(h)};
  return html`<main>${(pages[p]??pages[''])()}</main>
   ${saveBar({count:this.count(),busy:this.saving,done:this.saved?'Enregistré':undefined,cancel:()=>{this.draft={};this.hcRows=undefined;this.hcSummerRows=undefined;},save:()=>void this.save()})}
   ${this.leaving!==undefined?html`<div class="dlg" @keydown=${this.leaveKey}><div role="alertdialog" aria-modal="true" aria-label="Quitter sans enregistrer"><h2>Quitter sans enregistrer ?</h2>
    <p>Vos modifications de cette page seront perdues.</p><div class="act"><button @click=${()=>{this.leaving=undefined;}}>Rester</button>
    <button class="primary" @click=${()=>{const to=this.leaving!;this.leaving=undefined;this.draft={};this.hcRows=undefined;this.hcSummerRows=undefined;this.show(to);}}>Quitter sans enregistrer</button></div></div></div>`:nothing}`;
 }

 /* ── Common pieces ── */
 private head(title:string,o:{back?:[string,string];pill?:[string,string];lead?:unknown;help?:string;paras?:string[];chips?:unknown}={}){
  return html`${o.back?html`<button class="crumb" @click=${()=>this.go(o.back![0])}>‹ ${o.back[1]}</button>`:nothing}<h1 tabindex="-1">${title}</h1>
   ${o.chips??nothing}
   ${o.pill||o.lead||o.paras?html`<div class="lead">${o.pill?this.pill(o.pill[0],o.pill[1]):nothing}${o.lead??nothing}${o.help?helpTip(title,o.help,''):nothing}${(o.paras??[]).map(t=>html`<p>${t}</p>`)}</div>`:html`<div class="lead"></div>`}`;
 }
 private pill(cls:string,text:string){return html`<span class=${'pill '+cls}>${text}</span>`;}
 private todoRows(list:Todo[],todo:boolean){return list.map(t=>listRow({label:html`<b>${t.titre}</b>`,name:t.titre,sub:t.texte,level:todo?'todo':undefined,go:()=>this.go(t.page)}));}
 private haRow(label:string,sub?:string){return listRow({label,sub,value:nothing,go:()=>this.openHa()});}
 private fixedRow(list:string[]){return list.length?listSection('',[moreRow('Corrigé par Hestia',String(list.length),list.map(t=>listRow({label:t})))]):nothing;}

 /* ── Vue d'ensemble (H2): technical (Frank, 20 Nov. 2026): what Énergie reads, what it can work out, whether it all runs.
    The euros and the latest reports are on Bilan; the advice on the card. ── */
 private freshText(f:Fresh|undefined){
  if(!f)return '';
  // Short, to hold on one line on a phone: the dot says whether it is late.
  return f.etat==='muet'?'ne répond plus':ago(f.vu);
 }
 private overview(h:Hub){
  const x=h.technique,src=h.sources,silent=src.filter(s=>s.frais&&s.frais.etat!=='ok');
  const t:Todo[]=[...h.a_regler,...silent.filter(s=>!h.a_regler.some(a=>a.page==='sources/'+s.id)).map(s=>({titre:s.frais!.etat==='muet'?`${s.nom} : ne répond plus`:`${s.nom} : rien depuis ${ago(s.frais!.vu).replace(/^à /,'')}`,
   texte:'Le compteur ne donne plus de nouvelles. À vérifier dans Home Assistant.',page:'sources/'+s.id}))];
  const calc=x?.calcul.a?new Date(x.calcul.a):null,dev=x?.appareils;
  const entities=Object.keys(this.hass?.states??{}).filter(e=>/^(binary_)?sensor\.hestia_energy_/.test(e));
  const valued=entities.filter(e=>!['unknown','unavailable'].includes(this.hass!.states[e].state)).length;
  const fixed=[...src.flatMap(s=>s.corrige),...h.appareils.liste.flatMap(d=>d.corrige)];
  const upToDate=src.length-silent.length;
  return html`${this.head('Énergie',{pill:t.length?['todo',`${t.length} point${t.length>1?'s':''} à régler`]:['ok','Tout fonctionne'],
    lead:calc?html`<span class="when">Dernier calcul à ${hm(calc)}</span>`:undefined,
    paras:['Ce qu’Énergie lit, ce qu’elle peut calculer, et si tout fonctionne. Les euros sont dans Bilan, les conseils sur la carte.']})}
   ${h.vide?nothing:kpis([{value:`${upToDate} / ${src.length}`,label:'sources à jour',level:upToDate===src.length?'ok':'todo',go:()=>this.go('sources')},
    {value:`${valued} / ${entities.length}`,label:'entités avec une valeur'},
    {value:x?.historique?`${num(x.historique.jours)} jours`:'—',label:'d’historique lu'}])}
   ${t.length?listSection('À régler',this.todoRows(t,true)):nothing}
   ${src.length?listSection('Sources',[...src.map(s=>listRow({label:html`<b>${s.nom}</b>`,name:s.nom,sub:s.origine.map(o=>o.par?`${o.nom} (${o.par})`:o.nom).join(' · ')||s.usage,
     level:s.frais&&s.frais.etat!=='ok'?'todo':undefined,value:s.frais?this.pill(s.frais.etat==='ok'?'ok':'todo',this.freshText(s.frais)):undefined,go:()=>this.go('sources/'+s.id)})),
    ...(dev&&dev.total?[listRow({label:html`<b>Appareils</b>`,name:'Appareils',sub:`${dev.total} compteur${dev.total>1?'s':''} d’appareil dans la page Énergie`,
     value:this.pill(dev.repondent===dev.total?'ok':'todo',`${dev.repondent} / ${dev.total}`),go:()=>this.go('appareils')})]:[])]):nothing}
   ${x?.capacites.length?listSection('Ce qu’Énergie peut calculer',x.capacites.map(c=>listRow({label:c.etat==='non'?html`<span class="off">${c.nom}</span>`:c.nom,name:c.nom,
     value:c.etat==='ok'?this.pill('ok',c.avec??'Oui'):c.etat==='attend'?this.pill('wait',c.avec??'Bientôt'):html`<span class="off">${c.avec??'Non'}</span>`,
     go:c.page?()=>this.go(c.page!):undefined})),{help:'Ce que vos compteurs permettent. Une ligne grise dit ce qu’il faudrait en plus ; une ligne « en attente » viendra seule, avec le temps.'}):nothing}
   ${fixed.length?listSection('Corrigé par Hestia',[moreRow('Écarté ou complété, sans rien changer dans Home Assistant',String(new Set(fixed).size),[...new Set(fixed)].map(f=>listRow({label:f})))]):nothing}
   ${h.a_ameliorer.length?listSection('Pour aller plus loin',this.todoRows(h.a_ameliorer,false)):nothing}
   ${listSection('Le calcul',[listRow({label:'Dernier calcul',value:calc?`à ${hm(calc)}${x?.calcul.duree_s!=null?`, en ${num(x.calcul.duree_s,1)} s`:''}`:'—'}),
    listRow({label:'Historique lu',value:x?.historique?`depuis le ${dayOf(new Date(x.historique.du+'T12:00'))} ${new Date(x.historique.du+'T12:00').getFullYear()}`:'—'}),
    listRow({label:'Tarifs',value:h.tarifs?`CRE, au ${dayOf(new Date(h.tarifs+'T12:00'))} ${new Date(h.tarifs+'T12:00').getFullYear()}`:'—'})])}`;
 }
 private reviewName(r:{id:string;titre:string}){
  if(r.id==='hier'){const d=new Date();d.setDate(d.getDate()-1);return `Hier, ${DAYS[d.getDay()]}`;}
  if(r.id==='semaine')return 'La semaine dernière';
  return r.titre.split(' : ')[0];
 }

 /* ── Sources (H3) ── */
 private sourcesPage(h:Hub){
  const groups=[...new Set(h.sources.map(s=>s.groupe))];
  return html`${this.head('Sources',{lead:'Ce qu’Énergie mesure, et d’où ça vient',help:'Une seule vérité par mesure : Enedis pour la facture, le compteur le plus frais pour le direct. Les compteurs se choisissent dans la page Énergie de Home Assistant ; Hestia les lit.'})}
   ${groups.map(g=>listSection(g,h.sources.filter(s=>s.groupe===g).map(s=>listRow({label:s.nom,sub:s.sous??s.usage,level:s.etat==='todo'?'todo':undefined,
    value:this.pill(s.etat,s.etat==='todo'?'À régler':'Suivie'),go:()=>this.go('sources/'+s.id)}))))}
   ${h.sources.length<=2?listSection('',[this.haRow('Ajouter une source','Panneaux, eau, poêle : dans la page Énergie de Home Assistant.')]):nothing}`;
 }
 private sourcePage(h:Hub,id:string){
  const s=h.sources.find(x=>x.id===id);
  if(!s)return this.sourcesPage(h);
  const fuel=this.val<string|null>('stove_fuel');
  const exp=this.val<number|null>('export_price')??this.settings?.trouve.export_price.valeur;
  return html`${this.head(s.nom,{back:['sources','Sources'],chips:html`<div class="chips">${s.chiffres.map(c=>html`<span class=${'m'+(c.benefice?' ben':'')}>${c.texte}</span>`)}${this.pill(s.etat,s.etat==='todo'?'À régler':'Suivie')}</div>`})}
   ${(s.id==='poele'||s.id==='gaz')&&s.gaz_declare?listSection('Ce que brûle le poêle',[!fuel&&s.fiche
     // « Ma maison » says it: read there, never asked a second time (Frank, 30 Dec. 2026).
     ?listRow({label:'Le poêle brûle',value:s.fiche==='gas'?'du gaz':'des granulés',sub:'Lu dans Ma maison, où ça se change. Sert à compter ce compteur comme du gaz, ou à le laisser à Hestia Chauffage.',go:()=>this.openHome()})
     :listRow({label:'Le poêle brûle',control:true,
      sub:'La page Énergie le déclare en gaz. Sert à compter ce compteur comme du gaz, ou à le laisser à Hestia Chauffage.',
      value:html`${segmented('Le poêle brûle',[['pellets','Des granulés'],['gas','Du gaz']],(fuel??undefined) as 'pellets'|'gas'|undefined,v=>this.set('stove_fuel',v))}${fuel&&s.fiche?html`<button type="button" class="nk-reset-s" @click=${()=>this.set('stove_fuel',null)}>Reprendre Ma maison</button>`:nothing}`})]):nothing}
   ${listSection('D’où ça vient',[...s.origine.map(o=>listRow({label:o.nom,value:o.role,sub:html`${o.texte?html`${o.texte}<br>`:nothing}${o.par?html`Mesuré par ${o.par}<br>`:nothing}<span class="eid">${o.entite}</span>`})),
    this.haRow('Changer dans la page Énergie de Home Assistant')])}
   ${s.enedis?.length?listSection('Comparé à Enedis',s.enedis.map(e=>listRow({label:e.titre,sub:e.texte})))
    :s.suit_enedis?listSection('Comparé à Enedis',[listRow({label:'Vos euros suivent Enedis, jour par jour.'})]):nothing}
   ${s.id==='revente'&&exp!=null?listSection('',[listRow({label:'Prix de revente',value:num(exp,4)+' € le kWh',go:()=>this.go('reglages')})]):nothing}
   ${this.fixedRow(s.corrige)}`;
 }

 /* ── Appareils (H4, H5) ── */
 private group(d:Device){return (this.val<Record<string,string>>('groups')??{})[d.stat]??d.groupe_devine;}
 private devState(d:Device){if(d.a_regler)return this.pill('todo','À régler');if(d.w!=null)return this.pill('run',num(d.w/1000,d.w<1000?2:1)+' kW');return nothing;}
 private devicesPage(h:Hub){
  const list=h.appareils.liste;
  if(!list.length)return html`${this.head('Appareils',{lead:'Aucun appareil mesuré'})}
   ${listSection('',[this.haRow('Mesurer un premier appareil','Une prise mesurée sur le frigo ou le chauffe-eau, ajoutée dans la page Énergie de Home Assistant.')])}`;
  const month=monthOf(h.appareils.mois),names=Object.fromEntries(h.groupes);
  const top=list.filter(d=>!d.dans);
  const total=(g:string)=>top.filter(d=>this.group(d)===g).reduce((a,d)=>a+(d.euros??0),0);
  const groups=h.groupes.map(([k])=>k).filter(g=>list.some(d=>this.group(d)===g)).sort((a,b)=>total(b)-total(a));
  const todo=h.a_regler.filter(t=>t.page==='appareils'||t.sur==='appareils');
  return html`${this.head('Appareils',{lead:`${list.length} appareil${list.length>1?'s':''} mesuré${list.length>1?'s':''}${h.appareils.part!=null?` · ${h.appareils.part} % de la maison en ${month}`:''}`,
    help:`Le reste, c’est ce qui n’est pas mesuré : éclairage, box, petits appareils. Les euros sont ceux de ${month}, au prix moyen payé ce mois-là, soleil compris.`})}
   ${listSection('',[this.haRow('Ajouter un appareil','Énergie suit les appareils déclarés dans la page Énergie de Home Assistant.')])}
   ${todo.length?listSection('À régler',this.todoRows(todo,true)):nothing}
   ${groups.map(g=>{const ds=list.filter(d=>this.group(d)===g).sort((a,b)=>(b.euros??-1)-(a.euros??-1)),off=ds.filter(d=>d.kwh===0).length;
    return listSection(names[g],ds.map(d=>listRow({label:html`${d.nom}${d.sans_nom?html` <span class="pill plain">sans nom</span>`:nothing}`,name:d.nom,level:d.a_regler?'todo':undefined,
     sub:d.a_regler??(d.kwh?`${eur(d.euros)} en ${month}`:undefined),value:this.devState(d),go:()=>this.go('appareils/'+d.id)})),
     {more:off?html`<span class="nk-def">${off>1?off+' éteints':'1 éteint'} en ${month}</span>`:undefined});})}`;
 }
 private devicePage(h:Hub,id:string){
  const d=h.appareils.liste.find(x=>x.id===id);
  if(!d)return this.devicesPage(h);
  const month=monthOf(h.appareils.mois),groups=this.val<Record<string,string>>('groups')??{};
  const setGroup=(g:string)=>{const next={...groups};if(g===d.groupe_devine)delete next[d.stat];else next[d.stat]=g;this.set('groups',next);};
  return html`${this.head(d.nom,{back:['appareils','Appareils'],chips:html`<div class="chips">${d.kwh?html`<span class="m">${eur(d.euros)}<small>en ${month}</small></span><span class="m">${kwh(d.kwh)}</span>`:nothing}${d.w!=null||d.a_regler?this.devState(d):this.pill('plain','Arrêté')}</div>`})}
   ${d.a_regler?listSection('À régler',[listRow({label:html`<b>${d.a_regler}</b>`,sub:d.a_regler_detail??undefined,level:'todo'})]):nothing}
   ${d.sans_nom?listSection('À améliorer',[listRow({label:html`<b>Lui donner un nom</b>`,sub:'Dans Home Assistant, le nom de l’entité. Ici, il apparaîtra tel quel.'})]):nothing}
   ${listSection('Son usage',[
    listRow({label:'Usage',control:true,sub:`${d.stat in groups?'Choisi par vous.':`Deviné d’après son nom, « ${d.nom} ».`} Sert à ranger l’appareil, et à reconnaître le chauffage et le chauffe-eau dans les bilans et les conseils.`,
     value:html`<select aria-label="Usage" @change=${(e:Event)=>setGroup((e.target as HTMLSelectElement).value)}>
      ${h.groupes.map(([k,n])=>html`<option value=${k} ?selected=${this.group(d)===k}>${n}</option>`)}</select>
      ${d.stat in groups?html`<button type="button" class="nk-reset-s" @click=${()=>setGroup(d.groupe_devine)}>Rétablir</button>`:nothing}`}),
    listRow({label:'Pièce',value:d.piece??'Aucune',sub:'Lue dans Home Assistant. Elle ne change pas l’usage.'}),
   ],{help:'L’usage range vos appareils selon ce à quoi ils servent : chauffage, eau chaude, cuisine et linge, le reste. C’est ainsi qu’ils sont groupés dans la page Appareils. Hestia le devine d’après le nom de l’appareil, pas d’après sa pièce. S’il se trompe, choisissez le bon.'})}
   ${listSection('D’où viennent ses chiffres',[
    listRow({label:'Mesuré par',value:d.mesure_par??d.integration??'—',sub:d.mesure_par&&d.integration?`Intégration ${d.integration}.`:undefined}),
    listRow({label:'Sa consommation',value:'en kWh, chaque heure',sub:html`${d.nom_compteur}<br><span class="eid">${d.stat}</span>`}),
    listRow({label:'Sa puissance en direct',value:d.puissance?(d.w_direct!=null?`${num(d.w_direct)} W`:'—'):'Aucune',
     sub:d.puissance?html`${d.nom_puissance??''}<br><span class="eid">${d.puissance}</span>`:'Sans elle, Hestia ne voit pas quand il tourne.'}),
    this.haRow('Changer dans la page Énergie de Home Assistant','Énergie suit les appareils de « Consommation individuelle ».')])}
   ${this.fixedRow(d.corrige)}`;
 }

 /* ── Chauffe-eau (1.0.1b1): the plan Hestia makes, its mode, and what it needs to know. Hestia never commands the
    heater itself: the household's automation (the blueprint) follows binary_sensor.hestia_energy_chauffe_eau. ── */
 private heaterVal():HeaterSettings{return (this.val<HeaterSettings|null>('chauffe_eau')??{}) as HeaterSettings;}
 /** The forced heating (« Chauffer maintenant »), or its stop: then the page again. */
 private async force(stop:boolean){
  try{await this.hass!.callWS({type:'hestia_energy/chauffe_eau_force',arret:stop});await this.load();}catch(e){this.error=String((e as {message?:string})?.message??e);}
 }
 private setHeater(k:keyof HeaterSettings,v:unknown){this.set('chauffe_eau',{...this.heaterVal(),[k]:v});}
 private heaterPage(h:Hub){
  const w=h.chauffe_eau,s=this.heaterVal(),states=this.hass?.states??{},devices=h.chauffe_eau_appareils??[];
  const mode=s.mode??w?.mode??'simulation',sim=mode==='simulation';
  // Only what can be a water heater's plug or probe: no settings or diagnostics of other devices (a camera's « Flip »),
  // no hidden entity, nothing of Hestia's own; the one already chosen always stays in the list.
  const usable=(id:string)=>{const e=this.hass?.entities?.[id];return !e||(!e.entity_category&&!e.hidden&&!id.startsWith('switch.hestia_')&&!id.startsWith('sensor.hestia_'));};
  const ids=(test:(id:string,a:Record<string,unknown>)=>boolean,k:'prise'|'sonde')=>Object.keys(states).filter(id=>id===s[k]||(usable(id)&&test(id,states[id].attributes))).sort();
  const plugs=ids(id=>/^(switch|input_boolean|light)\./.test(id),'prise'),probes=ids((id,a)=>id.startsWith('water_heater.')||(id.startsWith('sensor.')&&a.device_class==='temperature'),'sonde');
  const label=(id:string)=>(states[id]?.attributes.friendly_name as string|undefined)??id;
  const select=(k:'prise'|'sonde'|'appareil',l:string,list:[string,string][],none:string)=>html`<select aria-label=${l} @change=${(e:Event)=>{const v=(e.target as HTMLSelectElement).value;this.setHeater(k,v||null);}}>
    <option value="" ?selected=${!s[k]}>${none}</option>${list.map(([id,n])=>html`<option value=${id} ?selected=${s[k]===id}>${n}</option>`)}</select>`;
  // An entity: Home Assistant's picker, filtered, with its search (its cross clears the choice); else the plain list.
  const pick=(k:'prise'|'sonde',l:string,list:string[])=>this.pickerTag==='ha-selector'
   ?html`<ha-selector .hass=${this.hass} .selector=${{entity:{include_entities:list}}} .value=${live(s[k]??'')} .required=${false} .label=${l} @value-changed=${(e:CustomEvent)=>this.setHeater(k,e.detail?.value||null)}></ha-selector>`
   :this.pickerTag==='ha-entity-picker'
   ?html`<ha-entity-picker .hass=${this.hass} .includeEntities=${list} .value=${live(s[k]??'')} .required=${false} .label=${l} @value-changed=${(e:CustomEvent)=>this.setHeater(k,e.detail?.value||null)}></ha-entity-picker>`
   :select(k,l,list.map(id=>[id,label(id)]),'Aucune');
  const numIn=(k:'litres'|'puissance_w'|'consigne',l:string,unit:string,step:number,ph:string)=>html`<input type="number" step=${step} min="0" aria-label=${l} placeholder=${ph}
    .value=${s[k]!=null?String(s[k]):''} @change=${(e:Event)=>{const v=(e.target as HTMLInputElement).value;this.setHeater(k,v===''?null:Number(v));}}><span class="nk-unit">${unit}</span>`;
  // Ranges (« 06:00-09:00 », Frank on 26 Nov. 2026); a time alone, kept before 1.0.1b3, is shown as an hour from it.
  // Kept in the order shown: sorting them on each change moved the edited range under another row's inputs (1.0.1b4).
  const pad=(m:number)=>`${String(Math.floor(m/60)%24).padStart(2,'0')}:${String(m%60).padStart(2,'0')}`;
  const toRange=(x:string):[string,string]=>{const [a,b]=x.split('-');if(b)return [a,b];const [h,m]=a.split(':').map(Number);return [a,pad(h*60+(m||0)+60)];};
  const hours=(s.heures??['06:00-09:00','19:00-23:00']).map(toRange);
  const setHours=(l:[string,string][])=>this.setHeater('heures',l.filter(([a,b])=>a&&b&&a!==b).map(([a,b])=>`${a}-${b}`));
  const hourIn=(i:number,j:0|1)=>textIn('hm',`${j?'Fin':'Début'} de la plage ${i+1}`,hours[i][j],v=>{const l=hours.map(r=>[...r] as [string,string]);l[i][j]=v;setHours(l);});
  const when=(iso:string)=>{const d=new Date(iso),today=new Date(),tomorrow=new Date();tomorrow.setDate(today.getDate()+1);
   return d.toDateString()===today.toDateString()?hm(d):d.toDateString()===tomorrow.toDateString()?`demain ${hm(d)}`:`${DAYS[d.getDay()]} ${hm(d)}`;};
  const missing:Record<string,[string,string]>={appareil:['Choisissez le chauffe-eau','Parmi les appareils de la page Énergie, ou indiquez sa prise et sa puissance.'],
   besoin:['Hestia apprend encore',`Le besoin d’eau chaude s’apprend sur quelques jours de mesures ; en attendant, Hestia prend ${w?num(w.besoin_kwh,1):'5'} kWh par jour${w?.besoin_depart==='habitants'?', d’après le nombre d’habitants de Ma maison':''}.`],
   litres:['Indiquez sa contenance','Sur la plaque du chauffe-eau. Sans elle, Hestia l’estime d’après le besoin.'],
   prise:['Choisissez sa prise','Votre automatisation en a besoin pour allumer et éteindre le chauffe-eau.']};
  const todo=(w?.manque??(!w?['appareil']:[])).filter(k=>missing[k]).map(k=>listRow({label:html`<b>${missing[k][0]}</b>`,sub:missing[k][1],level:k==='besoin'?undefined:'todo'}));
  const pill:[string,string]=sim?['wait','Simulation']:w?.chauffer?['run',HEATER_NOW[w.raison]??'Chauffe']:['ok',mode==='vacances'?'Vacances':'Piloté'];
  const days=(w?.bilan??[]).slice().reverse();
  // Without a water heater found or chosen, only what finds it is asked: the rest would be read by nothing.
  const known=!!w||!!s.appareil||!!(s.prise&&s.puissance_w),sun=!!this.settings?.trouve.a.soleil;
  return html`${this.head('Chauffe-eau',{pill:w?pill:undefined,lead:w?.phrase||(w?undefined:h.maison?.eau==='autre'?'D’après Ma maison, votre eau chaude vient de la chaudière ou du soleil : sans ballon électrique, rien à piloter ici. Un ballon de la page Énergie se choisit quand même ci-dessous.':'Hestia décide quand chauffer : au soleil quand il y en a, en heures creuses sinon, sans jamais manquer d’eau chaude.'),
    help:'Hestia ne commande jamais le chauffe-eau. Il allume ou éteint « binary_sensor.hestia_energy_chauffe_eau » ; c’est votre automatisation qui suit et commande la prise. En Simulation, elle ne fait rien.'})}
   ${w?kpis([...(w.simulation&&w.reserve_reelle!=null?[{value:w.reserve_reelle+' %',label:`dans votre ballon${w.sonde?'':', estimée'}`},{value:w.reserve!=null?w.reserve+' %':'—',label:'avec le plan de Hestia'}]
      :[{value:w.reserve!=null?w.reserve+' %':'—',label:`d’eau chaude${w.sonde?'':', estimée'}`}]),
     {value:w.chauffer?(w.jusqu_a?'jusqu’à '+hm(new Date(w.jusqu_a)):'en cours'):w.prochaine_chauffe?when(w.prochaine_chauffe):'—',label:w.chauffer?'chauffe':'prochaine chauffe'},
     {value:w.cout_prevu!=null?eur(w.cout_prevu):'—',label:w.kwh_prevus!=null?`prévus pour ${kwh(w.kwh_prevus)}`:'prévus'}]):nothing}
   ${todo.length?listSection('À régler',todo):nothing}
   ${w?.apprentissage?listSection('Apprentissage',[
     listRow({label:'L’eau du jour',value:html`<b>${w.apprentissage.jours} / ${w.apprentissage.sur} jours</b>`}),
     listRow({label:'Le ballon plein',sub:w.apprentissage.plein_vu?'Vu : son thermostat a coupé.':'Pas encore vu. « Chauffer maintenant » ci-dessous le montre en une chauffe.',value:html`<b>${w.apprentissage.plein_vu?'vu':'à voir'}</b>`}),
     ...(w.apprentissage.pret?[listRow({label:html`<b>Prêt : passer en Automatique</b>`,go:()=>this.setHeater('mode','automatique')})]:[])]):nothing}
   ${w?listSection('Marche forcée',[listRow({label:w.force_jusqu_a?html`<b>Chauffe jusqu’au plein</b>`:'Chauffer maintenant, jusqu’au plein',
     sub:w.force_jusqu_a?`Au plus jusqu’à ${hm(new Date(w.force_jusqu_a))}, puis le plan reprend.${sim?' En Simulation, rien n’est commandé.':''}`
      :`Pour une eau chaude tout de suite, ou pour que Hestia voie le ballon plein. Au plus 4 heures, puis le plan reprend.${sim?' En Simulation, rien n’est commandé.':''}`,
     value:html`<button type="button" class="ext-act" @click=${()=>void this.force(!!w.force_jusqu_a)}>${w.force_jusqu_a?'Arrêter':'Chauffer'}</button>`})]):nothing}
   ${w?.plan.length?listSection(mode==='apprentissage'||mode==='heures_creuses'?'Ce que ferait Hestia en Automatique':'Les prochaines chauffes',w.plan.map(r=>listRow({label:`${when(r.debut)} – ${hm(new Date(r.fin))}`,sub:`${cap(HEATER_SOURCE[r.source]??r.source)}, ${kwh(r.kwh)}.`,value:html`<span class="money">${eur(r.euros)}</span>`})),
     {help:`Le plan des 36 prochaines heures, refait toutes les 5 minutes. ${w.soleil_prevu==='prevision'?'Le soleil prévu vient de la prévision de la page Énergie.':w.soleil_prevu==='nuages'?'Le soleil prévu vient des nuages annoncés par Hestia Weather et de ce que vos panneaux produisent par beau temps.':w.soleil_prevu==='habitude'?'Sans prévision, Hestia prend le soleil habituel de ces derniers jours.':''} La veille, Hestia ne compte que sur 70 % du soleil prévu.`}):nothing}
   ${known?listSection('Le mode',[listRow({label:'Mode',control:true,sub:HEATER_MODES.find(m=>m[0]===mode)?.[2],
     value:segmented('Mode',HEATER_MODES.map(m=>[m[0],m[1]]) as [string,string][],mode,v=>this.setHeater('mode',v))})],
     {help:'Commencez en Simulation : regardez le plan quelques jours, puis passez en Automatique. Le bouton « Chauffe-eau : chauffer maintenant » demande une chauffe jusqu’au plein.'}):nothing}
   ${listSection('Votre chauffe-eau',[
    listRow({label:'Le compteur',control:true,sub:'Sa consommation, dans la page Énergie de Home Assistant. Sert à trouver le chauffe-eau et à apprendre sa puissance et son besoin.',value:select('appareil','Le compteur',devices.map(d=>[d.stat,d.nom]),'Trouvé par son nom')}),
    listRow({label:'La prise',control:true,sub:s.prise?(w?.prise_etat?`Elle est sur « ${w.prise_etat==='on'?'allumée':w.prise_etat==='off'?'éteinte':w.prise_etat} ».${w.suit===false?' Elle ne suit pas Hestia : vérifiez l’automatisation.':''}`:undefined):'Celle que votre automatisation allume et éteint.',
     value:pick('prise','La prise',plugs)}),
    ...(known?[listRow({label:'Sa contenance',control:true,sub:'Sur sa plaque. Sert à calculer la réserve d’eau chaude.',value:numIn('litres','Sa contenance','litres',10,'200')})]:[]),
    listRow({label:'Sa puissance',control:true,sub:`${w?.puissance_kw?`Mesurée : ${num(w.puissance_kw*1000)} W. `:''}Sert à la durée des chauffes et au seuil du soleil.`,value:numIn('puissance_w','Sa puissance','W',100,w?.puissance_kw?String(Math.round(w.puissance_kw*1000)):'2400')}),
    ...(known?[listRow({label:'Une sonde de température',control:true,sub:'Facultative : avec elle, la réserve est mesurée au lieu d’être estimée.',value:pick('sonde','Une sonde de température',probes)}),
    // 1.0.3b3: without a probe too, it says how much hot water the tank holds (60 °C when left empty).
    listRow({label:'La température de son thermostat',control:true,sub:'Celle du bouton sous son capot : environ 65 °C presque au maximum, 55 °C au milieu. Avec la contenance, elle dit combien d’eau chaude le ballon garde.',value:numIn('consigne','La température de son thermostat','°C',1,'60')})]:[]),
   ],{help:'Laissés vides, la puissance et le besoin s’apprennent sur les 4 dernières semaines de mesures.'})}
   ${known?html`${listSection('L’eau chaude',[
    // Ranges (Frank, 26 Nov. 2026): when the household draws is never exact. The tank is hot from the start of each.
    listRow({label:'Quand on tire l’eau chaude',control:true,
     sub:html`Les plages des douches et des bains. Le chauffe-eau est assez chaud <b>dès le début</b> de chacune ; l’eau du jour${w?.besoin_kwh?` (${kwh(w.besoin_kwh)})`:''} est partagée entre elles, tout au long de la plage.`,
     value:html`<span class="hc">${hours.map((_,i)=>html`<span>${hourIn(i,0)}<span class="nk-unit">à</span>${hourIn(i,1)}
      ${hours.length>1?html`<button type="button" class="nk-reset-s" @click=${()=>{const l=[...hours];l.splice(i,1);setHours(l);}}>Retirer</button>`:nothing}</span>`)}</span>`}),
    ...(hours.length<6?[listRow({label:'Ajouter une plage',go:()=>setHours([...hours,['12:00','14:00']])})]:[]),
    listRow({label:'Garder au moins',control:true,sub:'La réserve d’eau chaude sous laquelle Hestia chauffe tout de suite, même en heures pleines. 0 %, c’est l’eau tiède au robinet.',
     value:html`<select aria-label="Garder au moins" @change=${(e:Event)=>this.setHeater('reserve_min',Number((e.target as HTMLSelectElement).value)/100)}>${[10,20,30,40,50,60].map(v=>html`<option value=${v} ?selected=${Math.round((s.reserve_min??0.3)*100)===v}>${v} %</option>`)}</select>`}),
    listRow({label:'Démarrages par jour, au plus',control:true,sub:'Pour ménager la résistance et le relais de la prise.',
     value:html`<select aria-label="Démarrages par jour" @change=${(e:Event)=>this.setHeater('demarrages',Number((e.target as HTMLSelectElement).value))}>${[1,2,3,4,5,6,8].map(v=>html`<option value=${v} ?selected=${(s.demarrages??4)===v}>${v}</option>`)}</select>`}),
   ],{help:'Une chauffe complète par jour au moins, jusqu’à la coupure du thermostat : au soleil s’il y en a assez, sinon au moment le moins cher du contrat, fini avant la première plage du matin.'})}
   ${sun?listSection('Le soleil',[
    // 1.0.3b1: the sun as measured, never as forecast.
    listRow({label:'Démarrer au soleil dès',control:true,sub:'Le soleil en trop, mesuré, en part de la puissance du chauffe-eau.',
     value:html`<select aria-label="Démarrer au soleil dès" @change=${(e:Event)=>this.setHeater('soleil_part',Number((e.target as HTMLSelectElement).value)/100)}>${[40,50,60,70,80,90,100].map(v=>html`<option value=${v} ?selected=${Math.round((s.soleil_part??0.6)*100)===v}>${v} %</option>`)}</select>`}),
    listRow({label:'Pendant',control:true,sub:'Le temps que le soleil tienne avant de démarrer.',
     value:html`<select aria-label="Pendant" @change=${(e:Event)=>this.setHeater('soleil_attente_min',Number((e.target as HTMLSelectElement).value))}>${[0,5,10,15,20,30].map(v=>html`<option value=${v} ?selected=${(s.soleil_attente_min??10)===v}>${v} min</option>`)}</select>`}),
    listRow({label:'Arrêter après',control:true,sub:'Le temps passé sous ce seuil (un nuage) avant d’arrêter. La nuit finit alors le travail.',
     value:html`<select aria-label="Arrêter après" @change=${(e:Event)=>this.setHeater('soleil_arret_min',Number((e.target as HTMLSelectElement).value))}>${[5,10,15,20,30,45].map(v=>html`<option value=${v} ?selected=${(s.soleil_arret_min??15)===v}>${v} min</option>`)}</select>`}),
   ],{help:'Ces trois réglages servent en Automatique et en Simulation, avec vos panneaux.'}):nothing}
   ${listSection('L’automatisation',[listRow({label:'Importer le blueprint',sub:'« Piloter le chauffe-eau avec Hestia Énergie » : il allume et éteint la prise comme le dit Hestia, et ne fait rien en Simulation. En option, il revient aux heures creuses si Hestia ne répond plus.',
     value:html`<a class="ext-act" href=${BLUEPRINT} target="_blank" rel="noreferrer">Importer</a>`})])}`:nothing}
   ${days.length?listSection('Les derniers jours',days.map(d=>{const day=new Date(d.jour+'T12:00');
     return listRow({label:cap(`${DAYS[day.getDay()]} ${dayOf(day)}`),value:html`<span class="money">${eur(d.reel_eur)}</span>`,
      sub:`${kwh(d.reel_kwh)}. Avec le plan de Hestia : ${eur(d.hestia_eur)} ; tout en heures creuses : ${eur(d.hc_eur)}.${(d.force_eur??0)>=0.005?` Marche forcée, comptée à part : ${eur(d.force_eur??0)}.`:''}${d.prix_inconnu?' Prix en partie inconnu.':''}`});}),
     {help:'Ce que le chauffe-eau a coûté chaque jour, comparé à ce que le plan de Hestia aurait coûté et à une chauffe toute en heures creuses.'}):nothing}`;
 }

 /* ── Réglages (H7) ── */
 /** The virtual battery (1.2.0b2, issue 49): the surplus kept by the supplier, taken back by the purchases. */
 private vbatSection(){
  const f=this.settings!.trouve,prov=this.val<string|null>('vbat_provider')??null,sensor=this.val<string|null>('vbat_sensor')??null;
  const PROV:[string,string][]=[['urban_solar','Urban Solar'],['mylight','MyLight (MySmartBattery)'],['autre','Un autre fournisseur']];
  const num=(k:string,unit:string,step:number,label:string,ph='')=>html`<input type="number" step=${step} min="0" aria-label=${label} placeholder=${ph}
   .value=${this.val(k)!=null?String(this.val(k)):''} @change=${(e:Event)=>{const v=(e.target as HTMLInputElement).value;this.set(k,v===''?null:Number(v));}}><span class="nk-unit">${unit}</span>`;
  return listSection('Batterie virtuelle',[
   listRow({label:'Une batterie virtuelle',control:true,sub:prov?'Sert à suivre son niveau, et à dire quand elle sera vide.':'Le surplus gardé par votre fournisseur, puis repris par vos achats.',
    value:html`<select aria-label="Batterie virtuelle" @change=${(e:Event)=>{const v=(e.target as HTMLSelectElement).value;this.set('vbat_provider',v||null);}}>
     <option value="" ?selected=${!prov}>Aucune</option>${PROV.map(([k,n])=>html`<option value=${k} ?selected=${prov===k}>${n}</option>`)}</select>`}),
   ...(!prov?[]:[
    listRow({label:'Lire le niveau sur un capteur',control:true,sub:sensor?'Son niveau passe avant celui de la facture.':'Par exemple celui d’une intégration de votre fournisseur. Sinon, Énergie le calcule.',
     value:html`<select aria-label="Capteur du niveau" @change=${(e:Event)=>{const v=(e.target as HTMLSelectElement).value;this.set('vbat_sensor',v||null);}}>
      <option value="" ?selected=${!sensor}>Non, Énergie le calcule</option>${(f.vbat_capteurs??[]).map(c=>html`<option value=${c.id} ?selected=${sensor===c.id}>${c.nom}</option>`)}</select>`}),
    ...(sensor?[]:[
     listRow({label:'Niveau sur la dernière facture',control:true,sub:'Énergie repart de ce chiffre : la revente le remplit, les achats le vident.',value:num('vbat_kwh','kWh',1,'Niveau sur la dernière facture')}),
     listRow({label:'Date de cette facture',control:true,sub:'Sert de départ au calcul du niveau.',value:textIn('day','Date de la facture',String(this.val('vbat_date')??''),v=>this.set('vbat_date',v||null))})]),
    // The same bill as the electricity's, asked once in « Votre contrat »; kept only where another day was given before.
    ...(this.val('vbat_jour')==null||this.val('jour_facture')==null||this.val('vbat_jour')===this.val('jour_facture')?[]:[
    listRow({label:'Début du mois de la batterie',control:true,sub:'Sert aux mois de la batterie. Vide : le même jour que la facture d’électricité (Votre contrat).',
     value:html`<span class="nk-unit">le</span><input type="number" step="1" min="1" max="28" aria-label="Jour du début du mois de la batterie" placeholder=${String(this.val('jour_facture')??1)}
      .value=${this.val('vbat_jour')!=null?String(this.val('vbat_jour')):''} @change=${(e:Event)=>{const i=e.target as HTMLInputElement,v=Math.round(Number(i.value));
       this.set('vbat_jour',i.value===''||v<1?null:Math.min(28,v));}}>`})]),
    listRow({label:'Prix d’un kWh repris',control:true,sub:'L’acheminement et les taxes, comme sur la facture. Sans lui, pas d’euros économisés.',value:num('vbat_price','€ le kWh',0.0001,'Prix d’un kWh repris')}),
   ])],{help:'Rien de nouveau à mesurer : Énergie suit la revente et les achats de la page Énergie, heure par heure.'});
 }
 private settingsPage(h:Hub){
  const s=this.settings;
  if(!s)return html`${this.head('Réglages',{lead:'Lecture…'})}`;
  const f=s.trouve,a=f.a,opt=this.val<string|null>('option')??f.option.valeur??'base',kva=this.val<number|null>('kva')??f.kva.valeur??6;
  const offer=this.val<string|null>('offer')??f.offer.valeur??'bleu',bleu=f.tarif_bleu,page=f.prix_page;
  const hc=this.hcRows??parseHc(this.val('offpeak'))??f.offpeak.valeur;
  // A range typed one end at a time: the first end stays on screen (it was lost before, and with it the save bar).
  const setHc=(l:[string,string][])=>{this.hcRows=l.length?l:undefined;this.set('offpeak',hcText(l));};
  const wk=this.val<string|null>('offpeak_weekend')??f.offpeak_weekend?.valeur??'pareil';
  const time=(i:number,j:0|1,v:string)=>textIn('hm',j?'Fin':'Début',v,x=>{const l=(hc??[['','']]).map(r=>[...r] as [string,string]);l[i][j]=x;setHc(l);});
  // Issue 66: other hours from April to October, typed like the winter's. None: the same hours all year.
  const hcs=this.hcSummerRows??parseHc(this.val('offpeak_summer'));
  const setHcs=(l:[string,string][])=>{this.hcSummerRows=l.length?l:undefined;this.set('offpeak_summer',hcText(l));};
  const stime=(i:number,j:0|1,v:string)=>textIn('hm',j?'Fin':'Début',v,x=>{const l=(hcs??[['','']]).map(r=>[...r] as [string,string]);l[i][j]=x;setHcs(l);});
  const priceIn=(k:string,ph:number|null|undefined,label:string)=>listRow({label,control:true,value:html`<input type="number" step="0.0001" min="0" aria-label=${label} placeholder=${ph!=null?num(ph,4):''}
   .value=${this.val(k)!=null?String(this.val(k)):''} @change=${(e:Event)=>{const v=(e.target as HTMLInputElement).value;this.set(k,v===''?null:Number(v));}}><span class="nk-unit">€ le kWh</span>`});
  const numIn=(k:string,unit:string,step:number,found:number|null|undefined,why:string|null|undefined,label:string)=>html`<input type="number" step=${step} min="0" aria-label=${label}
   .value=${String(this.val<number|null>(k)??found??'')} @change=${(e:Event)=>{const v=(e.target as HTMLInputElement).value;this.set(k,v===''?null:Number(v));}}><span class="nk-unit">${unit}</span>${this.tag(k,why)}`;
  const margin=Math.round((this.val<number>('margin')??0.1)*100);
  const service=this.val<string|null>('notify_service'),hour=this.val<number>('notify_hour')??8;
  const sw=(k:string,label:string)=>toggle(label,this.val<boolean>(k)!==false,on=>this.set(k,on));
  const bleuText=opt==='hphc'&&bleu.hp!=null?`Heures pleines ${num(bleu.hp,4)} € · heures creuses ${num(bleu.hc??0,4)} €. Hestia suit chaque hausse ou baisse.`
   :opt==='base'&&bleu.base!=null?`${num(bleu.base,4)} € le kWh. Hestia suit chaque hausse ou baisse.`:opt==='tempo'?'Six prix selon la couleur du jour. Hestia suit chaque hausse ou baisse.':'Hestia suit chaque hausse ou baisse.';
  return html`${this.head('Réglages',{lead:'Ce qui dépend de votre maison. Laissé tel quel, Hestia prend ce qu’elle a trouvé.'})}
   ${listSection('Votre contrat',[
    listRow({label:'Option',control:true,sub:'Sert à compter chaque kWh au bon prix.',value:html`${segmented('Option',[['base','Base'],['hphc','Heures creuses'],['tempo','Tempo']],opt as 'base'|'hphc'|'tempo',v=>this.set('option',v===f.option.valeur?null:v))}${this.tag('option',f.option.source)}`}),
    ...(opt!=='hphc'?[]:[
     listRow({label:hcs?'Heures creuses d’hiver':'Heures creuses',control:true,sub:hcs&&hc?'Du 1er novembre au 31 mars.':!hc?html`<b style="color:var(--nk-todo)">Un seul compteur : indiquez-les, elles sont sur votre facture.</b>`:`Sert aux prix, aux conseils et au chauffe-eau.${this.val('offpeak')==null&&f.offpeak.valeur?' Votre facture dit quelques minutes de plus ou de moins ? Corrigez ici.':''}`,
      value:html`<span class="hc">${(hc??[['','']]).map(([x,y],i)=>html`<span>${time(i,0,x)}<span class="nk-unit">à</span>${time(i,1,y)}${(hc??[]).length>1?html`<button type="button" class="nk-reset-s" @click=${()=>{const l=[...hc!];l.splice(i,1);setHc(l);}}>Retirer</button>`:nothing}</span>`)}</span>${hc?this.tag('offpeak',f.offpeak.source):nothing}`}),
     listRow({label:'Ajouter une plage',go:()=>setHc([...(hc??[]),['12:00','14:00']])}),
     ...(hcs?[
      listRow({label:'Heures creuses d’été',control:true,sub:'Du 1er avril au 31 octobre.',
       value:html`<span class="hc">${hcs.map(([x,y],i)=>html`<span>${stime(i,0,x)}<span class="nk-unit">à</span>${stime(i,1,y)}<button type="button" class="nk-reset-s" @click=${()=>{const l=[...hcs];l.splice(i,1);setHcs(l);}}>Retirer</button></span>`)}</span>`}),
      listRow({label:'Ajouter une plage d’été',go:()=>setHcs([...hcs,['12:00','14:00']])})]
     :[listRow({label:'D’autres heures l’été',sub:'Si vos heures creuses changent du 1er avril au 31 octobre, comme sur beaucoup de contrats depuis 2025.',go:()=>setHcs((hc??[['22:00','06:00']]).map(r=>[...r] as [string,string]))})]),
     listRow({label:'Le week-end et les jours fériés',control:true,sub:wk==='tout'?'Heures creuses toute la journée, les samedis, dimanches et jours fériés.':'Les mêmes heures qu’en semaine.',
      value:html`${segmented('Le week-end et les jours fériés',[['pareil','Comme en semaine'],['tout','Toute la journée']],wk as 'pareil'|'tout',v=>this.set('offpeak_weekend',v===f.offpeak_weekend?.valeur?null:v))}${this.tag('offpeak_weekend',f.offpeak_weekend?.source)}`})]),
    listRow({label:'Puissance souscrite',control:true,sub:'Sur votre facture. Sert à l’abonnement et à l’alerte « Pointe proche du disjoncteur ».',value:html`<select aria-label="Puissance souscrite" @change=${(e:Event)=>{const v=Number((e.target as HTMLSelectElement).value);this.set('kva',v===f.kva.valeur?null:v);}}>
      ${[3,6,9,12,15,18,24,30,36].map(v=>html`<option value=${v} ?selected=${kva===v}>${v} kVA</option>`)}</select>${this.tag('kva',f.kva.source)}`}),
    listRow({label:'Début du mois de la facture',control:true,sub:'Le jour où commence chaque mois de votre facture d’électricité. Avec le 12, « Ce mois-ci » et le Bilan vont du 12 au 11. Le gaz, l’eau et le chauffage restent au 1er.',
     value:html`<span class="nk-unit">le</span><input type="number" step="1" min="1" max="28" aria-label="Jour du début du mois de la facture" placeholder=${String(this.val('vbat_jour')??1)}
      .value=${this.val('jour_facture')!=null?String(this.val('jour_facture')):''} @change=${(e:Event)=>{const i=e.target as HTMLInputElement,v=Math.round(Number(i.value));
       this.set('jour_facture',i.value===''||v<1?null:Math.min(28,v));}}>`}),
    listRow({label:'Prix du kWh',control:true,sub:offer==='autre'?(opt==='tempo'?'Sert à tous les euros. En Tempo, seul l’abonnement se recopie ici.':'Sert à tous les euros. Recopiez les prix de votre facture.'):bleuText,
     value:html`${segmented('Prix du kWh',[['bleu','Tarif Bleu d’EDF'],['autre','Une autre offre']],offer as 'bleu'|'autre',v=>this.set('offer',v))}`}),
    ...(offer!=='autre'?[]:opt==='base'?[priceIn('price_base',page.base??bleu.base,'Prix du kWh')]:opt==='hphc'?[priceIn('price_hp',page.hp??bleu.hp,'Heures pleines'),priceIn('price_hc',page.hc??bleu.hc,'Heures creuses')]:[]),
    offer==='autre'?listRow({label:'Abonnement',control:true,sub:'Sert aux euros du mois et de l’année.',value:html`<input type="number" step="0.01" min="0" aria-label="Abonnement" placeholder=${bleu.abonnement!=null?num(bleu.abonnement,2):''}
      .value=${this.val('subscription')!=null?String(this.val('subscription')):''} @change=${(e:Event)=>{const v=(e.target as HTMLInputElement).value;this.set('subscription',v===''?null:Number(v));}}><span class="nk-unit">€ par an</span>`})
     :listRow({label:'Abonnement',value:bleu.abonnement!=null?num(bleu.abonnement,2)+' € par an':'—',sub:`Tarif Bleu, ${kva} kVA.`}),
   ],{help:'Lu sur le compteur et dans la page Énergie. Changez seulement ce qui est faux : le reste suit tout seul.'})}
   ${a.revente?listSection('Revente du surplus',[listRow({label:'Prix de revente',control:true,sub:'Sert à compter ce que rapporte le surplus, et à dire s’il vaut mieux le garder.',value:numIn('export_price','€ le kWh',0.0001,f.export_price.valeur,f.export_price.source,'Prix de revente')})]):nothing}
   ${a.revente?this.vbatSection():nothing}
   ${a.delestage?listSection('Délestage',[listRow({label:'Garder une marge de',control:true,sub:`Versatile Thermostat coupe un radiateur au-dessus de ${num(kva*(1-margin/100),1)} kW, avant que le compteur ne disjoncte. Le plan du chauffe-eau garde la même marge.`,
     value:html`<select aria-label="Marge" @change=${(e:Event)=>this.set('margin',Number((e.target as HTMLSelectElement).value)/100)}>${[5,10,15,20,25,30].map(v=>html`<option value=${v} ?selected=${margin===v}>${v} %</option>`)}</select>
     ${margin===10?html`<span class="nk-def">par défaut</span>`:html`<button type="button" class="nk-reset-s" @click=${()=>this.set('margin',0.1)}>Rétablir</button>`}`})],
     {help:'Énergie donne à Versatile Thermostat la puissance de la maison et la limite à ne pas dépasser. C’est lui qui coupe et rallume.'}):nothing}
   ${a.gaz?listSection('Le gaz',[
     listRow({label:'Prix du kWh',control:true,sub:'Sert aux euros du gaz. Taxes comprises, comme sur la facture. Vide : celui de la page Énergie.',value:numIn('gas_price','€ le kWh',0.0001,f.gas_price?.valeur,f.gas_price?.source,'Prix du kWh de gaz')}),
     listRow({label:'Abonnement par mois',control:true,sub:'CTA comprise, taxes comprises. Ajouté au gaz brûlé dans le Bilan et sur la carte.',value:numIn('gas_subscription','€ par mois',0.01,null,null,'Abonnement du gaz par mois')}),
     ...(f.gas_unit==='m³'?[listRow({label:'kWh dans un m³',control:true,sub:'Sert à passer des m³ aux kWh. Sur la facture (le coefficient de conversion). 11,2 si vide.',value:numIn('gas_kwh_m3','kWh',0.01,null,null,'kWh dans un mètre cube')})]:[]),
    ],{help:'Énergie compte le gaz comme l’électricité : ce que la maison brûle et ce que ça coûte. La part du chauffage, c’est Hestia Chauffage qui la dit.'}):nothing}
   ${a.eau?listSection('L’eau',[listRow({label:'Prix du mètre cube',control:true,sub:'Sert aux euros de l’eau.',value:numIn('water_price','€ le m³',0.01,f.water_price.valeur,f.water_price.source,'Prix du mètre cube')})]):nothing}
   ${listSection('Le chauffe-eau',[listRow({label:h.chauffe_eau?'Piloter le chauffe-eau':'Un chauffe-eau sur une prise',
     sub:h.chauffe_eau?`Mode ${HEATER_MODES.find(m=>m[0]===h.chauffe_eau!.mode)?.[1]??h.chauffe_eau.mode}.`:'Hestia peut décider de ses chauffes : au soleil, en heures creuses, selon la météo de demain.',go:()=>this.go('chauffe-eau')})])}
   ${listSection('Notifications',[
    listRow({label:'Envoyer à',control:true,sub:service?undefined:'Les bilans restent dans les cartes et ici.',value:html`<select aria-label="Envoyer à" @change=${(e:Event)=>{const v=(e.target as HTMLSelectElement).value;this.set('notify_service',v||null);}}>
      <option value="" ?selected=${!service}>Personne</option>${f.notify.map(n=>html`<option value=${n.id} ?selected=${service===n.id}>${n.nom}</option>`)}</select>${service?nothing:html`<span class="nk-def">par défaut</span>`}`}),
    ...(service?[
     listRow({label:'Les bilans, à',control:true,value:html`<select aria-label="Heure" @change=${(e:Event)=>this.set('notify_hour',Number((e.target as HTMLSelectElement).value))}>${Array.from({length:24},(_,i)=>html`<option value=${i} ?selected=${hour===i}>${i} h</option>`)}</select>${hour===8?html`<span class="nk-def">par défaut</span>`:nothing}`}),
     listRow({label:'Hier',control:true,value:html`<span class="nk-unit">chaque matin</span>${sw('notify_day','Hier')}`}),
     listRow({label:'La semaine',control:true,value:html`<span class="nk-unit">le lundi</span>${sw('notify_week','La semaine')}`}),
     listRow({label:'Le mois',control:true,value:html`<span class="nk-unit">le ${(h.jour_facture??1)===1?'1er':h.jour_facture}</span>${sw('notify_month','Le mois')}`}),
     ...(a.eau?[listRow({label:'Une fuite d’eau',control:true,value:html`<span class="nk-unit">tout de suite</span>${sw('notify_leak','Une fuite d’eau')}`})]:[]),
     ...(h.appareils.liste.length?[listRow({label:'Un appareil oublié',control:true,sub:'Un appareil qui tourne deux fois plus longtemps que d’habitude.',value:html`<span class="nk-unit">tout de suite</span>${sw('notify_forgot','Un appareil oublié')}`})]:[]),
    ]:[]),
   ])}
   ${this.readInSheet(h)}`;
 }
 /** « Lu dans « Ma maison » » (Frank, 31 Dec. 2026, the same block as Confort's): everything Énergie takes from the common
     sheet, its value and what it is for. Shown here, changed there. */
 private readInSheet(h:Hub){
  const f=h.maison?.fiche??{},none='Pas encore dit',fuel=this.val<string|null>('stove_fuel');
  const said=(k:string)=>{const v=f[k],w=(x:string)=>SHEET_WORDS[k]?.[x]??x;return v==null?none:Array.isArray(v)?(v.length?v.map((x,i)=>i?w(x).toLowerCase():w(x)).join(', '):'Aucun'):w(String(v));};
  const row=(label:string,sub:string,value:string)=>listRow({label,sub,value});
  const people=f.habitants as number|undefined,surface=f.surface as number|undefined;
  // Énergie's own answer on the stove (Sources) comes before the sheet's: said on the line it overrides.
  const own=fuel&&h.sources.some(s=>s.gaz_declare)?` Pour le poêle, votre choix dans Sources passe devant : ${fuel==='gas'?'du gaz':'des granulés'}.`:'';
  return listSection('Lu dans « Ma maison »',[
   row('Type de logement','Avec l’époque, pour situer l’étiquette de la maison dans le Bilan.',said('type')),
   row('Époque de construction','Pour dire la lettre la plus courante des logements de cet âge.',said('annee')),
   row('DPE','Pour le montrer à côté de l’étiquette mesurée.',f.dpe==null?none:`Classe ${f.dpe}`),
   row('Chauffage principal','Pour savoir ce que brûle le poêle, et si l’étiquette compte tout le chauffage.'+own,said('chauffage')),
   row('Chauffage d’appoint','Comme le chauffage principal.',said('appoint')),
   row('Eau chaude',h.chauffe_eau?'Pas utile chez vous : votre chauffe-eau est déjà trouvé.':'Pour proposer, ou non, de suivre un chauffe-eau.',said('eau')),
   row('Habitants','Pour la consommation par personne, et l’eau chaude à prévoir tant que Hestia ne l’a pas apprise.',people==null?none:`${num(people)} personne${people>1?'s':''}`),
   row('Surface chauffée','Pour la consommation par m² et l’étiquette de la maison.',surface==null?none:`${num(surface)} m²`),
   listRow({label:'Tout le reste',sub:'Pièces, travaux, vitrage, murs, ventilation, présence en journée… Énergie ne s’en sert pas encore.',
    value:html`<button type="button" class="nk-reset-s" @click=${()=>this.openHome()}>Ouvrir « Ma maison »</button>`})]);
 }

 /* ── Extensions (H8) ── */
 private used(e:Ext){if(e.interrupteur===false)return true;const x=(this.val<Record<string,boolean>>('extensions')??{})[e.id];return x===undefined?true:x;}
 private setUsed(e:Ext,on:boolean){const next={...(this.val<Record<string,boolean>>('extensions')??{})};if(on)delete next[e.id];else next[e.id]=false;this.set('extensions',next);}
 private extensionsPage(h:Hub){
  const groups=[...new Set(h.extensions.map(e=>e.groupe))];
  return html`${this.head('Extensions',{lead:'Les autres briques Hestia-FB et les intégrations qu’Énergie lit'})}
   ${groups.map(g=>listSection(g,h.extensions.filter(e=>e.groupe===g).map(e=>listRow({label:e.nom,name:e.nom,control:true,
    sub:!e.installee?'Pas installée':e.interrupteur===false?'Installée, pas encore lue':!this.used(e)?'Pas utilisée':e.probleme?e.probleme.titre:e.usage,level:e.installee&&this.used(e)&&e.probleme?'todo':undefined,
    value:e.installee&&e.interrupteur!==false?toggle('Utiliser '+e.nom,this.used(e),on=>this.setUsed(e,on)):nothing,go:()=>this.go('extensions/'+e.id)}))))}`;
 }
 /** One extension's page, on the model of Hestia Chauffage's (Frank, 30 Dec. 2026): the extension itself, whether it is
     read here and its version, why Énergie uses it, what it reads there, what it never does with it, what happens
     without it, and its links. The texts are in extensions-info.ts; the version comes from Home Assistant. */
 private extensionPage(h:Hub,id:string){
  const e=h.extensions.find(x=>x.id===id);
  if(!e)return this.extensionsPage(h);
  const on=this.used(e),info=EXT_INFO[e.id],domain=e.domaine;
  if(domain&&!(domain in this.versions)){this.versions={...this.versions,[domain]:null};
   this.hass?.callWS<{version?:string}>({type:'manifest/get',integration:domain}).then(m=>{this.versions={...this.versions,[domain]:m?.version??null};}).catch(()=>{});}
  const version=domain?this.versions[domain]:null;
  // French spaces: a « : » never starts a line.
  const fr=(t:string)=>t.replace(/ ([?!:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0');
  // Fixed texts of extensions-info.ts, never data: their <b> may be drawn as such.
  const para=(t:string)=>html`<p class="ext-p">${unsafeHTML(fr(t))}</p>`;
  const box=(title:string,paras:string[])=>html`<section class="nk-lsec"><div class="nk-lsec-h"><h2>${title}</h2></div><div class="nk-list ext-box">${paras.map(para)}</div></section>`;
  const repo=info?.depot?`https://github.com/${info.depot}`:e.lien;
  const install=info?.hacs&&info.depot?html`<a class="ext-btn main" href=${hacsLink(info.depot)} target="_blank" rel="noreferrer">Installer avec HACS</a>`:nothing;
  const links=[
   ...(domain?[html`<button type="button" class="ext-btn main" @click=${()=>this.openHa('/config/integrations/integration/'+domain)}>Ouvrir dans Home Assistant</button>`]:[]),
   ...(repo?[html`<a class="ext-btn" href=${repo} target="_blank" rel="noreferrer">Le projet sur GitHub</a>`]:[]),
   ...(repo?[html`<a class="ext-btn" href=${repo+'/issues'} target="_blank" rel="noreferrer">Signaler un problème</a>`]:[])];
  return html`${this.head(e.nom,{back:['extensions','Extensions'],lead:info?(info.auteur?`${info.resume} Par ${info.auteur}.`:info.resume):e.usage})}
   ${e.installee&&e.interrupteur===false?nothing:listSection('',[e.installee?listRow({label:'Utiliser dans Énergie',control:true,sub:on?undefined:'Énergie l’ignore, sans rien désinstaller.',value:toggle('Utiliser dans Énergie',on,x=>this.setUsed(e,x))})
    :listRow({label:'Pas installée dans Home Assistant',sub:info?.installer?fr(info.installer):(info?.hacs?'Elle s’installe par HACS. Énergie la trouve ensuite seule, sans réglage.':undefined),value:install})])}
   ${e.installee&&on&&e.probleme?listSection('À régler',[listRow({label:html`<b>${e.probleme.titre}</b>`,sub:e.probleme.texte,level:'todo'})]):nothing}
   ${e.installee&&on&&(e.lieux?.length??0)>1?listSection('Le lieu',[listRow({label:'La maison est',control:true,
     sub:this.val<string|null>('weather_place')?'Choisi par vous.':'Pris en attendant votre choix : le premier lieu de Hestia Weather.',
     value:html`<select aria-label="Lieu de Hestia Weather" @change=${(ev:Event)=>this.set('weather_place',(ev.target as HTMLSelectElement).value)}>
      ${e.lieux!.map(p=>html`<option value=${p.id} ?selected=${e.lieu===p.id}>${p.nom}</option>`)}</select>`})],
     {help:'Le froid de chaque jour vient de ce lieu de Hestia Weather. Choisissez celui de la maison chauffée.'}):nothing}
   ${info?box('L’extension',info.extension):nothing}
   ${e.installee?listSection('Chez vous',[listRow({label:version?`Installée, version ${version}`:'Installée',
     sub:!on?'Coupée dans Énergie.':[e.note,e.ou.length&&e.trouve?`Sert à : ${e.ou.join(', ')}.`:e.trouve||e.note?'':'Installée, mais Énergie n’y trouve encore rien à lire.'].filter(Boolean).join(' '),
     value:on&&e.trouve?html`<span class="ext-ok">✓ lue</span>`:undefined})]):nothing}
   ${info?box(e.installee?'Pourquoi Énergie s’en sert':'Pourquoi l’installer pour Énergie',info.pourquoi):nothing}
   ${info?listSection('Ce qu’Énergie lit',info.lit.map(([t,x])=>listRow({label:html`<b>${t}</b>`,sub:fr(x)}))):nothing}
   ${info?listSection('Ce qu’Énergie ne fait jamais',[listRow({label:html`<b>${info.jamais[0]}</b>`,sub:fr(info.jamais[1])}),
     ...(info.astuce?[listRow({label:html`<b>Astuce</b>`,sub:fr(info.astuce)})]:[])]):nothing}
   ${listSection('Sans elle',[listRow({label:fr(e.sans)})])}
   ${links.length?html`<section class="nk-lsec"><div class="nk-lsec-h"><h2>Liens</h2></div><div class="nk-list"><div class="ext-links">${links}</div></div></section>`:nothing}`;
 }

 /* ── Bilan (H9) ── */
 private reviewPage(h:Hub){
  const ms=this.months,m=h.mois,last=h.mois_an_dernier,month=MONTHS[new Date().getMonth()];
  // The electricity's month from the bill's day (issue 49): « depuis le 12 décembre », « d'ici le 11 janvier ».
  const D=h.jour_facture??1,from=m?.debut?new Date(m.debut):null,to=m?.debut?new Date(from!.getFullYear(),from!.getMonth()+1,D-1):null;
  const since=D>1&&from?`depuis le ${dayOf(from)}`:`depuis le 1er ${month}`,until=D>1&&to?`prévus d’ici le ${dayOf(to)}`:`prévus pour ${month}`;
  // The month so far and the latest reports (on the overview until 20 Nov. 2026, which became technical).
  const lastYear=last?.euros!=null?(D>1?`${eur(last.euros)} un an plus tôt`:`${eur(last.euros)} en ${month} ${new Date().getFullYear()-1}`):null;
  const now=h.vide?nothing:html`<div class="stats">
    <div class="stat"><b>${eur(m?.euros)}</b><span>${since}</span></div>
    <div class="stat"><b>${h.projection!=null?'≈ '+eur(h.projection):'—'}</b><span>${until}</span>${lastYear?html`<small>${lastYear}</small>`:nothing}</div>
    ${h.soleil?html`<div class="stat"><b>${m?.soleil_couvre!=null?m.soleil_couvre+' %':'—'}</b><span>du courant vient du soleil</span></div>`
     :html`<div class="stat"><b>${eur(h.douze_mois?.euros)}</b><span>sur les 12 derniers mois</span></div>`}</div>
   ${h.bilans.length?listSection('Les derniers bilans',h.bilans.map(r=>listRow({label:this.reviewName(r),value:html`<span class="money">${eur(r.euros)}</span>`,sub:r.texte})),
     {more:h.notifie?undefined:html`<button class="linkbtn" @click=${()=>this.go('reglages')}>Les recevoir chaque matin</button>`}):nothing}`;
  if(!ms||!ms.length)return html`${this.head('Bilan',{lead:'Calcul des 12 derniers mois…'})}${now}`;
  const known=ms.filter(p=>p.euros!=null),total=known.reduce((a,p)=>a+(p.euros??0),0),max=Math.max(1,...known.map(p=>p.euros??0));
  const resale=ms.reduce((a,p)=>a+(p.revendu_euros??0),0),label=(p:Period)=>{const d=new Date(p.debut);
   return D>1?`Du ${dayOf(d)} au ${dayOf(new Date(d.getFullYear(),d.getMonth()+1,D-1))} ${new Date(d.getFullYear(),d.getMonth()+1,D-1).getFullYear()}`:`${cap(MONTHS[d.getMonth()])} ${d.getFullYear()}`;};
  const first=label(ms[0]).toLowerCase(),final=label(ms[ms.length-1]).toLowerCase();
  const water=h.eau,g=h.gaz,sun=h.douze_mois?.soleil_couvre;
  const hc=h.cout_chauffage?.mois;
  // With Hestia Chauffage 1.1 or later, its own cost of the heating, shown as it is (one cost, Frank on 26 Nov. 2026).
  const heatRows=hc?[listRow({label:`Depuis le 1er ${month}`,value:eur(hc.chauffage_eur),sub:cap([hc.electrique_kwh?`Radiateurs ${hc.electrique_eur!=null?eur(hc.electrique_eur):kwh(hc.electrique_kwh)}`:'',
    hc.granules_kg?`poêle ${hc.granules_eur!=null?eur(hc.granules_eur):num(hc.granules_kg)+' kg'}`:''].filter(Boolean).join(', ')+'. Compté par Hestia Chauffage.')})]
   :[];
  return html`${this.head('Bilan',{lead:'Ce mois-ci et les 12 derniers mois, abonnement compris',help:'Calculés avec les chiffres d’Enedis, qui font foi, et le prix de chaque jour. Un jour sans prix connu n’est jamais compté gratuit.'})}
   ${now}
   ${listSection('',[listRow({label:html`<span class="big">${num(total,0)} €</span>`,sub:`De ${first} à ${final}.${h.soleil&&sun!=null?` Le soleil a fourni ${sun} % de la maison.`:''}${known.length<ms.length?` ${ms.length-known.length} mois sans prix connu.`:''}`,
    value:h.soleil&&resale>0?this.pill('benefit',`${num(resale,0)} € de revente`):undefined})])}
   ${this.labelSection(h)}
   ${this.houseSection(h)}
   ${listSection('Mois par mois',ms.slice().reverse().map(p=>listRow({label:label(p),sub:h.soleil&&p.soleil_couvre!=null?`Le soleil a couvert ${p.soleil_couvre} %`:undefined,
    value:p.euros==null?'—':html`<span class="mbar"><i style=${`width:${Math.round(p.euros/max*100)}%`}></i></span><span class="money">${num(p.euros,0)} €</span>`})))}
   ${heatRows.length?listSection('Le chauffage',heatRows,{help:'Compté par Hestia Chauffage, d’après le froid de chaque jour. Sans elle, cette partie n’apparaît pas : Énergie compte l’énergie, pas ce à quoi elle a servi.'}):nothing}
   ${water?listSection('L’eau',[listRow({label:`Depuis le 1er ${month}`,value:eur(water.mois_euros),sub:`${num(water.mois_l)} litres.`})]):nothing}
   ${g?listSection('Le gaz',[listRow({label:`Depuis le 1er ${month}`,value:eur(g.mois.euros),
     sub:`${num(g.mois.q,g.unite==='m³'?1:0)} ${g.unite}${g.mois.abonnement_euros!=null?', abonnement compris':''}.${g.mois.fin_de_mois!=null?` Prévu pour ${month} : environ ${eur(g.mois.fin_de_mois)}.`:''}`}),
     ...g.douze_mois.map(p=>{const d=new Date(p.mois+'T12:00');return listRow({label:`${cap(MONTHS[d.getMonth()])} ${d.getFullYear()}`,value:eur(p.euros),sub:`${num(p.q,0)} ${g.unite}`});}),
     ...(g.douze_mois_euros!=null?[listRow({label:'Sur les 12 derniers mois',value:html`<b>${eur(g.douze_mois_euros)}</b>`})]:[])],
    {help:g.prix==null?'Sans prix dans la page Énergie ni dans Réglages, les quantités seulement : jamais comptées gratuites.':'Chauffage, cuisine et eau chaude ensemble. Les mois passés sont comptés au prix d’aujourd’hui.'}):nothing}`;
 }

 /** « L’étiquette de votre maison » on Bilan (1.1.0b1, maquette validée le 3 déc. 2026): the year on the DPE’s scale,
     its letter without the devices the DPE leaves out, the whole home beside it, the period’s usual letters and the real DPE. */
 private labelSection(h:Hub){
  const e=h.etiquette;
  if(!e)return nothing;
  const help='Votre consommation réelle des 12 derniers mois, posée sur l’échelle du DPE : l’électricité achetée ×1,9, le gaz et les granulés ×1, divisés par la surface chauffée de Ma maison. Le DPE se calcule sur un usage type : ce n’est pas un DPE. Les repères d’époque sont indicatifs.';
  if(!e.pret||!e.lettre||e.kwh_m2==null){
   const m=e.manque;
   return listSection('L’étiquette de votre maison',[listRow({label:html`<b>${m?.titre??'Pas encore d’étiquette'}</b>`,sub:m?.texte,
    ...(m?.id==='surface'?{go:()=>this.openHome()}:{})})],{help});
  }
  const era=e.epoque?.lettres??[];
  const scale=html`<div class="lbl" role="img" aria-label=${`Étiquette ${e.lettre}, ${e.kwh_m2} kWh par m² et par an`}>${SCALE.map(([l,max,c],i)=>{
   const lo=i?(SCALE[i-1][1] as number)+1:0,lim=max==null?`> ${SCALE[i-1][1]}`:`${lo}–${max}`,on=l===e.lettre;
   return html`<div class=${'st'+(on?' on':'')}><span class="lim">${lim}</span><div class="ar"><div class="bar" style=${`background:${c};width:${34+i*9}%`}><span>${l}</span>${on?html`<small>${e.kwh_m2} kWh/m²</small>`:nothing}</div>
    ${era.includes(l)?html`<span class="era">repère de l’époque</span>`:nothing}</div></div>`;})}</div>`;
  const parts=e.parts??[],total=parts.reduce((a,p)=>a+p.ep,0)+(e.appareils_ep??0)||1;
  const tint:Record<string,string>={electricite:'#0a7bc2',gaz:'#e07b39',granules:'#c98a3c'};
  const split=html`<div class="lsplit">${parts.map(p=>html`<i style=${`width:${p.ep/total*100}%;background:${tint[p.id]??'#888'}`}></i>`)}${e.appareils_ep?html`<i style=${`width:${e.appareils_ep/total*100}%;background:#9aa3ad`}></i>`:nothing}</div>`;
  const next=e.suivante?`, à ${e.suivante.ecart} kWh/m² du ${e.suivante.lettre}`:'';
  return listSection('L’étiquette de votre maison',[
   html`${scale}`,
   listRow({label:html`<b>En ${e.lettre}${next}</b>`,value:html`<b>${num(e.kwh_m2)} kWh/m²</b>`,sub:[e.epoque?.texte,e.dpe?`Votre DPE officiel : ${e.dpe}.`:''].filter(Boolean).join(' ')||undefined}),
   listRow({label:'Ce qui est compté',value:`${num(e.compte_kwh??0)} kWh`,sub:`Sur 12 mois, pour ${num(e.surface??0)} m² : ${parts.map(p=>`${p.nom.toLowerCase()} ${num(p.kwh)} kWh`).join(', ')}. Sans la cuisine, le linge et les écrans mesurés, que le DPE ne compte pas.`}),
   html`${split}`,
   ...(e.maison&&e.appareils_kwh?[listRow({label:'Toute la maison',value:html`<b>${num(e.maison.kwh_m2)} kWh/m² · ${e.maison.lettre}</b>`,sub:`Avec les ${num(e.appareils_kwh)} kWh des appareils mesurés.`})]:[]),
  ],{help});
 }
 /** « Votre maison » on Bilan (1.1.0b1): the twelve months per person and per m², from « Ma maison », and the water
     heater's share when it is measured. Nothing said there: one row to the sheet, on the hub. */
 private houseSection(h:Hub){
  const m=h.maison,c=m?.chiffres,rows:TemplateResult[]=[];
  const euros=(v:number|null)=>v==null?'':`, ${eur(v)}`;
  if(c?.par_personne)rows.push(listRow({label:'Par personne',value:html`<b>${num(c.par_personne.kwh)} kWh</b>`,
   sub:`Sur les 12 derniers mois${euros(c.par_personne.euros)}, pour ${c.par_personne.habitants} habitant${c.par_personne.habitants>1?'s':''}.`}));
  if(c?.par_m2)rows.push(listRow({label:'Par m² chauffé',value:html`<b>${num(c.par_m2.kwh,1)} kWh</b>`,
   sub:`Sur les 12 derniers mois${c.par_m2.euros!=null?`, ${num(c.par_m2.euros,2)} €`:''}, pour ${num(c.par_m2.surface)} m².`}));
  if(c?.eau_chaude)rows.push(listRow({label:'L’eau chaude',value:html`<b>${c.eau_chaude.part} %</b>`,sub:`Le chauffe-eau a pris ${num(c.eau_chaude.kwh)} kWh sur 12 mois.`}));
  if(!c?.par_personne||!c?.par_m2)rows.push(listRow({label:m?.dite?'Compléter Ma maison':'Décrire ma maison',
   sub:'Le nombre d’habitants et la surface chauffée, dits une fois pour toutes les briques Hestia.',go:()=>this.openHome()}));
  return listSection('Votre maison',rows,{help:'D’après Ma maison, sur le panneau Hestia. Énergie compte l’électricité de la maison, quel que soit son usage.'});
 }
 private openHome(){history.pushState(null,'',(this.route?.prefix??'/hestia/energie').replace(/\/[^/]*$/,'')+'/maison');window.dispatchEvent(new CustomEvent('location-changed'));window.scrollTo(0,0);}

 /* ── À propos (H10) ── */
 private aboutPage(h:Hub){
  const entities=Object.keys(this.hass?.states??{}).filter(e=>/^(binary_)?sensor\.hestia_energy_/.test(e)).sort();
  const td=h.tarifs?new Date(h.tarifs+'T12:00'):null,tariffs=td?`${td.getDate()===1?'1er':td.getDate()} ${MONTHS[td.getMonth()]} ${td.getFullYear()}`:'—';
  return html`${aboutPage({name:'Hestia Énergie',versions:[['Hestia Énergie',VERSION],['Socle commun',SOCLE.join('.')],['Tarifs embarqués',html`${tariffs}<br><small class="nk-def">Données ouvertes de la CRE.</small>`]],
    repository:REPO,card:'Tableau de bord → Ajouter une carte → Hestia Énergie'})}
   ${entities.length?listSection('',[moreRow('Entités publiées',String(entities.length),entities.map(e=>{const st=this.hass!.states[e],u=st.attributes.unit_of_measurement;
    return listRow({label:html`<span class="eid">${e}</span>`,value:`${st.state}${u&&!['unknown','unavailable'].includes(st.state)?' '+u:''}`});}))]):nothing}`;
 }
}
