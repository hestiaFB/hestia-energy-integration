// Home Assistant frontend#53890: wait for the final custom element registry.
while (!customElements.get('home-assistant')) {
  await customElements.whenDefined('home-assistant');
}
"use strict";(()=>{var Te=globalThis,We=Te.ShadowRoot&&(Te.ShadyCSS===void 0||Te.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Ke=Symbol(),$n=new WeakMap,we=class{constructor(s,e,n){if(this._$cssResult$=!0,n!==Ke)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=e}get styleSheet(){let s=this.o,e=this.t;if(We&&s===void 0){let n=e!==void 0&&e.length===1;n&&(s=$n.get(e)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),n&&$n.set(e,s))}return s}toString(){return this.cssText}},be=i=>new we(typeof i=="string"?i:i+"",void 0,Ke),Ge=(i,...s)=>{let e=i.length===1?i[0]:s.reduce((n,t,a)=>n+(o=>{if(o._$cssResult$===!0)return o.cssText;if(typeof o=="number")return o;throw Error("Value passed to 'css' function must be a 'css' function result: "+o+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(t)+i[a+1],i[0]);return new we(e,i,Ke)},_n=(i,s)=>{if(We)i.adoptedStyleSheets=s.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of s){let n=document.createElement("style"),t=Te.litNonce;t!==void 0&&n.setAttribute("nonce",t),n.textContent=e.cssText,i.appendChild(n)}},Ye=We?i=>i:i=>i instanceof CSSStyleSheet?(s=>{let e="";for(let n of s.cssRules)e+=n.cssText;return be(e)})(i):i;var{is:ct,defineProperty:pt,getOwnPropertyDescriptor:dt,getOwnPropertyNames:ht,getOwnPropertySymbols:mt,getPrototypeOf:gt}=Object,De=globalThis,kn=De.trustedTypes,ft=kn?kn.emptyScript:"",wt=De.reactiveElementPolyfillSupport,ve=(i,s)=>i,Je={toAttribute(i,s){switch(s){case Boolean:i=i?ft:null;break;case Object:case Array:i=i==null?i:JSON.stringify(i)}return i},fromAttribute(i,s){let e=i;switch(s){case Boolean:e=i!==null;break;case Number:e=i===null?null:Number(i);break;case Object:case Array:try{e=JSON.parse(i)}catch{e=null}}return e}},jn=(i,s)=>!ct(i,s),yn={attribute:!0,type:String,converter:Je,reflect:!1,useDefault:!1,hasChanged:jn};Symbol.metadata??=Symbol("metadata"),De.litPropertyMetadata??=new WeakMap;var Y=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,e=yn){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(s,e),!e.noAccessor){let n=Symbol(),t=this.getPropertyDescriptor(s,n,e);t!==void 0&&pt(this.prototype,s,t)}}static getPropertyDescriptor(s,e,n){let{get:t,set:a}=dt(this.prototype,s)??{get(){return this[e]},set(o){this[e]=o}};return{get:t,set(o){let l=t?.call(this);a?.call(this,o),this.requestUpdate(s,l,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??yn}static _$Ei(){if(this.hasOwnProperty(ve("elementProperties")))return;let s=gt(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(ve("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ve("properties"))){let e=this.properties,n=[...ht(e),...mt(e)];for(let t of n)this.createProperty(t,e[t])}let s=this[Symbol.metadata];if(s!==null){let e=litPropertyMetadata.get(s);if(e!==void 0)for(let[n,t]of e)this.elementProperties.set(n,t)}this._$Eh=new Map;for(let[e,n]of this.elementProperties){let t=this._$Eu(e,n);t!==void 0&&this._$Eh.set(t,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let e=[];if(Array.isArray(s)){let n=new Set(s.flat(1/0).reverse());for(let t of n)e.unshift(Ye(t))}else s!==void 0&&e.push(Ye(s));return e}static _$Eu(s,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,e=this.constructor.elementProperties;for(let n of e.keys())this.hasOwnProperty(n)&&(s.set(n,this[n]),delete this[n]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return _n(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,e,n){this._$AK(s,n)}_$ET(s,e){let n=this.constructor.elementProperties.get(s),t=this.constructor._$Eu(s,n);if(t!==void 0&&n.reflect===!0){let a=(n.converter?.toAttribute!==void 0?n.converter:Je).toAttribute(e,n.type);this._$Em=s,a==null?this.removeAttribute(t):this.setAttribute(t,a),this._$Em=null}}_$AK(s,e){let n=this.constructor,t=n._$Eh.get(s);if(t!==void 0&&this._$Em!==t){let a=n.getPropertyOptions(t),o=typeof a.converter=="function"?{fromAttribute:a.converter}:a.converter?.fromAttribute!==void 0?a.converter:Je;this._$Em=t;let l=o.fromAttribute(e,a.type);this[t]=l??this._$Ej?.get(t)??l,this._$Em=null}}requestUpdate(s,e,n,t=!1,a){if(s!==void 0){let o=this.constructor;if(t===!1&&(a=this[s]),n??=o.getPropertyOptions(s),!((n.hasChanged??jn)(a,e)||n.useDefault&&n.reflect&&a===this._$Ej?.get(s)&&!this.hasAttribute(o._$Eu(s,n))))return;this.C(s,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,e,{useDefault:n,reflect:t,wrapped:a},o){n&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,o??e??this[s]),a!==!0||o!==void 0)||(this._$AL.has(s)||(this.hasUpdated||n||(e=void 0),this._$AL.set(s,e)),t===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[t,a]of this._$Ep)this[t]=a;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[t,a]of n){let{wrapped:o}=a,l=this[t];o!==!0||this._$AL.has(t)||l===void 0||this.C(t,void 0,a,l)}}let s=!1,e=this._$AL;try{s=this.shouldUpdate(e),s?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw s=!1,this._$EM(),n}s&&this._$AE(e)}willUpdate(s){}_$AE(s){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(s){}firstUpdated(s){}};Y.elementStyles=[],Y.shadowRootOptions={mode:"open"},Y[ve("elementProperties")]=new Map,Y[ve("finalized")]=new Map,wt?.({ReactiveElement:Y}),(De.reactiveElementVersions??=[]).push("2.1.2");var sn=globalThis,Mn=i=>i,Ve=sn.trustedTypes,Cn=Ve?Ve.createPolicy("lit-html",{createHTML:i=>i}):void 0,Ln="$lit$",ee=`lit$${Math.random().toFixed(9).slice(2)}$`,Hn="?"+ee,bt=`<${Hn}>`,re=document,$e=()=>re.createComment(""),_e=i=>i===null||typeof i!="object"&&typeof i!="function",rn=Array.isArray,vt=i=>rn(i)||typeof i?.[Symbol.iterator]=="function",Xe=`[ 	
\f\r]`,xe=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,An=/-->/g,Sn=/>/g,te=RegExp(`>|${Xe}(?:([^\\s"'>=/]+)(${Xe}*=${Xe}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),zn=/'/g,qn=/"/g,Pn=/^(?:script|style|textarea|title)$/i,an=i=>(s,...e)=>({_$litType$:i,strings:s,values:e}),r=an(1),P=an(2),Ot=an(3),J=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),En=new WeakMap,se=re.createTreeWalker(re,129);function Rn(i,s){if(!rn(i)||!i.hasOwnProperty("raw"))throw Error("invalid template strings array");return Cn!==void 0?Cn.createHTML(s):s}var xt=(i,s)=>{let e=i.length-1,n=[],t,a=s===2?"<svg>":s===3?"<math>":"",o=xe;for(let l=0;l<e;l++){let u=i[l],p,f,m=-1,h=0;for(;h<u.length&&(o.lastIndex=h,f=o.exec(u),f!==null);)h=o.lastIndex,o===xe?f[1]==="!--"?o=An:f[1]!==void 0?o=Sn:f[2]!==void 0?(Pn.test(f[2])&&(t=RegExp("</"+f[2],"g")),o=te):f[3]!==void 0&&(o=te):o===te?f[0]===">"?(o=t??xe,m=-1):f[1]===void 0?m=-2:(m=o.lastIndex-f[2].length,p=f[1],o=f[3]===void 0?te:f[3]==='"'?qn:zn):o===qn||o===zn?o=te:o===An||o===Sn?o=xe:(o=te,t=void 0);let d=o===te&&i[l+1].startsWith("/>")?" ":"";a+=o===xe?u+bt:m>=0?(n.push(p),u.slice(0,m)+Ln+u.slice(m)+ee+d):u+ee+(m===-2?l:d)}return[Rn(i,a+(i[e]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),n]},ke=class i{constructor({strings:s,_$litType$:e},n){let t;this.parts=[];let a=0,o=0,l=s.length-1,u=this.parts,[p,f]=xt(s,e);if(this.el=i.createElement(p,n),se.currentNode=this.el.content,e===2||e===3){let m=this.el.content.firstChild;m.replaceWith(...m.childNodes)}for(;(t=se.nextNode())!==null&&u.length<l;){if(t.nodeType===1){if(t.hasAttributes())for(let m of t.getAttributeNames())if(m.endsWith(Ln)){let h=f[o++],d=t.getAttribute(m).split(ee),g=/([.?@])?(.*)/.exec(h);u.push({type:1,index:a,name:g[2],strings:d,ctor:g[1]==="."?Ze:g[1]==="?"?en:g[1]==="@"?nn:de}),t.removeAttribute(m)}else m.startsWith(ee)&&(u.push({type:6,index:a}),t.removeAttribute(m));if(Pn.test(t.tagName)){let m=t.textContent.split(ee),h=m.length-1;if(h>0){t.textContent=Ve?Ve.emptyScript:"";for(let d=0;d<h;d++)t.append(m[d],$e()),se.nextNode(),u.push({type:2,index:++a});t.append(m[h],$e())}}}else if(t.nodeType===8)if(t.data===Hn)u.push({type:2,index:a});else{let m=-1;for(;(m=t.data.indexOf(ee,m+1))!==-1;)u.push({type:7,index:a}),m+=ee.length-1}a++}}static createElement(s,e){let n=re.createElement("template");return n.innerHTML=s,n}};function pe(i,s,e=i,n){if(s===J)return s;let t=n!==void 0?e._$Co?.[n]:e._$Cl,a=_e(s)?void 0:s._$litDirective$;return t?.constructor!==a&&(t?._$AO?.(!1),a===void 0?t=void 0:(t=new a(i),t._$AT(i,e,n)),n!==void 0?(e._$Co??=[])[n]=t:e._$Cl=t),t!==void 0&&(s=pe(i,t._$AS(i,s.values),t,n)),s}var Qe=class{constructor(s,e){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:e},parts:n}=this._$AD,t=(s?.creationScope??re).importNode(e,!0);se.currentNode=t;let a=se.nextNode(),o=0,l=0,u=n[0];for(;u!==void 0;){if(o===u.index){let p;u.type===2?p=new ye(a,a.nextSibling,this,s):u.type===1?p=new u.ctor(a,u.name,u.strings,this,s):u.type===6&&(p=new tn(a,this,s)),this._$AV.push(p),u=n[++l]}o!==u?.index&&(a=se.nextNode(),o++)}return se.currentNode=re,t}p(s){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(s,n,e),e+=n.strings.length-2):n._$AI(s[e])),e++}},ye=class i{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,e,n,t){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=s,this._$AB=e,this._$AM=n,this.options=t,this._$Cv=t?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,e=this._$AM;return e!==void 0&&s?.nodeType===11&&(s=e.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,e=this){s=pe(this,s,e),_e(s)?s===c||s==null||s===""?(this._$AH!==c&&this._$AR(),this._$AH=c):s!==this._$AH&&s!==J&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):vt(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==c&&_e(this._$AH)?this._$AA.nextSibling.data=s:this.T(re.createTextNode(s)),this._$AH=s}$(s){let{values:e,_$litType$:n}=s,t=typeof n=="number"?this._$AC(s):(n.el===void 0&&(n.el=ke.createElement(Rn(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===t)this._$AH.p(e);else{let a=new Qe(t,this),o=a.u(this.options);a.p(e),this.T(o),this._$AH=a}}_$AC(s){let e=En.get(s.strings);return e===void 0&&En.set(s.strings,e=new ke(s)),e}k(s){rn(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,t=0;for(let a of s)t===e.length?e.push(n=new i(this.O($e()),this.O($e()),this,this.options)):n=e[t],n._$AI(a),t++;t<e.length&&(this._$AR(n&&n._$AB.nextSibling,t),e.length=t)}_$AR(s=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);s!==this._$AB;){let n=Mn(s).nextSibling;Mn(s).remove(),s=n}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},de=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,e,n,t,a){this.type=1,this._$AH=c,this._$AN=void 0,this.element=s,this.name=e,this._$AM=t,this.options=a,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=c}_$AI(s,e=this,n,t){let a=this.strings,o=!1;if(a===void 0)s=pe(this,s,e,0),o=!_e(s)||s!==this._$AH&&s!==J,o&&(this._$AH=s);else{let l=s,u,p;for(s=a[0],u=0;u<a.length-1;u++)p=pe(this,l[n+u],e,u),p===J&&(p=this._$AH[u]),o||=!_e(p)||p!==this._$AH[u],p===c?s=c:s!==c&&(s+=(p??"")+a[u+1]),this._$AH[u]=p}o&&!t&&this.j(s)}j(s){s===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},Ze=class extends de{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===c?void 0:s}},en=class extends de{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==c)}},nn=class extends de{constructor(s,e,n,t,a){super(s,e,n,t,a),this.type=5}_$AI(s,e=this){if((s=pe(this,s,e,0)??c)===J)return;let n=this._$AH,t=s===c&&n!==c||s.capture!==n.capture||s.once!==n.once||s.passive!==n.passive,a=s!==c&&(n===c||t);t&&this.element.removeEventListener(this.name,this,n),a&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},tn=class{constructor(s,e,n){this.element=s,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(s){pe(this,s)}};var $t=sn.litHtmlPolyfillSupport;$t?.(ke,ye),(sn.litHtmlVersions??=[]).push("3.3.3");var Tn=(i,s,e)=>{let n=e?.renderBefore??s,t=n._$litPart$;if(t===void 0){let a=e?.renderBefore??null;n._$litPart$=t=new ye(s.insertBefore($e(),a),a,void 0,e??{})}return t._$AI(i),t};var on=globalThis,G=class extends Y{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=Tn(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return J}};G._$litElement$=!0,G.finalized=!0,on.litElementHydrateSupport?.({LitElement:G});var _t=on.litElementPolyfillSupport;_t?.({LitElement:G});(on.litElementVersions??=[]).push("4.2.2");var Wn={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Dn=i=>(...s)=>({_$litDirective$:i,values:s}),Be=class{constructor(s){}get _$AU(){return this._$AM._$AU}_$AT(s,e,n){this._$Ct=s,this._$AM=e,this._$Ci=n}_$AS(s,e){return this.update(s,e)}update(s,e){return this.render(...e)}};var je=class extends Be{constructor(s){if(super(s),this.it=c,s.type!==Wn.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(s){if(s===c||s==null)return this._t=void 0,this.it=s;if(s===J)return s;if(typeof s!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(s===this.it)return this._t;this.it=s;let e=[s];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}};je.directiveName="unsafeHTML",je.resultType=1;var Vn=Dn(je);var Bn=`/* CHARTE COMMUNE HESTIA \u2014 jetons et pi\xE8ces partag\xE9s par toutes les cartes Hestia.
   Valeurs reprises de la carte Hestia Weather (card/src/ui/charter.ts), qui fait r\xE9f\xE9rence.
   Modifier ICI, puis recopier avec charte/copier.sh dans chaque carte : jamais directement dans une brique. */
:host {
  /* Couleurs du th\xE8me Home Assistant, avec replis. */
  --nw-fg: var(--primary-text-color, #212121);
  --nw-fg2: var(--secondary-text-color, #727272);
  --nw-bg: var(--ha-card-background, var(--card-background-color, #fff));
  --nw-accent: var(--primary-color, #03a9f4);
  /* Contours et arrondis : un seul arrondi pour toutes les bo\xEEtes, un pour les pastilles. */
  --nw-line: color-mix(in srgb, var(--nw-fg) 13%, transparent);
  --nw-line-soft: color-mix(in srgb, var(--nw-fg) 8%, transparent);
  --nw-radius-card: var(--ha-card-border-radius, 12px);
  --nw-radius: 14px;
  --nw-radius-pill: 999px;
  --nw-glass-strong: color-mix(in srgb, var(--nw-bg) 84%, transparent);
  --nw-blur: blur(6px) saturate(1.2);
  /* Verre d\xE9poli pos\xE9 sur le fond color\xE9 (frise de Weather, \xE9chelle de Confort) : plus clair, plus flou. */
  --nw-glass-clear: color-mix(in srgb, var(--nw-bg) 45%, transparent);
  --nw-frost: blur(14px) saturate(1.6);
  --nw-frame-line: color-mix(in srgb, var(--nw-fg) 16%, transparent);
  --nw-pad-panel: 18px 20px;
  /* Sept tailles de texte, rien d'autre (\xE9chelle C, 3 novembre) : \xE9tiquette 11 \xB7 secondaire 12 \xB7 texte et titre de case 14 \xB7
     titre de carte et de section 17 \xB7 valeur de case 21 \xB7 conseil et valeur vedette 34 \xB7 temp\xE9rature 58. */
  --nw-fs-label: 11px; --nw-fs-small: 12px; --nw-fs-text: 14px; --nw-fs-title: 17px; --nw-fs-case: 21px; --nw-fs-value: 34px; --nw-fs-temp: 58px;
  --nw-label-spacing: .6px;
  /* Couleurs de sens, palette \xAB Aube \xBB (OKLCH, m\xEAme clart\xE9 et m\xEAme saturation). Un th\xE8me peut les remplacer. */
  --nw-rain: var(--hestia-rain-color, oklch(.8 .07 190));
  --nw-wind: var(--hestia-wind-color, oklch(.79 .075 280));
  --nw-heat: var(--hestia-heat-color, oklch(.83 .085 42));
  --nw-cold: var(--hestia-cold-color, oklch(.85 .05 220));
  --nw-calm: var(--hestia-calm-color, oklch(.83 .075 150));
  --nw-pressure: var(--hestia-pressure-color, oklch(.78 .07 315));
  --nw-level1: var(--hestia-level1-color, oklch(.88 .1 96));
  --nw-level2: var(--hestia-level2-color, oklch(.81 .105 64));
  --nw-level3: var(--hestia-level3-color, oklch(.74 .115 18));
  /* Couleurs d'\xE9tat, communes \xE0 toutes les cartes : elles disent s'il y a quelque chose \xE0 FAIRE, pas o\xF9 tombe une mesure.
     Bleu tout va bien \xB7 vert b\xE9n\xE9fice \xE0 saisir ou en cours \xB7 orange geste utile maintenant \xB7 rouge urgent \xB7
     ambre mesure hors de votre plage, sans geste demand\xE9 \xB7 gris (texte secondaire) \xE0 v\xE9rifier.
     La vigilance m\xE9t\xE9o garde sa propre \xE9chelle jaune / orange / rouge (--nw-level1 \xE0 3). */
  --nw-ok: var(--hestia-ok-color, var(--nw-cold));
  --nw-benefit: var(--hestia-benefit-color, var(--nw-calm));
  --nw-act: var(--hestia-act-color, var(--nw-level2));
  --nw-alert: var(--hestia-alert-color, var(--nw-level3));
  --nw-watch: var(--hestia-watch-color, oklch(.84 .13 86));
  /* Part de couleur dans un texte color\xE9 : 34 % reste lisible (contraste 4,5:1). */
  --nw-ink: 34%;
  --nw-ease: cubic-bezier(.2, .8, .2, 1);
  --nw-expand: .45s;
}
button { font:inherit; color:inherit; }
button:focus-visible { outline:2px solid var(--nw-accent); outline-offset:2px; }
.sr { position:absolute; width:1px; height:1px; overflow:hidden; clip-path:inset(50%); white-space:nowrap; }
/* \xC9tiquette en petites capitales, une seule taille partout (style Trait, 3 novembre). */
.nw-label { font-size:var(--nw-fs-label); line-height:14px; font-weight:650; letter-spacing:.08em; text-transform:uppercase; color:var(--nw-fg2); white-space:nowrap; }
/* Texte color\xE9 toujours lisible : la couleur de sens m\xE9lang\xE9e au texte. */
.nw-ink { font-size:var(--nw-fs-small); font-weight:600; color:color-mix(in oklab, var(--c) var(--nw-ink), var(--nw-fg)); }
/* Pastille de source : une seule r\xE8gle. */
.nw-badge { display:inline-flex; align-items:center; font-size:var(--nw-fs-small); line-height:18px; font-weight:500; white-space:nowrap; padding:3px 10px;
  border-radius:var(--nw-radius-pill); border:1px solid var(--nw-line); background:color-mix(in srgb, var(--nw-bg) 70%, transparent); color:var(--nw-fg);
  max-width:100%; overflow:hidden; text-overflow:ellipsis; box-sizing:border-box; }
/* Pastille d'info teint\xE9e. */
.nw-chip { display:inline-flex; align-items:center; gap:5px; padding:3px 10px; border-radius:var(--nw-radius-pill); font-size:var(--nw-fs-small); line-height:18px; font-weight:600;
  white-space:nowrap; border:1px solid transparent; background:color-mix(in oklab, var(--c) 24%, transparent); color:color-mix(in oklab, var(--c) var(--nw-ink), var(--nw-fg)); }
.nw-chips { display:flex; flex-wrap:wrap; gap:8px; }
/* ---------- Structure commune des cartes (style Trait, 3 novembre) : la m\xEAme dans Weather, Confort et les prochaines briques. ---------- */
/* La carte : Manrope, angles de 22 px ; la surface teint\xE9e des panneaux. */
ha-card { font-family:Manrope, var(--ha-font-family-body, Roboto), system-ui, sans-serif; line-height:1.5; border-radius:22px;
  --nw-surface:color-mix(in srgb, var(--nw-fg) 3.5%, var(--nw-bg)); }
/* Le titre de la carte (\xAB Synth\xE8se \xBB, le nom de la pi\xE8ce) et la grande temp\xE9rature fine. */
.nw-title { margin:0; font-size:var(--nw-fs-title); line-height:1.25; font-weight:700; letter-spacing:-.02em; }
/* La lecture (3 novembre) : la grande temp\xE9rature, son unit\xE9 en exposant hors du bloc des chiffres, le mini\u2013maxi align\xE9 \xE0 droite
   sur la fin des chiffres (apr\xE8s la virgule, avant \xAB \xB0C \xBB). La m\xEAme dans Weather et Confort (hestia-lecture.ts). */
.nw-reading { display:inline-grid; justify-items:end; padding-right:26px; }
.nw-reading .nw-temp { position:relative; }
.nw-reading .nw-temp sup { position:absolute; left:100%; top:.3em; margin-left:3px; font-size:var(--nw-fs-text); line-height:1; font-weight:500; letter-spacing:0; color:var(--nw-fg2); }
.nw-reading-tap { all:unset; cursor:pointer; border-radius:8px; }
.nw-reading-tap:focus-visible { outline:2px solid var(--nw-accent); outline-offset:2px; }
.nw-reading-more { margin-top:4px; font-size:var(--nw-fs-small); color:var(--nw-fg2); white-space:nowrap; }
.nw-range { margin-top:4px; font-size:var(--nw-fs-small); font-weight:500; color:var(--nw-fg2); font-variant-numeric:tabular-nums; white-space:nowrap; }
/* 58 px au plus, plus petite dans une carte \xE9troite (15 % de sa largeur) : le titre et son \xAB i \xBB gardent leur ligne. */
.nw-temp { font-size:min(var(--nw-fs-temp), 15cqi); font-weight:300; letter-spacing:-.05em; line-height:1; font-variant-numeric:tabular-nums; }
/* Le titre d'une section (\xAB Aujourd'hui \xBB, \xAB Maintenant \xBB) : en clair, son r\xE9sum\xE9 \xE0 c\xF4t\xE9, le chevron rond \xE0 droite s'il se replie. */
.nw-section-head { display:flex; align-items:center; gap:10px; min-width:0; }
.nw-section-head h2 { margin:0; font-size:var(--nw-fs-title); line-height:1.3; font-weight:700; letter-spacing:-.2px; }
.nw-section-head .nw-sum { flex:1; min-width:0; font-size:var(--nw-fs-text); color:var(--nw-fg2); }
/* Le panneau : une surface teint\xE9e, sans contour, arrondie dans l'arrondi de la carte. */
.nw-panel { min-width:0; box-sizing:border-box; padding:14px 16px; border:0; border-radius:16px; background:var(--nw-surface); }
/* Son en-t\xEAte : un pictogramme au trait, le titre et son \xAB i \xBB, un mot ou des onglets \xE0 droite. */
.nw-panel-head { display:flex; flex-wrap:wrap; align-items:center; gap:8px; min-width:0; }
.nw-panel-icon { display:grid; place-items:center; flex:none; color:var(--nw-fg2); }
.nw-panel-icon ha-icon { --mdc-icon-size:18px; display:flex; } .nw-panel-icon svg { width:18px; height:18px; }
.nw-panel-head h3 { display:flex; align-items:center; gap:8px; margin:0; min-width:0; font-size:var(--nw-fs-text); line-height:1.3; font-weight:650; letter-spacing:0; white-space:nowrap; }
.nw-panel-head h3 > span { overflow:hidden; text-overflow:ellipsis; }
.nw-panel-head .aside { margin-left:auto; font-size:var(--nw-fs-small); line-height:1.4; font-weight:500; color:var(--nw-fg2); }
.nw-panel-head .seg { margin-left:auto; }
/* La grande valeur fine et son unit\xE9 ; la phrase grise qui la suit. */
.nw-value { display:flex; align-items:baseline; gap:5px; }
.nw-value b { font-size:var(--nw-fs-value); font-weight:300; letter-spacing:-.04em; line-height:1.1; font-variant-numeric:tabular-nums; }
.nw-value > span, .nw-value b small { font-size:var(--nw-fs-text); line-height:1.1; font-weight:500; letter-spacing:0; color:var(--nw-fg2); }
/* Dans une grille de petites cases (.nw-cases), la valeur passe \xE0 21 demi-gras : la grande valeur fine reste \xE0 la case pleine largeur. */
.nw-cases .nw-value b { font-size:var(--nw-fs-case); font-weight:600; letter-spacing:-.015em; line-height:1.2; }
.nw-say { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
/* Les chiffres sous un panneau : leur nom en petits mots simples, jamais coup\xE9s, la valeur en gras. */
.nw-stats { display:grid; grid-template-columns:repeat(var(--n, 3), minmax(0,1fr)); gap:8px; margin-top:auto; padding-top:10px; border-top:1px solid color-mix(in srgb, var(--nw-fg) 6%, transparent); }
.nw-stats > * { display:flex; flex-direction:column; gap:2px; min-width:0; }
.nw-stats > * > :first-child { font-size:var(--nw-fs-label); line-height:1.35; font-weight:500; letter-spacing:0; text-transform:none; color:var(--nw-fg2); white-space:normal; }
.nw-stats b { font-size:var(--nw-fs-text); line-height:1.35; font-weight:650; font-variant-numeric:tabular-nums; }
/* L\xE9gende : toujours centr\xE9e sous son graphique. */
.nw-legend { display:flex; justify-content:center; flex-wrap:wrap; gap:6px 16px; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.nw-legend span { display:inline-flex; align-items:center; gap:6px; }
/* Une valeur pos\xE9e sur un graphique. */
.nw-pill { position:absolute; transform:translate(-50%, -130%); font-size:var(--nw-fs-small); font-weight:700; padding:2px 8px; border-radius:var(--nw-radius-pill);
  background:var(--nw-bg); border:1px solid var(--nw-line); box-shadow:0 2px 6px #0001; white-space:nowrap; }
/* Bouton \xAB i \xBB (3 novembre) : un petit disque gris, sans contour ; la lettre est dessin\xE9e ici, la m\xEAme dans toutes les cartes.
   Le bouton reste vide (son aria-label dit ce qu'il explique). */
.nw-info { display:inline-grid; place-items:center; width:18px; height:18px; min-height:0; margin:0; padding:0; flex:none; border-radius:50%; border:0;
  background:color-mix(in srgb, var(--nw-fg) 6%, transparent); color:var(--nw-fg2); cursor:pointer; font:700 var(--nw-fs-label)/1 Manrope, system-ui, sans-serif; }
.nw-info::before { content:'i'; }
.nw-info > * { display:none; }
.nw-info:hover { color:var(--nw-fg); background:color-mix(in srgb, var(--nw-fg) 10%, transparent); }
/* Section repliable : \xE9tiquette, r\xE9sum\xE9, chevron rond (vers le bas repli\xE9, vers le haut ouvert). */
.nw-fold-head { display:flex; align-items:center; gap:10px; width:100%; border:0; background:none; padding:0; cursor:pointer; text-align:left; }
.nw-fold-head .nw-sum { flex:1; min-width:0; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.nw-chevron { display:grid; place-items:center; width:30px; height:30px; flex:none; border-radius:50%; border:1px solid var(--nw-line); transition:transform var(--nw-expand) var(--nw-ease); }
.nw-fold-head[aria-expanded="true"] .nw-chevron { transform:rotate(180deg); }
/* Survol d'une section : pas de bandeau gris, c'est le chevron qui s'allume et le titre qui se renforce. */
.nw-fold-head:hover { background:none; }
.nw-chevron { transition:transform var(--nw-expand) var(--nw-ease), background .2s, border-color .2s; }
.nw-fold-head:hover .nw-chevron { background:color-mix(in srgb, var(--nw-fg) 8%, transparent); border-color:color-mix(in srgb, var(--nw-fg) 32%, transparent); }
.nw-fold-head:hover .nw-label { color:var(--nw-fg); }
@media (prefers-reduced-motion:reduce) { .nw-chevron { transition:none; } }
/* Cadre de verre d\xE9poli (le fil de Weather, le bandeau de Confort) : verre clair, liser\xE9 net, angles de 16 px, jamais d'ombre.
   Le r\xE9glage \xAB Effet de verre \xBB d\xE9coch\xE9 (:host([flat])) le rend opaque et sans flou. */
.nw-glass { background:var(--nw-glass-clear); backdrop-filter:var(--nw-frost); -webkit-backdrop-filter:var(--nw-frost);
  border:1px solid var(--nw-frame-line, color-mix(in srgb, var(--nw-fg) 16%, transparent)); border-radius:16px; box-shadow:none; }
/* Le m\xEAme cadre, plus opaque, quand il porte les chiffres cl\xE9s sur un ciel clair (\xAB En ce moment \xBB) : ils restent lisibles. */
.nw-glass.nw-glass-solid { background:color-mix(in srgb, var(--nw-bg) 68%, transparent); }
:host([flat]) { --nw-blur:none; --nw-frost:none; --nw-glass-clear:var(--nw-bg); --nw-glass-strong:var(--nw-bg); }

/* ---------- Le bandeau (5 novembre, carte \xAB Mon logement \xBB) : le geste du moment, le m\xEAme dans toutes les cartes. ----------
   Le cadre (.nw-band, pos\xE9 avec .nw-glass) prend la couleur de son \xE9tat par data-level ; dedans, une rang\xE9e (.nw-band-row) :
   la sc\xE8ne ou le pictogramme \xE0 gauche (.nw-band-pic), puis le texte (.nw-band-text) : au-dessus, la pi\xE8ce ou le moment
   (.nw-band-kicker) ; le geste en 34 (.nw-band-title), color\xE9 quand il y a un geste \xE0 faire ; pourquoi (.nw-band-line) ;
   une note grise (.nw-band-note : \xAB Puis refermez \xBB, la preuve). Plusieurs conseils : des barres en bas du cadre (.nw-band-bars). */
.nw-band { --c:var(--nw-ok); position:relative; box-sizing:border-box; min-width:0; padding:16px; }
.nw-band[data-level="benefit"] { --c:var(--nw-benefit); } .nw-band[data-level="action"] { --c:var(--nw-act); } .nw-band[data-level="urgent"] { --c:var(--nw-alert); }
.nw-band[data-level="neutral"] { --c:color-mix(in srgb, var(--nw-fg) 25%, transparent); }
.nw-band:has(.nw-band-bars) { padding-bottom:26px; }
.nw-band-row { display:flex; align-items:center; gap:16px; min-width:0; }
.nw-band-pic { display:grid; place-items:center; flex:none; order:-1; }
/* Sans sc\xE8ne (mesures en chargement, capteurs muets) : le pictogramme dans un carr\xE9 teint\xE9. */
.nw-band-pic.box { width:60px; height:72px; border-radius:10px; background:color-mix(in srgb, var(--c) 34%, transparent); color:var(--nw-fg); }
.nw-band-pic.box svg, .nw-band-pic.box ha-icon { width:34px; height:34px; --mdc-icon-size:34px; }
.nw-band-text { flex:1; min-width:0; }
.nw-band-text p { margin:0; }
.nw-band-kicker { display:flex; align-items:center; flex-wrap:wrap; gap:4px 8px; margin-bottom:4px; font-size:var(--nw-fs-label); line-height:14px; font-weight:650;
  letter-spacing:.08em; text-transform:uppercase; color:var(--nw-fg); }
.nw-band-kicker i { font-style:normal; font-weight:600; letter-spacing:0; text-transform:none; color:var(--nw-fg2); }
.nw-band-title { font-size:var(--nw-fs-value); font-weight:650; letter-spacing:-.03em; line-height:1.1; text-wrap:balance; }
/* Color\xE9 pour un geste seulement : un \xAB Rien \xE0 faire \xBB qui garde quelque chose \xAB \xE0 saisir \xBB ne s'\xE9crit jamais en vert (5 novembre). */
.nw-band:is([data-level="action"], [data-level="urgent"]) .nw-band-title { color:color-mix(in oklab, var(--c) 45%, var(--nw-fg)); }
.nw-band-line { margin-top:6px !important; font-size:var(--nw-fs-text); line-height:1.5; color:var(--nw-fg2); }
.nw-band-line b { color:var(--nw-fg); font-weight:650; }
.nw-band-note { display:flex; align-items:center; gap:6px; margin-top:6px !important; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.nw-band-note svg, .nw-band-note ha-icon { width:13px; height:13px; flex:none; --mdc-icon-size:13px; }
.nw-band-bars { position:absolute; left:16px; right:16px; bottom:6px; display:flex; gap:6px; }
.nw-band-bars button { flex:1; min-height:0; margin:0; padding:6px 0; border:0; background:none; cursor:pointer; }
.nw-band-bars span { display:block; height:3px; border-radius:2px; background:color-mix(in srgb, var(--nw-fg) 16%, transparent); }
.nw-band-bars button[aria-current="true"] span { background:color-mix(in oklab, var(--c) 70%, var(--nw-fg)); }

/* ---------- Le petit rond de valeur (3 novembre) : la valeur sur une piste (\xE9chelles) et la bulle affich\xE9e du fil. ---------- */
.nw-dot { position:absolute; z-index:3; width:8px; height:8px; margin-left:-4px; border-radius:50%; background:var(--nw-fg); box-shadow:0 0 0 1.5px var(--nw-bg); }
.nw-dot::after { content:''; position:absolute; inset:-2px; border-radius:50%; border:1.5px solid var(--nw-fg);
  animation:nw-ripple 2.4s var(--nw-ease) infinite; animation-play-state:var(--nw-motion, running); }
@keyframes nw-ripple { from { transform:scale(.6); opacity:.9; } to { transform:scale(2.2); opacity:0; } }

/* ---------- L'\xE9chelle fa\xE7on fil (3 novembre, maquettes/planche-echelles.html) : Ressenti de Weather, temp\xE9rature de Confort. ----------
   Une piste en relief d\xE9coup\xE9e en tron\xE7ons nomm\xE9s ; la valeur dans une bulle teint\xE9e de son tron\xE7on (--tone), un trait fin jusqu'\xE0 la piste,
   le petit rond sur la piste ; les rep\xE8res dessous (ligne basse) ou dessus (ligne haute) ; le min\u2013max en fin trait ; un rep\xE8re creux (dehors). */
.nw-scale { position:relative; height:84px; margin:0 6px; }
.nw-scale-lane { position:absolute; left:0; right:0; top:44px; height:18px; display:flex; gap:3px; }
.nw-scale-part { display:grid; place-items:center; min-width:0; overflow:hidden; border-radius:6px; font-style:normal; transform-origin:left; container-type:inline-size;
  background:linear-gradient(180deg, color-mix(in oklab, var(--tone) 85%, #fff), color-mix(in oklab, var(--tone) 78%, transparent));
  box-shadow:inset 0 1px 0 rgb(255 255 255 / .35), inset 0 -1px 0 rgb(0 0 0 / .08); animation:nw-grow .52s var(--nw-ease) both; animation-delay:calc(var(--n, 0) * 90ms); }
.nw-scale-part:first-child { border-radius:9px 6px 6px 9px; } .nw-scale-part:last-child { border-radius:6px 9px 9px 6px; } .nw-scale-part:only-child { border-radius:9px; }
.nw-scale-part span { font-size:var(--nw-fs-label); line-height:1; font-weight:700; letter-spacing:.02em; color:rgb(20 26 45 / .72); white-space:nowrap; }
@container (max-width:62px) { .nw-scale-part span { display:none; } }
.nw-scale-part.wl { place-items:center start; padding-left:10px; } .nw-scale-part.wr { place-items:center end; padding-right:10px; }
@keyframes nw-grow { from { transform:scaleX(0); } }
/* La bulle peut \xEAtre un bouton (un appui ouvre le d\xE9tail) : la r\xE8gle passe devant celles des boutons d'une brique.
   Son fond prend 40 % de la teinte au plus : le texte garde un contraste de 4,5 en th\xE8me sombre, quelle que soit la teinte. */
.nw-scale .nw-scale-pin { --tx:-50%; position:absolute; min-height:0; margin:0; font-family:inherit; top:8px; z-index:2; display:inline-flex; align-items:center; padding:3px 9px; border:0; border-radius:var(--nw-radius-pill);
  white-space:nowrap; font-size:var(--nw-fs-small); font-weight:700; line-height:18px; font-variant-numeric:tabular-nums; color:var(--nw-fg); transform:translateX(var(--tx)) translateY(-2px) scale(1.04);
  background:color-mix(in oklab, var(--tone) 40%, var(--nw-bg)); box-shadow:0 0 0 1px var(--nw-line), 0 4px 10px -4px rgb(0 0 0 / .35); animation:nw-pop .3s var(--nw-ease) .2s both; }
.nw-scale .nw-scale-pin.edge-l { --tx:-14px; } .nw-scale .nw-scale-pin.edge-r { --tx:calc(-100% + 14px); }
@keyframes nw-pop { from { opacity:0; transform:translateX(var(--tx)) translateY(6px) scale(.92); } }
.nw-scale-stem { position:absolute; top:31px; z-index:1; width:1.5px; height:13px; margin-left:-.75px; background:color-mix(in oklab, var(--tone) 70%, var(--nw-fg)); }
.nw-scale .nw-dot { top:49px; }
.nw-scale-span { position:absolute; top:37px; height:3px; border-radius:2px; background:color-mix(in srgb, var(--nw-fg) 45%, transparent); }
.nw-scale-span::before, .nw-scale-span::after { content:''; position:absolute; top:-2px; width:1.5px; height:7px; border-radius:1px; background:inherit; }
.nw-scale-span::before { left:0; } .nw-scale-span::after { right:0; }
/* La temp\xE9rature r\xE9elle \xE0 c\xF4t\xE9 du ressenti (Weather) ou dehors (Confort) : un trait fin en travers de l'\xE9chelle (3 novembre, \xAB partout sur le trait \xBB). */
.nw-scale .nw-scale-mk { position:absolute; top:40px; z-index:2; width:2px; height:26px; min-height:0; margin:0 0 0 -1px; padding:0; box-sizing:border-box; border:0; border-radius:1px;
  background:color-mix(in srgb, var(--nw-fg) 85%, transparent); box-shadow:0 0 0 1px color-mix(in srgb, var(--nw-bg) 60%, transparent); }
/* Le doigt le trouve : la zone d'appui est plus large que le trait. */
button.nw-scale-mk::before { content:''; position:absolute; inset:-6px -10px; }
.nw-scale-lb { position:absolute; top:66px; translate:-50% 0; font-size:var(--nw-fs-label); line-height:16px; color:var(--nw-fg2); white-space:nowrap; font-variant-numeric:tabular-nums; }
.nw-scale-lb.up { top:22px; } .nw-scale-lb.first { translate:0 0; } .nw-scale-lb.last { translate:-100% 0; } .nw-scale-lb b { color:var(--nw-fg); font-weight:650; }
@media (prefers-reduced-motion:reduce) { .nw-scale-part, .nw-scale-pin, .nw-dot::after { animation:none; } }
/* La frise compacte (4 novembre, maquettes/planche-ressenti-condense.html, variante D) : la m\xEAme piste et ses mots, une bulle plus petite,
   sans ligne de rep\xE8res ; la plage et le dehors se disent ailleurs. Le Ressenti de la carte compl\xE8te de Confort. */
.nw-scale.compact { height:46px; margin:0 2px; }
.nw-scale.compact .nw-scale-lane { top:26px; height:16px; }
.nw-scale.compact .nw-scale-pin { top:0; padding:0 7px; font-size:var(--nw-fs-label); line-height:16px; transform:translateX(var(--tx)); box-shadow:0 0 0 1px var(--nw-line); }
.nw-scale.compact .nw-scale-stem { top:16px; height:10px; }
.nw-scale.compact .nw-dot { top:30px; }

/* ---------- Fl\xE8ches et chevrons (3 novembre, maquettes/planche-fleches.html) : un seul dessin au trait, pos\xE9 par la charte. ----------
   La tendance (.nw-trend) ne s'affiche que si la mesure monte ou baisse vraiment ; \xAB stable \xBB garde sa place sans rien montrer.
   Sa couleur : vert, elle revient vers votre plage ; orange, elle s'en \xE9loigne ; gris sinon. Elle glisse d'un cran en apparaissant, jamais en boucle.
   Le vent prend la m\xEAme fl\xE8che, tourn\xE9e vers o\xF9 il va (--r). Le chevron (.nw-chev) ouvre et replie ; il tourne d'un quart en s'ouvrant. */
.nw-trend, .nw-chev { display:inline-block; flex:none; background:currentColor; vertical-align:-1px; transform:rotate(var(--r, 0deg));
  -webkit-mask:var(--nw-glyph) center / contain no-repeat; mask:var(--nw-glyph) center / contain no-repeat; }
.nw-trend { width:12px; height:12px; color:var(--nw-fg2);
  --nw-glyph:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M6 10.5V1.8M2.4 5.2 6 1.6l3.6 3.6'/%3E%3C/svg%3E");
  animation:nw-nudge .5s var(--nw-ease) both; }
.nw-trend[data-way="down"] { --r:180deg; }
.nw-trend[data-way="stable"] { visibility:hidden; animation:none; }
/* Apr\xE8s une grande valeur, \xAB stable \xBB ne laisse pas m\xEAme de place ; dans une liste, il la garde pour l'alignement. */
.nw-value .nw-trend[data-way="stable"] { display:none; }
.nw-trend[data-tone="better"] { color:color-mix(in oklab, var(--nw-calm) 75%, var(--nw-fg)); }
.nw-trend[data-tone="worse"] { color:color-mix(in oklab, var(--nw-level2) 80%, var(--nw-fg)); }
@keyframes nw-nudge { from { opacity:0; translate:0 3px; } }
.nw-trend[data-way="down"] { animation-name:nw-nudge-down; } @keyframes nw-nudge-down { from { opacity:0; translate:0 -3px; } }
.nw-chev { width:14px; height:14px; color:var(--nw-fg2); transition:transform .22s var(--nw-ease);
  --nw-glyph:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M9 6l6 6-6 6'/%3E%3C/svg%3E"); }
.nw-chev.open, [aria-expanded="true"] > .nw-chev, details[open] > summary .nw-chev { --r:90deg; }
/* Le vent : la m\xEAme fl\xE8che, tourn\xE9e vers o\xF9 il va, \xE0 sa couleur, sans entr\xE9e anim\xE9e. */
.nw-trend.wind { width:10px; height:10px; color:color-mix(in oklab, var(--nw-wind) 70%, var(--nw-fg)); animation:none; }
/* Une fl\xE8che suivie de mots ou d'un chiffre gris (\xAB +4,4 \xB0C/h \xBB, \xAB s'approchent \xBB) : sur une ligne, un petit \xE9cart. */
.nw-say:has(> .nw-trend) { display:inline-flex; align-items:center; gap:5px; }
/* Dans le bouton rond d'une section, le chevron pointe vers le bas ; c'est le bouton qui tourne en s'ouvrant. */
.nw-chevron .nw-chev { --r:90deg; }
@media (prefers-reduced-motion:reduce) { .nw-trend { animation:none; } .nw-chev { transition:none; } }


/* ---------- Le Ressenti (3 novembre, maquettes/maquette-ressenti-piece.html) : celui de Weather dehors, celui d'une pi\xE8ce de Confort. ----------
   La valeur et son mot, l'\xE9chelle, puis ce qui joue en cases d\xE9limit\xE9es : leur titre, leur effet en un mot teint\xE9, la valeur, une note.
   Quatre cases par ligne dans une carte large, ou --nw-ff-cols. */
.nw-feel-row { display:flex; align-items:baseline; flex-wrap:wrap; gap:4px 12px; }
.nw-feel-word { font-size:var(--nw-fs-text); font-weight:650; }
.nw-feel-say { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.nw-feel-ends { display:flex; justify-content:space-between; margin:2px 6px 0; font-size:var(--nw-fs-label); color:var(--nw-fg2); font-variant-numeric:tabular-nums; }
.nw-feel-factors { display:grid; grid-template-columns:repeat(2, minmax(0,1fr)); gap:8px; }
@container (min-width:600px) { .nw-feel-factors { grid-template-columns:repeat(var(--nw-ff-cols, 4), minmax(0,1fr)); } }
.nw-feel-factors > * { container-type:inline-size; display:grid; gap:2px; align-content:start; padding:10px 12px; border-radius:12px; min-width:0;
  background:var(--nw-bg); border:1px solid color-mix(in srgb, var(--nw-fg) 14%, transparent); }
.nw-ff-head { display:flex; justify-content:space-between; align-items:center; gap:6px; font-size:var(--nw-fs-small); color:var(--nw-fg2); min-width:0; }
.nw-ff-t { display:flex; align-items:center; gap:6px; min-width:0; line-height:1.3; }
.nw-ff-t ha-icon, .nw-ff-t svg { flex:none; } .nw-ff-head ha-icon { --mdc-icon-size:15px; } .nw-ff-t svg { width:15px; height:15px; }
/* Une case \xE9troite : l'effet sous le titre, dans toutes les cases pareil. */
@container (max-width:150px) { .nw-ff-head { flex-direction:column; align-items:flex-start; gap:4px; } }
.nw-ff-eff { flex:none; padding:0 6px; border-radius:var(--nw-radius-pill); font-size:var(--nw-fs-label); font-weight:700; white-space:nowrap;
  background:color-mix(in oklab, var(--c) 28%, transparent); color:color-mix(in oklab, var(--c) 40%, var(--nw-fg)); }
.nw-feel-factors b { font-size:var(--nw-fs-title); font-weight:500; letter-spacing:-.02em; font-variant-numeric:tabular-nums; }
.nw-feel-factors small { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.nw-feel-why { padding:10px 12px; border-radius:12px; background:var(--nw-bg); border:1px solid var(--nw-line); font-size:var(--nw-fs-text); }
.nw-feel-why p { margin:4px 0; } .nw-feel-why .ex { color:var(--nw-fg2); }
`;var On=`/* Hestia \xC9nergie : seulement ses exceptions. Toute la structure (carte, bandeau, panneaux, sections, \xE9tiquettes) vient de
   hestia-charte.css. Ici, d'apr\xE8s la maquette des cartes 2 (docs/maquette-cartes-2.html, valid\xE9e le 8 nov. 2026), a\xE9r\xE9e
   le 17 nov. comme les cartes Hestia Weather (maquette des cartes 4) : le chiffre en grand, les mots en petit, de l'espace.
   Couleurs de sens propres \xE0 l'\xE9nergie, prises dans la palette Aube : jamais d'autres. */
:host { --nw-peak:var(--nw-level3); --nw-sun:var(--nw-level1); --nw-grid:var(--nw-wind); --nw-home:var(--nw-heat); --nw-water:var(--nw-rain); --nw-battery:var(--nw-calm); display:block; }
ha-card { display:flex; flex-direction:column; gap:16px; padding:18px 20px 20px; background:var(--nw-bg); color:var(--nw-fg); container-type:inline-size; box-sizing:border-box; }
.ico { display:grid; place-items:center; width:30px; height:30px; flex:none; border-radius:9px; background:color-mix(in oklab, var(--c) 30%, transparent); color:color-mix(in oklab, var(--c) 55%, var(--nw-fg)); }
.ico svg { width:17px; height:17px; }

/* L'en-t\xEAte, le m\xEAme pour toutes les cartes (comme le titre d'une carte Weather) : le sujet en titre, sa p\xE9riode en gris \xE0 c\xF4t\xE9 ;
   puis le chiffre en grand et ses mots en petit (comme la temp\xE9rature de Weather) ; puis pourquoi, en gris. */
.ans-k { display:flex; align-items:center; gap:10px; min-width:0; }
.ans-k .nw-title { white-space:nowrap; }
.ans-k .per { flex:1; min-width:0; font-size:var(--nw-fs-small); color:var(--nw-fg2); white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.ans-k .pastille { margin-left:0; }
.ans { display:flex; flex-direction:column; gap:6px; }
.hero { display:flex; align-items:baseline; flex-wrap:wrap; gap:2px 10px; margin:0; }
.hero b { font-size:var(--nw-fs-value); font-weight:300; letter-spacing:-.04em; line-height:1.05; font-variant-numeric:tabular-nums; white-space:nowrap; }
.hero b small { margin-left:4px; font-size:var(--nw-fs-text); font-weight:500; letter-spacing:0; color:var(--nw-fg2); }
.hero > span { font-size:var(--nw-fs-text); color:var(--nw-fg2); }
.hero > span b { font-size:inherit; font-weight:650; letter-spacing:0; color:var(--nw-fg); }
.ans-m { margin:0; font-size:var(--nw-fs-title); font-weight:650; line-height:1.3; }
.ans-w { margin:0; font-size:var(--nw-fs-text); line-height:1.5; color:var(--nw-fg2); text-wrap:pretty; max-width:62ch; }
.ans-w b { color:var(--nw-fg); font-weight:650; }

/* Les encarts : un titre en mots simples, une phrase avec un chiffre, puis le dessin. */
.encs { display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:12px; }
.encs > .wide { grid-column:1 / -1; }
.nw-panel { display:flex; flex-direction:column; gap:12px; }
.nw-panel-head h3 { font-size:var(--nw-fs-text); }
/* La phrase d'un encart : petite et grise, son chiffre en gras (comme les notes des panneaux de Weather). */
.say { margin:0; font-size:var(--nw-fs-small); line-height:1.5; color:var(--nw-fg2); text-wrap:pretty; }
.say b { font-weight:650; color:var(--nw-fg); }
.foot { font-size:var(--nw-fs-small); color:var(--nw-fg2); border-top:1px solid var(--nw-line-soft); padding-top:8px; }
.foot b { color:var(--nw-fg); font-weight:650; }

/* Barres couch\xE9es : un nom, une barre, une valeur (comme le bilan fait main). */
.hb { display:grid; grid-template-columns:minmax(84px, max-content) 1fr auto; gap:10px 12px; align-items:center; font-size:var(--nw-fs-text); }
.hb.list { grid-template-columns:1fr auto; }
.hb .n { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; display:flex; align-items:center; gap:6px; min-width:0; }
.hb .n > span:first-child { overflow:hidden; text-overflow:ellipsis; }
.hb .n.muted, .hb .v.muted { color:var(--nw-fg2); }
.hb .t { height:8px; border-radius:4px; background:color-mix(in srgb, var(--nw-fg) 7%, transparent); overflow:hidden; }
.hb .t i { display:block; height:100%; border-radius:4px; background:var(--c, var(--nw-home)); }
.hb .t i.soft { opacity:.45; }
.hb .t.dash i { background:repeating-linear-gradient(90deg, color-mix(in srgb, var(--nw-fg) 28%, transparent) 0 6px, transparent 6px 9px); }
.hb .v { text-align:right; font-weight:650; font-variant-numeric:tabular-nums; white-space:nowrap; }
.hb .v small { font-weight:500; color:var(--nw-fg2); margin-left:6px; }
.live { display:inline-flex; align-items:center; gap:5px; font-size:var(--nw-fs-label); font-weight:650; color:var(--nw-fg2); white-space:nowrap; }
.live::before { content:''; width:7px; height:7px; border-radius:50%; background:var(--nw-fg); animation:pulse 1.8s var(--nw-ease) infinite; }
@keyframes pulse { 50% { opacity:.25; } }

/* Barres debout : heures, jours, nuits. En CSS, pour garder un texte lisible \xE0 toutes les largeurs. */
.cols { position:relative; display:flex; align-items:flex-end; gap:2px; height:96px; padding-top:18px; }
.cols.tall { height:120px; }
.cols .c { position:relative; flex:1; height:100%; display:flex; align-items:flex-end; border-radius:4px; }
.cols .c.band { background:color-mix(in oklab, var(--nw-cold) 22%, transparent); }
.cols .c i { display:block; width:100%; min-height:2px; border-radius:3px 3px 1px 1px; background:var(--c); }
.cols .c i.part { opacity:.4; }
.cols .c i.none { background:color-mix(in srgb, var(--nw-fg) 10%, transparent); }
.cols .c .pin { position:absolute; left:50%; transform:translate(-50%, -4px); font-size:var(--nw-fs-small); font-weight:700; padding:1px 7px; border-radius:999px;
  background:var(--nw-bg); border:1px solid var(--nw-line); white-space:nowrap; z-index:2; font-variant-numeric:tabular-nums; }
.cols .c .pin.l { left:0; transform:translate(0, -4px); } .cols .c .pin.r { left:auto; right:0; transform:translate(0, -4px); }
.cols .limit { position:absolute; left:0; right:0; border-top:2px dashed color-mix(in oklab, var(--nw-act) 70%, var(--nw-fg)); z-index:1; }
.cols .limit span { position:absolute; right:0; top:-20px; font-size:var(--nw-fs-small); font-weight:650; color:var(--nw-fg2); background:var(--nw-bg); padding:0 4px; }
.ticks { display:flex; justify-content:space-between; font-size:var(--nw-fs-small); color:var(--nw-fg2); margin-top:4px; font-variant-numeric:tabular-nums; }
.ticks.days span { flex:1; text-align:center; white-space:nowrap; }
.nw-legend i { width:9px; height:9px; border-radius:3px; background:var(--c); flex:none; display:inline-block; }

/* Une barre partag\xE9e : deux parts d'un tout, chacune nomm\xE9e. */
.split { display:flex; height:12px; border-radius:6px; overflow:hidden; gap:2px; }
.split i { display:block; height:100%; background:var(--c); }
.split-l { display:flex; justify-content:space-between; gap:10px; font-size:var(--nw-fs-small); color:var(--nw-fg2); margin-top:6px; }
.split-l b { color:var(--nw-fg); font-weight:650; }

/* La journ\xE9e sur 24 h : heures creuses et pleines, et l'heure qu'il est. */
.day { position:relative; height:26px; border-radius:8px; background:color-mix(in oklab, var(--nw-heat) 34%, transparent); overflow:hidden; }
.day i { position:absolute; top:0; bottom:0; background:var(--nw-cold); }
.day .now { position:absolute; top:0; bottom:0; width:2px; background:var(--nw-fg); }

/* Une piste : une part d'un total, un rep\xE8re. */
.track { position:relative; height:10px; border-radius:5px; background:color-mix(in srgb, var(--nw-fg) 7%, transparent); }
.track i { position:absolute; left:0; top:0; bottom:0; border-radius:5px; background:var(--c); }
.track .mark { position:absolute; top:-5px; bottom:-5px; width:2px; background:var(--nw-fg2); }
.track-l { display:flex; justify-content:space-between; gap:8px; margin-top:6px; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.track-l b { color:var(--nw-fg); font-weight:650; }

/* La pastille d'\xE9tat (tuile, eau, pointe). */
.pastille { margin-left:auto; display:inline-flex; align-items:center; gap:6px; font-size:var(--nw-fs-small); font-weight:650; color:color-mix(in oklab, var(--c) var(--nw-ink), var(--nw-fg)); white-space:nowrap; }
.pastille::before { content:''; width:8px; height:8px; border-radius:50%; background:var(--c); box-shadow:0 0 0 3px color-mix(in oklab, var(--c) 30%, transparent); }

/* La tuile. */
ha-card.tile { gap:12px; }

/* La carte compl\xE8te : ses sections, une p\xE9riode chacune, \xE9crite dans le titre. */
.head { display:flex; align-items:baseline; gap:10px; min-width:0; }
.head .nw-title { white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.head .when { margin-left:auto; font-size:var(--nw-fs-small); color:var(--nw-fg2); white-space:nowrap; }
.sec { border-top:1px solid var(--nw-line-soft); padding-top:16px; display:flex; flex-direction:column; gap:12px; min-width:0; }
/* Sur un grand \xE9cran, les trois p\xE9riodes c\xF4te \xE0 c\xF4te, chacune dans son panneau. */
.periods { display:flex; flex-direction:column; gap:16px; }
@container (min-width:680px) {
 .periods { display:grid; grid-template-columns:1.25fr 1fr 1fr; gap:12px; align-items:stretch; }
 .periods.two { grid-template-columns:1fr 1fr; }
 .periods .sec { border-top:0; padding:16px 18px; border-radius:16px; background:var(--nw-surface); }
 .periods .nw-fold-head .nw-chevron { display:none; } .periods .nw-fold-head { cursor:default; pointer-events:none; }
 .more { grid-template-columns:repeat(auto-fill, minmax(200px, 1fr)); }
 .pistes { grid-template-columns:repeat(auto-fill, minmax(340px, 1fr)); }
}
.lines { display:grid; gap:8px; }
.line { display:flex; gap:10px; align-items:flex-start; font-size:var(--nw-fs-text); line-height:1.5; }
.line .ico { width:26px; height:26px; border-radius:8px; } .line .ico svg { width:15px; height:15px; }
.line b { font-weight:650; }
/* \xAB En ce moment \xBB (le mod\xE8le de Frank, 20 nov. 2026) : un l\xE9ger halo autour de chaque cercle, des bulles qui grossissent au milieu du trait. */
:host { --nw-prod:color-mix(in oklab, var(--nw-level1) 45%, var(--nw-level2)); }
.flow2 { display:grid; grid-template-columns:48px minmax(0,1fr) 48px minmax(0,1fr) 48px; align-items:start; gap:0 10px; padding:6px 34px 2px; }
.flow2.two { grid-template-columns:48px minmax(0,1fr) 48px; }
.fnode { display:flex; flex-direction:column; align-items:center; gap:1px; text-align:center; width:48px; }
.fnode > .fl, .fnode > .fv, .fnode > .fw { width:max-content; }
@container (max-width:420px) { .fl { font-size:11px; } .fv { font-size:14px; } .flow2 { padding:6px 30px 2px; gap:0 6px; } }
.fdot { width:48px; height:48px; border-radius:50%; display:grid; place-items:center; margin-bottom:5px;
 background:color-mix(in oklab, var(--c) 30%, var(--nw-bg)); border:2px solid color-mix(in oklab, var(--c) 70%, transparent);
 box-shadow:0 0 0 4px color-mix(in oklab, var(--c) calc(var(--a) * 14%), transparent), 0 0 18px color-mix(in oklab, var(--c) calc(var(--a) * 40%), transparent); }
.fdot svg { width:22px; height:22px; color:color-mix(in oklab, var(--c) 55%, var(--nw-fg)); }
.fl { font-size:var(--nw-fs-small); color:var(--nw-fg2); font-weight:600; white-space:nowrap; }
.fv { font-size:15px; font-weight:750; color:color-mix(in oklab, var(--c) 75%, var(--nw-fg)); font-variant-numeric:tabular-nums; white-space:nowrap; }
.fnode.dim .fdot { box-shadow:none; opacity:.55; } .fnode.dim .fv { color:var(--nw-fg2); }
.fw { display:inline-flex; align-items:center; gap:3px; margin-top:3px; font-size:11px; font-weight:600; color:color-mix(in oklab, var(--nw-water) 70%, var(--nw-fg)); white-space:nowrap; }
.fw svg { width:11px; height:11px; }
.flink { display:flex; flex-direction:column; align-items:stretch; gap:4px; min-width:0; }
.fsay { min-height:28px; font-size:11px; line-height:1.25; color:color-mix(in oklab, var(--c) 75%, var(--nw-fg)); text-align:center; display:flex; flex-direction:column; justify-content:flex-end; align-items:center; white-space:nowrap; }
.fsay b { font-weight:750; } .fsay span { font-weight:600; opacity:.85; }
.fline { position:relative; height:2px; margin-top:4px; border-radius:1px; background:color-mix(in oklab, var(--c) 28%, transparent); }
.flink.off .fline { background:color-mix(in srgb, var(--nw-fg) 9%, transparent); }
.fline i { position:absolute; top:50%; left:0; width:8px; height:8px; border-radius:50%; background:var(--c); box-shadow:0 0 10px var(--c);
 animation:bubble var(--dur) linear infinite; }
.fline i:nth-child(2) { animation-delay:calc(var(--dur) / -3); } .fline i:nth-child(3) { animation-delay:calc(var(--dur) / -1.5); }
.flink.back .fline i { animation-direction:reverse; }
@keyframes bubble {
 0% { left:0; transform:translate(-50%, -50%) scale(.45); opacity:0; }
 15% { opacity:.6; }
 50% { left:50%; transform:translate(-50%, -50%) scale(1.7); opacity:1; }
 85% { opacity:.6; }
 100% { left:100%; transform:translate(-50%, -50%) scale(.45); opacity:0; } }
@media (prefers-reduced-motion:reduce) { .fline i { animation:none; left:50%; transform:translate(-50%, -50%) scale(1.3); } .fline i + i { display:none; } }
/* La batterie (retour HACF du 26 nov. 2026) : sous la maison, un court trait vers elle (en charge) ou vers la maison (elle
   donne), sa charge en anneau autour du rond, ses mots \xE0 droite. Plus basse que la ligne, jamais plus haute. */
.fbat { grid-column:3; grid-row:2; display:flex; flex-direction:column; align-items:center; width:48px; --a:.55; }
.flow2.two .fbat { grid-column:1; }
.fvline { position:relative; width:2px; height:18px; margin:6px 0 5px; border-radius:1px; background:color-mix(in oklab, var(--c) 30%, transparent); }
.fbat.rest .fvline { background:color-mix(in srgb, var(--nw-fg) 9%, transparent); }
.fvline i { position:absolute; left:50%; top:0; width:7px; height:7px; border-radius:50%; background:var(--c); box-shadow:0 0 9px var(--c);
 animation:bubblev var(--dur) linear infinite; }
.fvline i:nth-child(2) { animation-delay:calc(var(--dur) / -3); } .fvline i:nth-child(3) { animation-delay:calc(var(--dur) / -1.5); }
.fvline.up i { animation-direction:reverse; }
@keyframes bubblev {
 0% { top:0; transform:translate(-50%, -50%) scale(.45); opacity:0; }
 50% { top:50%; transform:translate(-50%, -50%) scale(1.5); opacity:1; }
 100% { top:100%; transform:translate(-50%, -50%) scale(.45); opacity:0; } }
@media (prefers-reduced-motion:reduce) { .fvline i { animation:none; top:50%; transform:translate(-50%, -50%); } .fvline i + i { display:none; } }
.fbat-n { position:relative; width:48px; height:48px; }
.fring { width:48px; height:48px; border-radius:50%; display:grid; place-items:center;
 background:conic-gradient(color-mix(in oklab, var(--c) 80%, var(--nw-fg)) calc(var(--p) * 1%), color-mix(in srgb, var(--nw-fg) 10%, transparent) 0); }
.fring.none { background:color-mix(in oklab, var(--c) 70%, transparent); }
.fring .fdot { width:40px; height:40px; margin:0; border:none; }
.fbat.rest .fring .fdot { box-shadow:none; }
.fring .fdot svg { width:19px; height:19px; }
.fbat-t { position:absolute; left:58px; top:50%; transform:translateY(-50%); display:flex; flex-direction:column; align-items:flex-start; gap:0; white-space:nowrap; }
.fbat-t .fl b { color:var(--nw-fg); font-weight:750; }
.fbat-t small { font-size:11px; font-weight:600; color:var(--nw-fg2); }
.fbat.rest .fv { color:var(--nw-fg2); font-weight:600; font-size:var(--nw-fs-small); }
.big { display:flex; align-items:baseline; gap:8px; flex-wrap:wrap; }
.big b { font-size:var(--nw-fs-value); font-weight:300; letter-spacing:-.04em; line-height:1; font-variant-numeric:tabular-nums; }
.big span { font-size:var(--nw-fs-text); color:var(--nw-fg2); font-weight:500; }
/* \xAB En d\xE9tail \xBB : chaque encart touchable dit son sujet ET sa p\xE9riode. */
.more { display:grid; grid-template-columns:repeat(auto-fill, minmax(140px, 1fr)); gap:10px; }
.go { all:unset; box-sizing:border-box; display:flex; flex-direction:column; gap:6px; padding:14px 16px; border-radius:var(--nw-radius); cursor:pointer;
  background:linear-gradient(160deg, color-mix(in oklab, var(--c) 16%, var(--nw-bg)), var(--nw-surface) 75%); border:1px solid var(--nw-line-soft); min-width:0; }
.go:hover { border-color:color-mix(in oklab, var(--c) 70%, var(--nw-line)); }
.go:focus-visible { outline:2px solid var(--nw-accent); outline-offset:2px; }
.go .g-h { display:flex; align-items:center; gap:10px; }
.go .g-t { display:flex; flex-direction:column; min-width:0; font-size:var(--nw-fs-text); font-weight:650; line-height:1.25; }
.go .g-t small { font-size:var(--nw-fs-small); font-weight:500; color:var(--nw-fg2); } .go .g-h .ar { margin-left:auto; color:var(--nw-fg2); font-size:18px; line-height:1; }
.go .ico { width:26px; height:26px; border-radius:8px; } .go .ico svg { width:15px; height:15px; }
.go .g-v { font-size:var(--nw-fs-case); font-weight:600; letter-spacing:-.015em; line-height:1.2; font-variant-numeric:tabular-nums; }
.go .g-v small { font-size:var(--nw-fs-small); font-weight:500; color:var(--nw-fg2); margin-left:4px; letter-spacing:0; }
.go .g-s { font-size:var(--nw-fs-small); color:var(--nw-fg2); }

/* La carte de d\xE9tail ouverte depuis la carte compl\xE8te, par-dessus la page. */
.ov { position:fixed; inset:0; z-index:10; display:flex; justify-content:center; align-items:flex-start; padding:24px 12px; background:color-mix(in srgb, #000 45%, transparent); overflow:auto; }
.ov .sheet { width:min(860px, 100%); animation:up .3s var(--nw-ease); }
@keyframes up { from { transform:translateY(16px); } to { transform:none; } }
.d-close { all:unset; box-sizing:border-box; display:grid; place-items:center; flex:none; width:32px; height:32px; border-radius:50%; border:1px solid var(--nw-line); cursor:pointer; font-size:18px; line-height:1; color:var(--nw-fg2); }
.d-close:focus-visible { outline:2px solid var(--nw-accent); outline-offset:2px; }
.ans-k .d-close { margin-left:4px; }
.empty { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
@media (prefers-reduced-motion:reduce) { .live::before, .ov .sheet { animation:none !important; } }

/* The link to the hub under an answer: what is only supposed, to confirm in R\xE9glages (palier 0). */
.to-hub{color:var(--nw-ok);text-decoration:none;white-space:nowrap}.to-hub:hover{text-decoration:underline}

/* \xAB Pour \xE9conomiser \xBB (maquette des cartes 3): the advice \xAB \xE0 froid \xBB, one line each, the gesture and what it brings. */
.pistes { display:grid; gap:10px; }
.piste { all:unset; box-sizing:border-box; display:grid; grid-template-columns:auto 1fr auto; gap:2px 10px; align-items:center; padding:12px 14px; border-radius:var(--nw-radius);
  background:var(--nw-surface); min-width:0; }
button.piste { cursor:pointer; } button.piste:hover { box-shadow:inset 0 0 0 1px color-mix(in oklab, var(--c) 60%, var(--nw-line)); }
button.piste:focus-visible { outline:2px solid var(--nw-accent); outline-offset:2px; }
.piste .ico { grid-row:1 / span 2; }
.piste .pt { font-size:var(--nw-fs-text); font-weight:650; line-height:1.35; }
.piste .pw { grid-column:2; font-size:var(--nw-fs-small); color:var(--nw-fg2); line-height:1.45; }
.piste .pe { grid-row:1 / span 2; grid-column:3; text-align:right; font-variant-numeric:tabular-nums; }
.piste .pe b { display:block; font-size:var(--nw-fs-case); font-weight:600; letter-spacing:-.015em; line-height:1.1; }
.piste .pe small { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
/* What one more piece of equipment would bring: dashed, never counted as advice. */
/* \xAB Pour \xE9conomiser \xBB (maquette D) : aujourd'hui \u2192 mieux \u2192 gain. Sur un t\xE9l\xE9phone, l'un sous l'autre. */
.pistes.better { grid-template-columns:1fr; }
.piste.wide { grid-template-columns:auto minmax(0,1fr) auto; gap:8px 12px; }
.piste.wide .ico { grid-column:1; grid-row:1; }
.piste.wide .bt { grid-column:2; grid-row:1; font-size:var(--nw-fs-text); font-weight:700; line-height:1.3; }
.piste.wide .pe { grid-column:3; grid-row:1; }
.piste.wide .pe small { display:block; max-width:150px; margin-left:auto; }
.piste.wide .bn, .piste.wide .bm { grid-column:1 / -1; font-size:var(--nw-fs-small); line-height:1.45; color:var(--nw-fg2); min-width:0; }
.piste.wide .bn { grid-row:2; } .piste.wide .bm { grid-row:3; color:var(--nw-fg); font-weight:600; }
.piste.wide .bn small, .piste.wide .bm small { display:block; font-size:10.5px; letter-spacing:.1em; text-transform:uppercase; font-weight:700; color:var(--nw-fg2); margin-bottom:2px; }
.piste.wide .ba { display:none; }
/* The strip of a device (Frank, 20 Nov. 2026, after Weather's timeline): pins above, the day's prices inlaid below. */
.fr { display:block; grid-column:1 / -1; min-width:0; margin-top:4px; container-type:inline-size; }
.fr-pins { position:relative; display:block; height:30px; }
.fr-pin { position:absolute; top:0; display:flex; flex-direction:column; align-items:center; translate:-50% 0; }
.fr-pin.l { translate:-11px 0; align-items:flex-start; } .fr-pin.r { translate:calc(-100% + 11px) 0; align-items:flex-end; }
.fr-pin.l .stem { margin-left:10px; } .fr-pin.r .stem { margin-right:10px; }
.fr-pin .chip { display:flex; gap:3px; align-items:center; padding:2px 7px 2px 5px; border-radius:999px; white-space:nowrap; font-size:11px; line-height:16px; font-weight:700;
 color:var(--nw-fg); background:color-mix(in oklab, var(--tone) 34%, var(--nw-bg)); box-shadow:0 0 0 1px var(--nw-line); font-variant-numeric:tabular-nums; }
.fr-pin .chip svg { width:13px; height:13px; color:color-mix(in oklab, var(--tone) 35%, var(--nw-fg)); }
.fr-pin.good .chip { background:color-mix(in oklab, var(--nw-benefit) 45%, var(--nw-bg)); }
.fr-pin .stem { width:1.5px; height:7px; background:color-mix(in oklab, var(--tone) 70%, var(--nw-fg)); }
.fr.tight .fr-h { display:none; }
.fr-lane { display:flex; gap:2px; height:16px; }
.fr-seg { display:flex; align-items:center; justify-content:center; gap:3px; min-width:0; overflow:hidden; border-radius:5px; font-size:10px; font-weight:700;
 color:rgb(20 26 45 / .75); background:linear-gradient(180deg, color-mix(in oklab, var(--tone) 85%, #fff), color-mix(in oklab, var(--tone) 78%, transparent));
 box-shadow:inset 0 1px 0 rgb(255 255 255 / .3); }
.fr-seg:first-child { border-radius:8px 5px 5px 8px; } .fr-seg:last-child { border-radius:5px 8px 8px 5px; }
.fr-seg svg { width:12px; height:12px; flex:none; }
@container (max-width:420px) { .fr-seg .w { display:none; } }
.fr-say { display:flex; flex-wrap:wrap; gap:2px 14px; margin-top:4px; font-size:11px; color:var(--nw-fg2); font-weight:500; letter-spacing:0; }
.fr-say > span { display:inline-flex; align-items:center; gap:5px; }
.fr-say i { display:grid; place-items:center; width:16px; height:16px; border-radius:50%; background:var(--nw-surface); }
.fr-say i.ok { background:color-mix(in oklab, var(--nw-benefit) 45%, var(--nw-bg)); }
.fr-say svg { width:11px; height:11px; }
.hrs-x { display:flex; justify-content:space-between; font-size:10px; color:var(--nw-fg2); margin-top:2px; font-weight:400; letter-spacing:0; }
@container (min-width:680px) {
 .piste.wide { grid-template-columns:auto 150px minmax(0,1fr) 20px minmax(0,1fr) 130px; gap:0 14px; }
 .piste.wide .bn, .piste.wide .bm, .piste.wide .ba, .piste.wide .pe { grid-row:1; }
 .piste.wide .bn { grid-column:3; } .piste.wide .ba { grid-column:4; display:block; color:var(--nw-fg2); font-size:18px; text-align:center; }
 .piste.wide .bm { grid-column:5; } .piste.wide .pe { grid-column:6; }
 .piste.wide .fr { grid-column:3 / 6; grid-row:2; margin-top:10px; }
}
.piste.up { background:none; border:1px dashed var(--nw-line); }
.piste.up .pt { font-weight:600; }
.piste.up .ico { background:color-mix(in srgb, var(--nw-fg) 6%, transparent); color:var(--nw-fg2); }

/* L'horloge de 24 heures, en haut de la carte compl\xE8te (maquette \xAB Bandeaux de la carte compl\xE8te \xBB, B, choisie par Frank le
   19 nov. 2026) : un trait par heure, vers l'ext\xE9rieur ce qui est achet\xE9 (heures pleines chaudes, heures creuses froides),
   vers le centre le soleil, en gris les heures \xE0 venir d'hier, une aiguille sur l'heure. \xC0 c\xF4t\xE9, le conseil et les chiffres
   du moment. \xC9troite : l'horloge au-dessus, centr\xE9e. */
.clock { --c:var(--nw-ok); display:flex; flex-direction:column; align-items:center; gap:14px; min-width:0; }
.clock[data-level="benefit"] { --c:var(--nw-benefit); } .clock[data-level="action"] { --c:var(--nw-act); } .clock[data-level="urgent"] { --c:var(--nw-alert); }
.dial { display:block; width:100%; max-width:300px; height:auto; flex:none; overflow:visible; }
.dial .ring { fill:none; stroke:var(--nw-line-soft); stroke-width:1; }
.dial .bars path { fill:none; stroke-width:8; stroke-linecap:round; }
.dial .peak { stroke:var(--nw-home); } .dial .off { stroke:var(--nw-cold); } .dial .sun { stroke:var(--nw-sun); }
.dial .next { stroke:color-mix(in srgb, var(--nw-fg) 13%, transparent); }
.dial .hand { fill:none; stroke:var(--nw-fg); stroke-width:2; stroke-linecap:round; }
.dial .tip, .dial .ping { fill:var(--nw-fg); }
.dial text { fill:var(--nw-fg2); font-size:11px; font-weight:600; }
.dial .cv { fill:var(--nw-fg); font-size:30px; font-weight:300; letter-spacing:-.03em; text-anchor:middle; font-variant-numeric:tabular-nums; }
.dial .cl { font-size:12px; text-anchor:middle; }
.dial .bars { transform-box:view-box; transform-origin:50% 50%; animation:nw-dial-in 1.2s cubic-bezier(.2,.8,.2,1) both; }
.dial .ping { transform-box:fill-box; transform-origin:center; animation:nw-ping 2.4s ease-out infinite; }
@keyframes nw-dial-in { from { transform:rotate(-35deg); opacity:0; } to { transform:none; opacity:1; } }
@keyframes nw-ping { from { transform:scale(1); opacity:.6; } to { transform:scale(3); opacity:0; } }
@media (prefers-reduced-motion:reduce) { .dial .bars, .dial .ping { animation:none; } .dial .ping { display:none; } }
.clock .ct { display:flex; flex-direction:column; gap:10px; min-width:0; width:100%; }
.clock .ct p { margin:0; }
.clock .ctt { font-size:var(--nw-fs-case); font-weight:700; letter-spacing:-.015em; line-height:1.25; text-wrap:balance; }
.clock[data-level="action"] .ctt, .clock[data-level="urgent"] .ctt { color:color-mix(in oklab, var(--c) 70%, var(--nw-fg)); }
.cstats { display:grid; grid-template-columns:repeat(auto-fit, minmax(150px, 1fr)); gap:10px; margin-top:4px; }
.cstat { display:flex; flex-direction:column; gap:2px; padding:12px 14px; border-radius:var(--nw-radius); background:var(--nw-surface); min-width:0; }
.cstat span { font-size:var(--nw-fs-small); color:var(--nw-fg2); font-weight:600; }
.cstat b { font-size:var(--nw-fs-value); font-weight:300; letter-spacing:-.04em; line-height:1.1; white-space:nowrap; font-variant-numeric:tabular-nums;
  color:color-mix(in oklab, var(--c) 55%, var(--nw-fg)); }
.cstat small { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.clock .nw-legend { justify-content:flex-start; }
@container (min-width:680px) {
 .clock { flex-direction:row; gap:28px; }
 .dial { width:300px; }
}
/* La loupe : l'heure survol\xE9e, touch\xE9e ou atteinte au clavier grandit avec ses voisines, les autres s'effacent ; ses
   chiffres prennent le centre. Un appui la fige, un second la rel\xE2che. */
.dial .h path { transition:stroke-width .22s ease, opacity .22s ease, d .22s ease; }
.dial .h.on path { stroke-width:14; } .dial .h.near path { stroke-width:10; }
.dial .bars.picking .h.far path { opacity:.28; }
.dial .h.on .peak { stroke:color-mix(in oklab, var(--nw-home) 80%, var(--nw-fg)); } .dial .h.on .off { stroke:color-mix(in oklab, var(--nw-cold) 80%, var(--nw-fg)); }
.dial .h.on .next { stroke:color-mix(in srgb, var(--nw-fg) 30%, transparent); }
.dial .hit { fill:none; stroke:transparent; stroke-width:30; pointer-events:stroke; cursor:pointer; outline:none; -webkit-tap-highlight-color:transparent; }
.dial .cv.pk { font-size:28px; }
.dial .cs { fill:var(--nw-fg); font-weight:650; }
.clock .nw-legend .hint { color:color-mix(in srgb, var(--nw-fg2) 80%, transparent); font-style:italic; }
@media (prefers-reduced-motion:reduce) { .dial .h path { transition:none; } }

/* \xAB Votre contrat, bien utilis\xE9 \xBB (maquette A) and \xAB Quand tournent vos machines \xBB (maquette C), 19 Nov. 2026 */
.usage { display:grid; gap:10px; }
.u-top { display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:10px; }
.u-gauge, .u-verdict { padding:14px 16px; border-radius:var(--nw-radius); background:color-mix(in srgb, var(--nw-fg) 5%, transparent); display:grid; gap:6px; align-content:start; }
.u-verdict.good { background:color-mix(in oklab, var(--nw-ok) 14%, transparent); }
.u-k { margin:0; font-size:var(--nw-fs-small); color:var(--nw-fg2); font-weight:600; }
.u-v { margin:0; display:flex; flex-wrap:wrap; align-items:baseline; gap:4px 12px; }
.u-v > b { font-size:var(--nw-fs-case); font-weight:300; letter-spacing:-.03em; color:var(--nw-cold); }
.u-v span { font-size:var(--nw-fs-small); color:var(--nw-fg2); } .u-v .ok { color:var(--nw-ok); font-weight:700; }
.u-big { margin:0; font-size:var(--nw-fs-text); font-weight:700; color:var(--nw-fg); }
.u-verdict.good .u-big { color:var(--nw-ok); }
.u-n { margin:0; font-size:var(--nw-fs-small); color:var(--nw-fg2); line-height:1.45; } .u-n b { color:var(--nw-fg); font-weight:650; }
.track i.next { background:color-mix(in oklab, var(--nw-ok) 40%, transparent); }
.mach { display:grid; grid-template-columns:minmax(90px, auto) 1fr auto; gap:10px 12px; align-items:center; }
.mach .mn { font-size:var(--nw-fs-text); font-weight:650; display:grid; } .mach .mn small, .mach .me small { font-size:var(--nw-fs-small); color:var(--nw-fg2); font-weight:400; }
.mach .stack { display:flex; height:14px; border-radius:7px; overflow:hidden; background:color-mix(in srgb, var(--nw-fg) 7%, transparent); }
.mach .stack i { background:var(--c); }
.mach .me { text-align:right; display:grid; font-variant-numeric:tabular-nums; } .mach .me b { font-weight:600; }
.smonths { display:grid; grid-template-columns:repeat(12, minmax(0, 1fr)); gap:6px; height:84px; align-items:end; }
.smonths .sm { display:grid; grid-template-rows:1fr auto; height:100%; gap:4px; text-align:center; }
.smonths .sm i { align-self:end; border-radius:4px 4px 2px 2px; background:var(--nw-sun); }
.smonths .sm small { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.u-kva { margin-top:auto; padding-top:6px; }
/* The water heater's plan: shapes stretch, words keep their size (1.0.1b4). */
.whc { display:grid; grid-template-columns:40px minmax(0, 1fr); grid-template-rows:150px 10px 18px; column-gap:6px; row-gap:4px;
  font-size:var(--nw-fs-small); color:var(--nw-fg2); font-variant-numeric:tabular-nums; }
.whc .ya { position:relative; } .whc .ya span { position:absolute; right:0; transform:translateY(-50%); white-space:nowrap; }
.whc .ya span.t { transform:none; } .whc .ya span.b { transform:translateY(-100%); }
.whc .plot { position:relative; min-width:0; } .whc .plot svg { position:absolute; inset:0; width:100%; height:100%; overflow:visible; }
.whc svg * { vector-effect:non-scaling-stroke; }
.whc .gl { stroke:var(--nw-line-soft); stroke-width:1; }
.whc .sun { fill:color-mix(in oklab, var(--nw-sun) 40%, transparent); }
.whc .res { fill:none; stroke:var(--nw-water); stroke-width:2.5; stroke-linejoin:round; }
.whc .min { stroke:var(--nw-act); stroke-width:1.5; stroke-dasharray:4 4; }
.whc .hwr { fill:color-mix(in oklab, var(--nw-water) 16%, transparent); }
.whc .yl { text-align:right; line-height:10px; }
.whc .pb { position:relative; border-radius:3px; overflow:hidden; } .whc .pb i { position:absolute; top:0; bottom:0; }
.whc .pb .hc { background:color-mix(in oklab, var(--nw-cold) 60%, transparent); } .whc .pb .hp { background:color-mix(in oklab, var(--nw-peak) 45%, transparent); }
.whc .tk { position:relative; white-space:nowrap; } .whc .tk span { position:absolute; top:0; transform:translateX(-50%); } .whc .tk span.l { left:0; transform:none; }
.whc .pst { fill:color-mix(in oklab, var(--nw-fg2) 6%, transparent); }
.whc .sun.fut { fill:color-mix(in oklab, var(--nw-sun) 22%, transparent); }
.whc .res.fut { stroke-dasharray:5 4; stroke-width:2; }
.whc rect.fut { fill-opacity:.35; stroke-width:1; stroke-dasharray:4 3; }
.whc .now { stroke:var(--nw-fg); stroke-width:1.5; }
.whc .cut { stroke:var(--nw-benefit); stroke-width:1.5; }
.whc .cutl { position:absolute; top:-2px; transform:translateX(-50%); font-size:10px; line-height:1; color:var(--nw-benefit); font-weight:700; white-space:nowrap; }
.whc .tk span.nw { font-weight:700; color:var(--nw-fg); }
.whl i.ct { width:3px; height:12px; border-radius:1px; background:var(--nw-benefit); }
.whl i.pl { background:none; border:1px dashed var(--nw-fg2); }
.whl { margin-top:8px; justify-content:flex-start; }
.whl i.ln { height:3px; width:14px; border-radius:2px; }
.whl i.dsh { width:14px; height:0; border-top:2px dashed var(--nw-act); border-radius:0; background:none; }
/* The next heatings: two short lines each, nothing cut. */
.whn { display:grid; gap:10px; }
.whn .r { display:grid; grid-template-columns:auto minmax(0, 1fr) auto; gap:4px 10px; align-items:center; }
.whn .w, .whn .v { display:grid; } .whn .v { text-align:right; font-variant-numeric:tabular-nums; }
.whn b { font-weight:600; font-size:var(--nw-fs-text); } .whn small { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.whn .dot { width:10px; height:10px; border-radius:50%; background:var(--c); }
/* Without Hestia against the plan, day by day. */
.duo { display:grid; grid-template-columns:max-content minmax(0, 1fr) max-content; gap:10px 12px; align-items:center; font-size:var(--nw-fs-text); }
.duo .t { display:grid; gap:3px; } .duo .t i { display:block; height:7px; border-radius:4px; }
.duo .t .a { background:color-mix(in srgb, var(--nw-fg2) 55%, transparent); } .duo .t .b { background:var(--nw-water); }
.duo .v { display:grid; text-align:right; font-variant-numeric:tabular-nums; line-height:1.2; } .duo .v small { color:var(--nw-fg2); font-size:var(--nw-fs-small); }
.duo + .nw-legend { margin-top:8px; justify-content:flex-start; }
.hb.list .dot { display:inline-block; width:8px; height:8px; border-radius:50%; background:var(--c); margin-right:6px; vertical-align:1px; }
.ans-n { color:var(--nw-fg2); }
.gas-bill { display:flex; flex-direction:column; gap:6px; font-size:var(--nw-fs,14px); }
.gas-bill > div { display:flex; justify-content:space-between; gap:12px; }
.gas-bill span { color:var(--nw-fg2); }
.whf { display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px 12px; }
.whb { font:inherit; font-weight:600; color:var(--nw-water); background:color-mix(in oklab, var(--nw-water) 12%, transparent);
  border:1px solid color-mix(in oklab, var(--nw-water) 35%, transparent); border-radius:999px; padding:6px 12px; cursor:pointer; }
.whb:hover { background:color-mix(in oklab, var(--nw-water) 20%, transparent); }

/* \xAB Pour \xE9conomiser \xBB, not\xE9 (1.0.2b1): the period, the mark on Hestia Confort's scale, the tiles, each device. */
.coach { display:flex; flex-direction:column; gap:14px; min-width:0; }
.co-tabs { display:flex; gap:4px; align-self:flex-start; padding:4px; border-radius:12px; background:var(--nw-surface); }
.co-tabs button { all:unset; cursor:pointer; padding:7px 14px; border-radius:9px; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.co-tabs button.on { background:var(--nw-bg); color:var(--nw-fg); font-weight:650; box-shadow:0 0 0 1px var(--nw-line-soft); }
.co-tabs button:focus-visible { outline:2px solid var(--nw-accent); outline-offset:2px; }
.co-head { display:flex; gap:16px; align-items:center; }
.co-mark { flex:none; width:76px; height:76px; border-radius:18px; display:flex; flex-direction:column; align-items:center; justify-content:center; }
.co-mark b { font-size:38px; font-weight:800; line-height:1; }
.co-mark small { font-size:12px; font-weight:700; }
.co-say { display:flex; flex-direction:column; gap:4px; font-size:var(--nw-fs-text); line-height:1.5; min-width:0; }
.co-trend { font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.co-trend.up { color:color-mix(in oklab, var(--nw-benefit) 65%, var(--nw-fg)); }
.lt-A { background:#6cc4a0; color:#0f2a1f; } .lt-B { background:#9fd6a8; color:#17301d; } .lt-C { background:#e9c46a; color:#2e260d; }
.lt-D { background:#f0a35e; color:#331d08; } .lt-E { background:#e98a7a; color:#3a1510; }
.co-tiles { display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:10px; }
.co-tile { display:flex; flex-direction:column; gap:4px; padding:12px; border-radius:var(--nw-radius); background:var(--nw-surface); min-width:0; }
.co-tn { display:flex; justify-content:space-between; align-items:center; gap:6px; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.co-tn i { font-style:normal; font-weight:800; width:24px; height:24px; border-radius:7px; display:flex; align-items:center; justify-content:center; }
.co-tile b { font-size:var(--nw-fs-case); font-weight:650; font-variant-numeric:tabular-nums; }
.co-tile small { font-size:var(--nw-fs-small); color:var(--nw-fg2); line-height:1.4; }
.co-rows { display:flex; flex-direction:column; gap:8px; }
.co-h { font-weight:650; font-size:var(--nw-fs-text); }
.co-row { display:grid; grid-template-columns:110px minmax(0,1fr) auto minmax(0,1fr) 64px; gap:10px; align-items:start; padding:12px 14px;
  border-radius:var(--nw-radius); background:var(--nw-surface); font-size:var(--nw-fs-small); line-height:1.5; }
.co-nm { font-weight:650; font-size:var(--nw-fs-text); }
.co-ar { color:var(--nw-fg2); }
.co-bt { color:color-mix(in oklab, var(--nw-benefit) 65%, var(--nw-fg)); } .co-bt.calm { color:var(--nw-fg2); }
.co-g { text-align:right; font-variant-numeric:tabular-nums; } .co-g b { color:color-mix(in oklab, var(--nw-benefit) 65%, var(--nw-fg)); font-size:var(--nw-fs-text); }
.co-toa { display:flex; flex-direction:column; gap:4px; padding:12px 14px; border-radius:var(--nw-radius); font-size:var(--nw-fs-text); line-height:1.5;
  background:color-mix(in oklab, var(--nw-benefit) 12%, var(--nw-surface)); }
.co-foot { margin:0; font-size:var(--nw-fs-small); color:var(--nw-fg2); line-height:1.45; }
@container (max-width: 560px) {
  .co-row { grid-template-columns:minmax(0,1fr) 64px; }
  .co-nm { grid-column:1 / -1; } .co-ar { display:none; } .co-was, .co-bt { grid-column:1; } .co-g { grid-row:2 / span 2; grid-column:2; }
}
`;var jt=[["complete","mdi:page-layout-body","Compl\xE8te","en ce moment, aujourd\u2019hui, ce mois-ci, puis le d\xE9tail"],["tuile","mdi:dock-window","Tuile","en ce moment : une phrase, un chiffre"],["conseils","mdi:piggy-bank-outline","Conseils","ce qui ferait \xE9conomiser, en euros par an"],["soleil","mdi:solar-power-variant","Soleil","ce que les panneaux ont produit aujourd\u2019hui"],["chauffage","mdi:fire","Chauffage","avec Hestia Chauffage seulement : ce qu\u2019a co\xFBt\xE9 le chauffage ce mois-ci"],["veille","mdi:weather-night","Veille","ce qui tourne la nuit, les 30 derni\xE8res nuits"],["eau","mdi:water","Eau","les litres et les euros du mois"],["gaz","mdi:fire","Gaz","les m\xB3 ou kWh et les euros du mois, abonnement compris"],["appareils","mdi:power-plug","Appareils","ce que chaque appareil a consomm\xE9 aujourd\u2019hui"],["pointe","mdi:transmission-tower","Pointe","la plus forte puissance prise aujourd\u2019hui"],["contrat","mdi:file-document-outline","Contrat","vos heures creuses et vos prix, ce mois-ci"],["chauffe_eau","mdi:water-boiler","Chauffe-eau","son plan de chauffe et sa r\xE9serve d\u2019eau chaude"]],Mt=i=>{i.preventDefault(),history.pushState(null,"",i.currentTarget.getAttribute("href")??"/hestia/energie"),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0}))},ln=class extends G{static{this.properties={hass:{attribute:!1},config:{state:!0}}}static{this.styles=Ge`.note{color:var(--secondary-text-color);font-size:12px;line-height:1.6;margin:0 0 16px}a{color:var(--primary-color)}
  .formats{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:4px 0 16px}
  .formats button{all:unset;box-sizing:border-box;display:flex;flex-direction:column;gap:4px;padding:10px 12px;border:1px solid var(--divider-color);border-radius:12px;cursor:pointer;color:var(--primary-text-color);font-size:12px;line-height:1.45}
  .formats button:hover{border-color:var(--secondary-text-color)}
  .formats button:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
  .formats button.on{border:2px solid var(--primary-color);padding:9px 11px}
  .formats ha-icon{--mdc-icon-size:20px;color:var(--secondary-text-color)}.formats button.on ha-icon{color:var(--primary-color)}
  .formats b{font-size:14px;font-weight:500}.formats span{color:var(--secondary-text-color)}`}setConfig(s){this.config={...s}}set(s){let e={...this.config,...s};e.name||delete e.name,e.card==="complete"&&delete e.card,this.config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.config)return c;let s=this.config.card??"complete";return r`<p class="note">Choisissez ce que montre la carte. Le contrat, les réglages et les extensions se règlent dans
    <a href="/hestia/energie" @click=${Mt}>l’onglet Énergie</a>.</p>
   <div class="formats" role="radiogroup" aria-label="Format">${jt.map(([e,n,t,a])=>r`<button type="button" role="radio" aria-checked=${e===s}
     class=${e===s?"on":""} @click=${()=>{e!==s&&this.set({card:e})}}><ha-icon icon=${n}></ha-icon><b>${t}</b><span>${a}</span></button>`)}</div>
   <ha-form .hass=${this.hass} .data=${{name:this.config.name??""}} .schema=${[{name:"name",selector:{text:{}}}]}
     .computeLabel=${()=>"Titre facultatif"} .computeHelper=${()=>"Vide : \xAB Maison \xBB."}
     @value-changed=${e=>{e.stopPropagation(),this.set({name:(e.detail.value.name??"").trim()})}}></ha-form>`}};customElements.get("hestia-energy-card-editor")||customElements.define("hestia-energy-card-editor",ln);var he=new WeakMap;function Un(i,s){he.get(i)===s&&he.delete(i),clearTimeout(s.closing),s.stop?.then(e=>e()).catch(()=>{})}function Nn(i,s,e,n){let t=he.get(i),a={view:s,error:e,reload:n};if(t){clearTimeout(t.closing),t.closing=void 0;let l=t.last;l&&queueMicrotask(()=>{t.listeners.has(a)&&s(l)})}else{let l={listeners:new Set};t=l,he.set(i,l),l.stop=i.subscribeMessage(u=>{if(u.reload){Un(i,l);for(let f of[...l.listeners])f.reload();return}let p;if(u.changes){if(!l.last)return;p={...l.last,...u.changes};for(let f of u.removed??[])delete p[f]}else if(u.view)p=u.view;else return;l.last=p;for(let f of[...l.listeners])f.view(p)},{type:"hestia_energy/subscribe"}),l.stop.catch(u=>{he.get(i)===l&&he.delete(i);for(let p of[...l.listeners])p.error(u)})}let o=t;return o.listeners.add(a),()=>{!o.listeners.delete(a)||o.listeners.size||(clearTimeout(o.closing),o.closing=setTimeout(()=>{o.listeners.size||Un(i,o)},5e3))}}var Oe=["soleil","chauffage","veille","eau","gaz","appareils","pointe","contrat","chauffe_eau"],Ct=[["jour","Hier"],["semaine","Semaine"],["mois","Mois"]],In={jour:"que la veille",semaine:"que la semaine d\u2019avant",mois:"que le mois d\u2019avant, \xE0 la m\xEAme date"},Fn={hc:["--nw-cold","moon","creuses"],hp:["--nw-peak",null,"pleines"],soleil:["--nw-sun","sun","soleil"]},Kn=i=>i.id==="chauffe_eau_heures"?"heater":/vaisselle/i.test(i.nom??"")?"dish":/s[eè]che/i.test(i.nom??"")?"dryer":/linge|laver/i.test(i.nom??"")?"washer":"plug",pn=i=>{let s=Math.floor(i/60)%24,e=i%60;return e?`${s}\xA0h\xA0${String(e).padStart(2,"0")}`:`${s}\xA0h`},Gn={veille_haute:["moon","--nw-watch"],contrat_base:["doc","--nw-benefit"],jour_inhabituel:["home","--nw-home"],budget_mois:["doc","--nw-home"],chauffe_eau_heures:["drop","--nw-cold"],machine_heures:["clock","--nw-home"]},Yn={sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>',home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/></svg>',grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M8 21 11 3h2l3 18"/><path d="M5 7h14M6.5 12h11M9.5 16.5l5-4.5M14.5 16.5l-5-4.5"/></svg>',battery:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect x="7" y="4.5" width="10" height="16.5" rx="2.2"/><path d="M10 2.5h4M10 15h4M10 11h4"/></svg>',bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/></svg>',drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3s6.5 7 6.5 11.2A6.5 6.5 0 0 1 5.5 14.2C5.5 10 12 3 12 3z"/></svg>',clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/></svg>',plug:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0z"/><path d="M12 17v4"/></svg>',doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h8.5L19 7.5V21H6z"/><path d="M14 3v5h5M9 12.5h7M9 16.5h7"/></svg>',flame:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21.5a6.5 6.5 0 0 0 6.5-6.5c0-4.5-4-6.5-4.5-11-2.5 2-4 4.5-4 7-1-.5-2-1.8-2.2-3C6.5 9.8 5.5 12.3 5.5 15a6.5 6.5 0 0 0 6.5 6.5z"/></svg>',washer:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="3" width="15" height="18" rx="2.5"/><circle cx="12" cy="13.5" r="4.3"/><path d="M8 6.5h1.5M13 6.5h3"/></svg>',dryer:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="3" width="15" height="18" rx="2.5"/><circle cx="12" cy="13.5" r="4.3"/><path d="M8 6.5h1.5M10 13.8c.7-.8 1.3-.8 2 0s1.3.8 2 0"/></svg>',dish:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="3" width="15" height="18" rx="2.5"/><path d="M4.5 8h15M8 5.5h1.5"/><path d="M8.5 17.5a3.5 3.5 0 0 1 7 0M12 14v-1.5"/></svg>',heater:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="16" rx="5.5"/><path d="M9.5 18.5v3M14.5 18.5v3M12 7.5c-1.4 1.8-2 2.8-2 3.8a2 2 0 0 0 4 0c0-1-.6-2-2-3.8z"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',chev:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>'},R=i=>Vn(Yn[i]??Yn.bolt),A=(i,s=1)=>{let e=i.toLocaleString("fr-FR",{maximumFractionDigits:s,minimumFractionDigits:0,useGrouping:!1}),[n,t]=e.split(",");return n.replace(/\B(?=(\d{3})+(?!\d))/g,"\u202F")+(t?","+t:"")},Ee=i=>i.toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2}),T=i=>i==null?"\u2014":A(i/1e3,1),$=i=>i==null?"\u2014":Math.abs(i)<10?Ee(i):A(i,0),ae=i=>i==null?"\u2014":Ee(i),Me=i=>i==null?"\u2014":A(Math.abs(i)>=100?Math.round(i/10)*10:Math.round(i),0),M=i=>i==null?"\u2014":A(i,Math.abs(i)<20?1:0),O=i=>i==null?"\u2014":Ee(i),At=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],ie=i=>{if(!i)return"hier";let s=new Date(i+"T12:00"),e=new Date;e.setHours(12,0,0,0);let n=Math.round((e.getTime()-s.getTime())/864e5);return n===1?"hier":n===2?"avant-hier":At[s.getDay()]},Ue=i=>i.charAt(0).toUpperCase()+i.slice(1),Jn=i=>{i.preventDefault(),history.pushState(null,"",i.currentTarget.getAttribute("href")??"/hestia/energie"),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0}))},Se=["janvier","f\xE9vrier","mars","avril","mai","juin","juillet","ao\xFBt","septembre","octobre","novembre","d\xE9cembre"],St=["janv.","f\xE9vr.","mars","avr.","mai","juin","juil.","ao\xFBt","sept.","oct.","nov.","d\xE9c."],Xn={bleu:"ok",vert:"benefit",orange:"action",rouge:"urgent"},zt={bleu:"--nw-benefit",vert:"--nw-benefit",orange:"--nw-act",rouge:"--nw-alert"},qt={fuite_eau:"drop",disjoncteur:"bolt",chauffe_eau_reseau:"drop",soleil_en_trop:"sun",soleil_machine_ok:"sun",soleil_chaleur:"sun",machines_ensemble:"plug",machine_sans_soleil:"sun",machine_heures_pleines:"clock",oublie:"plug",rien_hc:"clock",rien_hc_bientot:"clock",rien_soleil_juste:"sun",rien_soleil_petit:"sun",rien_soleil_plus_tard:"sun",rien:"home",jour_rouge:"bolt",jour_rouge_demain:"clock"},Qn={bleu:"--nw-cold",blanc:"--nw-fg",rouge:"--nw-alert"},U=i=>i===12?"midi":i===0||i===24?"minuit":`${i}\xA0h`,oe=i=>i.replace(/ /g,"\xA0"),F=i=>i.getHours()+"\xA0h\xA0"+String(i.getMinutes()).padStart(2,"0"),qe=i=>new Date(i+"T12:00:00"),nt=i=>{let s=qe(i).getDate();return s===1?"1er":String(s)},ze=i=>`${nt(i)} ${Se[qe(i).getMonth()]}`,Zn=i=>i<=.3?"un quart":i<=.4?"un tiers":i<=.58?"la moiti\xE9":i<=.7?"deux tiers":i<=.85?"trois quarts":"presque tout",dn=i=>{let s=i.match(/(\d+) h(?: (\d+))?/);return s?Number(s[1])*60+(s[2]?Number(s[2]):0):0};function me(i){return(i??[]).flatMap(([s,e])=>{let n=dn(s),t=dn(e);return t>n?[[n,t]]:[[n,1440],[0,t]]})}var Ne=i=>i.length>0&&i.every(([s,e])=>s>=1200||e<=570);function Ce(i,s){let e=Math.max(...i.map(n=>n.v),0)||1;return r`<div class="hb" style="--c:var(${s})">${i.map(n=>r`<span class="n${n.muted?" muted":""}"><span>${n.n}</span>${n.live?r`<span class="live">${n.live}</span>`:c}</span>
  <span class="t${n.dash?" dash":""}"><i class=${n.soft?"soft":""} style="width:${Math.max(1,n.v/e*100)}%"></i></span>
  <span class="v${n.muted?" muted":""}">${n.txt}${n.sub?r`<small>${n.sub}</small>`:c}</span>`)}</div>`}function et(i,s){let e=i.filter((a,o)=>o<5||a.live),n=i.filter(a=>!e.includes(a));if(n.length<2)return i;let t=n.reduce((a,o)=>a+o.v,0);return[...e,{n:`Et ${n.length} autres`,v:t,txt:s(t),muted:!0,soft:!0}]}function Ae(i,s,e={}){let n=Math.max(...i.map(l=>l??0),0),t=e.max??(n*1.15||1),a=n>0?i.indexOf(n):-1,o=i.length;return r`<div class="cols${e.tall?" tall":""}" style="--c:var(${s})">${i.map((l,u)=>{let p=l==null?2:Math.max(2,l/t*100);return r`<div class="c${e.bands?.(u)?" band":""}">${u===a&&e.pin?r`<span class="pin ${u<2?"l":u>o-3?"r":""}" style="bottom:${p}%">${e.pin(l)}</span>`:c}<i class="${l==null?"none":""}${e.part===u?" part":""}" style="height:${p}%"></i></div>`})}
  ${e.limit?r`<div class="limit" style="bottom:${e.limit/t*100}%"><span>${e.limitLabel}</span></div>`:c}</div>`}var un=r`<div class="ticks"><span>0 h</span><span>6 h</span><span>12 h</span><span>18 h</span><span>24 h</span></div>`,hn=class extends G{constructor(){super();this._config={type:"custom:hestia-energy-card",card:"complete"};this._sheetKey=e=>{if(e.key==="Escape"){e.stopPropagation(),this._open=void 0;return}if(e.key!=="Tab")return;let n=this.renderRoot.querySelector(".sheet");if(!n)return;let t=[...n.querySelectorAll('button,[href],input,select,[tabindex]:not([tabindex="-1"])')].filter(u=>!u.hasAttribute("disabled"));if(!t.length){e.preventDefault(),n.focus();return}let a=t[0],o=t[t.length-1],l=this.renderRoot.activeElement;e.shiftKey&&(l===a||l===n)?(e.preventDefault(),o.focus()):!e.shiftKey&&l===o&&(e.preventDefault(),a.focus())};this._folded=new Set}static{this.styles=[be(Bn),be(On)]}static{this.properties={preview:{type:Boolean},editMode:{type:Boolean},_span:{state:!0},_view:{state:!0},_open:{state:!0},_folded:{state:!0},_error:{state:!0},_hover:{state:!0},_pin:{state:!0}}}static getStubConfig(){return{card:"complete"}}static getConfigElement(){return document.createElement("hestia-energy-card-editor")}setConfig(e){let n=e.card??"complete";if(n!=="complete"&&n!=="tuile"&&n!=="conseils"&&!Oe.includes(n))throw new Error(`card: ${n} ? (complete, tuile, conseils, ${Oe.join(", ")})`);this._config={...e,card:n}}getCardSize(){return this._config.card==="tuile"?2:8}getGridOptions(){let e=this._config.card;return e==="complete"||e==="conseils"?{columns:"full",rows:"auto"}:{columns:12,rows:"auto",min_columns:6}}set hass(e){let n=this._hass?.connection!==e.connection;this._hass=e,(n||!this._stop&&this._again===void 0)&&this._follow()}connectedCallback(){super.connectedCallback(),this._follow()}disconnectedCallback(){super.disconnectedCallback(),this._unfollow()}_unfollow(){this._stop?.(),this._stop=void 0,window.clearTimeout(this._again),this._again=void 0}_follow(){this._unfollow(),!(!this._hass||!this.isConnected)&&(this._stop=Nn(this._hass.connection,e=>{this._view=e,this._error=void 0},e=>{this._stop=void 0,this._error=e.message??"Hestia \xC9nergie ne r\xE9pond pas.",this._again=window.setTimeout(()=>this._follow(),3e4)},()=>{this._stop=void 0,this._again=window.setTimeout(()=>this._follow(),2e3)}))}render(){let e=this._view;if(this._error&&!e)return r`<ha-card><div class="empty">${this._error}</div></ha-card>`;if(!e||!e.pret)return r`<ha-card><div class="empty">Hestia Énergie lit la page Énergie…</div></ha-card>`;let n=this._config.card,t=n==="chauffage"&&!e.cout_chauffage&&!this.preview&&!this.editMode;return this.style.display=t?"none":"",t?c:n==="tuile"?this._tile(e):n==="conseils"?this._advice(e):n!=="complete"?r`<ha-card>${this._detail(e,n,!1)}</ha-card>`:r`${this._full(e)}${this._sheet(e)}`}_sheet(e){return this._open?r`<div class="ov" @click=${n=>{n.target===n.currentTarget&&(this._open=void 0)}} @keydown=${this._sheetKey}>
   <ha-card class="sheet" role="dialog" aria-modal="true" tabindex="-1">${this._detail(e,this._open,!0)}</ha-card></div>`:c}updated(e){if(super.updated(e),!!e.has("_open"))if(this._open&&!e.get("_open")){let n=this.renderRoot.activeElement;this._opener=n instanceof HTMLElement?n:void 0;let t=this.renderRoot.querySelector(".sheet");(t?.querySelector(".d-close")??t)?.focus()}else this._open||(this._opener?.focus(),this._opener=void 0)}_name(){return this._config.name??"Maison"}_live(e){return!!(e.equipement.direct&&e.direct?.maison_w!=null)}_when(e){return e?.periode==="hc"?"en heures creuses":e?.periode==="hp"?"en heures pleines":""}_nowSay(e,n){let t=e.direct,a=t.maison_w??0,o=Math.min(t.soleil_w??0,a),l=t.achat_w??0,u=t.revente_w??0,p=t.batterie,f=Math.min(p?.decharge_w??0,Math.max(0,a-o)),m=p?.charge_w??0,h=this._when(t),d=t.prix!=null?r`<b>${$(l/1e3*t.prix)} € de l'heure</b>${h?`, ${h}`:""}`:null,g=n?r`La maison consomme <b>${T(a)} kW</b>. `:c,v=!!e.equipement.soleil&&o>=30,_=l>=30,y=N=>a>0?Math.round(N/a*100):0,j=r`le reste vient du réseau${d?r` : ${d}`:""}`,S=f>=30||m>=30,k=this._batteryLasts(t,S),D=this._paid(e)?"partent au r\xE9seau":"sont inject\xE9s dans le r\xE9seau";return v&&u>=30&&!_?r`${g}Le soleil couvre tout${m>=30?r`, charge la batterie (<b>${T(m)} kW</b>)`:""} et <b>${T(u)} kW</b> ${D}.${k}`:f>=30?_?r`${g}${v?r`Le soleil en couvre <b>${y(o)} %</b>, la batterie <b>${y(f)} %</b>`:r`La batterie en couvre <b>${y(f)} %</b>`} ; ${j}.${k}`:r`${g}${v?r`Le soleil en couvre <b>${y(o)} %</b>, la batterie le reste : <b>${T(f)} kW</b>.`:r`La batterie couvre toute la maison : <b>${T(f)} kW</b>.`}${k}`:v?_?n?r`${g}Le soleil en couvre <b>${y(o)} %</b>, ${j}.${k}`:r`Le soleil en donne <b>${T(o)} kW</b> ; ${j}.${k}`:r`${g}Le soleil couvre toute la maison${m>=30?r` et charge la batterie : <b>${T(m)} kW</b>`:""}.${k}`:m>=30&&_&&d?r`${g}Tout vient du réseau, la charge de la batterie aussi (<b>${T(m)} kW</b>) : ${d}.${k}`:d?r`${g}Tout vient du réseau : ${d}.${k}`:r`${g}${k}`}_paid(e){return(e.contrat?.revente??0)>0}_batteryLasts(e,n){let t=e.batterie;if(!t||t.pourcent==null)return c;let a=n?"Elle":"La batterie";if(t.pourcent>=99&&(t.decharge_w??0)<30)return r` ${a} est pleine.`;let o=r` ${a} est à <b>${t.pourcent} %</b>`;if(t.pleine_a)return r`${o} : pleine vers <b>${F(new Date(t.pleine_a))}</b> à ce rythme.`;if(!t.jusqu_a||(t.decharge_w??0)<30)return r`${o}.`;let l=new Date(t.jusqu_a),u=e.prochain_changement,p=u?new Date(u.a):null;if(e.periode==="hp"&&p&&u.periode==="hc"){let m=e.couleur==="rouge"?" du jour rouge":"";return l>=p?r`${o} : à ce rythme, elle couvre les heures pleines${m} jusqu'à <b>${F(p)}</b>.`:r`${o} : à ce rythme, jusque vers <b>${F(l)}</b>, avant la fin des heures pleines${m} (${F(p)}).`}let f=(l.getTime()-Date.now())/36e5;return f>=20?r`${o} : à ce rythme, de quoi tenir jusqu'à demain.`:r`${o} : à ce rythme, environ <b>${f<1?`${Math.max(5,Math.round(f*12)*5)}\xA0min`:`${A(f,f<3?1:0)}\xA0h`}</b>, jusque vers ${F(l)}.`}_tile(e){let n=e.direct?.bandeau,t=n?zt[n.couleur]??"--nw-benefit":"--nw-benefit",a=this._live(e),o=n?[n.pastille,t]:void 0,l={ic:"home",c:"--nw-home",subject:"\xC9nergie",pill:o,over:!1},u=(e.pistes??[]).find(m=>m.euros_an!=null);if(a)return r`<ha-card class="tile">${this._ans({...l,period:"en ce moment",val:T(e.direct.maison_w),unit:"kW",cap:"pour toute la maison",why:n?.couleur==="bleu"&&u?r`Rien à faire maintenant. ${this._saySave(u)}`:this._nowSay(e,!1)})}</ha-card>`;let p=e.dernier_jour,f=ie(p?.jour);return p?r`<ha-card class="tile">${this._ans({...l,period:f,...p.euros!=null?{val:$(p.euros),unit:"\u20AC"}:{val:M(p.kwh_achetes),unit:"kWh"},cap:"pour toute la maison",why:u?this._saySave(u):p.euros!=null?r`<b>${M(p.kwh_achetes)} kWh</b> achetés au réseau${p.soleil_couvre!=null?r` ; le soleil a couvert <b>${p.soleil_couvre} %</b> de la maison`:""}.`:"Le prix sera connu avec le contrat."})}</ha-card>`:r`<ha-card class="tile">${this._ans({...l,period:"",msg:"Les premiers jours arrivent",why:"Enedis envoie chaque journ\xE9e le lendemain."})}</ha-card>`}_full(e){let n=e.direct?.bandeau,t=new Date,a=t.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})+" \xB7 "+F(t),o=this._clock(e),l=[o&&!this._live(e)?c:this._nowSection(e),this._todaySection(e),this._monthSection(e)].filter(u=>u!==c);return r`<ha-card>
   <div class="head"><div style="min-width:0"><div class="nw-label">Énergie</div><div class="nw-title">${this._name()}</div></div><div class="when">${a}</div></div>
   ${o??(n&&this._live(e)?r`<div class="nw-band nw-glass" data-level=${Xn[n.couleur]??"ok"}><div class="nw-band-row"><span class="nw-band-pic box">${R(qt[n.id]??"home")}</span>
    <div class="nw-band-text"><p class="nw-band-kicker">En ce moment</p><p class="nw-band-title">${n.titre}</p>${n.pourquoi||this._periodSay(e)?r`<p class="nw-band-line">${n.pourquoi||this._periodSay(e)}</p>`:c}</div></div></div>`:c)}
   <div class="periods${l.length===2?" two":""}">${l}</div>
   ${e.usage?this._section("usage","Votre contrat, bien utilis\xE9","sur 12 mois",this._usage(e)):c}
   ${this._coachOf(e)?this._section("save","Pour \xE9conomiser",this._coachSum(e),this._coach(e)):e.pistes?.length?this._section("save","Pour \xE9conomiser","sur 12 mois, en euros",r`<div class="pistes better">${e.pistes.slice(0,6).map(u=>u.maintenant?this._better(u):this._piste(u))}</div>`):c}
   ${this._section("more","En d\xE9tail","touchez pour ouvrir",r`<div class="more">${this._goes(e)}</div>`)}
  </ha-card>`}_clock(e){let n=e.heures?.aujourdhui??[],t=e.heures?.hier??[],a=n.some(b=>b.achat!=null),o=a?n:t;if(!o.some(b=>b.achat!=null))return;let l=new Date,u=l.getHours()+l.getMinutes()/60,p=me(e.heures_creuses),f=b=>p.some(([z,H])=>b*60+30>=z&&b*60+30<H),m=Math.max(.3,...o.map(b=>b.achat??0),...a?t.map(b=>b.achat??0):[]),h=Math.max(.3,...o.map(b=>b.soleil??0)),d=170,g=98,v=46,_=86,y=32,j=b=>b/24*Math.PI*2-Math.PI/2,S=(b,z)=>`${(d+Math.cos(j(b))*z).toFixed(1)} ${(d+Math.sin(j(b))*z).toFixed(1)}`,k=(b,z,H)=>`M${S(b+.5,z)} L${S(b+.5,H)} `,D=e.contrat,N=D?.prix_hp??null,q=D?.prix_hc??null,E=D?.prix_base??null,V=b=>D?.option==="base"?E:D?.option==="hphc"?f(b)?q:N:null,B=[],W=0,K=!1,w=!1;for(let b=0;b<24;b++){let z=o[b],H=a&&b>l.getHours(),Z=H?t[b]?.achat??null:z?.achat??null,Re=H?null:(z?.soleil??0)>=.01?z.soleil:null;!H&&Z!=null&&(W+=Z),Re!=null&&(K=!0),H&&Z!=null&&(w=!0),B.push({i:b,cls:H?"next":f(b)?"off":"peak",val:Z,sun:Re,future:H})}let C=b=>b<1?A(b,2):M(b),x=this._pin??this._hover,L=(b,z)=>{let H=Math.abs(b-z);return Math.min(H,24-H)},le=b=>x==null?0:L(b,x)===0?16:L(b,x)===1?5:0,Le=b=>{let z=b.val!=null?V(b.i):null;return`de ${U(b.i)} \xE0 ${U(b.i+1)} : ${b.val!=null?`${C(b.val)} kWh ${b.future?"hier":"achet\xE9s"}`:"rien de mesur\xE9"}${z!=null&&b.val!=null?`, environ ${Ee(b.val*z)} \u20AC`:""}${b.sun!=null?`, ${C(b.sun)} kWh de soleil`:""}`},st=B.map(b=>{let z=le(b.i),H=x==null?"":L(b.i,x)===0?" on":L(b.i,x)===1?" near":" far";return P`<g class=${`h${H}`}>${b.val!=null?P`<path class=${b.cls} d=${k(b.i,g-(z?2:0),g+3+b.val/m*v+z)}></path>`:c}
    ${b.sun!=null?P`<path class="sun" d=${k(b.i,_+(z?2:0),_-3-b.sun/h*y-z*.6)}></path>`:c}</g>`}),He=b=>{this._hover=b},gn=b=>{this._pin=this._pin===b?void 0:b},rt=B.map(b=>P`<path class="hit" d=${k(b.i,44,164)} tabindex="0" role="button" aria-label=${Le(b)} aria-pressed=${this._pin===b.i?"true":"false"}
   @pointerenter=${()=>He(b.i)} @focus=${()=>He(b.i)} @blur=${()=>He()} @click=${()=>gn(b.i)}
   @keydown=${z=>{z.key==="Enter"||z.key===" "?(z.preventDefault(),gn(b.i)):z.key==="Escape"&&(this._pin=void 0)}}></path>`),fe=this._live(e),X=e.direct,ne=X?.bandeau,fn=e.jusqu_ici,Q=e.dernier_jour,wn=fe?[`${T(X.maison_w)} kW`,"en ce moment"]:a&&fn?.euros!=null?[`${$(fn.euros)} \u20AC`,"depuis minuit"]:!a&&Q?.euros!=null?[`${$(Q.euros)} \u20AC`,ie(Q.jour)]:[`${M(W)} kWh`,a?"depuis minuit":ie(Q?.jour)],I=x!=null?B[x]:void 0,ue=I?[I.val!=null?`${C(I.val)} kWh`:"\u2014",`${U(I.i)} \u2013 ${U(I.i+1)}${I.future?" \xB7 hier":""}`,[I.val!=null&&V(I.i)!=null?`\u2248 ${Ee(I.val*V(I.i))} \u20AC`:"",I.sun!=null?`soleil ${C(I.sun)} kWh`:""].filter(Boolean).join(" \xB7 ")]:[wn[0],wn[1],""],ce=a?e.jour?.soleil_kwh:Q?.soleil_kwh,at=X?.prix!=null&&!(e.contrat?.a_confirmer??[]).includes("option"),it=X?.prochain_changement?` jusqu'\xE0 ${F(new Date(X.prochain_changement.a))}`:"",bn=this._tempo(X),vn=[...bn?[bn]:[],...at?[["Le kWh maintenant",`${O(X.prix)} \u20AC`,`${this._when(X)}${it}`.trim()||"\xE0 toute heure","--nw-home"]]:[],...a&&e.pointe?[["Heure la plus charg\xE9e",`${T(e.pointe.kw*1e3)} kW`,`entre ${U(e.pointe.h)} et ${U(e.pointe.h+1)}`,"--nw-grid"]]:[],...e.equipement.soleil&&ce!=null&&ce>=.05?[["Soleil",`${M(ce)} kWh`,a?"produits aujourd'hui":`produits ${ie(Q?.jour)}`,"--nw-sun"]]:[]],ot=fe&&ne?ne.titre:`${a?"Aujourd'hui":Ue(ie(Q?.jour))}, en un tour d'horloge`,xn=fe&&ne?ne.pourquoi||this._periodSay(e):a?"":"Le compteur envoie chaque journ\xE9e le lendemain.",lt=`${a?"Aujourd'hui":Ue(ie(Q?.jour))} heure par heure : ${M(W)} kWh achet\xE9s au r\xE9seau${ce!=null&&ce>=.05?`, ${M(ce)} kWh de soleil`:""}.`,Pe=(b,z,H,Z=4)=>{let[Re,ut]=S(b,g+v+16).split(" ");return P`<text x=${Re} y=${Number(ut)+Z} text-anchor=${H}>${z}</text>`};return r`<div class="clock" data-level=${fe&&ne?Xn[ne.couleur]??"ok":"ok"}>
   <svg class="dial" viewBox="0 0 340 340" role="group" aria-label=${lt} @pointerleave=${()=>He()}>
    <circle class="ring" cx="170" cy="170" r=${g}></circle>
    <g class=${`bars${x!=null?" picking":""}`}>${st}</g>
    ${Pe(0,"0 h","middle",0)}${Pe(6,"6 h","end")}${Pe(12,"12 h","middle",7)}${Pe(18,"18 h","start")}
    ${a?P`<path class="hand" d=${`M${S(u,g-6)} L${S(u,g+v+6)}`}></path>
     <circle class="ping" cx=${S(u,g+v+6).split(" ")[0]} cy=${S(u,g+v+6).split(" ")[1]} r="4.5"></circle>
     <circle class="tip" cx=${S(u,g+v+6).split(" ")[0]} cy=${S(u,g+v+6).split(" ")[1]} r="4.5"></circle>`:c}
    <text class=${`cv${I?" pk":""}`} x="170" y=${ue[2]?166:172}>${ue[0]}</text><text class="cl" x="170" y=${ue[2]?188:194}>${ue[1]}</text>
    ${ue[2]?P`<text class="cl cs" x="170" y="206">${ue[2]}</text>`:c}
    <g class="hits">${rt}</g>
   </svg>
   <div class="ct">
    ${fe&&ne?r`<p class="nw-label">En ce moment</p>`:c}
    <p class="ctt">${ot}</p>${xn?r`<p class="ans-w">${xn}</p>`:c}
    ${vn.length?r`<div class="cstats">${vn.map(([b,z,H,Z])=>r`<div class="cstat" style="--c:var(${Z})"><span>${b}</span><b>${z}</b><small>${H}</small></div>`)}</div>`:c}
    <div class="nw-legend"><span><i style="--c:var(--nw-home)"></i>acheté en heures pleines</span>${p.length?r`<span><i style="--c:var(--nw-cold)"></i>en heures creuses</span>`:c}
     ${K?r`<span><i style="--c:var(--nw-sun)"></i>soleil, vers le centre</span>`:c}${w?r`<span><i style="--c:color-mix(in srgb, var(--nw-fg) 18%, transparent)"></i>hier, aux heures à venir</span>`:c}
     <span class="hint">touchez une heure pour ses chiffres</span></div>
   </div>
  </div>`}_tempo(e){let n=e?.couleur,t=e?.couleur_demain;return!n&&!t?null:t==="rouge"&&n!=="rouge"?["Tempo demain","Rouge",n?`jour ${n} aujourd'hui`:"de 6 h \xE0 6 h",Qn.rouge]:["Tempo aujourd'hui",Ue(n??"\u2014"),t?`demain ${t}`:"demain pas encore connu",Qn[n??""]??"--nw-fg"]}_periodSay(e){let n=e.direct,t=n?.prochain_changement;if(!t||n?.periode!=="hp"&&n?.periode!=="hc")return"";let a=new Date(t.a),o=n.periode==="hp"?"Heures pleines":"Heures creuses",l=a.getHours()*60+a.getMinutes(),u=(e.heures_creuses??[]).find(([f])=>dn(f)===l),p=t.periode==="hc"&&u?`, puis heures creuses jusqu'\xE0 ${oe(u[1])}`:"";return`${o} jusqu'\xE0 ${F(a)}${p}.`}_section(e,n,t,a){let o=!this._folded.has(e);return r`<div class="sec"><button class="nw-fold-head" aria-expanded=${String(o)} @click=${()=>{let l=new Set(this._folded);o?l.add(e):l.delete(e),this._folded=l}}>
   <span class="nw-title">${n}</span><span class="nw-sum">${t}</span><span class="nw-chevron">${R("chev")}</span></button>${o?a:c}</div>`}_flow(e){let n=e.direct,t=(n.periode??"").includes("hc"),a=t?"--nw-cold":"--nw-level3",o=e.equipement.soleil?Math.max(0,n.soleil_w??0):null,l=Math.max(0,n.maison_w??0),u=(n.achat_w??0)>=30,p=!u&&(n.revente_w??0)>=30,f=o==null?0:Math.min(o,l),m=n.batterie,h=q=>q<1e3?`${A(q,0)} W`:`${A(q/1e3,2)} kW`,d=(q,E,V,B,W,K=!1,w=c)=>r`<div class="fnode${K?" dim":""}" style="--c:var(${E});--a:${Math.min(1,Math.max(.25,W)).toFixed(2)}"><span class="fdot">${R(q)}</span><span class="fl">${B}</span><span class="fv">${V}</span>${w}</div>`,g=(q,E,V,B=!1)=>{let W=E>=30,K=W?Math.max(1.2,3.2-E/1500):0;return r`<div class="flink${W?"":" off"}${B?" back":""}" style="--c:var(${q});--dur:${K.toFixed(2)}s"><span class="fsay">${W?r`<b>${V[0]}</b><span>${V[1]}</span>`:""}</span><span class="fline">${W?r`<i></i><i></i><i></i>`:c}</span></div>`},v=u?n.achat_w:p?n.revente_w:0,_=u?[`\u2199 ${h(v)}`,"achet\xE9s"]:[`\u2197 ${h(v)}`,this._paid(e)?"revendus":"inject\xE9s"],y=(m?.decharge_w??0)>=30,j=!y&&(m?.charge_w??0)>=30,S=y?m.decharge_w:j?m.charge_w:0,k=m?.pourcent,D=m?r`<div class="fbat${y||j?"":" rest"}" style="--c:var(--nw-battery);--dur:${Math.max(1.2,3.2-S/1500).toFixed(2)}s;--p:${k??0}">
    <span class="fvline${y?" up":""}">${y||j?r`<i></i><i></i><i></i>`:c}</span>
    <span class="fbat-n"><span class="fring${k==null?" none":""}"><span class="fdot">${R("battery")}</span></span>
     <span class="fbat-t"><span class="fl">Batterie${k!=null?r` · <b>${k} %</b>`:""}</span>
      <span class="fv">${y?`\u2191 ${h(S)}`:j?`\u2193 ${h(S)}`:"au repos"}</span>${y||j?r`<small>${y?"vers la maison":"en charge"}</small>`:c}</span></span></div>`:c,N=e.eau&&e.eau.jour_l>0?r`<span class="fw">${R("drop")}${A(e.eau.jour_l,0)} L d'eau aujourd'hui</span>`:c;return r`<div class="flow2${o==null?" two":""}">
   ${o!=null?r`${d("sun","--nw-prod",h(o),"Production",o/1500,o<30)}${g("--nw-prod",f,[h(f),"en direct"])}`:c}
   ${d("home",a,h(l),"Maison",l/1500,!1,N)}
   ${g(a,v,_,u)}
   ${d("grid",a,`${p?"+":""}${h(v)}`,"R\xE9seau",v/1500,!u&&!p)}
   ${D}
  </div>`}_nowSection(e){let n=e.direct;if(!n)return c;if(!this._live(e)){if(n.prix==null||(e.contrat?.a_confirmer??[]).includes("option"))return c;let t=n.prochain_changement?` jusqu'\xE0 ${F(new Date(n.prochain_changement.a))}`:"";return this._section("now","En ce moment",this._when(n),r`<div class="lines"><div class="line"><span class="ico" style="--c:var(--nw-grid)">${R("clock")}</span>
    <span>Le kWh coûte <b>${O(n.prix)} €</b>${this._when(n)?` ${this._when(n)}`:""}${t}.${n.couleur_demain?` Demain, jour ${n.couleur_demain}.`:""}</span></div></div>`)}return this._section("now","En ce moment",`${T(n.maison_w)}\xA0kW pour toute la maison`,r`${this._flow(e)}
   <div class="lines"><div class="line"><span class="ico" style="--c:var(--nw-home)">${R("home")}</span><span>${this._nowSay(e,!0)}</span></div></div>`)}_todaySection(e){let n=e.jusqu_ici;if(n){let a=new Date(n.jusqu_a).getHours(),o=n.euros!=null&&n.hier_euros!=null,l=o?n.euros:n.kwh,u=o?n.hier_euros:n.hier_kwh,p=l-u,f=o?Math.abs(p)<.1:Math.abs(p)<.5,m=o?"\u20AC":"kWh",h=d=>o?$(d):M(d);return this._section("today","Aujourd'hui","depuis minuit",r`<div class="big"><b>${h(l)} ${m}</b><span>${o?"d\xE9pens\xE9s":"consomm\xE9s"} depuis minuit</span></div>
    <p class="say">${f?r`Comme hier à la même heure.`:r`<b>${h(Math.abs(p))} ${m} de ${p>0?"plus":"moins"}</b> qu'hier à la même heure.`}</p>
    ${Ce([{n:"Aujourd'hui",v:l,txt:`${h(l)} ${m}`},{n:`Hier \xE0 ${U(a)}`,v:u,txt:`${h(u)} ${m}`,muted:!0,soft:!0}],"--nw-home")}`)}let t=e.dernier_jour;return t?this._section("today",Ue(ie(t.jour)),"toute la journ\xE9e",r`<div class="big"><b>${t.euros!=null?`${$(t.euros)}\xA0\u20AC`:`${M(t.kwh_achetes)}\xA0kWh`}</b><span>${t.euros!=null?"pour toute la journ\xE9e":"achet\xE9s au r\xE9seau"}</span></div>
   ${t.euros!=null?r`<p class="say"><b>${M(t.kwh_achetes)} kWh</b> achetés au réseau${t.soleil_couvre!=null?r` ; le soleil a couvert <b>${t.soleil_couvre} %</b> de la maison`:""}.</p>`:c}`):c}_monthSection(e){let n=e.mois;if(!n)return c;let t=new Date,a=n.euros??n.euros_energie,o=e.mois_an_dernier,l=e.projection,u=o?.euros!=null?` L'an dernier, ${Se[t.getMonth()]} avait co\xFBt\xE9 ${$(o.euros)}\xA0\u20AC.`:"";return this._section("month","Ce mois-ci",`depuis le 1er ${Se[t.getMonth()]}`,r`<div class="big"><b>${a!=null?`${ae(a)}\xA0\u20AC`:`${M(n.kwh_achetes)}\xA0kWh`}</b><span>${a==null?"achet\xE9s au r\xE9seau":n.euros!=null?"abonnement compris":"sans l'abonnement"}</span></div>
   ${l!=null?r`<p class="say">Au même rythme, <b>environ ${$(l)} €</b> à la fin du mois.${u}</p>
    <div><div class="track" style="--c:var(--nw-ok)"><i style="width:${Math.min(100,(a??0)/l*100)}%"></i></div>
     <div class="track-l"><span>déjà <b>${$(a)} €</b></span><span>fin du mois <b>${$(l)} €</b></span></div></div>`:u?r`<p class="say">${u.trim()}</p>`:c}`)}_go(e,n,t,a,o,l,u){let[p,f]=a.split(" \xB7 ");return r`<button class="go" style="--c:var(${t})" @click=${()=>{this._open=e}}><span class="g-h"><span class="ico">${R(n)}</span><span class="g-t">${p}<small>${f}</small></span><span class="ar">›</span></span>
   <span class="g-v">${o}<small>${l}</small></span><span class="g-s">${u}</span></button>`}_goes(e){let n=[],t=e.jour;e.equipement.soleil&&t?.soleil_kwh!=null&&n.push(this._go("soleil","sun","--nw-sun","Soleil \xB7 aujourd'hui",M(t.soleil_kwh),"kWh produits",t.soleil_garde!=null?`La maison en a gard\xE9 ${t.soleil_garde}\xA0%.`:t.soleil_kwh>0?"Une partie de la production n'a pas \xE9t\xE9 mesur\xE9e.":"Rien encore aujourd'hui."));let a=e.cout_chauffage;a&&n.push(this._go("chauffage","flame","--nw-heat","Chauffage \xB7 ce mois-ci",a.mois.chauffage_eur!=null?$(a.mois.chauffage_eur):"\u2014","\u20AC",a.aujourdhui.chauffage_eur!=null?`Aujourd'hui ${$(a.aujourdhui.chauffage_eur)} \u20AC, compt\xE9 par Hestia Chauffage.`:"Compt\xE9 par Hestia Chauffage.")),e.veille&&n.push(this._go("veille","moon","--nw-watch","Veille \xB7 chaque nuit",String(e.veille.w),"W quand tout dort",e.veille.euros_par_an!=null?`Environ ${Me(e.veille.euros_par_an)}\xA0\u20AC par an.`:"Ce que tire la maison quand tout dort."));let o=e.eau,l=e.direct?.fuite?.minutes;o&&n.push(this._go("eau","drop","--nw-water","Eau \xB7 ce mois-ci",o.mois_euros!=null?ae(o.mois_euros):A(o.mois_l,0),o.mois_euros!=null?"\u20AC":"litres",`${o.mois_euros!=null?`${A(o.mois_l,0)}\xA0litres. `:""}${l?`L'eau coule depuis ${Math.round(l)}\xA0min.`:"Pas de fuite."}`));let u=e.gaz;u&&n.push(this._go("gaz","flame","--nw-act","Gaz \xB7 ce mois-ci",u.mois.euros!=null?ae(u.mois.euros):A(u.mois.q,u.unite==="m\xB3"?1:0),u.mois.euros!=null?"\u20AC":u.unite,`${u.mois.euros!=null?`${A(u.mois.q,u.unite==="m\xB3"?1:0)} ${u.unite}. `:""}${u.mois.fin_de_mois!=null?`Environ ${$(u.mois.fin_de_mois)} \u20AC pour le mois.`:"Chauffage, cuisine et eau chaude ensemble."}`));let p=e.appareils_jour?.appareils?.[0];p&&n.push(this._go("appareils","plug","--nw-home","Appareils \xB7 aujourd'hui",M(p.kwh),`kWh \xB7 ${p.nom}`,"Celui qui a le plus consomm\xE9."));let f=e.pointe;f&&n.push(this._go("pointe","bolt","--nw-grid","Pointe \xB7 aujourd'hui",T(f.kw*1e3),"kW au plus fort",e.contrat?.kva?`Sur ${e.contrat.kva}\xA0kVA : ${f.part!=null&&f.part>=.7?"pr\xE8s de la limite":"de la marge"}.`:"L'heure la plus charg\xE9e."));let m=e.chauffe_eau;m&&n.push(this._go("chauffe_eau","heater","--nw-water",`Chauffe-eau \xB7 ${m.simulation?"simulation":"pilot\xE9"}`,(m.reserve_reelle??m.reserve)!=null?String(m.reserve_reelle??m.reserve):"\u2014","% de r\xE9serve",m.chauffer?Et[m.raison]??"Il chauffe.":m.prochaine_chauffe?`Prochaine chauffe \xE0 ${F(new Date(m.prochaine_chauffe))}.`:"Pas de chauffe pr\xE9vue."));let h=e.contrat;return h?.option==="hphc"&&h.part_hc!=null?n.push(this._go("contrat","doc","--nw-benefit","Contrat \xB7 ce mois-ci",String(Math.round(h.part_hc*100)),Ne(me(e.heures_creuses))?"% la nuit":"% en heures creuses","de vos achats en heures creuses.")):h&&n.push(this._go("contrat","doc","--nw-benefit","Contrat \xB7 ce mois-ci",h.option==="tempo"?"Tempo":h.option==="hphc"?"HP / HC":"Base",h.kva?` \xB7 ${h.kva}\xA0kVA`:"",h.option==="base"&&h.prix_base!=null?`${O(h.prix_base)}\xA0\u20AC le kWh \xE0 toute heure.`:"Vos prix et vos heures.")),n}_usage(e){let n=e.usage,t=Ne(me(e.heures_creuses)),a=t?"la nuit":"en heures creuses",o=n.appareils.find(j=>j.type==="chauffe_eau"&&j.euros_an>=2),l=j=>Math.round(j*100),u=n.part_hc_chauffe_eau!=null&&o&&n.part_hc_chauffe_eau-n.part_hc>=.02?n.part_hc_chauffe_eau:null,p=e.contrat?.part_hc,f=r`<div class="u-gauge"><p class="u-k">Vos achats pris ${a}</p>
    <p class="u-v"><b>${l(n.part_hc)} %</b>${u!=null?r`<span>→ <b class="ok">${l(u)} %</b> avec le chauffe-eau ${a}</span>`:c}</p>
    <div class="track" style="--c:var(--nw-cold)">${u!=null?r`<i class="next" style="width:${u*100}%"></i>`:c}<i style="width:${n.part_hc*100}%"></i>
     ${n.seuil_hc!=null?r`<span class="mark" style="left:${Math.min(100,n.seuil_hc*100)}%"></span>`:c}</div>
    <div class="track-l"><span>sur 12 mois</span>${n.seuil_hc!=null?r`<span>rentable dès <b>${l(n.seuil_hc)} %</b></span>`:c}</div>
    ${p!=null&&Math.abs(p-n.part_hc)>=.05?r`<p class="u-n">Ce mois-ci : ${l(p)} %.${p<n.part_hc&&o?" En hiver, le chauffe-eau chauffe sans soleil, en heures pleines.":""}</p>`:c}</div>`,m=n.puissance,h=m?.plus_bas,d=m&&h?r`<p class="u-n u-kva">${h.jours_au_dessus===0&&h.euros_an!=null&&h.euros_an>=5?r`Puissance : <b>${h.kva} kVA suffiraient</b>, ${A(h.euros_an,0)} € de moins par an d'abonnement. Votre plus forte pointe : ${T(m.pointe_w)} kW.`:r`Puissance : <b>gardez ${m.kva} kVA</b>. La maison a dépassé ${h.kva} kW ${h.jours_au_dessus} jour${h.jours_au_dessus>1?"s":""} en 12 mois.`}</p>`:c,g=n.base_de_plus,v=o!=null&&g!=null&&g<0&&o.euros_an>-g,_=g==null?c:g>=0?r`<div class="u-verdict good"><p class="u-k">Votre option heures creuses</p><p class="u-big">C'est la bonne</p>
    <p class="u-n">En Base, ces 12 mois auraient coûté <b>${$(g)} € de plus</b>.${o?r` Avec le chauffe-eau ${a}, l'écart passerait à <b>${A(g+o.euros_an,0)} €</b>.`:""}</p>${d}</div>`:r`<div class="u-verdict"><p class="u-k">Votre option heures creuses</p><p class="u-big">${v?"Rentable, si\u2026":"La Base co\xFBterait moins"}</p>
    <p class="u-n">En Base, ces 12 mois auraient coûté <b>${$(-g)} € de moins</b>.${v?` Avec le chauffe-eau ${a}, les heures creuses redeviendraient rentables.`:""}</p>${d}</div>`,y=_===c?m&&h?r`<div class="u-verdict"><p class="u-k">Votre contrat</p>${d}</div>`:c:r`${_}`;return r`<div class="usage"><div class="u-top">${f}${y}</div></div>`}_machines(e){let n=e.usage;if(!n?.appareils.length)return c;let t=!!e.equipement.soleil,a=Ne(me(e.heures_creuses)),o=d=>Math.round(d*100),l=n.prix,u=r`${t&&l.soleil!=null?r`Au soleil, un kWh ne coûte que la revente perdue, <b>${O(l.soleil)} €</b> ; `:""}${a?"la nuit":"en heures creuses"}, <b>${O(l.hc)} €</b> ; en heures pleines, <b>${O(l.hp)} €</b>.`,p=r`<div class="mach">${n.appareils.map(d=>r`<span class="mn">${d.nom}<small>${M(d.kwh)} kWh par an</small></span>
    <span class="stack" role="img" aria-label="${t?`${o(d.soleil)}\xA0% au soleil, `:""}${o(d.nuit)} % ${a?"la nuit":"en heures creuses"}, ${o(d.pleines)} % en heures pleines">${t?r`<i style="width:${d.soleil*100}%;--c:var(--nw-sun)"></i>`:c}<i style="width:${d.nuit*100}%;--c:var(--nw-cold)"></i><i style="width:${d.pleines*100}%;--c:var(--nw-home)"></i></span>
    <span class="me">${d.euros_an>=1?r`<b>${A(d.euros_an,0)} €</b><small>par an</small>`:r`<small>rien à gagner</small>`}</span>`)}</div>
   <div class="nw-legend">${t?r`<span><i style="--c:var(--nw-sun)"></i>au soleil</span>`:c}<span><i style="--c:var(--nw-cold)"></i>${a?"la nuit":"en heures creuses"}</span><span><i style="--c:var(--nw-home)"></i>en heures pleines</span></div>`,f=n.soleil_mois.filter(d=>d.sur>=20),m="JFMAMJJASOND",h=t&&f.length>=6?this._enc("Du soleil en trop, mois par mois",`Les jours o\xF9 le soleil en trop suffit pour une machine. Les autres jours, Hestia dit d'attendre ${a?"la nuit":"les heures creuses"}, d'apr\xE8s la pr\xE9vision du jour.`,r`<div class="smonths">${f.map(d=>r`<span class="sm" title="${d.jours} jours sur ${d.sur}"><i style="height:${Math.max(4,d.jours/d.sur*100)}%"></i><small>${m[Number(d.mois.slice(5))-1]}</small></span>`)}</div>`,{wide:!0}):c;return r`${this._enc("Quand tournent vos machines",u,p,{wide:!0,aside:"12 derniers mois"})}${h}`}_coachOf(e){let n=e.economies;if(!n)return null;let t=this._span??"jour";return n[t]??n.jour??n.semaine??n.mois??null}_coachSum(e){let n=this._coachOf(e);return n.lettre?`not\xE9 ${n.lettre}, ${n.titre.toLowerCase()}`:n.titre.toLowerCase()}_coach(e){let n=this._coachOf(e),t=e.economies,a=n.periode,o=g=>g.replace(/ ([:;!?%€])/g,"\xA0$1").replace(/(\d) (?=(W|kWh|h|€)(\s|$|[ .,:]))/g,"$1\xA0"),l=r`<div class="co-tabs" role="tablist">${Ct.filter(([g])=>t[g]).map(([g,v])=>r`<button role="tab" aria-selected=${String(g===a)} class=${g===a?"on":""} @click=${()=>{this._span=g}}>${v}</button>`)}</div>`,u=n.ecart==null||n.ecart===0?n.ecart===0?r`<span class="co-trend">Même note ${In[a]}.</span>`:c:r`<span class="co-trend ${n.ecart>0?"up":"down"}">${n.ecart>0?"\u25B2":"\u25BC"} ${Math.abs(n.ecart)} point${Math.abs(n.ecart)>1?"s":""} de ${n.ecart>0?"plus":"moins"} ${In[a]}.</span>`,p=r`<div class="co-head">${n.lettre?r`<span class="co-mark lt-${n.lettre}" role="img" aria-label="Note ${n.lettre}, ${n.note} sur 100"><b>${n.lettre}</b><small>${n.note} / 100</small></span>`:c}
   <div class="co-say"><span>${o(n.resume)}</span>${u}</div></div>`,f=n.tuiles.length?r`<div class="co-tiles">${n.tuiles.map(g=>r`<div class="co-tile"><span class="co-tn">${g.nom}${g.lettre?r`<i class="lt-${g.lettre}">${g.lettre}</i>`:c}</span>
   <b>${o(g.valeur)}</b><small>${g.texte}</small></div>`)}</div>`:c,m=n.appareils.length?r`<div class="co-rows"><span class="co-h">Ce qui s'est passé${a==="jour"?" hier":""}</span>${n.appareils.map(g=>r`<div class="co-row">
   <span class="co-nm">${g.nom}</span><span class="co-was">${o(g.passe)}</span><span class="co-ar" aria-hidden="true">→</span>
   <span class="co-bt${g.gain?"":" calm"}">${o(g.mieux)}</span><span class="co-g">${g.gain?r`<b>${$(g.gain)} €</b>`:r`<small>—</small>`}</span></div>`)}</div>`:c,h=n.pour_a?r`<div class="co-toa"><b>Pour passer en A</b><span>${o(n.pour_a)}</span></div>`:c,d=(e.pistes??[]).filter(g=>!g.maintenant&&!g.zones);return r`<div class="coach">${l}${p}${f}${m}${h}
   <p class="co-foot">La note suit l'échelle de Hestia Confort : A à partir de 85, puis B, C, D, E. Elle ne juge que ce que vous pouvez changer.${e.cout_chauffage?" Le chauffage est jug\xE9 par Hestia Chauffage.":""}</p>
   ${d.length?r`<div class="pistes">${d.map(g=>this._piste(g))}</div>`:c}</div>`}_saySave(e){return r`Pour économiser : ${e.titre.charAt(0).toLowerCase()+e.titre.slice(1)}, <b>${A(e.euros_an,0)} € ${e.unite??"par an"}</b>.`}_better(e){let n=f=>f.replace(/ ([:;!?%€])/g,"\xA0$1").replace(/(\d) (?=(W|kWh|h|centimes)(\s|$|[ .,:]))/g,"$1\xA0").replace(/ h (\d)/g,"\xA0h\xA0$1"),[t,a]=Gn[e.id]??["home","--nw-home"],o=e.zones?Kn(e):t,l=e.rubrique&&Oe.includes(e.rubrique)?e.rubrique:void 0,u=e.gain??e.euros_an,p=r`<span class="ico" style="--c:var(${a})">${R(o)}</span><span class="bt">${e.nom??e.titre}</span>
   <span class="bn"><small>${e.zones?"D'habitude":"Aujourd'hui"}</small>${n(e.maintenant)}</span>
   <span class="ba" aria-hidden="true">→</span>
   <span class="bm"><small>Mieux</small>${n(e.mieux??"")}</span>
   ${u!=null?r`<span class="pe"><b>${A(u,0)} €</b><small>${n(e.sous??e.unite??"par an")}</small></span>`:c}
   ${e.zones?this._frise(e):c}`;return l?r`<button class="piste wide" style="--c:var(${a})" @click=${()=>{this._open=l}}>${p}</button>`:r`<div class="piste wide" style="--c:var(${a})">${p}</div>`}_frise(e){let n=e.zones,t=h=>n.find(d=>d[0]<=h%1440&&h%1440<d[1])?.[2]??"hp",a=e.lancer??null,o=Kn(e),l=(e.departs??[]).map(([h])=>({m:h,tone:Fn[t(h)][0],ic:o,good:!1}));if(a!=null){let h=l.find(d=>Math.min(Math.abs(d.m-a),1440-Math.abs(d.m-a))<=90);h?(h.good=!0,h.tone="--nw-benefit"):l.push({m:a,tone:"--nw-benefit",ic:"check",good:!0})}l.sort((h,d)=>h.m-d.m);let u=l.some((h,d)=>d>0&&h.m-l[d-1].m<240),p=h=>h/1440*100,f=h=>p(h)<7?"l":p(h)>93?"r":"",m=e.jours&&e.jours<365?`les ${Math.round(e.jours/30)} derniers mois`:"les 12 derniers mois";return r`<span class="fr${u?" tight":""}" aria-hidden="true">
   <span class="fr-pins">${l.map(h=>r`<span class="fr-pin ${f(h.m)}${h.good?" good":""}" style="left:${p(h.m).toFixed(2)}%;--tone:var(${h.tone})"><span class="chip">${h.good&&h.ic!=="check"?r`${R("check")}${R(h.ic)}`:R(h.ic)}<span class="fr-h">${pn(h.m)}</span></span><span class="stem"></span></span>`)}</span>
   <span class="fr-lane">${n.map(([h,d,g])=>{let[v,_,y]=Fn[g],j=(d-h)/60;return r`<span class="fr-seg" style="flex:${d-h};--tone:var(${v})">${_&&j>=2?R(_):c}${j>=4?r`<span class="w">${y}</span>`:c}</span>`})}</span>
   <span class="hrs-x"><span>0 h</span><span>6 h</span><span>12 h</span><span>18 h</span><span>24 h</span></span>
   <span class="fr-say">${e.departs?.length?r`<span><i>${R(o)}</i>ses départs habituels, sur ${m}</span>`:r`<span>il démarre à toute heure, sur ${m}</span>`}${a!=null?r`<span><i class="ok">${R("check")}</i>l'heure à viser</span>`:c}</span>
  </span>`}_piste(e){let[n,t]=Gn[e.id]??["home","--nw-home"],a=e.rubrique&&Oe.includes(e.rubrique)?e.rubrique:void 0,o=r`<span class="ico" style="--c:var(${t})">${R(n)}</span><span class="pt">${e.titre}</span><span class="pw">${e.pourquoi}</span>
   ${e.euros_an!=null?r`<span class="pe"><b>${A(e.euros_an,0)} €</b><small>${e.unite??"par an"}</small></span>`:c}`;return a?r`<button class="piste" style="--c:var(${t})" @click=${()=>{this._open=a}}>${o}</button>`:r`<div class="piste" style="--c:var(${t})">${o}</div>`}_ups(e){let n=[];return(e.contrat?.a_confirmer??[]).includes("option")&&n.push(["doc","Un conseil sur votre contrat ?","Dites votre option et vos heures creuses dans les R\xE9glages : Hestia vous dira si elles rapportent."]),e.equipement.direct?e.equipement.appareils||n.push(["plug","Savoir ce qui consomme","Une prise mesur\xE9e sur le frigo ou le chauffe-eau : la veille appareil par appareil, l\u2019appareil oubli\xE9."]):n.push(["bolt","Les gestes au bon moment","Un module sur la prise du Linky : heures creuses, disjoncteur, le prix de l\u2019heure."]),n.map(([t,a,o])=>r`<div class="piste up"><span class="ico">${R(t)}</span><span class="pt">${a}</span><span class="pw">${o}</span></div>`)}_advice(e){if(this._coachOf(e)){let l=this._coachOf(e);return r`<ha-card>${this._ans({ic:"home",c:"--nw-home",subject:"Pour \xE9conomiser",period:l.titre.toLowerCase(),over:!1,...l.lettre?{val:l.lettre,cap:`${l.note} sur 100, ${l.evitable>0?`${$(l.evitable)} \u20AC \xE9vitables`:"rien \xE0 \xE9viter"}`}:{msg:l.titre}})}${this._coach(e)}</ha-card>`}let n=e.pistes??[],t=n.filter(l=>l.unite==="par an").reduce((l,u)=>l+(u.euros_an??0),0),a=t>0?{val:A(t,0),unit:"\u20AC",cap:"par an \xE0 gagner, au plus"}:n.length?{val:String(n.length),cap:`conseil${n.length>1?"s":""} pour vous`}:{msg:"Rien \xE0 changer pour l\u2019instant"},o=n.length?`${n.length>1?`${n.length} conseils tir\xE9s`:"Un conseil tir\xE9"} de vos 12 derniers mois, du plus rentable au moins rentable.`:"Hestia regarde chaque jour vos habitudes et votre contrat ; un conseil appara\xEEtra ici d\xE8s qu\u2019il vaut la peine.";return r`<ha-card>${this._ans({ic:"home",c:"--nw-home",subject:"Pour \xE9conomiser",period:"\xE0 froid, en euros",...a,why:o,over:!1})}
   <div class="pistes">${n.map(l=>this._piste(l))}${this._ups(e)}</div></ha-card>
   ${this._sheet(e)}`}_ans(e){return r`<div class="ans-k"><span class="ico" style="--c:var(${e.c})">${R(e.ic)}</span><span class="nw-title">${e.subject}</span><span class="per">${e.period}</span>
    ${e.pill?r`<span class="pastille" style="--c:var(${e.pill[1]})">${e.pill[0]}</span>`:c}
    ${e.over?r`<button class="d-close" aria-label="Fermer" @click=${()=>{this._open=void 0}}>×</button>`:c}</div>
   <div class="ans">${e.val!=null?r`<p class="hero"><b>${e.val}${e.unit?r`<small>${e.unit}</small>`:c}</b>${e.cap?r`<span>${e.cap}</span>`:c}</p>`:e.msg?r`<p class="ans-m">${e.msg}</p>`:c}${e.why?r`<p class="ans-w">${e.why}</p>`:c}</div>`}_enc(e,n,t,a={}){return r`<div class="nw-panel${a.wide?" wide":""}"><div class="nw-panel-head"><h3><span>${e}</span></h3>${a.aside?r`<span class="aside">${a.aside}</span>`:c}</div>
   ${n?r`<p class="say">${n}</p>`:c}${t??c}${a.foot?r`<div class="foot">${a.foot}</div>`:c}</div>`}_until(e){let n=e.jusqu_ici;return n?`aujourd'hui, jusqu'\xE0 ${U(new Date(n.jusqu_a).getHours())}`:"aujourd'hui"}_detail(e,n,t){switch(n){case"soleil":return this._sun(e,t);case"chauffage":return this._heat(e,t);case"veille":return this._night(e,t);case"eau":return this._water(e,t);case"gaz":return this._gas(e,t);case"appareils":return this._devices(e,t);case"pointe":return this._peak(e,t);case"chauffe_eau":return this._heater(e,t);default:return this._contract(e,t)}}_sun(e,n){let t=e.jour,a=e.soleil_jour,o={ic:"sun",c:"--nw-sun",subject:"Soleil",period:this._until(e),over:n};if(!e.equipement.soleil||t?.soleil_kwh==null)return this._ans({...o,period:"aujourd'hui",msg:"Pas de panneaux dans la page \xC9nergie",why:"Ajoutez leur production dans la page \xC9nergie de Home Assistant : Hestia la lira."});if(t.soleil_kwh<.05)return this._ans({...o,msg:"Les panneaux n'ont encore rien produit",why:"Le soleil arrive : cette carte se remplit au fil des heures."});let l=t.revendu_kwh??0,u=Math.max(0,t.soleil_kwh-l),p=a?.plus_fort,f=(e.heures?.aujourdhui??[]).map(g=>g.soleil),m=e.panneaux,h=a?.groupes??[],d=m?.onduleur_muet_min?r`L'onduleur ne répond plus depuis <b>${m.onduleur_muet_min<120?`${m.onduleur_muet_min}\xA0min`:`${Math.round(m.onduleur_muet_min/60)} h`}</b>.`:m?.en_retrait?.length?r`<b>${m.en_retrait[0].nom}</b> produit ${m.en_retrait[0].pourcent_de_moins} % de moins que d'habitude : à regarder.`:r`Les <b>${h.length} groupes</b> ont produit comme d'habitude : aucun ne faiblit.`;return r`${this._ans({...o,val:M(t.soleil_kwh),unit:"kWh",cap:"produits par les panneaux",why:t.soleil_garde!=null?r`La maison en a gardé <b>${t.soleil_garde} %</b>.${l>=.05?r` Le reste, ${M(l)} kWh, est parti au réseau${t.revendu_euros!=null&&this._paid(e)?r` pour <b>${$(t.revendu_euros)} €</b>`:""}.`:""}`:c})}
   <div class="encs">
    ${this._enc("Heure par heure",p?r`Le soleil a donné le plus entre <b>${U(p.h)} et ${U(p.h+1)} : ${M(p.kwh)} kWh</b>. C'est à ces heures-là qu'une machine tourne au soleil.`:c,r`${Ae(f,"--nw-sun",{pin:g=>`${M(g)}\xA0kWh`})}${un}`,{wide:!0})}
    ${this._enc("O\xF9 est parti le soleil",a?.prix_evite!=null&&this._paid(e)?r`Le garder vaut mieux que le vendre : il évite <b>${O(a.prix_evite)} €</b> le kWh, la revente n'en paie que <b>${O(e.contrat.revente)} €</b>.`:r`La maison en a gardé <b>${M(u)} kWh</b>.`,r`<div><div class="split"><i style="width:${u/t.soleil_kwh*100}%;--c:var(--nw-benefit)"></i><i style="width:${l/t.soleil_kwh*100}%;--c:var(--nw-sun)"></i></div>
      <div class="split-l"><span>gardé <b>${M(u)} kWh</b></span><span>${this._paid(e)?"vendu":"inject\xE9"} <b>${M(l)} kWh${t.revendu_euros!=null&&this._paid(e)?` \xB7 ${$(t.revendu_euros)}\xA0\u20AC`:""}</b></span></div></div>`)}
    ${h.length?this._enc("Chaque groupe de panneaux",d,Ce(et(h.map(g=>({n:g.nom,v:g.kwh,txt:`${M(g.kwh)}\xA0kWh`})),g=>`${M(g)}\xA0kWh`),"--nw-sun")):c}
   </div>`}_heat(e,n){return e.cout_chauffage?this._heatCost(e,e.cout_chauffage,n):this._ans({ic:"flame",c:"--nw-heat",subject:"Chauffage",period:"ce mois-ci",over:n,msg:"Cette carte a besoin de Hestia Chauffage",why:"Sans Hestia Chauffage, elle reste cach\xE9e sur le tableau de bord. Install\xE9e, elle dit ce que co\xFBtent les radiateurs, le po\xEAle et le gaz pour chauffer."})}_heatCost(e,n,t){let a=n.mois,o=n.aujourdhui,l=n.hier,u=(j,S=!0)=>{let k=[...j.electrique_kwh?[r`${S?"R":"r"}adiateurs <b>${j.electrique_eur!=null?`${$(j.electrique_eur)} \u20AC`:`${M(j.electrique_kwh)} kWh`}</b>`]:[],...j.granules_kg?[r`${S&&!j.electrique_kwh?"P":"p"}oêle <b>${j.granules_eur!=null?`${$(j.granules_eur)} \u20AC`:`${A(j.granules_kg,0)} kg`}</b>`]:[]];return k.length?r`${k[0]}${k[1]?r`, ${k[1]}`:c}.`:c},p=[...a.electrique_eur!=null&&a.electrique_kwh?[{n:"Radiateurs",v:a.electrique_eur,txt:`${$(a.electrique_eur)} \u20AC`,sub:`${M(a.electrique_kwh)} kWh`}]:[],...a.granules_eur!=null&&a.granules_kg?[{n:"Po\xEAle",v:a.granules_eur,txt:`${$(a.granules_eur)} \u20AC`,sub:`${A(a.granules_kg,0)} kg`}]:[]],f=this._enc("Aujourd'hui et hier",r`Aujourd'hui <b>${o.chauffage_eur!=null?`${$(o.chauffage_eur)} \u20AC`:"\u2014"}</b> : ${u(o,!1)}${l?r` Hier <b>${l.chauffage_eur!=null?`${$(l.chauffage_eur)} \u20AC`:"\u2014"}</b> : ${u(l,!1)}`:c}`,c),m=p.length>1?this._enc("Qui chauffe",r`Ce mois-ci, ${u(a,!1)}`,Ce(p,"--nw-heat")):c,h=a.gagne_eur!=null&&a.gagne_eur>0?this._enc("Le po\xEAle fait gagner",r`Ce mois-ci, <b>${$(a.gagne_eur)} €</b> de moins qu'avec la même chaleur à l'électricité.`,c):c,d=e.chauffage?.poele,g=d?.stock_kg,v=g!=null&&d?.sac_kg?Math.round(g/d.sac_kg*10)/10:null,_=g!=null?this._enc("Granul\xE9s en stock",g<=0?r`<b>Plus de granulés</b> en stock.`:r`Il reste <b>${v!=null?`${A(v,1)} sac${v>1?"s":""} (${A(g,0)} kg)`:`${A(g,0)} kg`}</b>${d?.jours_restants!=null?r` : <b>environ ${d.jours_restants} jours</b> de poêle`:""}.`,c):c,y=a.chauffage_eur!=null;return r`${this._ans({ic:"flame",c:"--nw-heat",subject:"Chauffage",period:"ce mois-ci",over:t,val:y?$(a.chauffage_eur):"\u2014",unit:y?"\u20AC":"",cap:"pour se chauffer",why:r`Compté par <b>Hestia Chauffage</b>, au prix de chaque heure${a.jours<new Date().getDate()?` (${a.jours} jours connus)`:""}.${y?"":" Une partie n'a pas encore de prix connu."}`})}
   <div class="encs">${f}${m}${h}${_}</div>`}_night(e,n){let t=e.veille,a=e.veille_historique??[],o={ic:"moon",c:"--nw-watch",subject:"Veille",over:n};if(!t)return this._ans({...o,period:"les derni\xE8res nuits",msg:"La veille n'est pas encore connue",why:"Il faut deux semaines de nuits mesur\xE9es heure par heure."});let l=t.nuit,u=t.evolution,p=(l?.appareils??[]).map(d=>({n:d.nom,v:d.w,txt:`${d.w}\xA0W`,sub:d.euros_par_an!=null?`${Me(d.euros_par_an)}\xA0\u20AC par an`:void 0}));l?.sans_prise_w&&p.push({n:"Sans prise mesur\xE9e",v:l.sans_prise_w,txt:`${l.sans_prise_w}\xA0W`,sub:l.sans_prise_euros_par_an!=null?`${Me(l.sans_prise_euros_par_an)}\xA0\u20AC par an`:void 0,dash:!0}),p.sort((d,g)=>g.v-d.v);let f=l&&p.length?this._enc("Ce qui tourne la nuit",l.sans_prise_w?r`Les prises mesurées expliquent <b>${l.mesure_w} W</b>. Les <b>${l.sans_prise_w} W</b> qui restent viennent d'appareils sans prise mesurée : c'est là qu'il faut chercher.`:r`Les prises mesurées expliquent toute la veille : <b>${l.mesure_w} W</b>.`,Ce(et(p,d=>`${Math.round(d)}\xA0W`),"--nw-watch"),{wide:!0,aside:"au plus calme de la nuit"}):c,m=u?ze(u.debut):"",h=a.length>1?this._enc("Nuit apr\xE8s nuit",u&&Math.abs(u.ecart_w)>=10?r`Elle est passée de <b>${u.debut_w} W à ${t.w} W</b> depuis le ${m}${u.ecart_euros_par_an!=null?r` : <b>environ ${Me(Math.abs(u.ecart_euros_par_an))} € par an</b> de ${u.ecart_w<0?"moins":"plus"}`:""}.`:r`Elle reste autour de <b>${t.w} W</b> depuis le ${m}.`,r`${Ae(a.map(d=>d.w),"--nw-watch",{pin:d=>`${d}\xA0W`,max:Math.max(...a.map(d=>d.w))*1.09})}<div class="ticks"><span>${nt(a[0].jour)} ${St[qe(a[0].jour).getMonth()]}</span><span>cette nuit</span></div>`,{wide:!0}):c;return r`${this._ans({...o,period:`les ${a.length>1?a.length:t.nuits} derni\xE8res nuits`,val:String(t.w),unit:"W",cap:"quand tout dort",why:t.euros_par_an!=null?r`La maison les tire jour et nuit, même sans rien allumer : <b>environ ${Me(t.euros_par_an)} € par an</b>.`:"Ce fond tourne jour et nuit, m\xEAme sans rien allumer."})}
   <div class="encs">${f}${h}</div>`}_gas(e,n){let t=e.gaz,a=new Date,o={ic:"flame",c:"--nw-act",subject:"Gaz",over:n};if(!t)return this._ans({...o,period:"ce mois-ci",msg:"Pas de compteur de gaz",why:"Ajoutez-le dans la page \xC9nergie de Home Assistant : Hestia le lira."});let l=t.mois,u=t.jours??[],p=Se[a.getMonth()],f=t.unite==="m\xB3"?1:0,m=t.plus_gros,h=u.map((_,y)=>y===u.length-1?"auj.":u.length<=12||[0,7,14,21,28].includes(y)?String(qe(_.jour).getDate()):""),d=e.cout_chauffage?" La part du chauffage est dans la carte Chauffage, compt\xE9e par Hestia Chauffage.":" Chauffage, cuisine et eau chaude ensemble.",g=l.euros!=null&&l.abonnement_euros!=null,v=g?r`<div class="gas-bill">
    <div><span>Gaz brûlé</span><b>${ae(l.gaz_euros)} €</b></div><div><span>Abonnement, depuis le 1er</span><b>${ae(l.abonnement_euros)} €</b></div>
    ${l.fin_de_mois!=null?r`<div><span>Fin du mois prévue</span><b>≈ ${$(l.fin_de_mois)} €</b></div>`:c}</div>`:c;return r`${this._ans({...o,period:`${p}, du 1er au ${a.getDate()}`,val:A(l.q,f),unit:t.unite,cap:l.euros!=null?r`soit <b>${ae(l.euros)} €</b>${l.abonnement_euros!=null?" abonnement compris":""}`:c,why:r`${l.fin_de_mois!=null?r`À ce rythme, <b>environ ${$(l.fin_de_mois)} €</b> pour ${p}.`:""}${d}`})}
   ${u.length?r`<div class="encs">${this._enc("Jour par jour",m?r`Le plus gros jour : <b>le ${ze(m.jour)}, ${A(m.q,f)} ${t.unite}</b>${m.euros!=null?`, soit ${$(m.euros)} \u20AC`:""}.`:c,r`${Ae(u.map(_=>_.q),"--nw-act",{pin:_=>`${A(_,f)} ${t.unite}`,part:u.length-1})}<div class="ticks days">${h.map(_=>r`<span>${_}</span>`)}</div>`,{wide:!0})}
    ${g?this._enc("La facture du mois",c,v):c}</div>`:c}`}_water(e,n){let t=e.eau,a=new Date,o=e.direct?.fuite?.minutes,l={ic:"drop",c:"--nw-water",subject:"Eau",over:n};if(!t)return this._ans({...l,period:"ce mois-ci",msg:"Pas de compteur d'eau",why:"Ajoutez-le dans la page \xC9nergie de Home Assistant : Hestia le lira."});let u=t.jours??[],p=Se[a.getMonth()],f=o?[`L'eau coule depuis ${Math.round(o)}\xA0min`,o>=60?"--nw-alert":"--nw-act"]:["Pas de fuite","--nw-benefit"],m=t.plus_gros,h=u.map((d,g)=>g===u.length-1?"auj.":u.length<=12||[0,7,14,21,28].includes(g)?String(qe(d.jour).getDate()):"");return r`${this._ans({...l,period:`${p}, du 1er au ${a.getDate()}`,pill:f,val:A(t.mois_l,0),unit:"litres",cap:t.mois_euros!=null?r`soit <b>${ae(t.mois_euros)} €</b>`:c,why:r`${t.l_par_jour!=null?r`Environ <b>${A(t.l_par_jour,0)} litres par jour</b>. `:""}${t.prix_m3!=null?r`L'eau coûte ${O(t.prix_m3)} € le m³, soit <b>${O(t.euros_100_l)} € les 100 litres</b>.`:""}`})}
   ${u.length?r`<div class="encs">${this._enc("Jour par jour",m?r`Le plus gros jour : <b>le ${ze(m.jour)}, ${A(m.l,0)} litres</b>${m.euros!=null?`, soit ${$(m.euros)}\xA0\u20AC`:""}. Un jour qui sort du lot se voit tout de suite.`:c,r`${Ae(u.map(d=>d.l),"--nw-water",{pin:d=>`${A(d,0)}\xA0L`,part:u.length-1})}<div class="ticks days">${h.map(d=>r`<span>${d}</span>`)}</div>`,{wide:!0})}</div>`:c}`}_devices(e,n){let t=e.appareils_jour,a=e.direct?.en_marche??[],o={ic:"plug",c:"--nw-home",subject:"Appareils",period:this._until(e),over:n};if(!t||!t.appareils.length)return this._ans({...o,msg:"Aucun appareil mesur\xE9",why:"Ajoutez vos prises mesur\xE9es dans la page \xC9nergie de Home Assistant (consommation individuelle)."});let l=new Map(a.map(v=>[v.nom,v.w])),u=t.appareils[0],p=t.appareils.map(v=>({n:v.nom,v:v.kwh,txt:`${M(v.kwh)}\xA0kWh`,sub:v.euros!=null?`${$(v.euros)}\xA0\u20AC`:void 0,live:l.has(v.nom)?`${T(l.get(v.nom))}\xA0kW`:void 0}));for(let v of a)p.some(_=>_.n===v.nom)||p.push({n:v.nom,v:0,txt:"0 kWh",live:`${T(v.w)}\xA0kW`});let f=p.filter((v,_)=>_<5||v.live),m=p.filter(v=>!f.includes(v)),h=m.reduce((v,_)=>v+_.v,0),d=m.length>1?"s":"",g=m.length||t.sans_prise_kwh?r`${m.length?r`Et ${m.length} autre${d} appareil${d} mesuré${d} : <b>${M(h)} kWh</b>. `:""}${t.sans_prise_kwh?r`Les ${M(t.sans_prise_kwh)} kWh restants viennent d'appareils sans prise mesurée.`:""}`:c;return r`${this._ans({...o,val:M(u.kwh),unit:"kWh",cap:r`<b>${u.nom}</b>, le plus gros`,why:r`Les appareils mesurés font <b>${M(t.mesure_kwh)} kWh</b> sur les ${M(t.maison_kwh)} kWh de la maison.`})}
   <div class="encs">${this._enc("Appareil par appareil",u.euros!=null?r`Ce que chacun a coûté depuis minuit, soleil déduit : ${u.nom} <b>${$(u.euros)} €</b>.`:"Ce que chacun a consomm\xE9 depuis minuit.",Ce(f,"--nw-home"),{wide:!0,aside:a.length?r`<span class="live">en marche</span>`:c,foot:g})}</div>`}_peak(e,n){let t=e.pointe,a=e.contrat?.kva,o=(e.heures?.aujourdhui??[]).map(h=>h.achat),l={ic:"bolt",c:"--nw-grid",subject:"Pointe",period:"aujourd'hui",over:n};if(!t)return this._ans({...l,msg:"Pas encore d'heure mesur\xE9e aujourd'hui",why:"La pointe se lit heure par heure : il faut le compteur heure par heure."});let u=t.part!=null&&t.part>=.7,p=me(e.heures_creuses),f=h=>p.some(([d,g])=>h*60+30>=d&&h*60+30<g),m=t.part==null?"":t.part<.5?"vous en \xEAtes loin":t.part<.8?"il reste de la marge":"vous en \xEAtes tout pr\xE8s";return r`${this._ans({...l,pill:a?u?["Pr\xE8s de la limite","--nw-act"]:["De la marge","--nw-benefit"]:void 0,val:T(t.kw*1e3),unit:"kW",cap:`pris au r\xE9seau entre ${U(t.h)} et ${U(t.h+1)}`,why:r`${a?r` Le compteur coupe au-delà de <b>${a} kVA</b> (environ ${a} kW) : ${m}.`:"L'heure la plus charg\xE9e de la journ\xE9e."}`})}
   <div class="encs">${this._enc("Heure par heure",t.part!=null?r`La barre la plus haute reste à <b>${Zn(t.part)} de la limite</b> : ${u?"deux gros appareils de plus pourraient faire couper le compteur":"rien ne risque de faire couper le compteur"}.`:c,r`${Ae(o,"--nw-grid",{pin:h=>`${T(h*1e3)}\xA0kW`,bands:p.length?f:void 0,tall:!0,...a?{max:a*1.07,limit:a,limitLabel:`limite ${a}\xA0kVA`}:{}})}${un}
     <div class="nw-legend"><span><i style="--c:var(--nw-grid)"></i>pris au réseau, en moyenne sur l'heure</span>${p.length?r`<span><i style="--c:color-mix(in oklab, var(--nw-cold) 40%, transparent)"></i>heures creuses</span>`:c}</div>`,{wide:!0})}</div>`}async _force(e){try{await this._hass?.callWS({type:"hestia_energy/chauffe_eau_force",arret:e})}catch(n){console.warn("Hestia \xC9nergie : marche forc\xE9e refus\xE9e",n)}}_heater(e,n){let t=e.chauffe_eau,a={ic:"heater",c:"--nw-water",subject:"Chauffe-eau",period:"hier, aujourd\u2019hui, demain",over:n};if(!t)return this._ans({...a,msg:"Pas de chauffe-eau dans la page \xC9nergie",why:"Ajoutez sa prise mesur\xE9e dans la page \xC9nergie de Home Assistant (consommation individuelle) : Hestia pr\xE9parera son plan de chauffe."});let o=(t.simulation&&t.reserve_reelle!=null?t.plein_reel_le:t.plein_le)??null,l=o?(Date.now()-new Date(o).getTime())/36e5:null,u=t.simulation?["Simulation : rien n\u2019est command\xE9","--nw-watch"]:t.chauffer?["Chauffe","--nw-act"]:t.raison==="plein"?["Plein","--nw-benefit"]:l!=null&&l<24?["Chauffe du jour faite","--nw-benefit"]:["En attente","--nw-cold"],p=t.plan.slice(0,5),f=t.soleil_prevu==="prevision"?"la pr\xE9vision solaire de la page \xC9nergie":t.soleil_prevu==="nuages"?"les nuages pr\xE9vus par Hestia M\xE9t\xE9o":t.soleil_prevu==="habitude"?"la production habituelle des panneaux":null,m=this._enc("Ce qui s\u2019est pass\xE9, ce qui est pr\xE9vu",r`À gauche les 24 dernières heures, à droite les 24 prochaines. Une chauffe complète par jour, jusqu’à la coupure du thermostat : au soleil s’il y en a assez, sinon au moment le moins cher.`,Tt(t),{wide:!0,foot:t.kwh_prevus!=null?r`Prévu d'ici demain soir : <b>${M(t.kwh_prevus)} kWh</b>${t.cout_prevu!=null?r`, soit <b>${$(t.cout_prevu)} €</b>`:""}.`:c}),h=p.length?this._enc("Les prochaines chauffes",c,r`<div class="whn">${p.map(x=>r`<div class="r">
    <i class="dot" style="--c:var(${Ie[x.source]??"--nw-home"})"></i>
    <div class="w"><b>${Ht(x.debut,x.fin)}</b><small>${tt[x.source]??""}</small></div>
    <div class="v"><b>${$(x.euros)} €</b><small>${M(x.kwh)} kWh</small></div></div>`)}</div>`):c,d=t.bilan.filter(x=>x.reel_kwh>=.05||x.hestia_kwh>=.05||(x.force_kwh??0)>=.05),g=d.reduce((x,L)=>x+L.reel_eur,0),v=d.reduce((x,L)=>x+L.hestia_eur,0),_=d.reduce((x,L)=>x+L.hc_eur,0),y=d.reduce((x,L)=>x+(L.force_eur??0),0),j=t.simulation?g:_,S=j-v,k=d.length,D=ge(new Date),N=t.simulation?"sans Hestia (ce que vous avez pay\xE9)":"en heures creuses seules",q=k?this._enc(t.simulation?"Ce que le plan aurait co\xFBt\xE9":"Ce que le plan a co\xFBt\xE9",t.simulation?r`Sans Hestia, votre chauffe-eau a coûté <b>${$(g)} €</b>. Avec le plan, il aurait coûté <b>${$(v)} €</b>${Math.abs(S)>=.005?r` : <b>${$(Math.abs(S))} € de ${S>0?"moins":"plus"}</b>`:""}.`:r`Avec le plan, <b>${$(v)} €</b>. En heures creuses seules, la même eau aurait coûté <b>${$(_)} €</b>${Math.abs(S)>=.005?r` : <b>${$(Math.abs(S))} € de ${S>0?"plus":"moins"}</b>`:""}.${y>=.005?r` Les marches forcées, comptées à part : <b>${$(y)} €</b>.`:""}`,r`${Pt(d.map(x=>({n:x.jour===D?"aujourd\u2019hui":ze(x.jour),a:t.simulation?x.reel_eur:x.hc_eur,b:x.hestia_eur})))}
     <div class="nw-legend"><span><i style="--c:var(--nw-fg2)"></i>${N}</span><span><i style="--c:var(--nw-water)"></i>avec le plan de Hestia</span></div>`,{aside:`sur ${k} jour${k>1?"s":""}`,foot:t.simulation?"Le plan est rejou\xE9 sur la m\xEAme eau chaude, minute par minute : rien n\u2019a \xE9t\xE9 command\xE9.":c}):c,E=[];t.manque.includes("litres")&&E.push("le volume du ballon, pour une r\xE9serve juste"),t.manque.includes("prise")&&E.push("la prise qui le commande"),t.manque.includes("besoin")&&E.push("quelques jours encore, pour apprendre combien d\u2019eau chaude la maison tire");let V=this._enc("R\xE9glages",r`Mode <b>${Lt[t.mode]??t.mode}</b>${t.simulation?" : Hestia montre ce qu\u2019il ferait, votre automatisation ne fait rien.":"."}
    ${t.suit===!1?r` <b>La prise ne suit pas le plan</b> : vérifiez l’automatisation.`:c}${E.length?r` Il manque ${E.join(", ")}.`:c}`,c,{foot:r`<div class="whf">${this._hass?.user?.is_admin===!1?c:r`<button type="button" class="whb" @click=${()=>void this._force(!!t.force_jusqu_a)}>${t.force_jusqu_a?`Arr\xEAter la marche forc\xE9e (jusqu\u2019\xE0 ${mn(new Date(t.force_jusqu_a))})`:"Chauffer maintenant"}</button>`}
    <a class="to-hub" href="/hestia/energie/chauffe-eau" @click=${Jn}>Régler le chauffe-eau ›</a></div>`}),B=t.simulation&&t.reserve_reelle!=null,W=B?t.reserve_reelle:t.reserve,K=B?t.reserve_reelle_kwh:t.reserve_kwh,w=t.sonde?"":", estim\xE9e",C=l==null?"":l<1?`. Plein il y a ${Math.max(1,Math.round(l*60))} min`:`. Plein il y a ${Rt(l)}`;return r`${this._ans({...a,pill:u,val:W!=null?String(W):"\u2014",unit:"%",cap:`d'eau chaude ${B?"dans votre ballon":"en r\xE9serve"}${w}${K!=null?`, ${M(K)} kWh sur ${M(t.capacite_kwh)} avant l'eau ti\xE8de`:""}${C}`,why:B?r`${t.phrase} <span class="ans-n">Le plan part du ballon qu’aurait Hestia en le pilotant : ${t.reserve??"\u2014"} %.</span>`:t.phrase})}
   <div class="encs">${m}${h}${q}${V}</div>`}_contract(e,n){let t=e.contrat,a=new Date,o={ic:"doc",c:"--nw-benefit",subject:"Contrat",period:"ce mois-ci",over:n},l=me(e.heures_creuses),u=Ne(l),p=t?.a_confirmer??[],f=r`${t?.kva?`Puissance : ${t.kva}\xA0kVA${p.includes("kva")?" (suppos\xE9e)":""}.`:""}${p.length?r` <a class="to-hub" href="/hestia/energie/reglages" @click=${Jn}>${p.includes("option")?p.length>1?"Option et puissance":"Option":"Puissance"} à confirmer dans les Réglages ›</a>`:c}`,m=[...t?.option==="hphc"?[["Heures pleines",t.prix_hp,"le kWh"],["Heures creuses",t.prix_hc,"le kWh"]]:t?.option==="base"?[["Le kWh",t.prix_base,"\xE0 toute heure"]]:[],[`Abonnement${t?.kva?` ${t.kva}\xA0kVA`:""}`,t?.abonnement_mois,"par mois"],["Revente du soleil",t?.revente,"le kWh"]],h=this._enc("Vos prix",t?.abonnement_mois!=null?r`L'abonnement, <b>${$(t.abonnement_mois)} € par mois</b>, se paie même sans rien consommer.`:c,r`<div class="hb list">${m.filter(q=>q[1]!=null).map(([q,E,V])=>r`<span class="n">${q}</span><span class="v">${V==="par mois"?$(E):O(E)} €<small>${V}</small></span>`)}</div>`);if(t?.option!=="hphc"){let q=t?.option==="base";return r`${this._ans({...o,...q&&t?.prix_base!=null?{val:O(t.prix_base),unit:"\u20AC",cap:`le kWh \xE0 toute heure, option Base${p.includes("option")?" (suppos\xE9e)":""}`}:{msg:`Option ${t?.option==="tempo"?"Tempo":"Base"}`},why:f})}
    <div class="encs">${h}</div>`}let d=e.heures_creuses?.length?e.heures_creuses.map(([q,E])=>`${oe(q)} \xE0 ${oe(E)}`).join(" et de "):null,g=a.getHours()*60+a.getMinutes(),v=t.prix_hp&&t.prix_hc?1-t.prix_hc/t.prix_hp:null,_=t.part_hc,y=t.seuil_hc,j=e.mois?.euros,S=t.base_euros!=null&&j!=null?t.base_euros-j:null,k=e.usage,D=k&&k.seuil_hc!=null?this._enc("Les heures creuses rapportent-elles ?",r`Sur 12 mois, <b>${Math.round(k.part_hc*100)} %</b> de vos achats sont tombés ${u?"la nuit":"en heures creuses"}${_!=null?` (ce mois-ci ${Math.round(_*100)} %)`:""}. Elles rapportent à partir de <b>${Math.round(k.seuil_hc*100)} %</b>${k.base_de_plus!=null?r` : en Base, vous auriez payé <b>${$(Math.abs(k.base_de_plus))} € de ${k.base_de_plus>=0?"plus":"moins"}</b>`:""}.`,r`<div><div class="track" style="--c:var(--nw-cold)"><i style="width:${k.part_hc*100}%"></i><span class="mark" style="left:${Math.min(100,k.seuil_hc*100)}%"></span></div>
    <div class="track-l"><span>vous <b>${Math.round(k.part_hc*100)} %</b></span><span>rentable dès <b>${Math.round(k.seuil_hc*100)} %</b></span></div></div>`):_!=null&&y!=null?this._enc("Les heures creuses rapportent-elles ?",r`Ce mois-ci, <b>${Math.round(_*100)} %</b> de vos achats sont tombés ${u?"la nuit":"en heures creuses"}. Elles rapportent à partir de <b>${Math.round(y*100)} %</b>${S!=null?r` : sans elles (option Base), vous auriez payé <b>${$(Math.abs(S))} € de ${S<0?"moins":"plus"}</b>`:""}.`,r`<div><div class="track" style="--c:var(--nw-cold)"><i style="width:${_*100}%"></i><span class="mark" style="left:${Math.min(100,y*100)}%"></span></div>
    <div class="track-l"><span>vous <b>${Math.round(_*100)} %</b></span><span>rentable dès <b>${Math.round(y*100)} %</b></span></div></div>`):c,N=e.heures_creuses?.[0];return r`${this._ans({...o,...N?{val:`${oe(N[0])} \u2013 ${oe(N[1])}`,cap:e.heures_creuses.length>1?`heures creuses, et de ${e.heures_creuses.slice(1).map(([q,E])=>`${oe(q)} \xE0 ${oe(E)}`).join(", ")}`:"les heures creuses"}:{msg:"Heures pleines et heures creuses"},why:r`${t.prix_hc!=null&&t.prix_hp!=null?r`${u?"La nuit":"En heures creuses"}, le kWh coûte <b>${O(t.prix_hc)} €</b> au lieu de <b>${O(t.prix_hp)} €</b>${u?" le jour":""}. `:""}${f}`})}
   <div class="encs">
    ${l.length?this._enc("Votre journ\xE9e",v!=null?r`En bleu, les heures creuses : tout ce qui peut attendre y coûte <b>${Zn(v)} de moins</b>.`:"En bleu, les heures creuses.",r`<div><div class="day">${l.map(([q,E])=>r`<i style="left:${q/14.4}%;width:${(E-q)/14.4}%"></i>`)}<span class="now" style="left:${g/14.4}%"></span></div>${un}</div>`,{wide:!0,aside:`il est ${F(a)}`}):c}
    ${h}${D}${this._machines(e)}
   </div>`}},Et={soleil:"Il chauffe au soleil.",soleil_partiel:"Il chauffe, en partie au soleil.",heures_creuses:"Il chauffe en heures creuses.",heures_pleines:"Il chauffe en heures pleines.",eau_chaude_d_abord:"Il chauffe : l\u2019eau chaude d\u2019abord.",hygiene:"Chauffe compl\xE8te de la semaine.",boost:"Chauffe demand\xE9e."},Ie={soleil:"--nw-sun",soleil_partiel:"--nw-act",heures_creuses:"--nw-cold",heures_pleines:"--nw-peak",base:"--nw-home"},tt={soleil:"au soleil",soleil_partiel:"en partie au soleil",heures_creuses:"en heures creuses",heures_pleines:"en heures pleines",base:"au prix de base"},Lt={simulation:"Simulation",apprentissage:"Apprentissage",automatique:"Automatique",heures_creuses:"Heures creuses seules",vacances:"Vacances"},mn=i=>i.getMinutes()?F(i):U(i.getHours()),ge=i=>`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`;function Ht(i,s){let e=new Date(i),n=new Date(s),t=new Date,a=new Date(t);return a.setDate(a.getDate()+1),`${ge(e)===ge(t)?"":ge(e)===ge(a)?"demain, ":`le ${ze(ge(e))}, `}${mn(e)} \u2013 ${mn(n)}`}function Pt(i){let s=Math.max(...i.flatMap(n=>[n.a,n.b]),0)||1,e=n=>`${Math.max(1,n/s*100)}%`;return r`<div class="duo">${i.map(n=>r`<span class="n">${n.n}</span>
  <span class="t"><i class="a" style="width:${e(n.a)}"></i><i class="b" style="width:${e(n.b)}"></i></span>
  <span class="v"><small>${$(n.a)} €</small><b>${$(n.b)} €</b></span>`)}</div>`}function cn(i,s){let e=[];return i.forEach((n,t)=>{let a=s(n);if(a==null)return;let o=e[e.length-1];o&&o[1]===t&&o[2]===a?o[1]=t+1:e.push([t,t+1,a])}),e}function Rt(i){if(i>=48)return`${Math.floor(i/24)} jours`;let s=Math.floor(i),e=Math.round((i-s)*60);return e===60?`${s+1} h`:e?`${s} h ${String(e).padStart(2,"0")}`:`${s} h`}function Tt(i){let s=(i.passe??[]).map(w=>({t:w[0],r:w[1],sun:w[2],off:w[3],src:w[4],past:!0})),e=i.courbe.slice(0,48).map(w=>({t:w[0],r:w[1],sun:w[2],off:w[4],src:w[5],past:!1})),n=[...s,...e],t=n.length,a=s.length;if(e.length<2)return c;let o=w=>`${w/t*100}%`,l=w=>100-Math.max(0,Math.min(100,w)),u=Math.max(3,...n.map(w=>w.sun)),p=s.some(w=>w.sun>.05),f=e.some(w=>w.sun>.05),m=(w,C)=>{let x=`M${w},100`;for(let L=w;L<C;L++)x+=` L${L+.5},${100-n[L].sun/u*80}`;return x+` L${C},100 Z`},h=(w,C)=>{let x="",L=!1;for(let le=w;le<C;le++){let Le=n[le].r;if(Le==null){L=!1;continue}x+=`${L?" L":" M"}${le+.5},${l(Le)}`,L=!0}return x.trim()},d=a?h(0,a+1):"",g=h(a,t),v=w=>{let C=new Date(w.t);return C.getHours()*60+C.getMinutes()},_=i.plages??[],y=w=>_.some(([C,x])=>(w-C+1440)%1440<(x-C+1440)%1440),j=cn(n,w=>y(v(w))?"x":null),S=cn(n,w=>w.off?"hc":"hp"),k=cn(n,w=>w.src?`${w.past?"p":"f"}${w.src}`:null),D=n.length?new Date(n[0].t).getTime():0,N=18e5,q=(i.pleins??[]).map(w=>(new Date(w).getTime()-D)/N).filter(w=>w>=0&&w<=a),E=n.map((w,C)=>[C,v(w)]).filter(([w,C])=>C%360===0&&w>=2&&w<=t-3&&Math.abs(w-a)>=10),V=new Set(n.filter(w=>w.past).map(w=>w.src).filter(Boolean)),B=e.some(w=>w.src),W=Math.round(i.reserve_min*100),K=_.map(([w,C])=>`${pn(w)} \u2013 ${pn(C)}`).join(", ");return r`<div class="whc" role="img" aria-label="Le chauffe-eau sur 48 heures : les 24 dernières heures, puis le plan des 24 prochaines">
   <div class="ya"><span class="t" style="top:0">100 %</span><span style="top:50%">50 %</span><span class="b" style="top:100%">0 %</span></div>
   <div class="plot">
    <svg viewBox="0 0 ${t} 100" preserveAspectRatio="none" aria-hidden="true">
     ${a?P`<rect x="0" y="0" width=${a} height="100" class="pst"></rect>`:c}
     ${j.map(([w,C])=>P`<rect x=${w} y="0" width=${C-w} height="100" class="hwr"></rect>`)}
     ${[0,50,100].map(w=>P`<line x1="0" x2=${t} y1=${l(w)} y2=${l(w)} class="gl"></line>`)}
     ${p?P`<path d=${m(0,a)} class="sun"></path>`:c}
     ${f?P`<path d=${m(a,t)} class="sun fut"></path>`:c}
     ${k.map(([w,C,x])=>P`<rect x=${w+.08} y="86" width=${C-w-.16} height="14" class=${x[0]==="f"?"fut":""} style="fill:var(${Ie[x.slice(1)]??"--nw-home"});stroke:var(${Ie[x.slice(1)]??"--nw-home"})"></rect>`)}
     <line x1="0" x2=${t} y1=${l(W)} y2=${l(W)} class="min"></line>
     ${d?P`<path d=${d} class="res"></path>`:c}
     ${g?P`<path d=${g} class="res fut"></path>`:c}
     ${q.map(w=>P`<line x1=${w} x2=${w} y1="0" y2="100" class="cut"></line>`)}
     ${a?P`<line x1=${a} x2=${a} y1="0" y2="100" class="now"></line>`:c}
    </svg>
    ${q.map(w=>r`<span class="cutl" style="left:${o(w)}">plein</span>`)}
   </div>
   <div class="yl">prix</div>
   <div class="pb">${S.map(([w,C,x])=>r`<i class=${x} style="left:${o(w)};width:${o(C-w)}"></i>`)}</div>
   <div></div>
   <div class="tk">${E.map(([w,C])=>r`<span style="left:${o(w)}">${C===0?"minuit":U(C/60)}</span>`)}<span class="nw" style="left:${o(a)}">maintenant</span></div>
  </div>
  <div class="nw-legend whl">
   <span><i class="ln" style="--c:var(--nw-water)"></i>eau chaude en réserve${a?" (pointill\xE9s : pr\xE9vue)":""}</span>
   ${q.length?r`<span><i class="ct"></i>plein : le thermostat a coupé</span>`:c}
   <span><i class="dsh"></i>jamais sous ${W} %</span>
   ${_.length?r`<span><i style="--c:color-mix(in oklab, var(--nw-water) 16%, transparent)"></i>quand vous tirez l'eau chaude (${K})</span>`:c}
   ${p||f?r`<span><i style="--c:color-mix(in oklab, var(--nw-sun) 45%, transparent)"></i>soleil en trop${p&&f?" (mesur\xE9, puis pr\xE9vu)":p?", mesur\xE9":", pr\xE9vu"}</span>`:c}
   ${["soleil","soleil_partiel","heures_creuses","heures_pleines","base"].filter(w=>V.has(w)).map(w=>r`<span><i style="--c:var(${Ie[w]})"></i>chauffé ${tt[w]}</span>`)}
   ${B?r`<span><i class="pl"></i>chauffe prévue</span>`:c}
   <span>prix :</span><span><i style="--c:color-mix(in oklab, var(--nw-cold) 60%, transparent)"></i>heures creuses</span><span><i style="--c:color-mix(in oklab, var(--nw-peak) 45%, transparent)"></i>heures pleines</span>
  </div>`}customElements.get("hestia-energy-card")||customElements.define("hestia-energy-card",hn);var Fe=window;Fe.customCards=Fe.customCards??[];Fe.customCards.some(i=>i.type==="hestia-energy-card")||Fe.customCards.push({type:"hestia-energy-card",name:"Hestia \xC9nergie",description:"Le conseiller \xE9nergie de la maison : tuile, carte compl\xE8te, cartes de d\xE9tail.",preview:!0});})();
