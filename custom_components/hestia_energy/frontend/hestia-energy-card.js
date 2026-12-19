// Home Assistant frontend#53890: wait for the final custom element registry.
while (!customElements.get('home-assistant')) {
  await customElements.whenDefined('home-assistant');
}
"use strict";(()=>{var De=globalThis,Ve=De.ShadowRoot&&(De.ShadyCSS===void 0||De.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,tn=Symbol(),An=new WeakMap,je=class{constructor(s,e,t){if(this._$cssResult$=!0,t!==tn)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=s,this.t=e}get styleSheet(){let s=this.o,e=this.t;if(Ve&&s===void 0){let t=e!==void 0&&e.length===1;t&&(s=An.get(e)),s===void 0&&((this.o=s=new CSSStyleSheet).replaceSync(this.cssText),t&&An.set(e,s))}return s}toString(){return this.cssText}},Me=o=>new je(typeof o=="string"?o:o+"",void 0,tn),sn=(o,...s)=>{let e=o.length===1?o[0]:s.reduce((t,n,r)=>t+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(n)+o[r+1],o[0]);return new je(e,o,tn)},zn=(o,s)=>{if(Ve)o.adoptedStyleSheets=s.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of s){let t=document.createElement("style"),n=De.litNonce;n!==void 0&&t.setAttribute("nonce",n),t.textContent=e.cssText,o.appendChild(t)}},an=Ve?o=>o:o=>o instanceof CSSStyleSheet?(s=>{let e="";for(let t of s.cssRules)e+=t.cssText;return Me(e)})(o):o;var{is:wt,defineProperty:bt,getOwnPropertyDescriptor:vt,getOwnPropertyNames:xt,getOwnPropertySymbols:$t,getPrototypeOf:_t}=Object,Be=globalThis,Sn=Be.trustedTypes,kt=Sn?Sn.emptyScript:"",yt=Be.reactiveElementPolyfillSupport,Ce=(o,s)=>o,rn={toAttribute(o,s){switch(s){case Boolean:o=o?kt:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,s){let e=o;switch(s){case Boolean:e=o!==null;break;case Number:e=o===null?null:Number(o);break;case Object:case Array:try{e=JSON.parse(o)}catch{e=null}}return e}},En=(o,s)=>!wt(o,s),qn={attribute:!0,type:String,converter:rn,reflect:!1,useDefault:!1,hasChanged:En};Symbol.metadata??=Symbol("metadata"),Be.litPropertyMetadata??=new WeakMap;var ee=class extends HTMLElement{static addInitializer(s){this._$Ei(),(this.l??=[]).push(s)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(s,e=qn){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(s)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(s,e),!e.noAccessor){let t=Symbol(),n=this.getPropertyDescriptor(s,t,e);n!==void 0&&bt(this.prototype,s,n)}}static getPropertyDescriptor(s,e,t){let{get:n,set:r}=vt(this.prototype,s)??{get(){return this[e]},set(i){this[e]=i}};return{get:n,set(i){let l=n?.call(this);r?.call(this,i),this.requestUpdate(s,l,t)},configurable:!0,enumerable:!0}}static getPropertyOptions(s){return this.elementProperties.get(s)??qn}static _$Ei(){if(this.hasOwnProperty(Ce("elementProperties")))return;let s=_t(this);s.finalize(),s.l!==void 0&&(this.l=[...s.l]),this.elementProperties=new Map(s.elementProperties)}static finalize(){if(this.hasOwnProperty(Ce("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(Ce("properties"))){let e=this.properties,t=[...xt(e),...$t(e)];for(let n of t)this.createProperty(n,e[n])}let s=this[Symbol.metadata];if(s!==null){let e=litPropertyMetadata.get(s);if(e!==void 0)for(let[t,n]of e)this.elementProperties.set(t,n)}this._$Eh=new Map;for(let[e,t]of this.elementProperties){let n=this._$Eu(e,t);n!==void 0&&this._$Eh.set(n,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(s){let e=[];if(Array.isArray(s)){let t=new Set(s.flat(1/0).reverse());for(let n of t)e.unshift(an(n))}else s!==void 0&&e.push(an(s));return e}static _$Eu(s,e){let t=e.attribute;return t===!1?void 0:typeof t=="string"?t:typeof s=="string"?s.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(s=>this.enableUpdating=s),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(s=>s(this))}addController(s){(this._$EO??=new Set).add(s),this.renderRoot!==void 0&&this.isConnected&&s.hostConnected?.()}removeController(s){this._$EO?.delete(s)}_$E_(){let s=new Map,e=this.constructor.elementProperties;for(let t of e.keys())this.hasOwnProperty(t)&&(s.set(t,this[t]),delete this[t]);s.size>0&&(this._$Ep=s)}createRenderRoot(){let s=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return zn(s,this.constructor.elementStyles),s}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(s=>s.hostConnected?.())}enableUpdating(s){}disconnectedCallback(){this._$EO?.forEach(s=>s.hostDisconnected?.())}attributeChangedCallback(s,e,t){this._$AK(s,t)}_$ET(s,e){let t=this.constructor.elementProperties.get(s),n=this.constructor._$Eu(s,t);if(n!==void 0&&t.reflect===!0){let r=(t.converter?.toAttribute!==void 0?t.converter:rn).toAttribute(e,t.type);this._$Em=s,r==null?this.removeAttribute(n):this.setAttribute(n,r),this._$Em=null}}_$AK(s,e){let t=this.constructor,n=t._$Eh.get(s);if(n!==void 0&&this._$Em!==n){let r=t.getPropertyOptions(n),i=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:rn;this._$Em=n;let l=i.fromAttribute(e,r.type);this[n]=l??this._$Ej?.get(n)??l,this._$Em=null}}requestUpdate(s,e,t,n=!1,r){if(s!==void 0){let i=this.constructor;if(n===!1&&(r=this[s]),t??=i.getPropertyOptions(s),!((t.hasChanged??En)(r,e)||t.useDefault&&t.reflect&&r===this._$Ej?.get(s)&&!this.hasAttribute(i._$Eu(s,t))))return;this.C(s,e,t)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(s,e,{useDefault:t,reflect:n,wrapped:r},i){t&&!(this._$Ej??=new Map).has(s)&&(this._$Ej.set(s,i??e??this[s]),r!==!0||i!==void 0)||(this._$AL.has(s)||(this.hasUpdated||t||(e=void 0),this._$AL.set(s,e)),n===!0&&this._$Em!==s&&(this._$Eq??=new Set).add(s))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let s=this.scheduleUpdate();return s!=null&&await s,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[n,r]of this._$Ep)this[n]=r;this._$Ep=void 0}let t=this.constructor.elementProperties;if(t.size>0)for(let[n,r]of t){let{wrapped:i}=r,l=this[n];i!==!0||this._$AL.has(n)||l===void 0||this.C(n,void 0,r,l)}}let s=!1,e=this._$AL;try{s=this.shouldUpdate(e),s?(this.willUpdate(e),this._$EO?.forEach(t=>t.hostUpdate?.()),this.update(e)):this._$EM()}catch(t){throw s=!1,this._$EM(),t}s&&this._$AE(e)}willUpdate(s){}_$AE(s){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(s)),this.updated(s)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(s){return!0}update(s){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(s){}firstUpdated(s){}};ee.elementStyles=[],ee.shadowRootOptions={mode:"open"},ee[Ce("elementProperties")]=new Map,ee[Ce("finalized")]=new Map,yt?.({ReactiveElement:ee}),(Be.reactiveElementVersions??=[]).push("2.1.2");var hn=globalThis,Ln=o=>o,Oe=hn.trustedTypes,Hn=Oe?Oe.createPolicy("lit-html",{createHTML:o=>o}):void 0,Vn="$lit$",se=`lit$${Math.random().toFixed(9).slice(2)}$`,Bn="?"+se,jt=`<${Bn}>`,ce=document,ze=()=>ce.createComment(""),Se=o=>o===null||typeof o!="object"&&typeof o!="function",mn=Array.isArray,Mt=o=>mn(o)||typeof o?.[Symbol.iterator]=="function",on=`[ 	
\f\r]`,Ae=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Pn=/-->/g,Tn=/>/g,le=RegExp(`>|${on}(?:([^\\s"'>=/]+)(${on}*=${on}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Wn=/'/g,Rn=/"/g,On=/^(?:script|style|textarea|title)$/i,gn=o=>(s,...e)=>({_$litType$:o,strings:s,values:e}),a=gn(1),W=gn(2),Kt=gn(3),ne=Symbol.for("lit-noChange"),c=Symbol.for("lit-nothing"),Dn=new WeakMap,ue=ce.createTreeWalker(ce,129);function Un(o,s){if(!mn(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Hn!==void 0?Hn.createHTML(s):s}var Ct=(o,s)=>{let e=o.length-1,t=[],n,r=s===2?"<svg>":s===3?"<math>":"",i=Ae;for(let l=0;l<e;l++){let u=o[l],h,f,p=-1,g=0;for(;g<u.length&&(i.lastIndex=g,f=i.exec(u),f!==null);)g=i.lastIndex,i===Ae?f[1]==="!--"?i=Pn:f[1]!==void 0?i=Tn:f[2]!==void 0?(On.test(f[2])&&(n=RegExp("</"+f[2],"g")),i=le):f[3]!==void 0&&(i=le):i===le?f[0]===">"?(i=n??Ae,p=-1):f[1]===void 0?p=-2:(p=i.lastIndex-f[2].length,h=f[1],i=f[3]===void 0?le:f[3]==='"'?Rn:Wn):i===Rn||i===Wn?i=le:i===Pn||i===Tn?i=Ae:(i=le,n=void 0);let d=i===le&&o[l+1].startsWith("/>")?" ":"";r+=i===Ae?u+jt:p>=0?(t.push(h),u.slice(0,p)+Vn+u.slice(p)+se+d):u+se+(p===-2?l:d)}return[Un(o,r+(o[e]||"<?>")+(s===2?"</svg>":s===3?"</math>":"")),t]},qe=class o{constructor({strings:s,_$litType$:e},t){let n;this.parts=[];let r=0,i=0,l=s.length-1,u=this.parts,[h,f]=Ct(s,e);if(this.el=o.createElement(h,t),ue.currentNode=this.el.content,e===2||e===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(n=ue.nextNode())!==null&&u.length<l;){if(n.nodeType===1){if(n.hasAttributes())for(let p of n.getAttributeNames())if(p.endsWith(Vn)){let g=f[i++],d=n.getAttribute(p).split(se),m=/([.?@])?(.*)/.exec(g);u.push({type:1,index:r,name:m[2],strings:d,ctor:m[1]==="."?un:m[1]==="?"?cn:m[1]==="@"?pn:fe}),n.removeAttribute(p)}else p.startsWith(se)&&(u.push({type:6,index:r}),n.removeAttribute(p));if(On.test(n.tagName)){let p=n.textContent.split(se),g=p.length-1;if(g>0){n.textContent=Oe?Oe.emptyScript:"";for(let d=0;d<g;d++)n.append(p[d],ze()),ue.nextNode(),u.push({type:2,index:++r});n.append(p[g],ze())}}}else if(n.nodeType===8)if(n.data===Bn)u.push({type:2,index:r});else{let p=-1;for(;(p=n.data.indexOf(se,p+1))!==-1;)u.push({type:7,index:r}),p+=se.length-1}r++}}static createElement(s,e){let t=ce.createElement("template");return t.innerHTML=s,t}};function ge(o,s,e=o,t){if(s===ne)return s;let n=t!==void 0?e._$Co?.[t]:e._$Cl,r=Se(s)?void 0:s._$litDirective$;return n?.constructor!==r&&(n?._$AO?.(!1),r===void 0?n=void 0:(n=new r(o),n._$AT(o,e,t)),t!==void 0?(e._$Co??=[])[t]=n:e._$Cl=n),n!==void 0&&(s=ge(o,n._$AS(o,s.values),n,t)),s}var ln=class{constructor(s,e){this._$AV=[],this._$AN=void 0,this._$AD=s,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(s){let{el:{content:e},parts:t}=this._$AD,n=(s?.creationScope??ce).importNode(e,!0);ue.currentNode=n;let r=ue.nextNode(),i=0,l=0,u=t[0];for(;u!==void 0;){if(i===u.index){let h;u.type===2?h=new Ee(r,r.nextSibling,this,s):u.type===1?h=new u.ctor(r,u.name,u.strings,this,s):u.type===6&&(h=new dn(r,this,s)),this._$AV.push(h),u=t[++l]}i!==u?.index&&(r=ue.nextNode(),i++)}return ue.currentNode=ce,n}p(s){let e=0;for(let t of this._$AV)t!==void 0&&(t.strings!==void 0?(t._$AI(s,t,e),e+=t.strings.length-2):t._$AI(s[e])),e++}},Ee=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(s,e,t,n){this.type=2,this._$AH=c,this._$AN=void 0,this._$AA=s,this._$AB=e,this._$AM=t,this.options=n,this._$Cv=n?.isConnected??!0}get parentNode(){let s=this._$AA.parentNode,e=this._$AM;return e!==void 0&&s?.nodeType===11&&(s=e.parentNode),s}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(s,e=this){s=ge(this,s,e),Se(s)?s===c||s==null||s===""?(this._$AH!==c&&this._$AR(),this._$AH=c):s!==this._$AH&&s!==ne&&this._(s):s._$litType$!==void 0?this.$(s):s.nodeType!==void 0?this.T(s):Mt(s)?this.k(s):this._(s)}O(s){return this._$AA.parentNode.insertBefore(s,this._$AB)}T(s){this._$AH!==s&&(this._$AR(),this._$AH=this.O(s))}_(s){this._$AH!==c&&Se(this._$AH)?this._$AA.nextSibling.data=s:this.T(ce.createTextNode(s)),this._$AH=s}$(s){let{values:e,_$litType$:t}=s,n=typeof t=="number"?this._$AC(s):(t.el===void 0&&(t.el=qe.createElement(Un(t.h,t.h[0]),this.options)),t);if(this._$AH?._$AD===n)this._$AH.p(e);else{let r=new ln(n,this),i=r.u(this.options);r.p(e),this.T(i),this._$AH=r}}_$AC(s){let e=Dn.get(s.strings);return e===void 0&&Dn.set(s.strings,e=new qe(s)),e}k(s){mn(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,t,n=0;for(let r of s)n===e.length?e.push(t=new o(this.O(ze()),this.O(ze()),this,this.options)):t=e[n],t._$AI(r),n++;n<e.length&&(this._$AR(t&&t._$AB.nextSibling,n),e.length=n)}_$AR(s=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);s!==this._$AB;){let t=Ln(s).nextSibling;Ln(s).remove(),s=t}}setConnected(s){this._$AM===void 0&&(this._$Cv=s,this._$AP?.(s))}},fe=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(s,e,t,n,r){this.type=1,this._$AH=c,this._$AN=void 0,this.element=s,this.name=e,this._$AM=n,this.options=r,t.length>2||t[0]!==""||t[1]!==""?(this._$AH=Array(t.length-1).fill(new String),this.strings=t):this._$AH=c}_$AI(s,e=this,t,n){let r=this.strings,i=!1;if(r===void 0)s=ge(this,s,e,0),i=!Se(s)||s!==this._$AH&&s!==ne,i&&(this._$AH=s);else{let l=s,u,h;for(s=r[0],u=0;u<r.length-1;u++)h=ge(this,l[t+u],e,u),h===ne&&(h=this._$AH[u]),i||=!Se(h)||h!==this._$AH[u],h===c?s=c:s!==c&&(s+=(h??"")+r[u+1]),this._$AH[u]=h}i&&!n&&this.j(s)}j(s){s===c?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,s??"")}},un=class extends fe{constructor(){super(...arguments),this.type=3}j(s){this.element[this.name]=s===c?void 0:s}},cn=class extends fe{constructor(){super(...arguments),this.type=4}j(s){this.element.toggleAttribute(this.name,!!s&&s!==c)}},pn=class extends fe{constructor(s,e,t,n,r){super(s,e,t,n,r),this.type=5}_$AI(s,e=this){if((s=ge(this,s,e,0)??c)===ne)return;let t=this._$AH,n=s===c&&t!==c||s.capture!==t.capture||s.once!==t.once||s.passive!==t.passive,r=s!==c&&(t===c||n);n&&this.element.removeEventListener(this.name,this,t),r&&this.element.addEventListener(this.name,this,s),this._$AH=s}handleEvent(s){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,s):this._$AH.handleEvent(s)}},dn=class{constructor(s,e,t){this.element=s,this.type=6,this._$AN=void 0,this._$AM=e,this.options=t}get _$AU(){return this._$AM._$AU}_$AI(s){ge(this,s)}};var At=hn.litHtmlPolyfillSupport;At?.(qe,Ee),(hn.litHtmlVersions??=[]).push("3.3.3");var Nn=(o,s,e)=>{let t=e?.renderBefore??s,n=t._$litPart$;if(n===void 0){let r=e?.renderBefore??null;t._$litPart$=n=new Ee(s.insertBefore(ze(),r),r,void 0,e??{})}return n._$AI(o),n};var fn=globalThis,Q=class extends ee{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let s=super.createRenderRoot();return this.renderOptions.renderBefore??=s.firstChild,s}update(s){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(s),this._$Do=Nn(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ne}};Q._$litElement$=!0,Q.finalized=!0,fn.litElementHydrateSupport?.({LitElement:Q});var zt=fn.litElementPolyfillSupport;zt?.({LitElement:Q});(fn.litElementVersions??=[]).push("4.2.2");var In={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},Fn=o=>(...s)=>({_$litDirective$:o,values:s}),Ue=class{constructor(s){}get _$AU(){return this._$AM._$AU}_$AT(s,e,t){this._$Ct=s,this._$AM=e,this._$Ci=t}_$AS(s,e){return this.update(s,e)}update(s,e){return this.render(...e)}};var Le=class extends Ue{constructor(s){if(super(s),this.it=c,s.type!==In.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(s){if(s===c||s==null)return this._t=void 0,this.it=s;if(s===ne)return s;if(typeof s!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(s===this.it)return this._t;this.it=s;let e=[s];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}};Le.directiveName="unsafeHTML",Le.resultType=1;var Kn=Fn(Le);var Gn=`/* CHARTE COMMUNE HESTIA \u2014 jetons et pi\xE8ces partag\xE9s par toutes les cartes Hestia.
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
`;var Yn=`/* Hestia \xC9nergie : seulement ses exceptions. Toute la structure (carte, bandeau, panneaux, sections, \xE9tiquettes) vient de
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
.ans-k .pastille { margin-left:0; min-width:0; overflow:hidden; text-overflow:ellipsis; display:block; }
.ans-k .pastille::before { display:inline-block; margin-right:6px; vertical-align:1px; }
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
/* \xAB Aujourd'hui \xBB (1.1.0): one tile per energy, the quantity in big, the euros, then what it splits into. */
.cday { margin:8px 0 -2px; font-size:var(--nw-fs-small); font-weight:650; color:var(--nw-fg2); }
.cstat span i { display:inline-block; width:9px; height:9px; border-radius:3px; background:var(--c); margin-right:7px; vertical-align:0; }
.cstat b small.u { font-size:.55em; color:inherit; letter-spacing:0; }
.cstat small strong { color:var(--nw-fg); font-weight:650; }
.cbar { display:flex; gap:0; height:6px; border-radius:3px; overflow:hidden; margin-top:8px; background:var(--nw-line); }
.cbar i { display:block; height:100%; }
.cbk { display:flex; flex-wrap:wrap; gap:2px 10px; margin-top:5px; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
.cbk span { display:inline-flex; align-items:center; gap:5px; } .cbk i { width:8px; height:8px; border-radius:2px; }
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
/* The forced heatings asked (\xAB Chauffer maintenant \xBB, 1.1.0b2): framed, even when the tank took nothing. */
.whc .frc { fill:color-mix(in oklab, var(--nw-peak) 10%, transparent); stroke:var(--nw-peak); stroke-width:1.5; stroke-dasharray:3 2; }
.whc .frcl { position:absolute; bottom:24px; transform:translateX(-10%); font-size:10px; line-height:1; color:color-mix(in oklab, var(--nw-peak) 70%, var(--nw-fg)); font-weight:700; white-space:nowrap; }
.whl i.frc { background:color-mix(in oklab, var(--nw-peak) 10%, transparent); border:1px dashed var(--nw-peak); }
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

/* \xAB \xC9tiquette \xBB (1.1.0b1): the letter as an arrow, then the scale A to G with this letter larger. */
.lbl-row{display:flex;align-items:center;gap:14px;padding:4px 16px 0}
.lbl-arrow{flex:none;width:64px;height:46px;display:flex;align-items:center;padding-left:14px;box-sizing:border-box;color:#1c1d1f;font-weight:800;font-size:28px;clip-path:polygon(0 0,calc(100% - 14px) 0,100% 50%,calc(100% - 14px) 100%,0 100%)}
.lbl-scale{flex:1;display:flex;gap:3px;align-items:center}
.lbl-scale i{flex:1;height:8px;border-radius:2px;opacity:.3}
.lbl-scale i.on{opacity:1;height:14px}
.lbl-foot{margin:12px 16px 16px;color:var(--nw-fg2);font-size:var(--nw-fs-small)}
/* La carte Chauffe-eau (1.1.0, maquette du 4 d\xE9c. 2026) : l'horloge qui tourne avec le temps, la r\xE9serve dedans. */
.wdial line { stroke-width:8; stroke-linecap:round; }
.wdial .wn { stroke:var(--nw-line-soft); stroke-width:6; }
.wdial .wf { stroke-dasharray:3 3; opacity:.85; }
.wdial .wres { fill:none; stroke:var(--nw-water); stroke-width:3; stroke-linejoin:round; stroke-linecap:round; }
.wdial .wres.fut { stroke-width:2; stroke-dasharray:4 4; }
.wdial .wmin { fill:none; stroke:var(--nw-peak); stroke-width:1; stroke-dasharray:2 4; opacity:.7; }
.wdial .wnow { fill:var(--nw-fg); font-weight:700; }
.clock .nw-legend i.ln { height:3px; border-radius:2px; }
.clock .nw-legend i.pl { background:none; border:1.5px dashed var(--nw-fg2); }
/* Le choix de p\xE9riode, comme celui de Hestia Weather (Aujourd'hui / Demain). */
.seg { display:inline-flex; margin-left:auto; padding:2px; border-radius:var(--nw-radius-pill, 999px); border:1px solid var(--nw-line); background:color-mix(in srgb, var(--nw-bg) 72%, transparent); }
.seg button { font:inherit; font-size:var(--nw-fs-small); line-height:1; font-weight:600; border:0; background:none; color:var(--nw-fg2); padding:5px 10px; border-radius:var(--nw-radius-pill, 999px); cursor:pointer; }
.seg button[aria-pressed=true] { background:var(--nw-bg); color:var(--nw-fg); box-shadow:0 1px 3px #0002; }
.seg button:focus-visible { outline:2px solid var(--nw-water); outline-offset:1px; }
.wcost { margin:0; font-size:var(--nw-fs-value); font-weight:300; letter-spacing:-.03em; color:color-mix(in oklab, var(--nw-water) 70%, var(--nw-fg)); font-variant-numeric:tabular-nums; }
.wbars { display:grid; gap:6px; align-items:end; height:96px; }
.wbars.many { gap:2px; }
.wbars div { display:flex; flex-direction:column; justify-content:flex-end; align-items:center; gap:2px; height:100%; min-width:0; }
.wbars i { display:block; width:72%; border-radius:3px 3px 1px 1px; background:var(--nw-water); }
.wbars i.f { background:var(--nw-peak); }
.wbars small { font-size:10px; line-height:14px; color:var(--nw-fg2); white-space:nowrap; height:14px; }

/* The virtual battery's tank (1.2.0b2): the level filled, the year's highest marked, the lowest ahead. */
.vtank { position:relative; height:44px; margin:28px 0 30px; border-radius:12px; background:var(--nw-line); }
.vtank > i { position:absolute; inset:0 auto 0 0; border-radius:12px; background:var(--nw-sun); }
.vtank > b, .vtank > em { position:absolute; top:-8px; bottom:-8px; border-left:1.5px dashed var(--nw-fg); font-style:normal; }
.vtank > em { border-left:2px solid var(--nw-cold); }
.vtank span { position:absolute; white-space:nowrap; font-size:var(--nw-fs-small); color:var(--nw-fg2); transform:translateX(-50%); }
.vtank > b span { bottom:100%; margin-bottom:2px; font-weight:500; }
.vtank > em span { top:100%; margin-top:2px; }
`;var Et=[["complete","mdi:page-layout-body","Compl\xE8te","en ce moment, aujourd\u2019hui, ce mois-ci, puis le d\xE9tail"],["tuile","mdi:dock-window","Tuile","en ce moment : une phrase, un chiffre"],["conseils","mdi:piggy-bank-outline","Conseils","ce qui ferait \xE9conomiser, en euros par an"],["soleil","mdi:solar-power-variant","Soleil","ce que les panneaux ont produit aujourd\u2019hui"],["chauffage","mdi:fire","Chauffage","avec Hestia Chauffage seulement : ce qu\u2019a co\xFBt\xE9 le chauffage ce mois-ci"],["veille","mdi:weather-night","Veille","ce qui tourne la nuit, les 30 derni\xE8res nuits"],["eau","mdi:water","Eau","les litres et les euros du mois"],["gaz","mdi:fire","Gaz","les m\xB3 ou kWh et les euros du mois, abonnement compris"],["appareils","mdi:power-plug","Appareils","ce que chaque appareil a consomm\xE9 aujourd\u2019hui"],["pointe","mdi:transmission-tower","Pointe","la plus forte puissance prise aujourd\u2019hui"],["contrat","mdi:file-document-outline","Contrat","vos heures creuses et vos prix, ce mois-ci"],["chauffe_eau","mdi:water-boiler","Chauffe-eau","son plan de chauffe et sa r\xE9serve d\u2019eau chaude"],["etiquette","mdi:home-lightning-bolt-outline","\xC9tiquette","la maison sur l\u2019\xE9chelle du DPE, les 12 derniers mois"],["batterie_virtuelle","mdi:battery-heart-variant","Batterie virtuelle","le surplus gard\xE9 par votre fournisseur, repris par vos achats"]],Lt=o=>{o.preventDefault(),history.pushState(null,"",o.currentTarget.getAttribute("href")??"/hestia/energie"),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0}))},wn=class extends Q{static{this.properties={hass:{attribute:!1},config:{state:!0}}}static{this.styles=sn`.note{color:var(--secondary-text-color);font-size:12px;line-height:1.6;margin:0 0 16px}a{color:var(--primary-color)}
  .formats{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:4px 0 16px}
  .formats button{all:unset;box-sizing:border-box;display:flex;flex-direction:column;gap:4px;padding:10px 12px;border:1px solid var(--divider-color);border-radius:12px;cursor:pointer;color:var(--primary-text-color);font-size:12px;line-height:1.45}
  .formats button:hover{border-color:var(--secondary-text-color)}
  .formats button:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
  .formats button.on{border:2px solid var(--primary-color);padding:9px 11px}
  .formats ha-icon{--mdc-icon-size:20px;color:var(--secondary-text-color)}.formats button.on ha-icon{color:var(--primary-color)}
  .formats b{font-size:14px;font-weight:500}.formats span{color:var(--secondary-text-color)}`}setConfig(s){this.config={...s}}set(s){let e={...this.config,...s};e.name||delete e.name,e.card==="complete"&&delete e.card,this.config=e,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:e},bubbles:!0,composed:!0}))}render(){if(!this.config)return c;let s=this.config.card??"complete";return a`<p class="note">Choisissez ce que montre la carte. Le contrat, les réglages et les extensions se règlent dans
    <a href="/hestia/energie" @click=${Lt}>l’onglet Énergie</a>.</p>
   <div class="formats" role="radiogroup" aria-label="Format">${Et.map(([e,t,n,r])=>a`<button type="button" role="radio" aria-checked=${e===s}
     class=${e===s?"on":""} @click=${()=>{e!==s&&this.set({card:e})}}><ha-icon icon=${t}></ha-icon><b>${n}</b><span>${r}</span></button>`)}</div>
   <ha-form .hass=${this.hass} .data=${{name:this.config.name??""}} .schema=${[{name:"name",selector:{text:{}}}]}
     .computeLabel=${()=>"Titre facultatif"} .computeHelper=${()=>"Vide : \xAB Maison \xBB."}
     @value-changed=${e=>{e.stopPropagation(),this.set({name:(e.detail.value.name??"").trim()})}}></ha-form>`}};customElements.get("hestia-energy-card-editor")||customElements.define("hestia-energy-card-editor",wn);var we=new WeakMap;function Xn(o,s){we.get(o)===s&&we.delete(o),clearTimeout(s.closing),s.stop?.then(e=>e()).catch(()=>{})}function Jn(o,s,e,t){let n=we.get(o),r={view:s,error:e,reload:t};if(n){clearTimeout(n.closing),n.closing=void 0;let l=n.last;l&&queueMicrotask(()=>{n.listeners.has(r)&&s(l)})}else{let l={listeners:new Set};n=l,we.set(o,l),l.stop=o.subscribeMessage(u=>{if(u.reload){Xn(o,l);for(let f of[...l.listeners])f.reload();return}let h;if(u.changes){if(!l.last)return;h={...l.last,...u.changes};for(let f of u.removed??[])delete h[f]}else if(u.view)h=u.view;else return;l.last=h;for(let f of[...l.listeners])f.view(h)},{type:"hestia_energy/subscribe"}),l.stop.catch(u=>{we.get(o)===l&&we.delete(o);for(let h of[...l.listeners])h.error(u)})}let i=n;return i.listeners.add(r),()=>{!i.listeners.delete(r)||i.listeners.size||(clearTimeout(i.closing),i.closing=setTimeout(()=>{i.listeners.size||Xn(o,i)},5e3))}}var Ne=["soleil","chauffage","veille","eau","gaz","appareils","pointe","contrat","chauffe_eau","etiquette","batterie_virtuelle"],Qn=[["A",70,"#009c6d"],["B",110,"#52b153"],["C",180,"#9cc23c"],["D",250,"#f2d51a"],["E",330,"#f0a92a"],["F",420,"#e8742e"],["G",null,"#d6261e"]],Ht=[["jour","Hier"],["semaine","Semaine"],["mois","Mois"]],Zn={jour:"que la veille",semaine:"que la semaine d\u2019avant",mois:"que le mois d\u2019avant, \xE0 la m\xEAme date"},et={hc:["--nw-cold","moon","creuses"],hp:["--nw-peak",null,"pleines"],soleil:["--nw-sun","sun","soleil"]},nt=o=>o.id==="chauffe_eau_heures"?"heater":/vaisselle/i.test(o.nom??"")?"dish":/s[eè]che/i.test(o.nom??"")?"dryer":/linge|laver/i.test(o.nom??"")?"washer":"plug",vn=o=>{let s=Math.floor(o/60)%24,e=o%60;return e?`${s}\xA0h\xA0${String(e).padStart(2,"0")}`:`${s}\xA0h`},tt={veille_haute:["moon","--nw-watch"],contrat_base:["doc","--nw-benefit"],jour_inhabituel:["home","--nw-home"],budget_mois:["doc","--nw-home"],chauffe_eau_heures:["drop","--nw-cold"],machine_heures:["clock","--nw-home"]},st={sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>',home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/></svg>',grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M8 21 11 3h2l3 18"/><path d="M5 7h14M6.5 12h11M9.5 16.5l5-4.5M14.5 16.5l-5-4.5"/></svg>',battery:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect x="7" y="4.5" width="10" height="16.5" rx="2.2"/><path d="M10 2.5h4M10 15h4M10 11h4"/></svg>',bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/></svg>',drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3s6.5 7 6.5 11.2A6.5 6.5 0 0 1 5.5 14.2C5.5 10 12 3 12 3z"/></svg>',clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/></svg>',plug:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0z"/><path d="M12 17v4"/></svg>',doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h8.5L19 7.5V21H6z"/><path d="M14 3v5h5M9 12.5h7M9 16.5h7"/></svg>',flame:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21.5a6.5 6.5 0 0 0 6.5-6.5c0-4.5-4-6.5-4.5-11-2.5 2-4 4.5-4 7-1-.5-2-1.8-2.2-3C6.5 9.8 5.5 12.3 5.5 15a6.5 6.5 0 0 0 6.5 6.5z"/></svg>',washer:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="3" width="15" height="18" rx="2.5"/><circle cx="12" cy="13.5" r="4.3"/><path d="M8 6.5h1.5M13 6.5h3"/></svg>',dryer:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="3" width="15" height="18" rx="2.5"/><circle cx="12" cy="13.5" r="4.3"/><path d="M8 6.5h1.5M10 13.8c.7-.8 1.3-.8 2 0s1.3.8 2 0"/></svg>',dish:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="3" width="15" height="18" rx="2.5"/><path d="M4.5 8h15M8 5.5h1.5"/><path d="M8.5 17.5a3.5 3.5 0 0 1 7 0M12 14v-1.5"/></svg>',heater:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="16" rx="5.5"/><path d="M9.5 18.5v3M14.5 18.5v3M12 7.5c-1.4 1.8-2 2.8-2 3.8a2 2 0 0 0 4 0c0-1-.6-2-2-3.8z"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',chev:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>'},V=o=>Kn(st[o]??st.bolt),C=(o,s=1)=>{let e=o.toLocaleString("fr-FR",{maximumFractionDigits:s,minimumFractionDigits:0,useGrouping:!1}),[t,n]=e.split(",");return t.replace(/\B(?=(\d{3})+(?!\d))/g,"\u202F")+(n?","+n:"")},Te=o=>o.toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2}),O=o=>o==null?"\u2014":C(o/1e3,1),$=o=>o==null?"\u2014":Math.abs(o)<10?Te(o):C(o,0),pe=o=>o==null?"\u2014":Te(o),He=o=>o==null?"\u2014":C(Math.abs(o)>=100?Math.round(o/10)*10:Math.round(o),0),y=o=>o==null?"\u2014":C(o,Math.abs(o)<20?1:0),F=o=>o==null?"\u2014":Te(o),Pt=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],be=o=>{if(!o)return"hier";let s=new Date(o+"T12:00"),e=new Date;e.setHours(12,0,0,0);let t=Math.round((e.getTime()-s.getTime())/864e5);return t===1?"hier":t===2?"avant-hier":Pt[s.getDay()]},Ie=o=>o.charAt(0).toUpperCase()+o.slice(1),Fe=o=>{o.preventDefault(),history.pushState(null,"",o.currentTarget.getAttribute("href")??"/hestia/energie"),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0}))},Pe=["janvier","f\xE9vrier","mars","avril","mai","juin","juillet","ao\xFBt","septembre","octobre","novembre","d\xE9cembre"],Tt=["janv.","f\xE9vr.","mars","avr.","mai","juin","juil.","ao\xFBt","sept.","oct.","nov.","d\xE9c."],at={bleu:"ok",vert:"benefit",orange:"action",rouge:"urgent"},Wt={bleu:"--nw-benefit",vert:"--nw-benefit",orange:"--nw-act",rouge:"--nw-alert"},Rt={fuite_eau:"drop",disjoncteur:"bolt",chauffe_eau_reseau:"drop",soleil_en_trop:"sun",soleil_machine_ok:"sun",soleil_chaleur:"sun",machines_ensemble:"plug",machine_sans_soleil:"sun",machine_heures_pleines:"clock",oublie:"plug",rien_hc:"clock",rien_hc_bientot:"clock",rien_soleil_juste:"sun",rien_soleil_petit:"sun",rien_soleil_plus_tard:"sun",rien:"home",jour_rouge:"bolt",jour_rouge_demain:"clock"},rt={bleu:"--nw-cold",blanc:"--nw-fg",rouge:"--nw-alert"},G=o=>o===12?"midi":o===0||o===24?"minuit":`${o}\xA0h`,de=o=>o.replace(/ /g,"\xA0"),Y=o=>o.getHours()+"\xA0h\xA0"+String(o.getMinutes()).padStart(2,"0"),_e=o=>new Date(o+"T12:00:00"),dt=o=>{let s=_e(o).getDate();return s===1?"1er":String(s)},X=o=>`${dt(o)} ${Pe[_e(o).getMonth()]}`,it=o=>o<=.3?"un quart":o<=.4?"un tiers":o<=.58?"la moiti\xE9":o<=.7?"deux tiers":o<=.85?"trois quarts":"presque tout",xn=o=>{let s=o.match(/(\d+) h(?: (\d+))?/);return s?Number(s[1])*60+(s[2]?Number(s[2]):0):0};function ve(o){return(o??[]).flatMap(([s,e])=>{let t=xn(s),n=xn(e);return n>t?[[t,n]]:[[t,1440],[0,n]]})}var Ke=o=>o.length>0&&o.every(([s,e])=>s>=1200||e<=570);function xe(o,s){let e=Math.max(...o.map(t=>t.v),0)||1;return a`<div class="hb" style="--c:var(${s})">${o.map(t=>a`<span class="n${t.muted?" muted":""}"><span>${t.n}</span>${t.live?a`<span class="live">${t.live}</span>`:c}</span>
  <span class="t${t.dash?" dash":""}"><i class=${t.soft?"soft":""} style="width:${Math.max(1,t.v/e*100)}%"></i></span>
  <span class="v${t.muted?" muted":""}">${t.txt}${t.sub?a`<small>${t.sub}</small>`:c}</span>`)}</div>`}function ot(o,s){let e=o.filter((r,i)=>i<5||r.live),t=o.filter(r=>!e.includes(r));if(t.length<2)return o;let n=t.reduce((r,i)=>r+i.v,0);return[...e,{n:`Et ${t.length} autres`,v:n,txt:s(n),muted:!0,soft:!0}]}function he(o,s,e={}){let t=Math.max(...o.map(l=>l??0),0),n=e.max??(t*1.15||1),r=t>0?o.indexOf(t):-1,i=o.length;return a`<div class="cols${e.tall?" tall":""}" style="--c:var(${s})">${o.map((l,u)=>{let h=l==null?2:Math.max(2,l/n*100);return a`<div class="c${e.bands?.(u)?" band":""}">${u===r&&e.pin?a`<span class="pin ${u<2?"l":u>i-3?"r":""}" style="bottom:${h}%">${e.pin(l)}</span>`:c}<i class="${l==null?"none":""}${e.part===u?" part":""}" style="height:${h}%"></i></div>`})}
  ${e.limit?a`<div class="limit" style="bottom:${e.limit/n*100}%"><span>${e.limitLabel}</span></div>`:c}</div>`}var bn=a`<div class="ticks"><span>0 h</span><span>6 h</span><span>12 h</span><span>18 h</span><span>24 h</span></div>`,$n=class extends Q{constructor(){super();this._config={type:"custom:hestia-energy-card",card:"complete"};this._sheetKey=e=>{if(e.key==="Escape"){e.stopPropagation(),this._open=void 0;return}if(e.key!=="Tab")return;let t=this.renderRoot.querySelector(".sheet");if(!t)return;let n=[...t.querySelectorAll('button,[href],input,select,[tabindex]:not([tabindex="-1"])')].filter(u=>!u.hasAttribute("disabled"));if(!n.length){e.preventDefault(),t.focus();return}let r=n[0],i=n[n.length-1],l=this.renderRoot.activeElement;e.shiftKey&&(l===r||l===t)?(e.preventDefault(),i.focus()):!e.shiftKey&&l===i&&(e.preventDefault(),r.focus())};this._folded=new Set}static{this.styles=[Me(Gn),Me(Yn)]}static{this.properties={preview:{type:Boolean},editMode:{type:Boolean},_span:{state:!0},_wspan:{state:!0},_view:{state:!0},_open:{state:!0},_folded:{state:!0},_error:{state:!0},_hover:{state:!0},_pin:{state:!0}}}static getStubConfig(){return{card:"complete"}}static getConfigElement(){return document.createElement("hestia-energy-card-editor")}setConfig(e){let t=e.card??"complete";if(t!=="complete"&&t!=="tuile"&&t!=="conseils"&&!Ne.includes(t))throw new Error(`card: ${t} ? (complete, tuile, conseils, ${Ne.join(", ")})`);this._config={...e,card:t}}getCardSize(){return this._config.card==="tuile"?2:8}getGridOptions(){let e=this._config.card;return e==="complete"||e==="conseils"?{columns:"full",rows:"auto"}:{columns:12,rows:"auto",min_columns:6}}set hass(e){let t=this._hass?.connection!==e.connection;this._hass=e,(t||!this._stop&&this._again===void 0)&&this._follow()}connectedCallback(){super.connectedCallback(),this._follow()}disconnectedCallback(){super.disconnectedCallback(),this._unfollow()}_unfollow(){this._stop?.(),this._stop=void 0,window.clearTimeout(this._again),this._again=void 0}_follow(){this._unfollow(),!(!this._hass||!this.isConnected)&&(this._stop=Jn(this._hass.connection,e=>{this._view=e,this._error=void 0},e=>{this._stop=void 0,this._error=e.message??"Hestia \xC9nergie ne r\xE9pond pas.",this._again=window.setTimeout(()=>this._follow(),3e4)},()=>{this._stop=void 0,this._again=window.setTimeout(()=>this._follow(),2e3)}))}render(){let e=this._view;if(this._error&&!e)return a`<ha-card><div class="empty">${this._error}</div></ha-card>`;if(!e||!e.pret)return a`<ha-card><div class="empty">Hestia Énergie lit la page Énergie…</div></ha-card>`;let t=this._config.card,n=t==="chauffage"&&!e.cout_chauffage&&!this.preview&&!this.editMode;return this.style.display=n?"none":"",n?c:t==="tuile"?this._tile(e):t==="conseils"?this._advice(e):t!=="complete"?a`<ha-card>${this._detail(e,t,!1)}</ha-card>`:a`${this._full(e)}${this._sheet(e)}`}_sheet(e){return this._open?a`<div class="ov" @click=${t=>{t.target===t.currentTarget&&(this._open=void 0)}} @keydown=${this._sheetKey}>
   <ha-card class="sheet" role="dialog" aria-modal="true" tabindex="-1">${this._detail(e,this._open,!0)}</ha-card></div>`:c}updated(e){if(super.updated(e),!!e.has("_open"))if(this._open&&!e.get("_open")){let t=this.renderRoot.activeElement;this._opener=t instanceof HTMLElement?t:void 0;let n=this.renderRoot.querySelector(".sheet");(n?.querySelector(".d-close")??n)?.focus()}else this._open||(this._opener?.focus(),this._opener=void 0)}_name(){return this._config.name??"Maison"}_live(e){return!!(e.equipement.direct&&e.direct?.maison_w!=null)}_when(e){return e?.periode==="hc"?"en heures creuses":e?.periode==="hp"?"en heures pleines":""}_nowSay(e,t){let n=e.direct,r=n.maison_w??0,i=Math.min(n.soleil_w??0,r),l=n.achat_w??0,u=n.revente_w??0,h=n.batterie,f=Math.min(h?.decharge_w??0,Math.max(0,r-i)),p=h?.charge_w??0,g=this._when(n),d=n.prix!=null?a`<b>${$(l/1e3*n.prix)} € de l'heure</b>${g?`, ${g}`:""}`:null,m=t?a`La maison consomme <b>${O(r)} kW</b>. `:c,v=!!e.equipement.soleil&&i>=30,k=l>=30,M=B=>r>0?Math.round(B/r*100):0,S=a`le reste vient du réseau${d?a` : ${d}`:""}`,A=f>=30||p>=30,j=this._batteryLasts(n,A),T=this._paid(e)?"partent au r\xE9seau":"sont inject\xE9s dans le r\xE9seau";return v&&u>=30&&!k?a`${m}Le soleil couvre tout${p>=30?a`, charge la batterie (<b>${O(p)} kW</b>)`:""} et <b>${O(u)} kW</b> ${T}.${j}`:f>=30?k?a`${m}${v?a`Le soleil en couvre <b>${M(i)} %</b>, la batterie <b>${M(f)} %</b>`:a`La batterie en couvre <b>${M(f)} %</b>`} ; ${S}.${j}`:a`${m}${v?a`Le soleil en couvre <b>${M(i)} %</b>, la batterie le reste : <b>${O(f)} kW</b>.`:a`La batterie couvre toute la maison : <b>${O(f)} kW</b>.`}${j}`:v?k?t?a`${m}Le soleil en couvre <b>${M(i)} %</b>, ${S}.${j}`:a`Le soleil en donne <b>${O(i)} kW</b> ; ${S}.${j}`:a`${m}Le soleil couvre toute la maison${p>=30?a` et charge la batterie : <b>${O(p)} kW</b>`:""}.${j}`:p>=30&&k&&d?a`${m}Tout vient du réseau, la charge de la batterie aussi (<b>${O(p)} kW</b>) : ${d}.${j}`:d?a`${m}Tout vient du réseau : ${d}.${j}`:a`${m}${j}`}_paid(e){return(e.contrat?.revente??0)>0}_batteryLasts(e,t){let n=e.batterie;if(!n||n.pourcent==null)return c;let r=t?"Elle":"La batterie";if(n.pourcent>=99&&(n.decharge_w??0)<30)return a` ${r} est pleine.`;let i=a` ${r} est à <b>${n.pourcent} %</b>`;if(n.pleine_a)return a`${i} : pleine vers <b>${Y(new Date(n.pleine_a))}</b> à ce rythme.`;if(!n.jusqu_a||(n.decharge_w??0)<30)return a`${i}.`;let l=new Date(n.jusqu_a),u=e.prochain_changement,h=u?new Date(u.a):null;if(e.periode==="hp"&&h&&u.periode==="hc"){let p=e.couleur==="rouge"?" du jour rouge":"";return l>=h?a`${i} : à ce rythme, elle couvre les heures pleines${p} jusqu'à <b>${Y(h)}</b>.`:a`${i} : à ce rythme, jusque vers <b>${Y(l)}</b>, avant la fin des heures pleines${p} (${Y(h)}).`}let f=(l.getTime()-Date.now())/36e5;return f>=20?a`${i} : à ce rythme, de quoi tenir jusqu'à demain.`:a`${i} : à ce rythme, environ <b>${f<1?`${Math.max(5,Math.round(f*12)*5)}\xA0min`:`${C(f,f<3?1:0)}\xA0h`}</b>, jusque vers ${Y(l)}.`}_tile(e){let t=e.direct?.bandeau,n=t?Wt[t.couleur]??"--nw-benefit":"--nw-benefit",r=this._live(e),i=t?[t.pastille,n]:void 0,l={ic:"home",c:"--nw-home",subject:"\xC9nergie",pill:i,over:!1},u=(e.pistes??[]).find(p=>p.euros_an!=null);if(r)return a`<ha-card class="tile">${this._ans({...l,period:"en ce moment",val:O(e.direct.maison_w),unit:"kW",cap:"pour toute la maison",why:t?.couleur==="bleu"&&u?a`Rien à faire maintenant. ${this._saySave(u)}`:this._nowSay(e,!1)})}</ha-card>`;let h=e.dernier_jour,f=be(h?.jour);return h?a`<ha-card class="tile">${this._ans({...l,period:f,...h.euros!=null?{val:$(h.euros),unit:"\u20AC"}:{val:y(h.kwh_achetes),unit:"kWh"},cap:"pour toute la maison",why:u?this._saySave(u):h.euros!=null?a`<b>${y(h.kwh_achetes)} kWh</b> achetés au réseau${h.soleil_couvre!=null?a` ; le soleil a couvert <b>${h.soleil_couvre} %</b> de la maison`:""}.`:"Le prix sera connu avec le contrat."})}</ha-card>`:a`<ha-card class="tile">${this._ans({...l,period:"",msg:"Les premiers jours arrivent",why:"Enedis envoie chaque journ\xE9e le lendemain."})}</ha-card>`}_full(e){let t=e.direct?.bandeau,n=new Date,r=n.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})+" \xB7 "+Y(n),i=this._clock(e),l=[i&&!this._live(e)?c:this._nowSection(e),this._todaySection(e),this._monthSection(e)].filter(u=>u!==c);return a`<ha-card>
   <div class="head"><div style="min-width:0"><div class="nw-label">Énergie</div><div class="nw-title">${this._name()}</div></div><div class="when">${r}</div></div>
   ${i??(t&&this._live(e)?a`<div class="nw-band nw-glass" data-level=${at[t.couleur]??"ok"}><div class="nw-band-row"><span class="nw-band-pic box">${V(Rt[t.id]??"home")}</span>
    <div class="nw-band-text"><p class="nw-band-kicker">En ce moment</p><p class="nw-band-title">${t.titre}</p>${t.pourquoi||this._periodSay(e)?a`<p class="nw-band-line">${t.pourquoi||this._periodSay(e)}</p>`:c}</div></div></div>`:c)}
   <div class="periods${l.length===2?" two":""}">${l}</div>
   ${e.usage?this._section("usage","Votre contrat, bien utilis\xE9","sur 12 mois",this._usage(e)):c}
   ${this._coachOf(e)?this._section("save","Pour \xE9conomiser",this._coachSum(e),this._coach(e)):e.pistes?.length?this._section("save","Pour \xE9conomiser","sur 12 mois, en euros",a`<div class="pistes better">${e.pistes.slice(0,6).map(u=>u.maintenant?this._better(u):this._piste(u))}</div>`):c}
   ${this._section("more","En d\xE9tail","touchez pour ouvrir",a`<div class="more">${this._goes(e)}</div>`)}
  </ha-card>`}_clock(e){let t=e.heures?.aujourdhui??[],n=e.heures?.hier??[],r=t.some(w=>w.achat!=null),i=r?t:n;if(!i.some(w=>w.achat!=null))return;let l=new Date,u=l.getHours()+l.getMinutes()/60,h=ve(e.heures_creuses),f=w=>h.some(([E,P])=>w*60+30>=E&&w*60+30<P),p=Math.max(.3,...i.map(w=>w.achat??0),...r?n.map(w=>w.achat??0):[]),g=Math.max(.3,...i.map(w=>w.soleil??0)),d=170,m=98,v=46,k=86,M=32,S=w=>w/24*Math.PI*2-Math.PI/2,A=(w,E)=>`${(d+Math.cos(S(w))*E).toFixed(1)} ${(d+Math.sin(S(w))*E).toFixed(1)}`,j=(w,E,P)=>`M${A(w+.5,E)} L${A(w+.5,P)} `,T=e.contrat,B=T?.prix_hp??null,H=T?.prix_hc??null,x=T?.prix_base??null,_=w=>T?.option==="base"?x:T?.option==="hphc"?f(w)?H:B:null,R=[],z=0,U=!1,N=!1;for(let w=0;w<24;w++){let E=i[w],P=r&&w>l.getHours(),te=P?n[w]?.achat??null:E?.achat??null,Re=P?null:(E?.soleil??0)>=.01?E.soleil:null;!P&&te!=null&&(z+=te),Re!=null&&(U=!0),P&&te!=null&&(N=!0),R.push({i:w,cls:P?"next":f(w)?"off":"peak",val:te,sun:Re,future:P})}let J=w=>w<1?C(w,2):y(w),b=this._pin??this._hover,q=(w,E)=>{let P=Math.abs(w-E);return Math.min(P,24-P)},D=w=>b==null?0:q(w,b)===0?16:q(w,b)===1?5:0,L=w=>{let E=w.val!=null?_(w.i):null;return`de ${G(w.i)} \xE0 ${G(w.i+1)} : ${w.val!=null?`${J(w.val)} kWh ${w.future?"hier":"achet\xE9s"}`:"rien de mesur\xE9"}${E!=null&&w.val!=null?`, environ ${Te(w.val*E)} \u20AC`:""}${w.sun!=null?`, ${J(w.sun)} kWh de soleil`:""}`},I=R.map(w=>{let E=D(w.i),P=b==null?"":q(w.i,b)===0?" on":q(w.i,b)===1?" near":" far";return W`<g class=${`h${P}`}>${w.val!=null?W`<path class=${w.cls} d=${j(w.i,m-(E?2:0),m+3+w.val/p*v+E)}></path>`:c}
    ${w.sun!=null?W`<path class="sun" d=${j(w.i,k+(E?2:0),k-3-w.sun/g*M-E*.6)}></path>`:c}</g>`}),re=w=>{this._hover=w},_n=w=>{this._pin=this._pin===w?void 0:w},ht=R.map(w=>W`<path class="hit" d=${j(w.i,44,164)} tabindex="0" role="button" aria-label=${L(w)} aria-pressed=${this._pin===w.i?"true":"false"}
   @pointerenter=${()=>re(w.i)} @focus=${()=>re(w.i)} @blur=${()=>re()} @click=${()=>_n(w.i)}
   @keydown=${E=>{E.key==="Enter"||E.key===" "?(E.preventDefault(),_n(w.i)):E.key==="Escape"&&(this._pin=void 0)}}></path>`),ke=this._live(e),Qe=e.direct,ie=Qe?.bandeau,kn=e.jusqu_ici,oe=e.dernier_jour,yn=ke?[`${O(Qe.maison_w)} kW`,"en ce moment"]:r&&kn?.euros!=null?[`${$(kn.euros)} \u20AC`,"depuis minuit"]:!r&&oe?.euros!=null?[`${$(oe.euros)} \u20AC`,be(oe.jour)]:[`${y(z)} kWh`,r?"depuis minuit":be(oe?.jour)],K=b!=null?R[b]:void 0,me=K?[K.val!=null?`${J(K.val)} kWh`:"\u2014",`${G(K.i)} \u2013 ${G(K.i+1)}${K.future?" \xB7 hier":""}`,[K.val!=null&&_(K.i)!=null?`\u2248 ${Te(K.val*_(K.i))} \u20AC`:"",K.sun!=null?`soleil ${J(K.sun)} kWh`:""].filter(Boolean).join(" \xB7 ")]:[yn[0],yn[1],""],Ze=r?e.jour?.soleil_kwh:oe?.soleil_kwh,ye=this._tempo(Qe),en=0,nn=0;for(let w=0;w<24;w++){let E=t[w]?.achat;E!=null&&(f(w)?nn+=E:en+=E)}let jn=w=>w.reduce((P,[,te])=>P+te,0)>.05?w.filter(([,P])=>P>0):null,Mn=r?(e.aujourdhui??[]).map(w=>w.id==="soleil"?{k:"Soleil",val:y(w.kwh),unit:"kWh",money:w.euros,word:"gagn\xE9s",c:"--nw-sun",bar:w.utilise_kwh!=null?jn([["--nw-sun",w.utilise_kwh,`${y(w.utilise_kwh)} utilis\xE9s`],["--nw-line",w.revendu_kwh??0,`${y(w.revendu_kwh??0)} ${e.batterie_virtuelle?.niveau_kwh!=null?"mis de c\xF4t\xE9":"revendus"}`]]):null}:w.id==="electricite"?{k:"\xC9lectricit\xE9",val:y(w.kwh),unit:"kWh",money:w.euros,word:"d\xE9pens\xE9s",c:"--nw-home",bar:h.length?jn([["--nw-home",en,`${y(en)} en heures pleines`],["--nw-cold",nn,`${y(nn)} en creuses`]]):null}:w.id==="gaz"?{k:"Gaz",val:y(w.kwh),unit:"kWh",money:w.euros,word:"d\xE9pens\xE9s",c:"--nw-act",bar:null}:{k:"Eau",val:C(w.litres??0,0),unit:"L",money:w.euros,word:"d\xE9pens\xE9s",c:"--nw-water",bar:null}):[],mt=ke&&ie?ie.titre:`${r?"Aujourd'hui":Ie(be(oe?.jour))}, en un tour d'horloge`,Cn=ke&&ie?ie.pourquoi||this._periodSay(e):r?"":"Le compteur envoie chaque journ\xE9e le lendemain.",gt=`${r?"Aujourd'hui":Ie(be(oe?.jour))} heure par heure : ${y(z)} kWh achet\xE9s au r\xE9seau${Ze!=null&&Ze>=.05?`, ${y(Ze)} kWh de soleil`:""}.`,We=(w,E,P,te=4)=>{let[Re,ft]=A(w,m+v+16).split(" ");return W`<text x=${Re} y=${Number(ft)+te} text-anchor=${P}>${E}</text>`};return a`<div class="clock" data-level=${ke&&ie?at[ie.couleur]??"ok":"ok"}>
   <svg class="dial" viewBox="0 0 340 340" role="group" aria-label=${gt} @pointerleave=${()=>re()}>
    <circle class="ring" cx="170" cy="170" r=${m}></circle>
    <g class=${`bars${b!=null?" picking":""}`}>${I}</g>
    ${We(0,"0 h","middle",0)}${We(6,"6 h","end")}${We(12,"12 h","middle",7)}${We(18,"18 h","start")}
    ${r?W`<path class="hand" d=${`M${A(u,m-6)} L${A(u,m+v+6)}`}></path>
     <circle class="ping" cx=${A(u,m+v+6).split(" ")[0]} cy=${A(u,m+v+6).split(" ")[1]} r="4.5"></circle>
     <circle class="tip" cx=${A(u,m+v+6).split(" ")[0]} cy=${A(u,m+v+6).split(" ")[1]} r="4.5"></circle>`:c}
    <text class=${`cv${K?" pk":""}`} x="170" y=${me[2]?166:172}>${me[0]}</text><text class="cl" x="170" y=${me[2]?188:194}>${me[1]}</text>
    ${me[2]?W`<text class="cl cs" x="170" y="206">${me[2]}</text>`:c}
    <g class="hits">${ht}</g>
   </svg>
   <div class="ct">
    ${ke&&ie?a`<p class="nw-label">En ce moment</p>`:c}
    <p class="ctt">${mt}</p>${Cn?a`<p class="ans-w">${Cn}</p>`:c}
    ${ye?a`<div class="cstats"><div class="cstat" style="--c:var(${ye[3]})"><span>${ye[0]}</span><b>${ye[1]}</b><small>${ye[2]}</small></div></div>`:c}
    ${Mn.length?a`<p class="cday">Aujourd’hui</p><div class="cstats">${Mn.map(w=>a`<div class="cstat" style="--c:var(${w.c})"><span><i></i>${w.k}</span><b>${w.val}<small class="u"> ${w.unit}</small></b>${w.money!=null?a`<small><strong>${$(w.money)} €</strong> ${w.word}</small>`:c}
     ${w.bar?a`<div class="cbar">${w.bar.map(([E,P])=>a`<i style="flex:${P};background:var(${E})"></i>`)}</div><div class="cbk">${w.bar.map(([E,,P])=>a`<span><i style="background:var(${E})"></i>${P}</span>`)}</div>`:c}</div>`)}</div>`:c}
    <div class="nw-legend">${h.length?a`<span><i style="--c:var(--nw-home)"></i>heures pleines</span><span><i style="--c:var(--nw-cold)"></i>heures creuses</span>`:a`<span><i style="--c:var(--nw-home)"></i>acheté</span>`}
     ${U?a`<span><i style="--c:var(--nw-sun)"></i>soleil produit</span>`:c}${N?a`<span><i style="--c:color-mix(in srgb, var(--nw-fg) 18%, transparent)"></i>hier, à la même heure</span>`:c}
     <span class="hint">touchez une heure pour ses chiffres</span></div>
   </div>
  </div>`}_tempo(e){let t=e?.couleur,n=e?.couleur_demain;return!t&&!n?null:n==="rouge"&&t!=="rouge"?["Tempo demain","Rouge",t?`jour ${t} aujourd'hui`:"de 6 h \xE0 6 h",rt.rouge]:["Tempo aujourd'hui",Ie(t??"\u2014"),n?`demain ${n}`:"demain pas encore connu",rt[t??""]??"--nw-fg"]}_periodSay(e){let t=e.direct,n=t?.prochain_changement;if(!n||t?.periode!=="hp"&&t?.periode!=="hc")return"";let r=new Date(n.a),i=t.periode==="hp"?"Heures pleines":"Heures creuses",l=r.getHours()*60+r.getMinutes(),u=(e.heures_creuses??[]).find(([f])=>xn(f)===l),h=n.periode==="hc"&&u?`, puis heures creuses jusqu'\xE0 ${de(u[1])}`:"";return`${i} jusqu'\xE0 ${Y(r)}${h}.`}_section(e,t,n,r){let i=!this._folded.has(e);return a`<div class="sec"><button class="nw-fold-head" aria-expanded=${String(i)} @click=${()=>{let l=new Set(this._folded);i?l.add(e):l.delete(e),this._folded=l}}>
   <span class="nw-title">${t}</span><span class="nw-sum">${n}</span><span class="nw-chevron">${V("chev")}</span></button>${i?r:c}</div>`}_flow(e){let t=e.direct,n=(t.periode??"").includes("hc"),r=n?"--nw-cold":"--nw-level3",i=e.equipement.soleil?Math.max(0,t.soleil_w??0):null,l=Math.max(0,t.maison_w??0),u=(t.achat_w??0)>=30,h=!u&&(t.revente_w??0)>=30,f=i==null?0:Math.min(i,l),p=t.batterie,g=H=>H<1e3?`${C(H,0)} W`:`${C(H/1e3,2)} kW`,d=(H,x,_,R,z,U=!1,N=c)=>a`<div class="fnode${U?" dim":""}" style="--c:var(${x});--a:${Math.min(1,Math.max(.25,z)).toFixed(2)}"><span class="fdot">${V(H)}</span><span class="fl">${R}</span><span class="fv">${_}</span>${N}</div>`,m=(H,x,_,R=!1)=>{let z=x>=30,U=z?Math.max(1.2,3.2-x/1500):0;return a`<div class="flink${z?"":" off"}${R?" back":""}" style="--c:var(${H});--dur:${U.toFixed(2)}s"><span class="fsay">${z?a`<b>${_[0]}</b><span>${_[1]}</span>`:""}</span><span class="fline">${z?a`<i></i><i></i><i></i>`:c}</span></div>`},v=u?t.achat_w:h?t.revente_w:0,k=u?[`\u2199 ${g(v)}`,"achet\xE9s"]:[`\u2197 ${g(v)}`,this._paid(e)?"revendus":"inject\xE9s"],M=(p?.decharge_w??0)>=30,S=!M&&(p?.charge_w??0)>=30,A=M?p.decharge_w:S?p.charge_w:0,j=p?.pourcent,T=p?a`<div class="fbat${M||S?"":" rest"}" style="--c:var(--nw-battery);--dur:${Math.max(1.2,3.2-A/1500).toFixed(2)}s;--p:${j??0}">
    <span class="fvline${M?" up":""}">${M||S?a`<i></i><i></i><i></i>`:c}</span>
    <span class="fbat-n"><span class="fring${j==null?" none":""}"><span class="fdot">${V("battery")}</span></span>
     <span class="fbat-t"><span class="fl">Batterie${j!=null?a` · <b>${j} %</b>`:""}</span>
      <span class="fv">${M?`\u2191 ${g(A)}`:S?`\u2193 ${g(A)}`:"au repos"}</span>${M||S?a`<small>${M?"vers la maison":"en charge"}</small>`:c}</span></span></div>`:c,B=e.eau&&e.eau.jour_l>0?a`<span class="fw">${V("drop")}${C(e.eau.jour_l,0)} L d'eau aujourd'hui</span>`:c;return a`<div class="flow2${i==null?" two":""}">
   ${i!=null?a`${d("sun","--nw-prod",g(i),"Production",i/1500,i<30)}${m("--nw-prod",f,[g(f),"en direct"])}`:c}
   ${d("home",r,g(l),"Maison",l/1500,!1,B)}
   ${m(r,v,k,u)}
   ${d("grid",r,`${h?"+":""}${g(v)}`,"R\xE9seau",v/1500,!u&&!h)}
   ${T}
  </div>`}_nowSection(e){let t=e.direct;if(!t)return c;if(!this._live(e)){if(t.prix==null||(e.contrat?.a_confirmer??[]).includes("option"))return c;let n=t.prochain_changement?` jusqu'\xE0 ${Y(new Date(t.prochain_changement.a))}`:"";return this._section("now","En ce moment",this._when(t),a`<div class="lines"><div class="line"><span class="ico" style="--c:var(--nw-grid)">${V("clock")}</span>
    <span>Le kWh coûte <b>${F(t.prix)} €</b>${this._when(t)?` ${this._when(t)}`:""}${n}.${t.couleur_demain?` Demain, jour ${t.couleur_demain}.`:""}</span></div></div>`)}return this._section("now","En ce moment",`${O(t.maison_w)}\xA0kW pour toute la maison`,a`${this._flow(e)}
   <div class="lines"><div class="line"><span class="ico" style="--c:var(--nw-home)">${V("home")}</span><span>${this._nowSay(e,!0)}</span></div></div>`)}_todaySection(e){let t=e.jusqu_ici;if(t){let r=new Date(t.jusqu_a).getHours(),i=t.euros!=null&&t.hier_euros!=null,l=i?t.euros:t.kwh,u=i?t.hier_euros:t.hier_kwh,h=l-u,f=i?Math.abs(h)<.1:Math.abs(h)<.5,p=i?"\u20AC":"kWh",g=d=>i?$(d):y(d);return this._section("today","Aujourd'hui","depuis minuit",a`<div class="big"><b>${g(l)} ${p}</b><span>${i?"d\xE9pens\xE9s":"consomm\xE9s"} depuis minuit</span></div>
    <p class="say">${f?a`Comme hier à la même heure.`:a`<b>${g(Math.abs(h))} ${p} de ${h>0?"plus":"moins"}</b> qu'hier à la même heure.`}</p>
    ${xe([{n:"Aujourd'hui",v:l,txt:`${g(l)} ${p}`},{n:`Hier \xE0 ${G(r)}`,v:u,txt:`${g(u)} ${p}`,muted:!0,soft:!0}],"--nw-home")}`)}let n=e.dernier_jour;return n?this._section("today",Ie(be(n.jour)),"toute la journ\xE9e",a`<div class="big"><b>${n.euros!=null?`${$(n.euros)}\xA0\u20AC`:`${y(n.kwh_achetes)}\xA0kWh`}</b><span>${n.euros!=null?"pour toute la journ\xE9e":"achet\xE9s au r\xE9seau"}</span></div>
   ${n.euros!=null?a`<p class="say"><b>${y(n.kwh_achetes)} kWh</b> achetés au réseau${n.soleil_couvre!=null?a` ; le soleil a couvert <b>${n.soleil_couvre} %</b> de la maison`:""}.</p>`:c}`):c}_monthSection(e){let t=e.mois;if(!t)return c;let n=new Date,r=t.euros??t.euros_energie,i=e.mois_an_dernier,l=e.projection,u=i?.euros!=null?` L'an dernier, ${Pe[n.getMonth()]} avait co\xFBt\xE9 ${$(i.euros)}\xA0\u20AC.`:"";return this._section("month","Ce mois-ci",`depuis le 1er ${Pe[n.getMonth()]}`,a`<div class="big"><b>${r!=null?`${pe(r)}\xA0\u20AC`:`${y(t.kwh_achetes)}\xA0kWh`}</b><span>${r==null?"achet\xE9s au r\xE9seau":t.euros!=null?"abonnement compris":"sans l'abonnement"}</span></div>
   ${l!=null?a`<p class="say">Au même rythme, <b>environ ${$(l)} €</b> à la fin du mois.${u}</p>
    <div><div class="track" style="--c:var(--nw-ok)"><i style="width:${Math.min(100,(r??0)/l*100)}%"></i></div>
     <div class="track-l"><span>déjà <b>${$(r)} €</b></span><span>fin du mois <b>${$(l)} €</b></span></div></div>`:u?a`<p class="say">${u.trim()}</p>`:c}`)}_go(e,t,n,r,i,l,u){let[h,f]=r.split(" \xB7 ");return a`<button class="go" style="--c:var(${n})" @click=${()=>{this._open=e}}><span class="g-h"><span class="ico">${V(t)}</span><span class="g-t">${h}<small>${f}</small></span><span class="ar">›</span></span>
   <span class="g-v">${i}<small>${l}</small></span><span class="g-s">${u}</span></button>`}_goes(e){let t=[],n=e.jour;e.equipement.soleil&&n?.soleil_kwh!=null&&t.push(this._go("soleil","sun","--nw-sun","Soleil \xB7 aujourd'hui",y(n.soleil_kwh),"kWh produits",n.soleil_garde!=null?`La maison en a gard\xE9 ${n.soleil_garde}\xA0%.`:n.soleil_kwh>0?"Une partie de la production n'a pas \xE9t\xE9 mesur\xE9e.":"Rien encore aujourd'hui."));let r=e.cout_chauffage;r&&t.push(this._go("chauffage","flame","--nw-heat","Chauffage \xB7 ce mois-ci",r.mois.chauffage_eur!=null?$(r.mois.chauffage_eur):"\u2014","\u20AC",r.aujourdhui.chauffage_eur!=null?`Aujourd'hui ${$(r.aujourdhui.chauffage_eur)} \u20AC, compt\xE9 par Hestia Chauffage.`:"Compt\xE9 par Hestia Chauffage.")),e.veille&&t.push(this._go("veille","moon","--nw-watch","Veille \xB7 chaque nuit",String(e.veille.w),"W quand tout dort",e.veille.euros_par_an!=null?`Environ ${He(e.veille.euros_par_an)}\xA0\u20AC par an.`:"Ce que tire la maison quand tout dort."));let i=e.eau,l=e.direct?.fuite?.minutes;i&&t.push(this._go("eau","drop","--nw-water","Eau \xB7 ce mois-ci",i.mois_euros!=null?pe(i.mois_euros):C(i.mois_l,0),i.mois_euros!=null?"\u20AC":"litres",`${i.mois_euros!=null?`${C(i.mois_l,0)}\xA0litres. `:""}${l?`L'eau coule depuis ${Math.round(l)}\xA0min.`:"Pas de fuite."}`));let u=e.gaz;u&&t.push(this._go("gaz","flame","--nw-act","Gaz \xB7 ce mois-ci",u.mois.euros!=null?pe(u.mois.euros):C(u.mois.q,u.unite==="m\xB3"?1:0),u.mois.euros!=null?"\u20AC":u.unite,`${u.mois.euros!=null?`${C(u.mois.q,u.unite==="m\xB3"?1:0)} ${u.unite}. `:""}${u.mois.fin_de_mois!=null?`Environ ${$(u.mois.fin_de_mois)} \u20AC pour le mois.`:"Chauffage, cuisine et eau chaude ensemble."}`));let h=e.appareils_jour?.appareils?.[0];h&&t.push(this._go("appareils","plug","--nw-home","Appareils \xB7 aujourd'hui",y(h.kwh),`kWh \xB7 ${h.nom}`,"Celui qui a le plus consomm\xE9."));let f=e.pointe;f&&t.push(this._go("pointe","bolt","--nw-grid","Pointe \xB7 aujourd'hui",O(f.kw*1e3),"kW au plus fort",e.contrat?.kva?`Sur ${e.contrat.kva}\xA0kVA : ${f.part!=null&&f.part>=.7?"pr\xE8s de la limite":"de la marge"}.`:"L'heure la plus charg\xE9e."));let p=e.chauffe_eau;p&&t.push(this._go("chauffe_eau","heater","--nw-water",`Chauffe-eau \xB7 ${p.simulation?"simulation":"pilot\xE9"}`,(p.reserve_reelle??p.reserve)!=null?String(p.reserve_reelle??p.reserve):"\u2014","% de r\xE9serve",p.chauffer?lt[p.raison]??"Il chauffe.":p.prochaine_chauffe?`Prochaine chauffe \xE0 ${Y(new Date(p.prochaine_chauffe))}.`:"Pas de chauffe pr\xE9vue."));let g=e.batterie_virtuelle;g?.niveau_kwh!=null&&t.push(this._go("batterie_virtuelle","battery","--nw-sun","Batterie virtuelle \xB7 en ce moment",C(g.niveau_kwh,0),"kWh de c\xF4t\xE9",this._vbatAhead(g)));let d=e.contrat;return d?.option==="hphc"&&d.part_hc!=null?t.push(this._go("contrat","doc","--nw-benefit","Contrat \xB7 ce mois-ci",String(Math.round(d.part_hc*100)),Ke(ve(e.heures_creuses))?"% la nuit":"% en heures creuses","de vos achats en heures creuses.")):d&&t.push(this._go("contrat","doc","--nw-benefit","Contrat \xB7 ce mois-ci",d.option==="tempo"?"Tempo":d.option==="hphc"?"HP / HC":"Base",d.kva?` \xB7 ${d.kva}\xA0kVA`:"",d.option==="base"&&d.prix_base!=null?`${F(d.prix_base)}\xA0\u20AC le kWh \xE0 toute heure.`:"Vos prix et vos heures.")),t}_usage(e){let t=e.usage,n=Ke(ve(e.heures_creuses)),r=n?"la nuit":"en heures creuses",i=t.appareils.find(j=>j.type==="chauffe_eau"&&j.euros_an>=2),l=j=>Math.round(j*100),u=t.part_hc_chauffe_eau!=null&&i&&t.part_hc_chauffe_eau-t.part_hc>=.02?t.part_hc_chauffe_eau:null,h=e.contrat?.part_hc,f=a`<div class="u-gauge"><p class="u-k">Vos achats pris ${r}</p>
    <p class="u-v"><b>${l(t.part_hc)} %</b>${u!=null?a`<span>→ <b class="ok">${l(u)} %</b> avec le chauffe-eau ${r}</span>`:c}</p>
    <div class="track" style="--c:var(--nw-cold)">${u!=null?a`<i class="next" style="width:${u*100}%"></i>`:c}<i style="width:${t.part_hc*100}%"></i>
     ${t.seuil_hc!=null?a`<span class="mark" style="left:${Math.min(100,t.seuil_hc*100)}%"></span>`:c}</div>
    <div class="track-l"><span>sur 12 mois</span>${t.seuil_hc!=null?a`<span>rentable dès <b>${l(t.seuil_hc)} %</b></span>`:c}</div>
    ${h!=null&&Math.abs(h-t.part_hc)>=.05?a`<p class="u-n">Ce mois-ci : ${l(h)} %.${h<t.part_hc&&i?" En hiver, le chauffe-eau chauffe sans soleil, en heures pleines.":""}</p>`:c}</div>`,p=t.puissance,g=p?.plus_bas,d=p&&g?a`<p class="u-n u-kva">${g.jours_au_dessus===0&&g.euros_an!=null&&g.euros_an>=5?a`Puissance : <b>${g.kva} kVA suffiraient</b>, ${C(g.euros_an,0)} € de moins par an d'abonnement. Votre plus forte pointe : ${O(p.pointe_w)} kW.`:a`Puissance : <b>gardez ${p.kva} kVA</b>. La maison a dépassé ${g.kva} kW ${g.jours_au_dessus} jour${g.jours_au_dessus>1?"s":""} en 12 mois.`}</p>`:c,m=t.base_de_plus,v=i!=null&&m!=null&&m<0&&i.euros_an>-m,k=m==null?c:m>=0?a`<div class="u-verdict good"><p class="u-k">Votre option heures creuses</p><p class="u-big">C'est la bonne</p>
    <p class="u-n">En Base, ces 12 mois auraient coûté <b>${$(m)} € de plus</b>.${i?a` Avec le chauffe-eau ${r}, l'écart passerait à <b>${C(m+i.euros_an,0)} €</b>.`:""}</p>${d}</div>`:a`<div class="u-verdict"><p class="u-k">Votre option heures creuses</p><p class="u-big">${v?"Rentable, si\u2026":"La Base co\xFBterait moins"}</p>
    <p class="u-n">En Base, ces 12 mois auraient coûté <b>${$(-m)} € de moins</b>.${v?` Avec le chauffe-eau ${r}, les heures creuses redeviendraient rentables.`:""}</p>${d}</div>`,M=k===c?p&&g?a`<div class="u-verdict"><p class="u-k">Votre contrat</p>${d}</div>`:c:a`${k}`,S=e.direct,A=S?.prix!=null&&!(e.contrat?.a_confirmer??[]).includes("option")?a`<p class="u-n u-now">Le kWh maintenant : <b>${F(S.prix)} €</b>${this._when(S)?`, ${this._when(S)}`:""}${S.prochain_changement?` jusqu'\xE0 ${Y(new Date(S.prochain_changement.a))}`:""}.</p>`:c;return a`<div class="usage">${A}<div class="u-top">${f}${M}</div></div>`}_machines(e){let t=e.usage;if(!t?.appareils.length)return c;let n=!!e.equipement.soleil,r=Ke(ve(e.heures_creuses)),i=d=>Math.round(d*100),l=t.prix,u=a`${n&&l.soleil!=null?a`Au soleil, un kWh ne coûte que la revente perdue, <b>${F(l.soleil)} €</b> ; `:""}${r?"la nuit":"en heures creuses"}, <b>${F(l.hc)} €</b> ; en heures pleines, <b>${F(l.hp)} €</b>.`,h=a`<div class="mach">${t.appareils.map(d=>a`<span class="mn">${d.nom}<small>${y(d.kwh)} kWh par an</small></span>
    <span class="stack" role="img" aria-label="${n?`${i(d.soleil)}\xA0% au soleil, `:""}${i(d.nuit)} % ${r?"la nuit":"en heures creuses"}, ${i(d.pleines)} % en heures pleines">${n?a`<i style="width:${d.soleil*100}%;--c:var(--nw-sun)"></i>`:c}<i style="width:${d.nuit*100}%;--c:var(--nw-cold)"></i><i style="width:${d.pleines*100}%;--c:var(--nw-home)"></i></span>
    <span class="me">${d.euros_an>=1?a`<b>${C(d.euros_an,0)} €</b><small>par an</small>`:a`<small>rien à gagner</small>`}</span>`)}</div>
   <div class="nw-legend">${n?a`<span><i style="--c:var(--nw-sun)"></i>au soleil</span>`:c}<span><i style="--c:var(--nw-cold)"></i>${r?"la nuit":"en heures creuses"}</span><span><i style="--c:var(--nw-home)"></i>en heures pleines</span></div>`,f=t.soleil_mois.filter(d=>d.sur>=20),p="JFMAMJJASOND",g=n&&f.length>=6?this._enc("Du soleil en trop, mois par mois",`Les jours o\xF9 le soleil en trop suffit pour une machine. Les autres jours, Hestia dit d'attendre ${r?"la nuit":"les heures creuses"}, d'apr\xE8s la pr\xE9vision du jour.`,a`<div class="smonths">${f.map(d=>a`<span class="sm" title="${d.jours} jours sur ${d.sur}"><i style="height:${Math.max(4,d.jours/d.sur*100)}%"></i><small>${p[Number(d.mois.slice(5))-1]}</small></span>`)}</div>`,{wide:!0}):c;return a`${this._enc("Quand tournent vos machines",u,h,{wide:!0,aside:"12 derniers mois"})}${g}`}_coachOf(e){let t=e.economies;if(!t)return null;let n=this._span??"jour";return t[n]??t.jour??t.semaine??t.mois??null}_coachSum(e){let t=this._coachOf(e);return t.lettre?`not\xE9 ${t.lettre}, ${t.titre.toLowerCase()}`:t.titre.toLowerCase()}_coach(e){let t=this._coachOf(e),n=e.economies,r=t.periode,i=m=>m.replace(/ ([:;!?%€])/g,"\xA0$1").replace(/(\d) (?=(W|kWh|h|€)(\s|$|[ .,:]))/g,"$1\xA0"),l=a`<div class="co-tabs" role="tablist">${Ht.filter(([m])=>n[m]).map(([m,v])=>a`<button role="tab" aria-selected=${String(m===r)} class=${m===r?"on":""} @click=${()=>{this._span=m}}>${v}</button>`)}</div>`,u=t.ecart==null||t.ecart===0?t.ecart===0?a`<span class="co-trend">Même note ${Zn[r]}.</span>`:c:a`<span class="co-trend ${t.ecart>0?"up":"down"}">${t.ecart>0?"\u25B2":"\u25BC"} ${Math.abs(t.ecart)} point${Math.abs(t.ecart)>1?"s":""} de ${t.ecart>0?"plus":"moins"} ${Zn[r]}.</span>`,h=a`<div class="co-head">${t.lettre?a`<span class="co-mark lt-${t.lettre}" role="img" aria-label="Note ${t.lettre}, ${t.note} sur 100"><b>${t.lettre}</b><small>${t.note} / 100</small></span>`:c}
   <div class="co-say"><span>${i(t.resume)}</span>${u}</div></div>`,f=t.tuiles.length?a`<div class="co-tiles">${t.tuiles.map(m=>a`<div class="co-tile"><span class="co-tn">${m.nom}${m.lettre?a`<i class="lt-${m.lettre}">${m.lettre}</i>`:c}</span>
   <b>${i(m.valeur)}</b><small>${m.texte}</small></div>`)}</div>`:c,p=t.appareils.length?a`<div class="co-rows"><span class="co-h">Ce qui s'est passé${r==="jour"?" hier":""}</span>${t.appareils.map(m=>a`<div class="co-row">
   <span class="co-nm">${m.nom}</span><span class="co-was">${i(m.passe)}</span><span class="co-ar" aria-hidden="true">→</span>
   <span class="co-bt${m.gain?"":" calm"}">${i(m.mieux)}</span><span class="co-g">${m.gain?a`<b>${$(m.gain)} €</b>`:a`<small>—</small>`}</span></div>`)}</div>`:c,g=t.pour_a?a`<div class="co-toa"><b>Pour passer en A</b><span>${i(t.pour_a)}</span></div>`:c,d=(e.pistes??[]).filter(m=>!m.maintenant&&!m.zones);return a`<div class="coach">${l}${h}${f}${p}${g}
   <p class="co-foot">La note suit l'échelle de Hestia Confort : A à partir de 85, puis B, C, D, E. Elle ne juge que ce que vous pouvez changer.${e.cout_chauffage?" Le chauffage est jug\xE9 par Hestia Chauffage.":""}</p>
   ${d.length?a`<div class="pistes">${d.map(m=>this._piste(m))}</div>`:c}</div>`}_saySave(e){return a`Pour économiser : ${e.titre.charAt(0).toLowerCase()+e.titre.slice(1)}, <b>${C(e.euros_an,0)} € ${e.unite??"par an"}</b>.`}_better(e){let t=f=>f.replace(/ ([:;!?%€])/g,"\xA0$1").replace(/(\d) (?=(W|kWh|h|centimes)(\s|$|[ .,:]))/g,"$1\xA0").replace(/ h (\d)/g,"\xA0h\xA0$1"),[n,r]=tt[e.id]??["home","--nw-home"],i=e.zones?nt(e):n,l=e.rubrique&&Ne.includes(e.rubrique)?e.rubrique:void 0,u=e.gain??e.euros_an,h=a`<span class="ico" style="--c:var(${r})">${V(i)}</span><span class="bt">${e.nom??e.titre}</span>
   <span class="bn"><small>${e.zones?"D'habitude":"Aujourd'hui"}</small>${t(e.maintenant)}</span>
   <span class="ba" aria-hidden="true">→</span>
   <span class="bm"><small>Mieux</small>${t(e.mieux??"")}</span>
   ${u!=null?a`<span class="pe"><b>${C(u,0)} €</b><small>${t(e.sous??e.unite??"par an")}</small></span>`:c}
   ${e.zones?this._frise(e):c}`;return l?a`<button class="piste wide" style="--c:var(${r})" @click=${()=>{this._open=l}}>${h}</button>`:a`<div class="piste wide" style="--c:var(${r})">${h}</div>`}_frise(e){let t=e.zones,n=g=>t.find(d=>d[0]<=g%1440&&g%1440<d[1])?.[2]??"hp",r=e.lancer??null,i=nt(e),l=(e.departs??[]).map(([g])=>({m:g,tone:et[n(g)][0],ic:i,good:!1}));if(r!=null){let g=l.find(d=>Math.min(Math.abs(d.m-r),1440-Math.abs(d.m-r))<=90);g?(g.good=!0,g.tone="--nw-benefit"):l.push({m:r,tone:"--nw-benefit",ic:"check",good:!0})}l.sort((g,d)=>g.m-d.m);let u=l.some((g,d)=>d>0&&g.m-l[d-1].m<240),h=g=>g/1440*100,f=g=>h(g)<7?"l":h(g)>93?"r":"",p=e.jours&&e.jours<365?`les ${Math.round(e.jours/30)} derniers mois`:"les 12 derniers mois";return a`<span class="fr${u?" tight":""}" aria-hidden="true">
   <span class="fr-pins">${l.map(g=>a`<span class="fr-pin ${f(g.m)}${g.good?" good":""}" style="left:${h(g.m).toFixed(2)}%;--tone:var(${g.tone})"><span class="chip">${g.good&&g.ic!=="check"?a`${V("check")}${V(g.ic)}`:V(g.ic)}<span class="fr-h">${vn(g.m)}</span></span><span class="stem"></span></span>`)}</span>
   <span class="fr-lane">${t.map(([g,d,m])=>{let[v,k,M]=et[m],S=(d-g)/60;return a`<span class="fr-seg" style="flex:${d-g};--tone:var(${v})">${k&&S>=2?V(k):c}${S>=4?a`<span class="w">${M}</span>`:c}</span>`})}</span>
   <span class="hrs-x"><span>0 h</span><span>6 h</span><span>12 h</span><span>18 h</span><span>24 h</span></span>
   <span class="fr-say">${e.departs?.length?a`<span><i>${V(i)}</i>ses départs habituels, sur ${p}</span>`:a`<span>il démarre à toute heure, sur ${p}</span>`}${r!=null?a`<span><i class="ok">${V("check")}</i>l'heure à viser</span>`:c}</span>
  </span>`}_piste(e){let[t,n]=tt[e.id]??["home","--nw-home"],r=e.rubrique&&Ne.includes(e.rubrique)?e.rubrique:void 0,i=a`<span class="ico" style="--c:var(${n})">${V(t)}</span><span class="pt">${e.titre}</span><span class="pw">${e.pourquoi}</span>
   ${e.euros_an!=null?a`<span class="pe"><b>${C(e.euros_an,0)} €</b><small>${e.unite??"par an"}</small></span>`:c}`;return r?a`<button class="piste" style="--c:var(${n})" @click=${()=>{this._open=r}}>${i}</button>`:a`<div class="piste" style="--c:var(${n})">${i}</div>`}_ups(e){let t=[];return(e.contrat?.a_confirmer??[]).includes("option")&&t.push(["doc","Un conseil sur votre contrat ?","Dites votre option et vos heures creuses dans les R\xE9glages : Hestia vous dira si elles rapportent."]),e.equipement.direct?e.equipement.appareils||t.push(["plug","Savoir ce qui consomme","Une prise mesur\xE9e sur le frigo ou le chauffe-eau : la veille appareil par appareil, l\u2019appareil oubli\xE9."]):t.push(["bolt","Les gestes au bon moment","Un module sur la prise du Linky : heures creuses, disjoncteur, le prix de l\u2019heure."]),t.map(([n,r,i])=>a`<div class="piste up"><span class="ico">${V(n)}</span><span class="pt">${r}</span><span class="pw">${i}</span></div>`)}_advice(e){if(this._coachOf(e)){let l=this._coachOf(e);return a`<ha-card>${this._ans({ic:"home",c:"--nw-home",subject:"Pour \xE9conomiser",period:l.titre.toLowerCase(),over:!1,...l.lettre?{val:l.lettre,cap:`${l.note} sur 100, ${l.evitable>0?`${$(l.evitable)} \u20AC \xE9vitables`:"rien \xE0 \xE9viter"}`}:{msg:l.titre}})}${this._coach(e)}</ha-card>`}let t=e.pistes??[],n=t.filter(l=>l.unite==="par an").reduce((l,u)=>l+(u.euros_an??0),0),r=n>0?{val:C(n,0),unit:"\u20AC",cap:"par an \xE0 gagner, au plus"}:t.length?{val:String(t.length),cap:`conseil${t.length>1?"s":""} pour vous`}:{msg:"Rien \xE0 changer pour l\u2019instant"},i=t.length?`${t.length>1?`${t.length} conseils tir\xE9s`:"Un conseil tir\xE9"} de vos 12 derniers mois, du plus rentable au moins rentable.`:"Hestia regarde chaque jour vos habitudes et votre contrat ; un conseil appara\xEEtra ici d\xE8s qu\u2019il vaut la peine.";return a`<ha-card>${this._ans({ic:"home",c:"--nw-home",subject:"Pour \xE9conomiser",period:"\xE0 froid, en euros",...r,why:i,over:!1})}
   <div class="pistes">${t.map(l=>this._piste(l))}${this._ups(e)}</div></ha-card>
   ${this._sheet(e)}`}_ans(e){return a`<div class="ans-k"><span class="ico" style="--c:var(${e.c})">${V(e.ic)}</span><span class="nw-title">${e.subject}</span><span class="per">${e.period}</span>
    ${e.pill?a`<span class="pastille" style="--c:var(${e.pill[1]})">${e.pill[0]}</span>`:c}
    ${e.over?a`<button class="d-close" aria-label="Fermer" @click=${()=>{this._open=void 0}}>×</button>`:c}</div>
   <div class="ans">${e.val!=null?a`<p class="hero"><b>${e.val}${e.unit?a`<small>${e.unit}</small>`:c}</b>${e.cap?a`<span>${e.cap}</span>`:c}</p>`:e.msg?a`<p class="ans-m">${e.msg}</p>`:c}${e.why?a`<p class="ans-w">${e.why}</p>`:c}</div>`}_enc(e,t,n,r={}){return a`<div class="nw-panel${r.wide?" wide":""}"><div class="nw-panel-head"><h3><span>${e}</span></h3>${r.aside?a`<span class="aside">${r.aside}</span>`:c}</div>
   ${t?a`<p class="say">${t}</p>`:c}${n??c}${r.foot?a`<div class="foot">${r.foot}</div>`:c}</div>`}_until(e){let t=e.jusqu_ici;return t?`aujourd'hui, jusqu'\xE0 ${G(new Date(t.jusqu_a).getHours())}`:"aujourd'hui"}_detail(e,t,n){switch(t){case"soleil":return this._sun(e,n);case"chauffage":return this._heat(e,n);case"veille":return this._night(e,n);case"eau":return this._water(e,n);case"gaz":return this._gas(e,n);case"appareils":return this._devices(e,n);case"pointe":return this._peak(e,n);case"chauffe_eau":return this._heater(e,n);case"etiquette":return this._label(e,n);case"batterie_virtuelle":return this._vbat(e,n);default:return this._contract(e,n)}}_sun(e,t){let n=e.jour,r=e.soleil_jour,i={ic:"sun",c:"--nw-sun",subject:"Soleil",period:this._until(e),over:t};if(!e.equipement.soleil||n?.soleil_kwh==null)return this._ans({...i,period:"aujourd'hui",msg:"Pas de panneaux dans la page \xC9nergie",why:"Ajoutez leur production dans la page \xC9nergie de Home Assistant : Hestia la lira."});if(n.soleil_kwh<.05)return this._ans({...i,msg:"Les panneaux n'ont encore rien produit",why:"Le soleil arrive : cette carte se remplit au fil des heures."});let l=n.revendu_kwh??0,u=Math.max(0,n.soleil_kwh-l),h=r?.plus_fort,f=(e.heures?.aujourdhui??[]).map(m=>m.soleil),p=e.panneaux,g=r?.groupes??[],d=p?.onduleur_muet_min?a`L'onduleur ne répond plus depuis <b>${p.onduleur_muet_min<120?`${p.onduleur_muet_min}\xA0min`:`${Math.round(p.onduleur_muet_min/60)} h`}</b>.`:p?.en_retrait?.length?a`<b>${p.en_retrait[0].nom}</b> produit ${p.en_retrait[0].pourcent_de_moins} % de moins que d'habitude : à regarder.`:a`Les <b>${g.length} groupes</b> ont produit comme d'habitude : aucun ne faiblit.`;return a`${this._ans({...i,val:y(n.soleil_kwh),unit:"kWh",cap:"produits par les panneaux",why:n.soleil_garde!=null?a`La maison en a gardé <b>${n.soleil_garde} %</b>.${l>=.05?a` Le reste, ${y(l)} kWh, est parti au réseau${n.revendu_euros!=null&&this._paid(e)?a` pour <b>${$(n.revendu_euros)} €</b>`:""}.`:""}`:c})}
   <div class="encs">
    ${this._enc("Heure par heure",h?a`Le soleil a donné le plus entre <b>${G(h.h)} et ${G(h.h+1)} : ${y(h.kwh)} kWh</b>. C'est à ces heures-là qu'une machine tourne au soleil.`:c,a`${he(f,"--nw-sun",{pin:m=>`${y(m)}\xA0kWh`})}${bn}`,{wide:!0})}
    ${this._enc("O\xF9 est parti le soleil",r?.prix_evite!=null&&this._paid(e)?a`Le garder vaut mieux que le vendre : il évite <b>${F(r.prix_evite)} €</b> le kWh, la revente n'en paie que <b>${F(e.contrat.revente)} €</b>.`:a`La maison en a gardé <b>${y(u)} kWh</b>.`,a`<div><div class="split"><i style="width:${u/n.soleil_kwh*100}%;--c:var(--nw-benefit)"></i><i style="width:${l/n.soleil_kwh*100}%;--c:var(--nw-sun)"></i></div>
      <div class="split-l"><span>gardé <b>${y(u)} kWh</b></span><span>${this._paid(e)?"vendu":"inject\xE9"} <b>${y(l)} kWh${n.revendu_euros!=null&&this._paid(e)?` \xB7 ${$(n.revendu_euros)}\xA0\u20AC`:""}</b></span></div></div>`)}
    ${g.length?this._enc("Chaque groupe de panneaux",d,xe(ot(g.map(m=>({n:m.nom,v:m.kwh,txt:`${y(m.kwh)}\xA0kWh`})),m=>`${y(m)}\xA0kWh`),"--nw-sun")):c}
   </div>`}_heat(e,t){return e.cout_chauffage?this._heatCost(e.cout_chauffage,t):this._ans({ic:"flame",c:"--nw-heat",subject:"Chauffage",period:"ce mois-ci",over:t,msg:"Cette carte a besoin de Hestia Chauffage",why:"Sans Hestia Chauffage, elle reste cach\xE9e sur le tableau de bord. Install\xE9e, elle dit ce que co\xFBtent les radiateurs, le po\xEAle et le gaz pour chauffer."})}_heatCost(e,t){let n=e.mois,r=e.aujourdhui,i=e.hier,l=(d,m=!0)=>{let v=[...d.electrique_kwh?[a`${m?"R":"r"}adiateurs <b>${d.electrique_eur!=null?`${$(d.electrique_eur)} \u20AC`:`${y(d.electrique_kwh)} kWh`}</b>`]:[],...d.granules_kg?[a`${m&&!d.electrique_kwh?"P":"p"}oêle <b>${d.granules_eur!=null?`${$(d.granules_eur)} \u20AC`:`${C(d.granules_kg,0)} kg`}</b>`]:[]];return v.length?a`${v[0]}${v[1]?a`, ${v[1]}`:c}.`:c},u=[...n.electrique_eur!=null&&n.electrique_kwh?[{n:"Radiateurs",v:n.electrique_eur,txt:`${$(n.electrique_eur)} \u20AC`,sub:`${y(n.electrique_kwh)} kWh`}]:[],...n.granules_eur!=null&&n.granules_kg?[{n:"Po\xEAle",v:n.granules_eur,txt:`${$(n.granules_eur)} \u20AC`,sub:`${C(n.granules_kg,0)} kg`}]:[]],h=this._enc("Aujourd'hui et hier",a`Aujourd'hui <b>${r.chauffage_eur!=null?`${$(r.chauffage_eur)} \u20AC`:"\u2014"}</b> : ${l(r,!1)}${i?a` Hier <b>${i.chauffage_eur!=null?`${$(i.chauffage_eur)} \u20AC`:"\u2014"}</b> : ${l(i,!1)}`:c}`,c),f=u.length>1?this._enc("Qui chauffe",a`Ce mois-ci, ${l(n,!1)}`,xe(u,"--nw-heat")):c,p=n.gagne_eur!=null&&n.gagne_eur>0?this._enc("Le po\xEAle fait gagner",a`Ce mois-ci, <b>${$(n.gagne_eur)} €</b> de moins qu'avec la même chaleur à l'électricité.`,c):c,g=n.chauffage_eur!=null;return a`${this._ans({ic:"flame",c:"--nw-heat",subject:"Chauffage",period:"ce mois-ci",over:t,val:g?$(n.chauffage_eur):"\u2014",unit:g?"\u20AC":"",cap:"pour se chauffer",why:a`Compté par <b>Hestia Chauffage</b>, au prix de chaque heure${n.jours<new Date().getDate()?` (${n.jours} jours connus)`:""}.${g?"":" Une partie n'a pas encore de prix connu."}`})}
   <div class="encs">${h}${f}${p}</div>`}_label(e,t){let n=e.etiquette,r={ic:"home",c:"--nw-home",subject:"\xC9tiquette",period:"les 12 derniers mois",over:t};if(!n||!n.pret||!n.lettre||n.kwh_m2==null)return this._ans({...r,msg:n?.manque?.titre??"Pas encore d\u2019\xE9tiquette",why:n?.manque?.texte??"Elle se calcule avec la surface chauff\xE9e de Ma maison et un an de mesures."});let i=Qn.find(l=>l[0]===n.lettre)?.[2]??"#888";return a`${this._ans({...r,val:String(n.kwh_m2),unit:"kWh/m\xB2",cap:"par an, sur l\u2019\xE9chelle du DPE",why:a`En <b>${n.lettre}</b>${n.suivante?a`, à <b>${n.suivante.ecart} kWh/m²</b> du ${n.suivante.lettre}`:c}.${n.epoque?` ${n.epoque.texte}`:""}${n.dpe?` Votre DPE officiel : ${n.dpe}.`:""}`})}
   <div class="lbl-row"><span class="lbl-arrow" style=${`background:${i}`}>${n.lettre}</span>
    <div class="lbl-scale" aria-hidden="true">${Qn.map(([l,,u])=>a`<i class=${l===n.lettre?"on":""} style=${`background:${u}`}></i>`)}</div></div>
   ${n.maison&&n.maison.kwh_m2!==n.kwh_m2?a`<p class="lbl-foot">Toute la maison, cuisine, linge et écrans compris : ${n.maison.kwh_m2} kWh/m² (${n.maison.lettre}). Votre consommation réelle, pas un DPE.</p>`:a`<p class="lbl-foot">Votre consommation réelle, posée sur l’échelle du DPE : ce n’est pas un DPE.</p>`}`}_night(e,t){let n=e.veille,r=e.veille_historique??[],i={ic:"moon",c:"--nw-watch",subject:"Veille",over:t};if(!n)return this._ans({...i,period:"les derni\xE8res nuits",msg:"La veille n'est pas encore connue",why:"Il faut deux semaines de nuits mesur\xE9es heure par heure."});let l=n.nuit,u=n.evolution,h=(l?.appareils??[]).map(d=>({n:d.nom,v:d.w,txt:`${d.w}\xA0W`,sub:d.euros_par_an!=null?`${He(d.euros_par_an)}\xA0\u20AC par an`:void 0}));l?.sans_prise_w&&h.push({n:"Sans prise mesur\xE9e",v:l.sans_prise_w,txt:`${l.sans_prise_w}\xA0W`,sub:l.sans_prise_euros_par_an!=null?`${He(l.sans_prise_euros_par_an)}\xA0\u20AC par an`:void 0,dash:!0}),h.sort((d,m)=>m.v-d.v);let f=l&&h.length?this._enc("Ce qui tourne la nuit",l.sans_prise_w?a`Les prises mesurées expliquent <b>${l.mesure_w} W</b>. Les <b>${l.sans_prise_w} W</b> qui restent viennent d'appareils sans prise mesurée : c'est là qu'il faut chercher.`:a`Les prises mesurées expliquent toute la veille : <b>${l.mesure_w} W</b>.`,xe(ot(h,d=>`${Math.round(d)}\xA0W`),"--nw-watch"),{wide:!0,aside:"au plus calme de la nuit"}):c,p=u?X(u.debut):"",g=r.length>1?this._enc("Nuit apr\xE8s nuit",u&&Math.abs(u.ecart_w)>=10?a`Elle est passée de <b>${u.debut_w} W à ${n.w} W</b> depuis le ${p}${u.ecart_euros_par_an!=null?a` : <b>environ ${He(Math.abs(u.ecart_euros_par_an))} € par an</b> de ${u.ecart_w<0?"moins":"plus"}`:""}.`:a`Elle reste autour de <b>${n.w} W</b> depuis le ${p}.`,a`${he(r.map(d=>d.w),"--nw-watch",{pin:d=>`${d}\xA0W`,max:Math.max(...r.map(d=>d.w))*1.09})}<div class="ticks"><span>${dt(r[0].jour)} ${Tt[_e(r[0].jour).getMonth()]}</span><span>cette nuit</span></div>`,{wide:!0}):c;return a`${this._ans({...i,period:`les ${r.length>1?r.length:n.nuits} derni\xE8res nuits`,val:String(n.w),unit:"W",cap:"quand tout dort",why:n.euros_par_an!=null?a`La maison les tire jour et nuit, même sans rien allumer : <b>environ ${He(n.euros_par_an)} € par an</b>.`:"Ce fond tourne jour et nuit, m\xEAme sans rien allumer."})}
   <div class="encs">${f}${g}</div>`}_vbatAhead(e){let t=e.prevision;return t?t.vide_le?`Au rythme de l'an dernier, vide vers le ${X(t.vide_le)}.`:`Au plus bas vers le ${X(t.bas_le)} : environ ${C(t.bas_kwh,0)} kWh.`:"Le surplus gard\xE9 par votre fournisseur."}_vbat(e,t){let n=e.batterie_virtuelle,r={ic:"battery",c:"--nw-sun",subject:"Batterie virtuelle",over:t};if(!n)return this._ans({...r,period:"",msg:"Pas de batterie virtuelle",why:a`Urban Solar, MyLight… <a class="to-hub" href="/hestia/energie/reglages" @click=${Fe}>Réglez-la dans les Réglages ›</a>`});if(n.niveau_kwh==null)return this._ans({...r,period:"",msg:n.manque==="revente"?"La revente n\u2019est pas mesur\xE9e":"Il manque son niveau",why:n.manque==="revente"?"Ajoutez la revente dans la page \xC9nergie de Home Assistant : c\u2019est elle qui remplit la batterie.":a`Donnez le niveau de la dernière facture et sa date, ou un capteur. <a class="to-hub" href="/hestia/energie/reglages" @click=${Fe}>Réglages ›</a>`});let i=n.niveau_kwh,l=n.plus_haut,u=n.prevision,h=n.aujourdhui,f=n.annee,p=n.mois??[],g=Math.max(i,l?.kwh??0,1)*1.15,d=z=>`${Math.min(100,z/g*100)}%`,m=n.source==="capteur"?"Lu sur votre capteur.":n.depuis?`Recal\xE9e sur la facture du ${X(n.depuis)}.`:"",v=u?.vide_le?`Assez jusqu\u2019au ${X(u.vide_le)} environ.`:u?"Assez pour les mois qui viennent.":"",k=a`<div class="vtank"><i style="width:${d(i)}"></i>${l?a`<b style="left:${d(l.kwh)}"><span>plus haut : ${C(l.kwh,0)} kWh</span></b>`:c}
   ${u&&!u.vide_le?a`<em style="left:${d(u.bas_kwh)}"><span>vers le ${X(u.bas_le)} : ~${C(u.bas_kwh,0)}</span></em>`:c}</div>`,M=(z,U,N,J,b)=>a`<div class="cstat" style="--c:var(${U})"><span><i></i>${z}</span><b>${N}<small class="u"> ${J}</small></b>${b}</div>`,S=h?a`<p class="cday">Aujourd’hui</p><div class="cstats">
   ${M("Mis de c\xF4t\xE9","--nw-sun",y(h.entre_kwh),"kWh",a`<small>le soleil revendu, gardé</small>`)}
   ${M("Repris","--nw-cold",y(h.repris_kwh),"kWh",h.repris_euros!=null?a`<small><strong>${$(h.repris_euros)} €</strong> d’acheminement</small>`:c)}
   ${h.economise_euros!=null?M("\xC9conomis\xE9","--nw-benefit",$(h.economise_euros),"\u20AC",f?.economise_euros!=null?a`<small><strong>${$(f.economise_euros)} €</strong> depuis le 1er janvier</small>`:c):c}</div>`:c,A=["janv.","f\xE9vr.","mars","avr.","mai","juin","juil.","ao\xFBt","sept.","oct.","nov.","d\xE9c."],j=p.map(z=>A[_e(z.mois).getMonth()]),T=n.jour_facture??1,B=T>1?`Du ${T} au ${T-1} du mois suivant, comme votre facture. `:"",H=Math.max(...p.flatMap(z=>[z.entre_kwh,z.repris_kwh]),0)*1.15||1,x=p.length?this._enc("Mois par mois",`${B}Ce que le soleil y a mis, et ce que vos achats en ont repris.`,a`${he(p.map(z=>z.entre_kwh),"--nw-sun",{pin:z=>`${C(z,0)} kWh`,max:H})}${he(p.map(z=>z.repris_kwh),"--nw-cold",{pin:z=>`${C(z,0)} kWh`,max:H})}
    <div class="ticks days">${j.map(z=>a`<span>${z}</span>`)}</div>
    <div class="nw-legend"><span><i style="--c:var(--nw-sun)"></i>mis de côté</span><span><i style="--c:var(--nw-cold)"></i>repris</span></div>`,{aside:String(new Date().getFullYear())}):c,_=f?.achats_plein_tarif,R=f?this._enc("L\u2019ann\xE9e",l?a`Au plus haut : <b>${C(l.kwh,0)} kWh</b>, le ${X(l.jour)}.`:c,a`<div class="gas-bill"><div><span>Charge la plus forte</span><b>${C(f.charge_max_kw,1)} kW</b></div><div><span>Reprise la plus forte</span><b>${C(f.reprise_max_kw,1)} kW</b></div>
    <div><span>Repris depuis le 1er janvier</span><b>${C(f.repris_kwh,0)} kWh</b></div></div>
    ${_?a`<p class="say">Achats payés au prix plein :</p>${xe([{n:"sans la batterie",v:_.sans,txt:`${_.sans} %`},{n:"avec",v:_.avec,txt:`${_.avec} %`}],"--nw-cold")}`:c}`,{aside:"depuis le 1er janvier"}):c;return a`${this._ans({...r,period:"en ce moment",val:C(i,0),unit:"kWh de c\xF4t\xE9",cap:v||c,why:m})}
   ${k}${S}<div class="encs">${x}${R}</div>`}_gas(e,t){let n=e.gaz,r=new Date,i={ic:"flame",c:"--nw-act",subject:"Gaz",over:t};if(!n)return this._ans({...i,period:"ce mois-ci",msg:"Pas de compteur de gaz",why:"Ajoutez-le dans la page \xC9nergie de Home Assistant : Hestia le lira."});let l=n.mois,u=n.jours??[],h=Pe[r.getMonth()],f=n.unite==="m\xB3"?1:0,p=n.plus_gros,g=u.map((k,M)=>M===u.length-1?"auj.":u.length<=12||[0,7,14,21,28].includes(M)?String(_e(k.jour).getDate()):""),d=e.cout_chauffage?" La part du chauffage est dans la carte Chauffage, compt\xE9e par Hestia Chauffage.":" Chauffage, cuisine et eau chaude ensemble.",m=l.euros!=null&&l.abonnement_euros!=null,v=m?a`<div class="gas-bill">
    <div><span>Gaz brûlé</span><b>${pe(l.gaz_euros)} €</b></div><div><span>Abonnement, depuis le 1er</span><b>${pe(l.abonnement_euros)} €</b></div>
    ${l.fin_de_mois!=null?a`<div><span>Fin du mois prévue</span><b>≈ ${$(l.fin_de_mois)} €</b></div>`:c}</div>`:c;return a`${this._ans({...i,period:`${h}, du 1er au ${r.getDate()}`,val:C(l.q,f),unit:n.unite,cap:l.euros!=null?a`soit <b>${pe(l.euros)} €</b>${l.abonnement_euros!=null?" abonnement compris":""}`:c,why:a`${l.fin_de_mois!=null?a`À ce rythme, <b>environ ${$(l.fin_de_mois)} €</b> pour ${h}.`:""}${d}`})}
   ${u.length?a`<div class="encs">${this._enc("Jour par jour",p?a`Le plus gros jour : <b>le ${X(p.jour)}, ${C(p.q,f)} ${n.unite}</b>${p.euros!=null?`, soit ${$(p.euros)} \u20AC`:""}.`:c,a`${he(u.map(k=>k.q),"--nw-act",{pin:k=>`${C(k,f)} ${n.unite}`,part:u.length-1})}<div class="ticks days">${g.map(k=>a`<span>${k}</span>`)}</div>`,{wide:!0})}
    ${m?this._enc("La facture du mois",c,v):c}</div>`:c}`}_water(e,t){let n=e.eau,r=new Date,i=e.direct?.fuite?.minutes,l={ic:"drop",c:"--nw-water",subject:"Eau",over:t};if(!n)return this._ans({...l,period:"ce mois-ci",msg:"Pas de compteur d'eau",why:"Ajoutez-le dans la page \xC9nergie de Home Assistant : Hestia le lira."});let u=n.jours??[],h=Pe[r.getMonth()],f=i?[`L'eau coule depuis ${Math.round(i)}\xA0min`,i>=60?"--nw-alert":"--nw-act"]:["Pas de fuite","--nw-benefit"],p=n.plus_gros,g=u.map((d,m)=>m===u.length-1?"auj.":u.length<=12||[0,7,14,21,28].includes(m)?String(_e(d.jour).getDate()):"");return a`${this._ans({...l,period:`${h}, du 1er au ${r.getDate()}`,pill:f,val:C(n.mois_l,0),unit:"litres",cap:n.mois_euros!=null?a`soit <b>${pe(n.mois_euros)} €</b>`:c,why:a`${n.l_par_jour!=null?a`Environ <b>${C(n.l_par_jour,0)} litres par jour</b>. `:""}${n.prix_m3!=null?a`L'eau coûte ${F(n.prix_m3)} € le m³, soit <b>${F(n.euros_100_l)} € les 100 litres</b>.`:""}`})}
   ${u.length?a`<div class="encs">${this._enc("Jour par jour",p?a`Le plus gros jour : <b>le ${X(p.jour)}, ${C(p.l,0)} litres</b>${p.euros!=null?`, soit ${$(p.euros)}\xA0\u20AC`:""}. Un jour qui sort du lot se voit tout de suite.`:c,a`${he(u.map(d=>d.l),"--nw-water",{pin:d=>`${C(d,0)}\xA0L`,part:u.length-1})}<div class="ticks days">${g.map(d=>a`<span>${d}</span>`)}</div>`,{wide:!0})}</div>`:c}`}_devices(e,t){let n=e.appareils_jour,r=e.direct?.en_marche??[],i={ic:"plug",c:"--nw-home",subject:"Appareils",period:this._until(e),over:t};if(!n||!n.appareils.length)return this._ans({...i,msg:"Aucun appareil mesur\xE9",why:"Ajoutez vos prises mesur\xE9es dans la page \xC9nergie de Home Assistant (consommation individuelle)."});let l=new Map(r.map(v=>[v.nom,v.w])),u=n.appareils[0],h=n.appareils.map(v=>({n:v.nom,v:v.kwh,txt:`${y(v.kwh)}\xA0kWh`,sub:v.euros!=null?`${$(v.euros)}\xA0\u20AC`:void 0,live:l.has(v.nom)?`${O(l.get(v.nom))}\xA0kW`:void 0}));for(let v of r)h.some(k=>k.n===v.nom)||h.push({n:v.nom,v:0,txt:"0 kWh",live:`${O(v.w)}\xA0kW`});let f=h.filter((v,k)=>k<5||v.live),p=h.filter(v=>!f.includes(v)),g=p.reduce((v,k)=>v+k.v,0),d=p.length>1?"s":"",m=p.length||n.sans_prise_kwh?a`${p.length?a`Et ${p.length} autre${d} appareil${d} mesuré${d} : <b>${y(g)} kWh</b>. `:""}${n.sans_prise_kwh?a`Les ${y(n.sans_prise_kwh)} kWh restants viennent d'appareils sans prise mesurée.`:""}`:c;return a`${this._ans({...i,val:y(u.kwh),unit:"kWh",cap:a`<b>${u.nom}</b>, le plus gros`,why:a`Les appareils mesurés font <b>${y(n.mesure_kwh)} kWh</b> sur les ${y(n.maison_kwh)} kWh de la maison.`})}
   <div class="encs">${this._enc("Appareil par appareil",u.euros!=null?a`Ce que chacun a coûté depuis minuit, soleil déduit : ${u.nom} <b>${$(u.euros)} €</b>.`:"Ce que chacun a consomm\xE9 depuis minuit.",xe(f,"--nw-home"),{wide:!0,aside:r.length?a`<span class="live">en marche</span>`:c,foot:m})}</div>`}_peak(e,t){let n=e.pointe,r=e.contrat?.kva,i=(e.heures?.aujourdhui??[]).map(g=>g.achat),l={ic:"bolt",c:"--nw-grid",subject:"Pointe",period:"aujourd'hui",over:t};if(!n)return this._ans({...l,msg:"Pas encore d'heure mesur\xE9e aujourd'hui",why:"La pointe se lit heure par heure : il faut le compteur heure par heure."});let u=n.part!=null&&n.part>=.7,h=ve(e.heures_creuses),f=g=>h.some(([d,m])=>g*60+30>=d&&g*60+30<m),p=n.part==null?"":n.part<.5?"vous en \xEAtes loin":n.part<.8?"il reste de la marge":"vous en \xEAtes tout pr\xE8s";return a`${this._ans({...l,pill:r?u?["Pr\xE8s de la limite","--nw-act"]:["De la marge","--nw-benefit"]:void 0,val:O(n.kw*1e3),unit:"kW",cap:`pris au r\xE9seau entre ${G(n.h)} et ${G(n.h+1)}`,why:a`${r?a` Le compteur coupe au-delà de <b>${r} kVA</b> (environ ${r} kW) : ${p}.`:"L'heure la plus charg\xE9e de la journ\xE9e."}`})}
   <div class="encs">${this._enc("Heure par heure",n.part!=null?a`La barre la plus haute reste à <b>${it(n.part)} de la limite</b> : ${u?"deux gros appareils de plus pourraient faire couper le compteur":"rien ne risque de faire couper le compteur"}.`:c,a`${he(i,"--nw-grid",{pin:g=>`${O(g*1e3)}\xA0kW`,bands:h.length?f:void 0,tall:!0,...r?{max:r*1.07,limit:r,limitLabel:`limite ${r}\xA0kVA`}:{}})}${bn}
     <div class="nw-legend"><span><i style="--c:var(--nw-grid)"></i>pris au réseau, en moyenne sur l'heure</span>${h.length?a`<span><i style="--c:color-mix(in oklab, var(--nw-cold) 40%, transparent)"></i>heures creuses</span>`:c}</div>`,{wide:!0})}</div>`}async _force(e){try{await this._hass?.callWS({type:"hestia_energy/chauffe_eau_force",arret:e})}catch(t){console.warn("Hestia \xC9nergie : marche forc\xE9e refus\xE9e",t)}}_heater(e,t){let n=e.chauffe_eau,r={ic:"heater",c:"--nw-water",subject:"Chauffe-eau",period:"hier, aujourd\u2019hui, demain",over:t};if(!n)return this._ans({...r,msg:"Pas de chauffe-eau dans la page \xC9nergie",why:"Ajoutez sa prise mesur\xE9e dans la page \xC9nergie de Home Assistant (consommation individuelle) : Hestia pr\xE9parera son plan de chauffe."});let i=(n.simulation&&n.reserve_reelle!=null?n.plein_reel_le:n.plein_le)??null,l=i?(Date.now()-new Date(i).getTime())/36e5:null,u=n.simulation?["Simulation : rien n\u2019est command\xE9","--nw-watch"]:n.chauffer?["Chauffe","--nw-act"]:n.raison==="plein"?["Plein","--nw-benefit"]:l!=null&&l<24?["Chauffe du jour faite","--nw-benefit"]:["En attente","--nw-cold"],h=n.plan.slice(0,5),f=n.soleil_prevu==="prevision"?"la pr\xE9vision solaire de la page \xC9nergie":n.soleil_prevu==="nuages"?"les nuages pr\xE9vus par Hestia M\xE9t\xE9o":n.soleil_prevu==="habitude"?"la production habituelle des panneaux":null,p=this._enc("Ce qui s\u2019est pass\xE9, ce qui est pr\xE9vu",a`À gauche les 24 dernières heures, à droite les 24 prochaines. Une chauffe complète par jour, jusqu’à la coupure du thermostat : au soleil s’il y en a assez, sinon au moment le moins cher.`,Ot(n),{wide:!0,foot:n.kwh_prevus!=null?a`Prévu d'ici demain soir : <b>${y(n.kwh_prevus)} kWh</b>${n.cout_prevu!=null?a`, soit <b>${$(n.cout_prevu)} €</b>`:""}.`:c}),g=h.length?this._enc("Les prochaines chauffes",c,a`<div class="whn">${h.map(L=>a`<div class="r">
    <i class="dot" style="--c:var(${ae[L.source]??"--nw-home"})"></i>
    <div class="w"><b>${ut(L.debut,L.fin)}</b><small>${Ye[L.source]??""}</small></div>
    <div class="v"><b>${$(L.euros)} €</b><small>${y(L.kwh)} kWh</small></div></div>`)}</div>`):c,d=n.bilan.filter(L=>L.reel_kwh>=.05||L.hestia_kwh>=.05||(L.force_kwh??0)>=.05),m=d.reduce((L,I)=>L+I.reel_eur,0),v=d.reduce((L,I)=>L+I.hestia_eur,0),k=d.reduce((L,I)=>L+I.hc_eur,0),M=d.reduce((L,I)=>L+(I.force_eur??0),0),S=n.simulation?m:k,A=S-v,j=d.length,T=Z(new Date),B=n.simulation?"sans Hestia (ce que vous avez pay\xE9)":"en heures creuses seules",H=j?this._enc(n.simulation?"Ce que le plan aurait co\xFBt\xE9":"Ce que le plan a co\xFBt\xE9",n.simulation?a`Sans Hestia, votre chauffe-eau a coûté <b>${$(m)} €</b>. Avec le plan, il aurait coûté <b>${$(v)} €</b>${Math.abs(A)>=.005?a` : <b>${$(Math.abs(A))} € de ${A>0?"moins":"plus"}</b>`:""}.`:a`Avec le plan, <b>${$(v)} €</b>. En heures creuses seules, la même eau aurait coûté <b>${$(k)} €</b>${Math.abs(A)>=.005?a` : <b>${$(Math.abs(A))} € de ${A>0?"plus":"moins"}</b>`:""}.${M>=.005?a` Les marches forcées, comptées à part : <b>${$(M)} €</b>.`:""}`,a`${Vt(d.map(L=>({n:L.jour===T?"aujourd\u2019hui":X(L.jour),a:n.simulation?L.reel_eur:L.hc_eur,b:L.hestia_eur})))}
     <div class="nw-legend"><span><i style="--c:var(--nw-fg2)"></i>${B}</span><span><i style="--c:var(--nw-water)"></i>avec le plan de Hestia</span></div>`,{aside:`sur ${j} jour${j>1?"s":""}`,foot:n.simulation?"Le plan est rejou\xE9 sur la m\xEAme eau chaude, minute par minute : rien n\u2019a \xE9t\xE9 command\xE9.":c}):c,x=[];n.manque.includes("litres")&&x.push("le volume du ballon, pour une r\xE9serve juste"),n.manque.includes("prise")&&x.push("la prise qui le commande"),n.manque.includes("besoin")&&x.push("quelques jours encore, pour apprendre combien d\u2019eau chaude la maison tire");let _=this._enc("R\xE9glages",a`Mode <b>${Dt[n.mode]??n.mode}</b>${n.simulation?" : Hestia montre ce qu\u2019il ferait, votre automatisation ne fait rien.":"."}
    ${n.suit===!1?a` <b>La prise ne suit pas le plan</b> : vérifiez l’automatisation.`:c}${x.length?a` Il manque ${x.join(", ")}.`:c}`,c,{foot:a`<div class="whf">${this._hass?.user?.is_admin===!1?c:a`<button type="button" class="whb" @click=${()=>void this._force(!!n.force_jusqu_a)}>${n.force_jusqu_a?`Arr\xEAter la marche forc\xE9e (jusqu\u2019\xE0 ${Xe(new Date(n.force_jusqu_a))})`:"Chauffer maintenant"}</button>`}
    <a class="to-hub" href="/hestia/energie/chauffe-eau" @click=${Fe}>Régler le chauffe-eau ›</a></div>`}),R=n.simulation&&n.reserve_reelle!=null,z=R?n.reserve_reelle:n.reserve,U=R?n.reserve_reelle_kwh:n.reserve_kwh,N=n.sonde?"":", estim\xE9e",J=l==null?"":l<1?`. Plein il y a ${Math.max(1,Math.round(l*60))} min`:`. Plein il y a ${ct(l)}`,b=R?a`${n.phrase} <span class="ans-n">Le plan part du ballon qu’aurait Hestia en le pilotant : ${n.reserve??"\u2014"} %.</span>`:n.phrase,q=n.chauffer?lt[n.raison]??"Il chauffe.":n.manque_a?`De l\u2019eau chaude jusqu\u2019\xE0 ${Xe(new Date(n.manque_a))} environ.`:"Assez d\u2019eau chaude.",D=a`<div class="ans-k"><span class="ico" style="--c:var(--nw-water)">${V("heater")}</span><span class="nw-title">Chauffe-eau</span>
    <span class="pastille" style="--c:var(${u[1]})">${u[0]}</span>${t?a`<button class="d-close" aria-label="Fermer" @click=${()=>{this._open=void 0}}>×</button>`:c}</div>
   <div class="clock" data-level="ok">${Bt(n,z)}
    <div class="ct"><p class="nw-label">En ce moment</p><p class="ctt">${q}</p>${b?a`<p class="ans-w">${b}</p>`:c}
     ${this._heaterTiles(n,z,U,l)}
     <div class="nw-legend"><span><i class="ln" style="--c:var(--nw-water)"></i>eau chaude</span><span><i style="--c:var(--nw-sun)"></i>au soleil</span>
      <span><i style="--c:var(--nw-cold)"></i>heures creuses</span><span><i style="--c:var(--nw-home)"></i>heures pleines</span><span><i class="pl"></i>prévu</span></div></div></div>`;return a`${D}<div class="encs">${g}${this._heaterCost(n)}${_}${p}</div>`}_heaterTiles(e,t,n,r){let i=Z(new Date),l=(e.bilan??[]).find(m=>m.jour===i),u={};for(let m of e.passe??[])m[4]&&Z(new Date(m[0]))===i&&(u[m[4]]=(u[m[4]]??0)+(m[6]??0));let h=Object.values(u).reduce((m,v)=>m+v,0),f=l?.reel_kwh??0;if(h>0&&f>0)for(let m in u)u[m]=u[m]*f/h;let p=["soleil","soleil_partiel","heures_creuses","heures_pleines"].filter(m=>(u[m]??0)>=.05),g=e.plan[0],d=(m,v,k,M,S,A)=>a`<div class="cstat" style="--c:var(${v})"><span><i></i>${m}</span><b>${k}<small class="u"> ${M}</small></b>${S}${A}</div>`;return a`<p class="cday">Aujourd’hui</p><div class="cstats">
   ${d("Eau chaude","--nw-water",t!=null?String(t):"\u2014","%",n!=null?a`<small><strong>${y(n)} kWh</strong> sur ${y(e.capacite_kwh)}</small>`:c,a`<div class="cbar"><i style="flex:${t??0};background:var(--nw-water)"></i><i style="flex:${100-(t??0)}"></i></div>${r!=null?a`<div class="cbk"><span>plein il y a ${r<1?`${Math.max(1,Math.round(r*60))} min`:ct(r)}</span></div>`:c}`)}
   ${d("Chauff\xE9","--nw-act",y(l?.reel_kwh??0),"kWh",l?a`<small><strong>${$(l.reel_eur)} €</strong> dépensés</small>`:c,p.length?a`<div class="cbar">${p.map(m=>a`<i style="flex:${u[m]};background:var(${ae[m]})"></i>`)}</div>
      <div class="cbk">${p.map(m=>a`<span><i style="background:var(${ae[m]})"></i>${y(u[m])} ${Ye[m]}</span>`)}</div>`:c)}
   ${g?d("Pr\xE9vu","--nw-fg2",y(g.kwh),"kWh",a`<small><strong>${$(g.euros)} €</strong> ${Ye[g.source]??""}</small>`,a`<div class="cbar"><i style="flex:1;background:var(${ae[g.source]??"--nw-home"})"></i></div><div class="cbk"><span>${ut(g.debut,g.fin)}</span></div>`):c}
  </div>`}_heaterCost(e){let t=this._wspan??"semaine",n=Z(new Date),r=[],i=0,l=0;if(t==="jour"){let f=(e.bilan??[]).find(m=>m.jour===n),p=Array.from({length:new Date().getHours()+1},()=>0);for(let m of e.passe??[]){let v=new Date(m[0]);Z(v)===n&&v.getHours()<p.length&&(p[v.getHours()]+=m[6]??0)}let g=p.reduce((m,v)=>m+v,0),d=f&&g>0?f.reel_eur/g:0;r=p.map((m,v)=>({n:v%6===0?G(v):"",e:m*d,f:0})),i=f?.reel_eur??0,l=f?.force_eur??0}else{let f=t==="mois"?(e.mois??[]).map(([p,,g,d])=>({jour:p,e:g,f:d})):(e.bilan??[]).map(p=>({jour:p.jour,e:p.reel_eur,f:p.force_eur??0}));r=f.map(p=>({n:t==="mois"?String(Number(p.jour.slice(8))):new Date(p.jour+"T12:00").toLocaleDateString("fr-FR",{weekday:"short"}).replace(".",""),e:Math.max(0,p.e-p.f),f:p.f})),i=f.reduce((p,g)=>p+g.e,0),l=f.reduce((p,g)=>p+g.f,0)}let u=Math.max(...r.map(f=>f.e+f.f),.01),h=a`<span class="seg" role="group" aria-label="Période">${[["jour","Aujourd\u2019hui"],["semaine","Semaine"],["mois","Mois"]].map(([f,p])=>a`<button type="button" aria-pressed=${String(f===t)} @click=${()=>{this._wspan=f}}>${p}</button>`)}</span>`;return this._enc("Ce qu\u2019il a co\xFBt\xE9",c,a`<p class="wcost">${$(i)} €</p>
   <div class="wbars${r.length>10?" many":""}" style="grid-template-columns:repeat(${Math.max(1,r.length)},minmax(0,1fr))">${r.map(f=>a`<div>${f.f>0?a`<i class="f" style="height:${f.f/u*70}%"></i>`:c}<i style="height:${Math.max(2,f.e/u*70)}%"></i><small>${f.n}</small></div>`)}</div>
   <div class="nw-legend"><span><i style="--c:var(--nw-water)"></i>chauffes de Hestia : ${$(i-l)} €</span>${l>=.005?a`<span><i style="--c:var(--nw-peak)"></i>marches forcées : ${$(l)} €</span>`:c}</div>`,{aside:h})}_contract(e,t){let n=e.contrat,r=new Date,i={ic:"doc",c:"--nw-benefit",subject:"Contrat",period:"ce mois-ci",over:t},l=ve(e.heures_creuses),u=Ke(l),h=n?.a_confirmer??[],f=a`${n?.kva?`Puissance : ${n.kva}\xA0kVA${h.includes("kva")?" (suppos\xE9e)":""}.`:""}${h.length?a` <a class="to-hub" href="/hestia/energie/reglages" @click=${Fe}>${h.includes("option")?h.length>1?"Option et puissance":"Option":"Puissance"} à confirmer dans les Réglages ›</a>`:c}`,p=[...n?.option==="hphc"?[["Heures pleines",n.prix_hp,"le kWh"],["Heures creuses",n.prix_hc,"le kWh"]]:n?.option==="base"?[["Le kWh",n.prix_base,"\xE0 toute heure"]]:[],[`Abonnement${n?.kva?` ${n.kva}\xA0kVA`:""}`,n?.abonnement_mois,"par mois"],["Revente du soleil",n?.revente,"le kWh"]],g=this._enc("Vos prix",n?.abonnement_mois!=null?a`L'abonnement, <b>${$(n.abonnement_mois)} € par mois</b>, se paie même sans rien consommer.`:c,a`<div class="hb list">${p.filter(H=>H[1]!=null).map(([H,x,_])=>a`<span class="n">${H}</span><span class="v">${_==="par mois"?$(x):F(x)} €<small>${_}</small></span>`)}</div>`);if(n?.option!=="hphc"){let H=n?.option==="base";return a`${this._ans({...i,...H&&n?.prix_base!=null?{val:F(n.prix_base),unit:"\u20AC",cap:`le kWh \xE0 toute heure, option Base${h.includes("option")?" (suppos\xE9e)":""}`}:{msg:`Option ${n?.option==="tempo"?"Tempo":"Base"}`},why:f})}
    <div class="encs">${g}</div>`}let d=e.heures_creuses?.length?e.heures_creuses.map(([H,x])=>`${de(H)} \xE0 ${de(x)}`).join(" et de "):null,m=r.getHours()*60+r.getMinutes(),v=n.prix_hp&&n.prix_hc?1-n.prix_hc/n.prix_hp:null,k=n.part_hc,M=n.seuil_hc,S=e.mois?.euros,A=n.base_euros!=null&&S!=null?n.base_euros-S:null,j=e.usage,T=j&&j.seuil_hc!=null?this._enc("Les heures creuses rapportent-elles ?",a`Sur 12 mois, <b>${Math.round(j.part_hc*100)} %</b> de vos achats sont tombés ${u?"la nuit":"en heures creuses"}${k!=null?` (ce mois-ci ${Math.round(k*100)} %)`:""}. Elles rapportent à partir de <b>${Math.round(j.seuil_hc*100)} %</b>${j.base_de_plus!=null?a` : en Base, vous auriez payé <b>${$(Math.abs(j.base_de_plus))} € de ${j.base_de_plus>=0?"plus":"moins"}</b>`:""}.`,a`<div><div class="track" style="--c:var(--nw-cold)"><i style="width:${j.part_hc*100}%"></i><span class="mark" style="left:${Math.min(100,j.seuil_hc*100)}%"></span></div>
    <div class="track-l"><span>vous <b>${Math.round(j.part_hc*100)} %</b></span><span>rentable dès <b>${Math.round(j.seuil_hc*100)} %</b></span></div></div>`):k!=null&&M!=null?this._enc("Les heures creuses rapportent-elles ?",a`Ce mois-ci, <b>${Math.round(k*100)} %</b> de vos achats sont tombés ${u?"la nuit":"en heures creuses"}. Elles rapportent à partir de <b>${Math.round(M*100)} %</b>${A!=null?a` : sans elles (option Base), vous auriez payé <b>${$(Math.abs(A))} € de ${A<0?"moins":"plus"}</b>`:""}.`,a`<div><div class="track" style="--c:var(--nw-cold)"><i style="width:${k*100}%"></i><span class="mark" style="left:${Math.min(100,M*100)}%"></span></div>
    <div class="track-l"><span>vous <b>${Math.round(k*100)} %</b></span><span>rentable dès <b>${Math.round(M*100)} %</b></span></div></div>`):c,B=e.heures_creuses?.[0];return a`${this._ans({...i,...B?{val:`${de(B[0])} \u2013 ${de(B[1])}`,cap:e.heures_creuses.length>1?`heures creuses, et de ${e.heures_creuses.slice(1).map(([H,x])=>`${de(H)} \xE0 ${de(x)}`).join(", ")}`:"les heures creuses"}:{msg:"Heures pleines et heures creuses"},why:a`${n.prix_hc!=null&&n.prix_hp!=null?a`${u?"La nuit":"En heures creuses"}, le kWh coûte <b>${F(n.prix_hc)} €</b> au lieu de <b>${F(n.prix_hp)} €</b>${u?" le jour":""}. `:""}${f}`})}
   <div class="encs">
    ${l.length?this._enc("Votre journ\xE9e",v!=null?a`En bleu, les heures creuses : tout ce qui peut attendre y coûte <b>${it(v)} de moins</b>.`:"En bleu, les heures creuses.",a`<div><div class="day">${l.map(([H,x])=>a`<i style="left:${H/14.4}%;width:${(x-H)/14.4}%"></i>`)}<span class="now" style="left:${m/14.4}%"></span></div>${bn}</div>`,{wide:!0,aside:`il est ${Y(r)}`}):c}
    ${g}${T}${this._machines(e)}
   </div>`}},lt={soleil:"Il chauffe au soleil.",soleil_partiel:"Il chauffe, en partie au soleil.",heures_creuses:"Il chauffe en heures creuses.",heures_pleines:"Il chauffe en heures pleines.",eau_chaude_d_abord:"Il chauffe : l\u2019eau chaude d\u2019abord.",hygiene:"Chauffe compl\xE8te de la semaine.",boost:"Chauffe demand\xE9e."},ae={soleil:"--nw-sun",soleil_partiel:"--nw-act",heures_creuses:"--nw-cold",heures_pleines:"--nw-peak",base:"--nw-home"},Ye={soleil:"au soleil",soleil_partiel:"en partie au soleil",heures_creuses:"en heures creuses",heures_pleines:"en heures pleines",base:"au prix de base"},Dt={simulation:"Simulation",apprentissage:"Apprentissage",automatique:"Automatique",heures_creuses:"Heures creuses seules",vacances:"Vacances"},Xe=o=>o.getMinutes()?Y(o):G(o.getHours()),Z=o=>`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`;function ut(o,s){let e=new Date(o),t=new Date(s),n=new Date,r=new Date(n);return r.setDate(r.getDate()+1),`${Z(e)===Z(n)?"":Z(e)===Z(r)?"demain, ":`le ${X(Z(e))}, `}${Xe(e)} \u2013 ${Xe(t)}`}function Vt(o){let s=Math.max(...o.flatMap(t=>[t.a,t.b]),0)||1,e=t=>`${Math.max(1,t/s*100)}%`;return a`<div class="duo">${o.map(t=>a`<span class="n">${t.n}</span>
  <span class="t"><i class="a" style="width:${e(t.a)}"></i><i class="b" style="width:${e(t.b)}"></i></span>
  <span class="v"><small>${$(t.a)} €</small><b>${$(t.b)} €</b></span>`)}</div>`}function Ge(o,s){let e=[];return o.forEach((t,n)=>{let r=s(t);if(r==null)return;let i=e[e.length-1];i&&i[1]===n&&i[2]===r?i[1]=n+1:e.push([n,n+1,r])}),e}function ct(o){if(o>=48)return`${Math.floor(o/24)} jours`;let s=Math.floor(o),e=Math.round((o-s)*60);return e===60?`${s+1} h`:e?`${s} h ${String(e).padStart(2,"0")}`:`${s} h`}var $e=9,pt=15;function Bt(o,s){let e=new Date,t=new Date(e);t.setMinutes(0,0,0);let n=[];for(let x=-$e;x<pt;x++){let _=new Date(t.getTime()+x*36e5);n.push({k:x,h:_.getHours(),kwh:0,src:null,r:null,future:x>0})}let r=x=>Math.floor((new Date(x).getTime()-t.getTime())/36e5);for(let x of o.passe??[]){let _=n[r(x[0])+$e];_&&(_.kwh+=x[6]??(x[4]?o.puissance_kw/2:0),x[4]&&(_.src=x[4]),x[1]!=null&&(_.r=x[1]))}for(let x of o.courbe){let _=n[r(x[0])+$e];!_||_.k<=0||(x[5]&&(_.kwh+=o.puissance_kw/2,_.src=x[5]),_.r==null&&(_.r=x[1]))}let i=170,l=98,u=40,h=Math.max(.3,o.puissance_kw||2),f=x=>(x+$e-$e+.5)/24*Math.PI*2-Math.PI/2,p=(x,_)=>[i+Math.cos(f(x-.5))*_,i+Math.sin(f(x-.5))*_],g=(x,_)=>[i+Math.cos(f(x))*_,i+Math.sin(f(x))*_],d=x=>20+Math.max(0,Math.min(100,x))/100*(l-28),m=n.map(x=>{let[_,R]=g(x.k,l+4),z=x.kwh>.02?Math.min(1,x.kwh/h)*u:3,[U,N]=g(x.k,l+4+z);return W`<line x1=${_} y1=${R} x2=${U} y2=${N} class=${x.kwh>.02?x.future?"wf":"wp":"wn"} style=${x.kwh>.02?`stroke:var(${ae[x.src??""]??"--nw-home"})`:""}></line>`}),v=x=>x.filter(_=>_.r!=null).map((_,R)=>{let[z,U]=g(_.k,d(_.r));return`${R?"L":"M"}${z.toFixed(1)} ${U.toFixed(1)}`}).join(" "),k=v(n.filter(x=>x.k<=0)),M=v(n.filter(x=>x.k>=0)),[S,A]=p(0,l+u+10),[j,T]=p(0,l-8),B=n.filter(x=>x.h%6===0&&Math.abs(x.k)>2).map(x=>{let[_,R]=p(x.k,l+u+24);return W`<text x=${_} y=${R+4} text-anchor="middle">${x.h===0?"minuit":`${x.h} h`}</text>`}),H=d(o.reserve_min*100);return a`<svg class="dial wdial" viewBox="-10 -10 360 360" role="img" aria-label=${`Le chauffe-eau : ${s??"\u2014"} % d\u2019eau chaude. \xC0 gauche de l\u2019aiguille les ${$e} derni\xE8res heures, \xE0 droite les ${pt} prochaines.`}>
  <circle class="ring" cx=${i} cy=${i} r=${l}></circle>${m}
  <circle class="wmin" cx=${i} cy=${i} r=${H}></circle>
  ${k?W`<path class="wres" d=${k}></path>`:c}${M?W`<path class="wres fut" d=${M}></path>`:c}
  <path class="hand" d=${`M${j} ${T} L${S} ${A}`}></path><circle class="tip" cx=${S} cy=${A} r="4.5"></circle>
  <text class="wnow" x=${i} y=${A-12} text-anchor="middle">maintenant</text>${B}
  <text class="cv" x=${i} y="172">${s??"\u2014"} %</text><text class="cl" x=${i} y="194">eau chaude</text></svg>`}function Ot(o){let s=(o.passe??[]).map(b=>({t:b[0],r:b[1],sun:b[2],off:b[3],src:b[4],past:!0,force:!!b[5]})),e=o.courbe.slice(0,48).map(b=>({t:b[0],r:b[1],sun:b[2],off:b[4],src:b[5],past:!1})),t=[...s,...e],n=t.length,r=s.length;if(e.length<2)return c;let i=b=>`${b/n*100}%`,l=b=>100-Math.max(0,Math.min(100,b)),u=Math.max(3,...t.map(b=>b.sun)),h=s.some(b=>b.sun>.05),f=e.some(b=>b.sun>.05),p=(b,q)=>{let D=`M${b},100`;for(let L=b;L<q;L++)D+=` L${L+.5},${100-t[L].sun/u*80}`;return D+` L${q},100 Z`},g=(b,q)=>{let D="",L=!1;for(let I=b;I<q;I++){let re=t[I].r;if(re==null){L=!1;continue}D+=`${L?" L":" M"}${I+.5},${l(re)}`,L=!0}return D.trim()},d=r?g(0,r+1):"",m=g(r,n),v=b=>{let q=new Date(b.t);return q.getHours()*60+q.getMinutes()},k=o.plages??[],M=b=>k.some(([q,D])=>(b-q+1440)%1440<(D-q+1440)%1440),S=Ge(t,b=>M(v(b))?"x":null),A=Ge(t,b=>b.off?"hc":"hp"),j=Ge(t,b=>b.src?`${b.past?"p":"f"}${b.src}`:null),T=Ge(s,b=>b.force?"x":null),B=T.some(([b,q])=>s.slice(b,q).every(D=>!D.src)),H=t.length?new Date(t[0].t).getTime():0,x=18e5,_=(o.pleins??[]).map(b=>(new Date(b).getTime()-H)/x).filter(b=>b>=0&&b<=r),R=t.map((b,q)=>[q,v(b)]).filter(([b,q])=>q%360===0&&b>=2&&b<=n-3&&Math.abs(b-r)>=10),z=new Set(t.filter(b=>b.past).map(b=>b.src).filter(Boolean)),U=e.some(b=>b.src),N=Math.round(o.reserve_min*100),J=k.map(([b,q])=>`${vn(b)} \u2013 ${vn(q)}`).join(", ");return a`<div class="whc" role="img" aria-label="Le chauffe-eau sur 48 heures : les 24 dernières heures, puis le plan des 24 prochaines">
   <div class="ya"><span class="t" style="top:0">100 %</span><span style="top:50%">50 %</span><span class="b" style="top:100%">0 %</span></div>
   <div class="plot">
    <svg viewBox="0 0 ${n} 100" preserveAspectRatio="none" aria-hidden="true">
     ${r?W`<rect x="0" y="0" width=${r} height="100" class="pst"></rect>`:c}
     ${S.map(([b,q])=>W`<rect x=${b} y="0" width=${q-b} height="100" class="hwr"></rect>`)}
     ${[0,50,100].map(b=>W`<line x1="0" x2=${n} y1=${l(b)} y2=${l(b)} class="gl"></line>`)}
     ${h?W`<path d=${p(0,r)} class="sun"></path>`:c}
     ${f?W`<path d=${p(r,n)} class="sun fut"></path>`:c}
     ${j.map(([b,q,D])=>W`<rect x=${b+.08} y="86" width=${q-b-.16} height="14" class=${D[0]==="f"?"fut":""} style="fill:var(${ae[D.slice(1)]??"--nw-home"});stroke:var(${ae[D.slice(1)]??"--nw-home"})"></rect>`)}
     ${T.map(([b,q])=>W`<rect x=${b+.08} y="80" width=${q-b-.16} height="20" class="frc"></rect>`)}
     <line x1="0" x2=${n} y1=${l(N)} y2=${l(N)} class="min"></line>
     ${d?W`<path d=${d} class="res"></path>`:c}
     ${m?W`<path d=${m} class="res fut"></path>`:c}
     ${_.map(b=>W`<line x1=${b} x2=${b} y1="0" y2="100" class="cut"></line>`)}
     ${r?W`<line x1=${r} x2=${r} y1="0" y2="100" class="now"></line>`:c}
    </svg>
    ${_.map(b=>a`<span class="cutl" style="left:${i(b)}">plein</span>`)}
    ${T.map(([b])=>a`<span class="frcl" style="left:${i(b)}">marche forcée</span>`)}
   </div>
   <div class="yl">prix</div>
   <div class="pb">${A.map(([b,q,D])=>a`<i class=${D} style="left:${i(b)};width:${i(q-b)}"></i>`)}</div>
   <div></div>
   <div class="tk">${R.map(([b,q])=>a`<span style="left:${i(b)}">${q===0?"minuit":G(q/60)}</span>`)}<span class="nw" style="left:${i(r)}">maintenant</span></div>
  </div>
  <div class="nw-legend whl">
   <span><i class="ln" style="--c:var(--nw-water)"></i>eau chaude en réserve${r?" (pointill\xE9s : pr\xE9vue)":""}</span>
   ${_.length?a`<span><i class="ct"></i>plein : le thermostat a coupé</span>`:c}
   <span><i class="dsh"></i>jamais sous ${N} %</span>
   ${k.length?a`<span><i style="--c:color-mix(in oklab, var(--nw-water) 16%, transparent)"></i>quand vous tirez l'eau chaude (${J})</span>`:c}
   ${h||f?a`<span><i style="--c:color-mix(in oklab, var(--nw-sun) 45%, transparent)"></i>soleil en trop${h&&f?" (mesur\xE9, puis pr\xE9vu)":h?", mesur\xE9":", pr\xE9vu"}</span>`:c}
   ${["soleil","soleil_partiel","heures_creuses","heures_pleines","base"].filter(b=>z.has(b)).map(b=>a`<span><i style="--c:var(${ae[b]})"></i>chauffé ${Ye[b]}</span>`)}
   ${T.length?a`<span><i class="frc"></i>marche forcée${B?" : le ballon \xE9tait d\xE9j\xE0 plein, il n\u2019a presque rien pris":""}</span>`:c}
   ${U?a`<span><i class="pl"></i>chauffe prévue</span>`:c}
   <span>prix :</span><span><i style="--c:color-mix(in oklab, var(--nw-cold) 60%, transparent)"></i>heures creuses</span><span><i style="--c:color-mix(in oklab, var(--nw-peak) 45%, transparent)"></i>heures pleines</span>
  </div>`}customElements.get("hestia-energy-card")||customElements.define("hestia-energy-card",$n);var Je=window;Je.customCards=Je.customCards??[];Je.customCards.some(o=>o.type==="hestia-energy-card")||Je.customCards.push({type:"hestia-energy-card",name:"Hestia \xC9nergie",description:"Le conseiller \xE9nergie de la maison : tuile, carte compl\xE8te, cartes de d\xE9tail.",preview:!0});})();
