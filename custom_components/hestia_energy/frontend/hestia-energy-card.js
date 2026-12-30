// Home Assistant frontend#53890: wait for the final custom element registry.
while (!customElements.get('home-assistant')) {
  await customElements.whenDefined('home-assistant');
}
"use strict";(()=>{var Ze=globalThis,et=Ze.ShadowRoot&&(Ze.ShadyCSS===void 0||Ze.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,gt=Symbol(),Ut=new WeakMap,Se=class{constructor(a,e,n){if(this._$cssResult$=!0,n!==gt)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=a,this.t=e}get styleSheet(){let a=this.o,e=this.t;if(et&&a===void 0){let n=e!==void 0&&e.length===1;n&&(a=Ut.get(e)),a===void 0&&((this.o=a=new CSSStyleSheet).replaceSync(this.cssText),n&&Ut.set(e,a))}return a}toString(){return this.cssText}},Ee=o=>new Se(typeof o=="string"?o:o+"",void 0,gt),ft=(o,...a)=>{let e=o.length===1?o[0]:a.reduce((n,t,r)=>n+(i=>{if(i._$cssResult$===!0)return i.cssText;if(typeof i=="number")return i;throw Error("Value passed to 'css' function must be a 'css' function result: "+i+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(t)+o[r+1],o[0]);return new Se(e,o,gt)},Ot=(o,a)=>{if(et)o.adoptedStyleSheets=a.map(e=>e instanceof CSSStyleSheet?e:e.styleSheet);else for(let e of a){let n=document.createElement("style"),t=Ze.litNonce;t!==void 0&&n.setAttribute("nonce",t),n.textContent=e.cssText,o.appendChild(n)}},wt=et?o=>o:o=>o instanceof CSSStyleSheet?(a=>{let e="";for(let n of a.cssRules)e+=n.cssText;return Ee(e)})(o):o;var{is:Wn,defineProperty:Dn,getOwnPropertyDescriptor:Vn,getOwnPropertyNames:Bn,getOwnPropertySymbols:Un,getPrototypeOf:On}=Object,tt=globalThis,Nt=tt.trustedTypes,Nn=Nt?Nt.emptyScript:"",In=tt.reactiveElementPolyfillSupport,ze=(o,a)=>o,bt={toAttribute(o,a){switch(a){case Boolean:o=o?Nn:null;break;case Object:case Array:o=o==null?o:JSON.stringify(o)}return o},fromAttribute(o,a){let e=o;switch(a){case Boolean:e=o!==null;break;case Number:e=o===null?null:Number(o);break;case Object:case Array:try{e=JSON.parse(o)}catch{e=null}}return e}},Ft=(o,a)=>!Wn(o,a),It={attribute:!0,type:String,converter:bt,reflect:!1,useDefault:!1,hasChanged:Ft};Symbol.metadata??=Symbol("metadata"),tt.litPropertyMetadata??=new WeakMap;var se=class extends HTMLElement{static addInitializer(a){this._$Ei(),(this.l??=[]).push(a)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(a,e=It){if(e.state&&(e.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(a)&&((e=Object.create(e)).wrapped=!0),this.elementProperties.set(a,e),!e.noAccessor){let n=Symbol(),t=this.getPropertyDescriptor(a,n,e);t!==void 0&&Dn(this.prototype,a,t)}}static getPropertyDescriptor(a,e,n){let{get:t,set:r}=Vn(this.prototype,a)??{get(){return this[e]},set(i){this[e]=i}};return{get:t,set(i){let l=t?.call(this);r?.call(this,i),this.requestUpdate(a,l,n)},configurable:!0,enumerable:!0}}static getPropertyOptions(a){return this.elementProperties.get(a)??It}static _$Ei(){if(this.hasOwnProperty(ze("elementProperties")))return;let a=On(this);a.finalize(),a.l!==void 0&&(this.l=[...a.l]),this.elementProperties=new Map(a.elementProperties)}static finalize(){if(this.hasOwnProperty(ze("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(ze("properties"))){let e=this.properties,n=[...Bn(e),...Un(e)];for(let t of n)this.createProperty(t,e[t])}let a=this[Symbol.metadata];if(a!==null){let e=litPropertyMetadata.get(a);if(e!==void 0)for(let[n,t]of e)this.elementProperties.set(n,t)}this._$Eh=new Map;for(let[e,n]of this.elementProperties){let t=this._$Eu(e,n);t!==void 0&&this._$Eh.set(t,e)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(a){let e=[];if(Array.isArray(a)){let n=new Set(a.flat(1/0).reverse());for(let t of n)e.unshift(wt(t))}else a!==void 0&&e.push(wt(a));return e}static _$Eu(a,e){let n=e.attribute;return n===!1?void 0:typeof n=="string"?n:typeof a=="string"?a.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(a=>this.enableUpdating=a),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(a=>a(this))}addController(a){(this._$EO??=new Set).add(a),this.renderRoot!==void 0&&this.isConnected&&a.hostConnected?.()}removeController(a){this._$EO?.delete(a)}_$E_(){let a=new Map,e=this.constructor.elementProperties;for(let n of e.keys())this.hasOwnProperty(n)&&(a.set(n,this[n]),delete this[n]);a.size>0&&(this._$Ep=a)}createRenderRoot(){let a=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return Ot(a,this.constructor.elementStyles),a}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(a=>a.hostConnected?.())}enableUpdating(a){}disconnectedCallback(){this._$EO?.forEach(a=>a.hostDisconnected?.())}attributeChangedCallback(a,e,n){this._$AK(a,n)}_$ET(a,e){let n=this.constructor.elementProperties.get(a),t=this.constructor._$Eu(a,n);if(t!==void 0&&n.reflect===!0){let r=(n.converter?.toAttribute!==void 0?n.converter:bt).toAttribute(e,n.type);this._$Em=a,r==null?this.removeAttribute(t):this.setAttribute(t,r),this._$Em=null}}_$AK(a,e){let n=this.constructor,t=n._$Eh.get(a);if(t!==void 0&&this._$Em!==t){let r=n.getPropertyOptions(t),i=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:bt;this._$Em=t;let l=i.fromAttribute(e,r.type);this[t]=l??this._$Ej?.get(t)??l,this._$Em=null}}requestUpdate(a,e,n,t=!1,r){if(a!==void 0){let i=this.constructor;if(t===!1&&(r=this[a]),n??=i.getPropertyOptions(a),!((n.hasChanged??Ft)(r,e)||n.useDefault&&n.reflect&&r===this._$Ej?.get(a)&&!this.hasAttribute(i._$Eu(a,n))))return;this.C(a,e,n)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(a,e,{useDefault:n,reflect:t,wrapped:r},i){n&&!(this._$Ej??=new Map).has(a)&&(this._$Ej.set(a,i??e??this[a]),r!==!0||i!==void 0)||(this._$AL.has(a)||(this.hasUpdated||n||(e=void 0),this._$AL.set(a,e)),t===!0&&this._$Em!==a&&(this._$Eq??=new Set).add(a))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(e){Promise.reject(e)}let a=this.scheduleUpdate();return a!=null&&await a,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[t,r]of this._$Ep)this[t]=r;this._$Ep=void 0}let n=this.constructor.elementProperties;if(n.size>0)for(let[t,r]of n){let{wrapped:i}=r,l=this[t];i!==!0||this._$AL.has(t)||l===void 0||this.C(t,void 0,r,l)}}let a=!1,e=this._$AL;try{a=this.shouldUpdate(e),a?(this.willUpdate(e),this._$EO?.forEach(n=>n.hostUpdate?.()),this.update(e)):this._$EM()}catch(n){throw a=!1,this._$EM(),n}a&&this._$AE(e)}willUpdate(a){}_$AE(a){this._$EO?.forEach(e=>e.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(a)),this.updated(a)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(a){return!0}update(a){this._$Eq&&=this._$Eq.forEach(e=>this._$ET(e,this[e])),this._$EM()}updated(a){}firstUpdated(a){}};se.elementStyles=[],se.shadowRootOptions={mode:"open"},se[ze("elementProperties")]=new Map,se[ze("finalized")]=new Map,In?.({ReactiveElement:se}),(tt.reactiveElementVersions??=[]).push("2.1.2");var jt=globalThis,Kt=o=>o,nt=jt.trustedTypes,Gt=nt?nt.createPolicy("lit-html",{createHTML:o=>o}):void 0,en="$lit$",re=`lit$${Math.random().toFixed(9).slice(2)}$`,tn="?"+re,Fn=`<${tn}>`,me=document,Te=()=>me.createComment(""),Pe=o=>o===null||typeof o!="object"&&typeof o!="function",At=Array.isArray,Kn=o=>At(o)||typeof o?.[Symbol.iterator]=="function",vt=`[ 	
\f\r]`,Re=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,Jt=/-->/g,Yt=/>/g,de=RegExp(`>|${vt}(?:([^\\s"'>=/]+)(${vt}*=${vt}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),Xt=/'/g,Qt=/"/g,nn=/^(?:script|style|textarea|title)$/i,Mt=o=>(a,...e)=>({_$litType$:o,strings:a,values:e}),s=Mt(1),T=Mt(2),vs=Mt(3),ae=Symbol.for("lit-noChange"),p=Symbol.for("lit-nothing"),Zt=new WeakMap,he=me.createTreeWalker(me,129);function sn(o,a){if(!At(o)||!o.hasOwnProperty("raw"))throw Error("invalid template strings array");return Gt!==void 0?Gt.createHTML(a):a}var Gn=(o,a)=>{let e=o.length-1,n=[],t,r=a===2?"<svg>":a===3?"<math>":"",i=Re;for(let l=0;l<e;l++){let u=o[l],h,g,c=-1,m=0;for(;m<u.length&&(i.lastIndex=m,g=i.exec(u),g!==null);)m=i.lastIndex,i===Re?g[1]==="!--"?i=Jt:g[1]!==void 0?i=Yt:g[2]!==void 0?(nn.test(g[2])&&(t=RegExp("</"+g[2],"g")),i=de):g[3]!==void 0&&(i=de):i===de?g[0]===">"?(i=t??Re,c=-1):g[1]===void 0?c=-2:(c=i.lastIndex-g[2].length,h=g[1],i=g[3]===void 0?de:g[3]==='"'?Qt:Xt):i===Qt||i===Xt?i=de:i===Jt||i===Yt?i=Re:(i=de,t=void 0);let d=i===de&&o[l+1].startsWith("/>")?" ":"";r+=i===Re?u+Fn:c>=0?(n.push(h),u.slice(0,c)+en+u.slice(c)+re+d):u+re+(c===-2?l:d)}return[sn(o,r+(o[e]||"<?>")+(a===2?"</svg>":a===3?"</math>":"")),n]},He=class o{constructor({strings:a,_$litType$:e},n){let t;this.parts=[];let r=0,i=0,l=a.length-1,u=this.parts,[h,g]=Gn(a,e);if(this.el=o.createElement(h,n),he.currentNode=this.el.content,e===2||e===3){let c=this.el.content.firstChild;c.replaceWith(...c.childNodes)}for(;(t=he.nextNode())!==null&&u.length<l;){if(t.nodeType===1){if(t.hasAttributes())for(let c of t.getAttributeNames())if(c.endsWith(en)){let m=g[i++],d=t.getAttribute(c).split(re),f=/([.?@])?(.*)/.exec(m);u.push({type:1,index:r,name:f[2],strings:d,ctor:f[1]==="."?_t:f[1]==="?"?$t:f[1]==="@"?kt:$e}),t.removeAttribute(c)}else c.startsWith(re)&&(u.push({type:6,index:r}),t.removeAttribute(c));if(nn.test(t.tagName)){let c=t.textContent.split(re),m=c.length-1;if(m>0){t.textContent=nt?nt.emptyScript:"";for(let d=0;d<m;d++)t.append(c[d],Te()),he.nextNode(),u.push({type:2,index:++r});t.append(c[m],Te())}}}else if(t.nodeType===8)if(t.data===tn)u.push({type:2,index:r});else{let c=-1;for(;(c=t.data.indexOf(re,c+1))!==-1;)u.push({type:7,index:r}),c+=re.length-1}r++}}static createElement(a,e){let n=me.createElement("template");return n.innerHTML=a,n}};function _e(o,a,e=o,n){if(a===ae)return a;let t=n!==void 0?e._$Co?.[n]:e._$Cl,r=Pe(a)?void 0:a._$litDirective$;return t?.constructor!==r&&(t?._$AO?.(!1),r===void 0?t=void 0:(t=new r(o),t._$AT(o,e,n)),n!==void 0?(e._$Co??=[])[n]=t:e._$Cl=t),t!==void 0&&(a=_e(o,t._$AS(o,a.values),t,n)),a}var xt=class{constructor(a,e){this._$AV=[],this._$AN=void 0,this._$AD=a,this._$AM=e}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(a){let{el:{content:e},parts:n}=this._$AD,t=(a?.creationScope??me).importNode(e,!0);he.currentNode=t;let r=he.nextNode(),i=0,l=0,u=n[0];for(;u!==void 0;){if(i===u.index){let h;u.type===2?h=new We(r,r.nextSibling,this,a):u.type===1?h=new u.ctor(r,u.name,u.strings,this,a):u.type===6&&(h=new yt(r,this,a)),this._$AV.push(h),u=n[++l]}i!==u?.index&&(r=he.nextNode(),i++)}return he.currentNode=me,t}p(a){let e=0;for(let n of this._$AV)n!==void 0&&(n.strings!==void 0?(n._$AI(a,n,e),e+=n.strings.length-2):n._$AI(a[e])),e++}},We=class o{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(a,e,n,t){this.type=2,this._$AH=p,this._$AN=void 0,this._$AA=a,this._$AB=e,this._$AM=n,this.options=t,this._$Cv=t?.isConnected??!0}get parentNode(){let a=this._$AA.parentNode,e=this._$AM;return e!==void 0&&a?.nodeType===11&&(a=e.parentNode),a}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(a,e=this){a=_e(this,a,e),Pe(a)?a===p||a==null||a===""?(this._$AH!==p&&this._$AR(),this._$AH=p):a!==this._$AH&&a!==ae&&this._(a):a._$litType$!==void 0?this.$(a):a.nodeType!==void 0?this.T(a):Kn(a)?this.k(a):this._(a)}O(a){return this._$AA.parentNode.insertBefore(a,this._$AB)}T(a){this._$AH!==a&&(this._$AR(),this._$AH=this.O(a))}_(a){this._$AH!==p&&Pe(this._$AH)?this._$AA.nextSibling.data=a:this.T(me.createTextNode(a)),this._$AH=a}$(a){let{values:e,_$litType$:n}=a,t=typeof n=="number"?this._$AC(a):(n.el===void 0&&(n.el=He.createElement(sn(n.h,n.h[0]),this.options)),n);if(this._$AH?._$AD===t)this._$AH.p(e);else{let r=new xt(t,this),i=r.u(this.options);r.p(e),this.T(i),this._$AH=r}}_$AC(a){let e=Zt.get(a.strings);return e===void 0&&Zt.set(a.strings,e=new He(a)),e}k(a){At(this._$AH)||(this._$AH=[],this._$AR());let e=this._$AH,n,t=0;for(let r of a)t===e.length?e.push(n=new o(this.O(Te()),this.O(Te()),this,this.options)):n=e[t],n._$AI(r),t++;t<e.length&&(this._$AR(n&&n._$AB.nextSibling,t),e.length=t)}_$AR(a=this._$AA.nextSibling,e){for(this._$AP?.(!1,!0,e);a!==this._$AB;){let n=Kt(a).nextSibling;Kt(a).remove(),a=n}}setConnected(a){this._$AM===void 0&&(this._$Cv=a,this._$AP?.(a))}},$e=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(a,e,n,t,r){this.type=1,this._$AH=p,this._$AN=void 0,this.element=a,this.name=e,this._$AM=t,this.options=r,n.length>2||n[0]!==""||n[1]!==""?(this._$AH=Array(n.length-1).fill(new String),this.strings=n):this._$AH=p}_$AI(a,e=this,n,t){let r=this.strings,i=!1;if(r===void 0)a=_e(this,a,e,0),i=!Pe(a)||a!==this._$AH&&a!==ae,i&&(this._$AH=a);else{let l=a,u,h;for(a=r[0],u=0;u<r.length-1;u++)h=_e(this,l[n+u],e,u),h===ae&&(h=this._$AH[u]),i||=!Pe(h)||h!==this._$AH[u],h===p?a=p:a!==p&&(a+=(h??"")+r[u+1]),this._$AH[u]=h}i&&!t&&this.j(a)}j(a){a===p?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,a??"")}},_t=class extends $e{constructor(){super(...arguments),this.type=3}j(a){this.element[this.name]=a===p?void 0:a}},$t=class extends $e{constructor(){super(...arguments),this.type=4}j(a){this.element.toggleAttribute(this.name,!!a&&a!==p)}},kt=class extends $e{constructor(a,e,n,t,r){super(a,e,n,t,r),this.type=5}_$AI(a,e=this){if((a=_e(this,a,e,0)??p)===ae)return;let n=this._$AH,t=a===p&&n!==p||a.capture!==n.capture||a.once!==n.once||a.passive!==n.passive,r=a!==p&&(n===p||t);t&&this.element.removeEventListener(this.name,this,n),r&&this.element.addEventListener(this.name,this,a),this._$AH=a}handleEvent(a){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,a):this._$AH.handleEvent(a)}},yt=class{constructor(a,e,n){this.element=a,this.type=6,this._$AN=void 0,this._$AM=e,this.options=n}get _$AU(){return this._$AM._$AU}_$AI(a){_e(this,a)}};var Jn=jt.litHtmlPolyfillSupport;Jn?.(He,We),(jt.litHtmlVersions??=[]).push("3.3.3");var an=(o,a,e)=>{let n=e?.renderBefore??a,t=n._$litPart$;if(t===void 0){let r=e?.renderBefore??null;n._$litPart$=t=new We(a.insertBefore(Te(),r),r,void 0,e??{})}return t._$AI(o),t};var Ct=globalThis,te=class extends se{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let a=super.createRenderRoot();return this.renderOptions.renderBefore??=a.firstChild,a}update(a){let e=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(a),this._$Do=an(e,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return ae}};te._$litElement$=!0,te.finalized=!0,Ct.litElementHydrateSupport?.({LitElement:te});var Yn=Ct.litElementPolyfillSupport;Yn?.({LitElement:te});(Ct.litElementVersions??=[]).push("4.2.2");var rn={ATTRIBUTE:1,CHILD:2,PROPERTY:3,BOOLEAN_ATTRIBUTE:4,EVENT:5,ELEMENT:6},on=o=>(...a)=>({_$litDirective$:o,values:a}),st=class{constructor(a){}get _$AU(){return this._$AM._$AU}_$AT(a,e,n){this._$Ct=a,this._$AM=e,this._$Ci=n}_$AS(a,e){return this.update(a,e)}update(a,e){return this.render(...e)}};var De=class extends st{constructor(a){if(super(a),this.it=p,a.type!==rn.CHILD)throw Error(this.constructor.directiveName+"() can only be used in child bindings")}render(a){if(a===p||a==null)return this._t=void 0,this.it=a;if(a===ae)return a;if(typeof a!="string")throw Error(this.constructor.directiveName+"() called with a non-string value");if(a===this.it)return this._t;this.it=a;let e=[a];return e.raw=e,this._t={_$litType$:this.constructor.resultType,strings:e,values:[]}}};De.directiveName="unsafeHTML",De.resultType=1;var ln=on(De);var un=`/* CHARTE COMMUNE HESTIA \u2014 jetons et pi\xE8ces partag\xE9s par toutes les cartes Hestia.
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
  /* Couleurs de sens, palette \xAB Cr\xE9puscule \xBB (OKLCH ; choisie par Frank le 27 d\xE9cembre, elle remplace \xAB Aube \xBB). Un th\xE8me peut les remplacer. */
  --nw-rain: var(--hestia-rain-color, oklch(.8 .08 205));
  --nw-wind: var(--hestia-wind-color, oklch(.78 .085 290));
  --nw-heat: var(--hestia-heat-color, oklch(.8 .11 50));
  --nw-cold: var(--hestia-cold-color, oklch(.8 .085 248));
  --nw-calm: var(--hestia-calm-color, oklch(.84 .095 165));
  --nw-pressure: var(--hestia-pressure-color, oklch(.77 .085 325));
  /* La vigilance de M\xE9t\xE9o-France, et rien d'autre : ces trois teintes ne suivent ni la palette ni les couleurs tamis\xE9es. */
  --nw-level1: var(--hestia-level1-color, oklch(.88 .1 96));
  --nw-level2: var(--hestia-level2-color, oklch(.81 .105 64));
  --nw-level3: var(--hestia-level3-color, oklch(.74 .115 18));
  /* Couleurs d'\xE9tat, communes \xE0 toutes les cartes : elles disent s'il y a quelque chose \xE0 FAIRE, pas o\xF9 tombe une mesure.
     Bleu tout va bien \xB7 vert b\xE9n\xE9fice \xE0 saisir ou en cours \xB7 orange geste utile maintenant \xB7 rouge urgent \xB7
     ambre mesure hors de votre plage, sans geste demand\xE9 \xB7 dor\xE9 \xE7a chauffe, rien \xE0 faire \xB7 gris (texte secondaire) \xE0 v\xE9rifier.
     La vigilance m\xE9t\xE9o garde sa propre \xE9chelle jaune / orange / rouge (--nw-level1 \xE0 3). */
  --nw-ok: var(--hestia-ok-color, var(--nw-cold));
  --nw-benefit: var(--hestia-benefit-color, var(--nw-calm));
  --nw-act: var(--hestia-act-color, oklch(.8 .12 52));
  --nw-alert: var(--hestia-alert-color, oklch(.71 .15 14));
  --nw-watch: var(--hestia-watch-color, oklch(.89 .1 92));
  --nw-fire: var(--hestia-fire-color, oklch(.86 .1 82));
  /* Le rond fonc\xE9 des anneaux, des horloges et des roues, le m\xEAme en clair et en sombre, et son texte. */
  --nw-dial: oklch(.21 .03 272);
  --nw-dial-fg: #fff;
  /* Part de couleur dans un texte color\xE9 : 34 % reste lisible (contraste 4,5:1). Part de couleur dans le fond d'une pastille. */
  --nw-ink: 34%;
  --nw-chip-tint: 24%;
  --nw-ease: cubic-bezier(.2, .8, .2, 1);
  --nw-expand: .45s;
}
/* Le th\xE8me sombre : plus de couleur dans les fonds et les textes teint\xE9s, la palette inchang\xE9e. Sur un fond sombre, le bleu
   et le vert pastel se fondaient en gris (Frank, 16 novembre : \xAB les couleurs bleu et vert en mode sombre ne se
   distinguaient pas assez \xBB ; 2 % d'\xE9cart mesur\xE9 entre les deux pastilles). */
:host([theme="dark"]) { --nw-ink: 62%; --nw-chip-tint: 48%; }
/* Couleurs tamis\xE9es (Frank, 27 d\xE9cembre) : une option de l'affichage de chaque carte, les couleurs normales par d\xE9faut. La carte pose
   couleurs="tamisees" sur son \xE9l\xE9ment. Les m\xEAmes sens avec deux tiers de la couleur ; le rouge en garde plus, pour qu'une urgence se voie.
   La vigilance (--nw-level1 \xE0 3) ne change pas. */
:host([couleurs="tamisees"]) {
  --nw-rain: var(--hestia-rain-color, oklch(.71 .05 205)); --nw-wind: var(--hestia-wind-color, oklch(.7 .055 290)); --nw-heat: var(--hestia-heat-color, oklch(.71 .07 50));
  --nw-cold: var(--hestia-cold-color, oklch(.71 .056 250)); --nw-calm: var(--hestia-calm-color, oklch(.74 .062 166)); --nw-pressure: var(--hestia-pressure-color, oklch(.69 .055 325));
  --nw-act: var(--hestia-act-color, oklch(.72 .085 52)); --nw-alert: var(--hestia-alert-color, oklch(.66 .115 16)); --nw-watch: var(--hestia-watch-color, oklch(.79 .065 92));
  --nw-fire: var(--hestia-fire-color, oklch(.76 .066 82)); --nw-dial: oklch(.225 .018 272); --nw-dial-fg: oklch(.93 .008 270);
}
:host([couleurs="tamisees"][theme="light"]) {
  --nw-rain: var(--hestia-rain-color, oklch(.78 .058 205)); --nw-wind: var(--hestia-wind-color, oklch(.77 .06 290)); --nw-heat: var(--hestia-heat-color, oklch(.79 .08 50));
  --nw-cold: var(--hestia-cold-color, oklch(.78 .064 250)); --nw-calm: var(--hestia-calm-color, oklch(.8 .07 166)); --nw-pressure: var(--hestia-pressure-color, oklch(.76 .06 325));
  --nw-act: var(--hestia-act-color, oklch(.79 .092 54)); --nw-alert: var(--hestia-alert-color, oklch(.72 .115 16)); --nw-watch: var(--hestia-watch-color, oklch(.86 .075 92));
  --nw-fire: var(--hestia-fire-color, oklch(.84 .078 82)); --nw-dial: oklch(.33 .035 270);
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
  white-space:nowrap; border:1px solid transparent; background:color-mix(in oklab, var(--c) var(--nw-chip-tint), transparent); color:color-mix(in oklab, var(--c) var(--nw-ink), var(--nw-fg)); }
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

/* ---------- Le haut de carte en couleur et son anneau (27 d\xE9cembre) : l'information principale de la carte. ----------
   <div class="nw-band crest" data-c="\u2026"> : la couleur du conseil part du coin haut droit et se fond dans un bleu nuit ou un prune.
   data-c : calm rien \xE0 faire \xB7 benefit b\xE9n\xE9fice \xB7 action geste \xB7 urgent \xB7 fire \xE7a chauffe, rien \xE0 faire \xB7 neutral \xE0 v\xE9rifier.
   Dedans, .nw-band-row, .nw-band-text (.nw-band-kicker, .nw-band-title, \xAB long \xBB pour une phrase, .nw-band-line, .nw-band-note)
   et l'anneau .cadran, avec la mesure en cause, ou plein avec une coche quand tout va bien. \xAB fondu \xBB : le bas se fond dans la carte.
   La carte doit poser theme="light" ou "dark" sur son \xE9l\xE9ment : sans lui, ce sont les valeurs du th\xE8me sombre. */
[data-c] { --glow:oklch(.45 .015 270); --deep:oklch(.3 .015 272); --vif:oklch(.75 .015 270); }
[data-c="calm"] { --glow:oklch(.49 .09 256); --deep:oklch(.3 .045 272); --vif:var(--nw-ok); }
[data-c="benefit"] { --glow:oklch(.49 .085 164); --deep:oklch(.3 .042 235); --vif:var(--nw-benefit); }
[data-c="action"] { --glow:oklch(.56 .1 42); --deep:oklch(.32 .055 318); --vif:var(--nw-act); }
[data-c="urgent"] { --glow:oklch(.5 .13 12); --deep:oklch(.3 .058 325); --vif:var(--nw-alert); }
[data-c="fire"] { --glow:oklch(.55 .095 74); --deep:oklch(.3 .045 290); --vif:var(--nw-fire); }
:host([theme="light"]) [data-c] { --glow:oklch(.89 .01 270); --deep:oklch(.95 .006 270); }
:host([theme="light"]) [data-c="calm"] { --glow:oklch(.87 .055 250); --deep:oklch(.95 .02 272); }
:host([theme="light"]) [data-c="benefit"] { --glow:oklch(.89 .06 172); --deep:oklch(.95 .02 262); }
:host([theme="light"]) [data-c="action"] { --glow:oklch(.88 .075 52); --deep:oklch(.95 .025 330); }
:host([theme="light"]) [data-c="urgent"] { --glow:oklch(.85 .085 12); --deep:oklch(.945 .028 330); }
:host([theme="light"]) [data-c="fire"] { --glow:oklch(.9 .085 84); --deep:oklch(.95 .022 310); }
:host([couleurs="tamisees"]) [data-c] { --glow:oklch(.36 .01 270); --deep:oklch(.265 .012 272); --vif:oklch(.66 .012 270); }
:host([couleurs="tamisees"]) [data-c="calm"] { --glow:oklch(.38 .058 256); --deep:oklch(.265 .028 272); --vif:var(--nw-ok); }
:host([couleurs="tamisees"]) [data-c="benefit"] { --glow:oklch(.385 .064 162); --deep:oklch(.265 .026 235); --vif:var(--nw-benefit); }
:host([couleurs="tamisees"]) [data-c="action"] { --glow:oklch(.43 .066 44); --deep:oklch(.275 .034 318); --vif:var(--nw-act); }
:host([couleurs="tamisees"]) [data-c="urgent"] { --glow:oklch(.42 .1 14); --deep:oklch(.275 .045 330); --vif:var(--nw-alert); }
:host([couleurs="tamisees"]) [data-c="fire"] { --glow:oklch(.42 .06 76); --deep:oklch(.265 .028 290); --vif:var(--nw-fire); }
:host([couleurs="tamisees"][theme="light"]) [data-c] { --glow:oklch(.915 .006 270); --deep:oklch(.955 .004 270); }
:host([couleurs="tamisees"][theme="light"]) [data-c="calm"] { --glow:oklch(.9 .032 252); --deep:oklch(.955 .011 272); }
:host([couleurs="tamisees"][theme="light"]) [data-c="benefit"] { --glow:oklch(.91 .035 170); --deep:oklch(.955 .011 262); }
:host([couleurs="tamisees"][theme="light"]) [data-c="action"] { --glow:oklch(.9 .045 54); --deep:oklch(.955 .013 330); }
:host([couleurs="tamisees"][theme="light"]) [data-c="urgent"] { --glow:oklch(.88 .06 14); --deep:oklch(.95 .018 335); }
:host([couleurs="tamisees"][theme="light"]) [data-c="fire"] { --glow:oklch(.915 .048 84); --deep:oklch(.955 .012 310); }
.crest { --nw-fg:#fff; --nw-fg2:rgba(255,255,255,.85); position:relative; isolation:isolate; padding:16px 20px 18px; color:var(--nw-fg); }
:host([theme="light"]) .crest { --nw-fg:oklch(.24 .035 265); --nw-fg2:oklch(.36 .035 265); }
:host([couleurs="tamisees"]) .crest { --nw-fg:oklch(.93 .008 270); --nw-fg2:oklch(.85 .01 270); }
:host([couleurs="tamisees"][theme="light"]) .crest { --nw-fg:oklch(.33 .03 265); --nw-fg2:oklch(.43 .03 265); }
.crest::before { content:''; position:absolute; z-index:-1; inset:0; border-radius:inherit; background:radial-gradient(135% 130% at 100% 0 in oklab, var(--glow), var(--deep) 66%); }
.crest.fondu::before { -webkit-mask-image:linear-gradient(#000 50%, transparent 99%); mask-image:linear-gradient(#000 50%, transparent 99%); }
.crest .nw-band-row { align-items:center; gap:12px; }
.crest .nw-band-kicker { color:var(--nw-fg); opacity:.82; } .crest .nw-band-kicker i { color:inherit; }
.crest .nw-band-title { font-size:min(43px, 11.2cqi); font-weight:750; line-height:1.04; letter-spacing:-.035em; color:var(--nw-fg); overflow-wrap:break-word; }
.crest .nw-band-title.long { font-size:min(34px, 9cqi); line-height:1.08; }
.crest .nw-band-line { margin-top:9px !important; font-size:15px; line-height:1.4; color:var(--nw-fg); }
.crest .nw-band-note { font-size:13px; color:var(--nw-fg); opacity:.82; }
/* L'anneau, sur son rond fonc\xE9 : un <svg viewBox="0 0 120 120"> (.tour plein ; ou .fond et .arc ; ou .part et .fait en tron\xE7ons), puis <span> :
   le nombre dans <b>, son unit\xE9 ou un mot dans <small>, ou une coche (.coche au trait, .icon). Il ne bat que pour un geste ou une urgence. */
.cadran { --rond:var(--nw-dial); --nw-fg:var(--nw-dial-fg); display:grid; place-items:center; flex:none; order:2; position:relative; width:132px; height:132px; margin-right:-6px; border-radius:50%; background:var(--rond); color:var(--nw-dial-fg); }
.cadran > svg { grid-area:1/1; display:block; width:116px; height:116px; } .cadran > svg path { fill:none; stroke:var(--t, #fff); stroke-width:13; }
.cadran .part { opacity:.3; } .cadran .fait { stroke-linecap:round; } .cadran .bout { fill:var(--rond); }
.cadran .fond { fill:none; stroke:color-mix(in srgb, var(--vif) 26%, transparent); stroke-width:13; } .cadran .arc { fill:none; stroke:var(--vif); stroke-width:13; }
.cadran .tour { fill:none; stroke:var(--vif); stroke-width:13; animation:cadran 1.8s ease-in-out infinite; } @keyframes cadran { 50% { opacity:.68; } }
:is([data-c="calm"], [data-c="neutral"], [data-c="fire"]) .tour { animation:none; }
.cadran > span { grid-area:1/1; display:grid; justify-items:center; } .cadran > span b { font-size:25px; line-height:1; font-weight:750; letter-spacing:-.03em; font-variant-numeric:tabular-nums; }
.cadran > span small { margin-top:3px; font-size:12px; line-height:1.3; } .cadran > span .icon { width:52px; height:52px; }
.cadran .coche { width:44px; height:44px; fill:none; stroke:var(--nw-dial-fg); stroke-width:2.4; stroke-linecap:round; stroke-linejoin:round; }
@container (max-width:330px) { .cadran { zoom:.76; } .crest .nw-band-title { font-size:32px; } .crest .nw-band-title.long { font-size:26px; } .crest .nw-band-line { font-size:14px; } }
@media (prefers-reduced-motion:reduce) { .cadran .tour { animation:none; } }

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
.nw-trend[data-tone="worse"] { color:color-mix(in oklab, var(--nw-act) 80%, var(--nw-fg)); }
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
`;var cn=`/* Hestia \xC9nergie : seulement ses exceptions. Toute la structure (carte, bandeau, panneaux, sections, \xE9tiquettes) vient de
   hestia-charte.css. Ici, d'apr\xE8s la maquette des cartes 2 (docs/maquette-cartes-2.html, valid\xE9e le 8 nov. 2026), a\xE9r\xE9e
   le 17 nov. comme les cartes Hestia Weather (maquette des cartes 4) : le chiffre en grand, les mots en petit, de l'espace.
   Couleurs de sens propres \xE0 l'\xE9nergie, prises dans la palette Cr\xE9puscule (27 d\xE9c. 2026, avant : Aube) : jamais d'autres. */
:host { --nw-peak:var(--nw-alert); --nw-sun:var(--nw-watch); --nw-grid:var(--nw-wind); --nw-home:var(--nw-heat); --nw-water:var(--nw-rain); --nw-battery:var(--nw-calm); display:block; }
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
:host { --nw-prod:color-mix(in oklab, var(--nw-watch) 45%, var(--nw-act)); }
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
.dial text { fill:var(--nw-fg2); font-size:12px; font-weight:600; }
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

/* \u2500\u2500 1.2.0: the cards by family (maquette \xAB \xC9diteur des cartes \xC9nergie \xBB, 27 Dec. 2026) \u2500\u2500 */
:host([notitles]) ha-card:not(.sheet) .nw-panel-head h3 { display:none; }
.flow2.still .fline i, .flow2.still .fvline i { display:none; }
.go.dim { opacity:.5; }
@container (min-width:680px) { .periods.one { grid-template-columns:1fr; } }
.sec.solo { border-top:0; padding:0; display:flex; flex-direction:column; gap:12px; }
.sec.solo .nw-fold-head { cursor:default; pointer-events:none; }
.sec.solo .nw-fold-head .nw-chevron { display:none; }
ha-card.mini { flex-direction:row; align-items:center; gap:10px; padding:10px 14px; min-height:0; }
ha-card.mini .ico { flex:none; width:28px; height:28px; border-radius:9px; }
ha-card.mini .mw { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
ha-card.mini .mv { margin-left:auto; display:flex; gap:10px; align-items:baseline; white-space:nowrap; font-variant-numeric:tabular-nums; }
ha-card.mini .mv b { font-weight:600; font-size:var(--nw-fs-small); color:var(--nw-fg2); }
ha-card.mini .mv b.first { font-size:var(--nw-fs-case); color:var(--nw-fg); }

/* ---------- Le haut de carte (palette \xAB Cr\xE9puscule \xBB, 27 d\xE9c. 2026 ; refait le 28 d\xE9c. d'apr\xE8s la maquette \xAB Un seul cercle, trois
   fonds \xBB, fond A) : le nom \xE0 gauche, l'heure ou la puissance \xE0 droite. Un seul cercle, sans rond fonc\xE9 : l'horloge quand la carte en a une, le
   conseil \xE0 c\xF4t\xE9 ; sinon l'anneau, contre le conseil. La couleur vient de ce cercle et s'\xE9teint dans le fond de la carte. */
ha-card > .crest { --nw-dial-fg:var(--nw-fg); --tone:var(--vif); --gold:var(--nw-sun); margin:-18px -20px -2px; border-radius:21px 21px 0 0; }
ha-card.tile.nu > .crest, ha-card.part > .crest:only-child { margin:-18px -20px -20px; border-radius:21px; }
ha-card.part > .crest + .sec { margin-top:-4px; }
.crest .cr-top { display:flex; align-items:baseline; gap:10px; min-width:0; margin-bottom:10px; }
.crest .cr-top .nw-title { min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; color:var(--nw-fg); }
.crest .cr-r { margin-left:auto; white-space:nowrap; font-size:var(--nw-fs-small); color:var(--nw-fg2); font-variant-numeric:tabular-nums; }
.crest .d-close { margin-left:8px; color:var(--nw-fg); }
ha-card > .crest::before { background:radial-gradient(circle 400px at 70px 60% in oklab, color-mix(in oklab, var(--glow) 92%, transparent), transparent); }
ha-card > .crest.fondu::before { -webkit-mask-image:linear-gradient(#000 45%, transparent 98%); mask-image:linear-gradient(#000 45%, transparent 98%); }
ha-card > .crest.timed::before { background:radial-gradient(circle 640px at 170px 175px in oklab, color-mix(in oklab, var(--glow) 92%, transparent), color-mix(in oklab, var(--glow) 40%, transparent) 45%, transparent);
  -webkit-mask-image:linear-gradient(#000 58%, transparent 98%); mask-image:linear-gradient(#000 58%, transparent 98%); }
.crest .nw-band-row { gap:18px; }
.crest .nw-band-row .nw-band-title { font-size:min(38px, 8.6cqi); } .crest .nw-band-row .nw-band-title.long { font-size:min(30px, 7cqi); }
.crest .cadran { --rond:none; order:0; width:112px; height:112px; margin:0; color:var(--nw-fg); }
.crest .cadran > svg { width:104px; height:104px; } .crest .cadran > svg :is(.fond, .arc, .tour) { stroke-width:9; }
.crest .cadran > svg :is(.arc, .tour) { stroke:var(--tone); } .crest .cadran .coche { stroke:currentColor; }
ha-card.tile.nu .cadran { zoom:.84; }
.gauge { margin-top:14px; max-width:420px; } .gauge p { margin:0 0 7px; font-size:15px; } .gauge p b { font-weight:750; }
.gauge div { display:flex; gap:3px; height:9px; border-radius:5px; overflow:hidden; background:color-mix(in srgb, var(--nw-fg) 16%, transparent); } .gauge i { display:block; height:100%; min-width:0; }
/* L'horloge dans le haut de carte : au t\xE9l\xE9phone le conseil, l'horloge, la journ\xE9e ; en large, c\xF4te \xE0 c\xF4te. */
.crest.timed { padding-bottom:22px; }
.crest .clock { display:grid; grid-template-columns:minmax(0, 1fr); justify-items:center; gap:16px; }
.crest .clock > .nw-band-text { width:100%; }
.crest .cstat { background:color-mix(in oklab, var(--nw-fg) 6%, transparent); } :host([theme="light"]) .crest .cstat { background:color-mix(in oklab, var(--nw-fg) 4%, transparent); }
@container (min-width:680px) {
 .crest .clock { grid-template-columns:300px minmax(0, 1fr); gap:18px 32px; justify-items:stretch; }
 .crest .clock > * { grid-column:2; } .crest .clock > .dial { grid-column:1; grid-row:1 / 3; align-self:start; }
 .crest .clock > .nw-band-text { grid-row:1; align-self:end; } .crest .clock > .ct { grid-row:2; align-self:start; }
 .crest .clock:not(:has(> .ct > *)) > .nw-band-text { grid-row:1 / 3; align-self:center; }
}
@container (min-width:1150px) {
 .crest .clock:has(> .ct > *) { grid-template-columns:300px minmax(300px, 5fr) minmax(0, 8fr); column-gap:40px; }
 .crest .clock:has(> .ct > *) > * { grid-row:1; align-self:center; } .crest .clock > .ct { grid-column:3; }
}
/* En th\xE8me clair, les traits pastel sont fonc\xE9s et plus vifs, pour se lire sur le fond clair sans rond fonc\xE9 derri\xE8re. */
:host([theme="light"]) .crest > * { --tone:color-mix(in oklab, var(--vif) 68%, var(--vive, #55606e)); --gold:color-mix(in oklab, var(--nw-sun) 72%, #b98500); }
[data-c="calm"] { --vive:#1f6fc8; } [data-c="benefit"] { --vive:#00865c; } [data-c="action"] { --vive:#d65400; } [data-c="urgent"] { --vive:#c8002f; } [data-c="fire"] { --vive:#b47600; }
:host([theme="light"]) .dial { --vive-home:color-mix(in oklab, var(--nw-heat) 66%, #dc5600); --vive-cold:color-mix(in oklab, var(--nw-cold) 66%, #1f74d0); --vive-sun:color-mix(in oklab, var(--nw-watch) 66%, #b98500); }
:host([theme="light"]) .dial .bars { --nw-home:var(--vive-home); --nw-cold:var(--vive-cold); --nw-sun:var(--vive-sun); }
:host([theme="light"][couleurs="tamisees"]) .crest > * { --tone:color-mix(in oklab, var(--vif) 82%, var(--vive, #55606e)); --gold:color-mix(in oklab, var(--nw-sun) 84%, #b98500); }
`;var Ve=["soleil","chauffage","veille","eau","gaz","appareils","pointe","contrat","chauffe_eau","etiquette","batterie_virtuelle"],ge={large:["complete","horloge"],piece:["maintenant","aujourdhui","mois","conseils",...Ve],small:["tuile","mini"]},qt=Object.values(ge).flat(),pn=(o="complete")=>Object.keys(ge).find(a=>ge[a].includes(o))??"large",Lt={complete:["mdi:page-layout-body","Compl\xE8te","en ce moment, aujourd\u2019hui, ce mois-ci, puis le d\xE9tail"],horloge:["mdi:clock-outline","Horloge","l\u2019horloge 24 h et ce qui se passe maintenant"],maintenant:["mdi:home-lightning-bolt-outline","En ce moment","le soleil, la maison et le r\xE9seau, et ce que \xE7a co\xFBte"],aujourdhui:["mdi:calendar-today","Aujourd\u2019hui","le soleil et l\u2019\xE9lectricit\xE9 depuis minuit"],mois:["mdi:calendar-month-outline","Ce mois-ci","les euros du mois et la fin du mois pr\xE9vue"],conseils:["mdi:piggy-bank-outline","Conseils","ce qui ferait \xE9conomiser, en euros"],soleil:["mdi:solar-power-variant","Soleil","ce que les panneaux ont produit aujourd\u2019hui"],chauffage:["mdi:fire","Chauffage","avec Hestia Chauffage : ce qu\u2019a co\xFBt\xE9 le chauffage ce mois-ci"],veille:["mdi:weather-night","Veille","ce qui tourne la nuit, les 30 derni\xE8res nuits"],eau:["mdi:water","Eau","les litres et les euros du mois"],gaz:["mdi:fire","Gaz","les m\xB3 ou kWh et les euros du mois"],appareils:["mdi:power-plug","Appareils","ce que chaque appareil a consomm\xE9 aujourd\u2019hui"],pointe:["mdi:transmission-tower","Pointe","la plus forte puissance prise aujourd\u2019hui"],contrat:["mdi:file-document-outline","Contrat","vos heures creuses et vos prix"],chauffe_eau:["mdi:water-boiler","Chauffe-eau","son plan de chauffe et sa r\xE9serve d\u2019eau chaude"],etiquette:["mdi:home-lightning-bolt-outline","\xC9tiquette","la maison sur l\u2019\xE9chelle du DPE"],batterie_virtuelle:["mdi:battery-heart-variant","Batterie virtuelle","le surplus gard\xE9 par votre fournisseur"],tuile:["mdi:dock-window","Tuile","une phrase, un chiffre"],mini:["mdi:minus","Mini","une ligne : la puissance et le prix du moment"]},ie={horloge:[["phrase","La phrase du moment"],["tempo","La couleur Tempo"],["tuiles","Les tuiles d\u2019aujourd\u2019hui"],["legende","La l\xE9gende"]],maintenant:[["flux","Les flux : soleil, maison, r\xE9seau"],["phrase","La phrase du moment"],["eau","L\u2019eau du jour sous la maison"],["batterie","La batterie, s\u2019il y en a une"]],aujourdhui:[["comparer","Face \xE0 hier \xE0 la m\xEAme heure"],["tuiles","Une tuile par \xE9nergie : soleil, \xE9lectricit\xE9, gaz, eau"],["heures","Heure par heure"]],mois:[["fin","La fin du mois pr\xE9vue"],["an_dernier","Le m\xEAme mois l\u2019an dernier"]],conseils:[["note","La note de A \xE0 E"],["tuiles","Les tuiles"],["appareils","Appareil par appareil"],["pour_a","Pour passer en A"],["autres","Les autres conseils"]],soleil:[["heures","Heure par heure"],["destination","O\xF9 est parti le soleil"],["groupes","Chaque groupe de panneaux"]],chauffage:[["jours","Aujourd\u2019hui et hier"],["qui","Qui chauffe"],["poele","Le po\xEAle fait gagner"]],veille:[["nuit","Ce qui tourne la nuit"],["nuits","Nuit apr\xE8s nuit"]],eau:[["jours","Jour par jour"]],gaz:[["jours","Jour par jour"],["facture","La facture du mois"]],appareils:[["appareils","Appareil par appareil"]],pointe:[["heures","Heure par heure"]],contrat:[["prix","Vos prix"],["rentable","Les heures creuses rapportent-elles ?"],["journee","Votre journ\xE9e"],["machines","Quand tournent vos machines"],["soleil_mois","Du soleil en trop, mois par mois"]],chauffe_eau:[["aujourdhui","Aujourd\u2019hui"],["prochaines","Les prochaines chauffes"],["cout","Ce qu\u2019il a co\xFBt\xE9"],["reglages","R\xE9glages"],["plan","Ce qui s\u2019est pass\xE9, ce qui est pr\xE9vu"]],etiquette:[["echelle","L\u2019\xE9chelle du DPE"],["maison","Toute la maison"]],batterie_virtuelle:[["reservoir","Le r\xE9servoir"],["aujourdhui","Aujourd\u2019hui"],["mois","Mois par mois"],["annee","L\u2019ann\xE9e"]]},Be=ie.maintenant,ke=[["prix","Le kWh maintenant"],["jauge","Vos achats en heures creuses"],["option","Base ou heures creuses"],["puissance","La puissance souscrite"]],Ue=["soleil","chauffage","veille","eau","gaz","appareils","pointe","chauffe_eau","batterie_virtuelle","contrat"],dn=[...Ue,"etiquette"].map(o=>[o,Lt[o][1]]),at=[["puissance","La puissance du moment"],["prix","Le prix de l\u2019heure"],["soleil","Le soleil du moment"],["jour","Les euros du jour"],["periode","Heures pleines ou creuses"]],rt=["puissance","prix"];function Oe(o,a){let e=a.map(([n])=>n);return o?o.filter(n=>e.includes(n)):e}var Zn=[["large","Grande"],["piece","\xC0 la carte"],["small","Petite"]],es={large:"Une grande carte montre beaucoup \xE0 la fois. La compl\xE8te ouvre chaque rubrique en d\xE9tail.",piece:"Une partie de la carte compl\xE8te, seule : cochez ce qu\u2019elle montre, dans l\u2019ordre voulu.",small:"Une petite carte tient sur une ligne ou dans une tuile, pour un tableau charg\xE9."},fn=o=>o.map(([a,e])=>({value:a,label:e})),J=o=>({select:{mode:"dropdown",options:fn(o)}}),Ne=o=>({select:{multiple:!0,reorder:!0,mode:"list",options:fn(o)}}),W={boolean:{}},F=(o,a,e,n=!1)=>({type:"expandable",name:"",title:o,icon:a,flatten:!0,expanded:n,schema:e}),hn=[["rien","Rien"],["complete","Ouvrir la carte compl\xE8te"],["onglet","Ouvrir l\u2019onglet \xC9nergie"],["page","Ouvrir une page"]],mn=[["jour","Hier"],["semaine","La semaine"],["mois","Le mois"]],St={tap_action:"rien",hold_action:"rien",page:"",titres:!0,couleurs:"normales",bandeau:!0,tete:"horloge",date:!0,hier:!0,section_maintenant:!0,maintenant:Be.map(([o])=>o),unite:"auto",bulles:!0,section_aujourdhui:!0,section_mois:!0,chiffre:"euros",comparer:!0,section_usage:!0,usage:ke.map(([o])=>o),section_economiser:!0,periode:"jour",note:!0,pour_a:!0,rubriques:Ue,grises:!1,appareils:"top",cout:"semaine",marche_forcee:!0,valeur:"puissance",phrase:"conseil",pastille:!0,valeurs:rt,mots:!0},ts={name:"Titre facultatif",tap_action:"Un appui",hold_action:"Un appui long",page:"La page \xE0 ouvrir",couleurs:"Couleurs",bandeau:"Le conseil en grand en haut",contenu:"Ce que montre la carte",titres:"Le titre de chaque partie",tete:"En haut",date:"L\u2019heure et la date",hier:"Hier en p\xE2le sur l\u2019horloge",section_maintenant:"Montrer \xAB En ce moment \xBB",maintenant:"Ce qu\u2019elle montre",unite:"L\u2019unit\xE9",bulles:"Les bulles qui coulent",section_aujourdhui:"Montrer \xAB Aujourd\u2019hui \xBB",section_mois:"Montrer \xAB Ce mois-ci \xBB",chiffre:"Le chiffre en grand",comparer:"Face \xE0 hier et \xE0 l\u2019an dernier",section_usage:"Montrer \xAB Votre contrat, bien utilis\xE9 \xBB",usage:"Ce qu\u2019elle montre",section_economiser:"Montrer \xAB Pour \xE9conomiser \xBB",periode:"La p\xE9riode au d\xE9part",note:"La note de A \xE0 E",pour_a:"Pour passer en A",rubriques:"Les rubriques, dans l\u2019ordre",grises:"Les rubriques sans donn\xE9es, en gris",appareils:"Les appareils",cout:"Le co\xFBt au d\xE9part",marche_forcee:"Le bouton \xAB Marche forc\xE9e \xBB",valeur:"Le chiffre",phrase:"La phrase",pastille:"La pastille du moment",valeurs:"Les valeurs, dans l\u2019ordre",mots:"Le nom et la pastille"},ns={name:"Vide : \xAB Maison \xBB.",tap_action:"Hors des boutons de la carte, qui gardent le leur.",page:"Par exemple /lovelace/energie.",contenu:"D\xE9cochez ce qui ne vous sert pas, glissez pour changer l\u2019ordre.",titres:"\xC9teint : les parties s\u2019encha\xEEnent sans titre.",couleurs:"Tamis\xE9es : le haut de la carte en couleurs plus douces, pour un \xE9cran toujours allum\xE9 ou le soir.",bandeau:"\xC9teint : la carte comme avant la 1.3.0, sans le conseil du moment en grand.",hier:"Les heures \xE0 venir montrent la m\xEAme heure hier.",unite:"Automatique : des W sous 1 kW, puis des kW.",comparer:"La m\xEAme heure hier, le m\xEAme mois l\u2019an dernier.",rubriques:"Une rubrique d\xE9coch\xE9e n\u2019appara\xEEt plus. L\u2019\xE9tiquette n\u2019y est que si vous la cochez.",grises:"Sinon, une rubrique sans donn\xE9es est cach\xE9e.",periode:"Le choix Hier, Semaine ou Mois reste sur la carte.",marche_forcee:"Il n\u2019appara\xEEt qu\u2019aux administrateurs.",phrase:"Ce qu\u2019il faut faire maintenant, ou le conseil qui rapporte le plus quand il n\u2019y a rien \xE0 faire."};function ss(o,a){let e=[{name:"tap_action",selector:J(hn)},{name:"hold_action",selector:J(hn)},...a.tap_action==="page"||a.hold_action==="page"?[{name:"page",selector:{text:{}}}]:[]],n=F("Fonctionnalit\xE9s","mdi:gesture-tap",e),t={type:"grid",name:"",schema:[{name:"name",selector:{text:{}}},{name:"couleurs",selector:J([["normales","Normales"],["tamisees","Tamis\xE9es"]])}]},r=(i=[])=>ie[o]?[F("Contenu","mdi:format-list-checks",[{name:"contenu",selector:Ne(ie[o])},...o==="horloge"||o==="mois"?[]:[{name:"titres",selector:W}],...i],!0)]:[];switch(o){case"complete":return[t,F("Haut de la carte","mdi:page-layout-header",[{name:"tete",selector:J([["horloge","L\u2019horloge 24 h"],["bandeau","Le bandeau du moment"],["rien","Rien"]])},{name:"bandeau",selector:W},{name:"date",selector:W},{name:"hier",selector:W}],!0),F("En ce moment","mdi:home-lightning-bolt-outline",[{name:"section_maintenant",selector:W},{name:"maintenant",selector:Ne(Be)},{name:"unite",selector:J([["auto","Automatique"],["w","Toujours en W"]])},{name:"bulles",selector:W}]),F("Aujourd\u2019hui et ce mois-ci","mdi:calendar-today",[{name:"section_aujourdhui",selector:W},{name:"section_mois",selector:W},{name:"chiffre",selector:J([["euros","Les euros"],["kwh","Les kWh"]])},{name:"comparer",selector:W}]),F("Votre contrat, bien utilis\xE9","mdi:file-document-outline",[{name:"section_usage",selector:W},{name:"usage",selector:Ne(ke)}]),F("Pour \xE9conomiser","mdi:piggy-bank-outline",[{name:"section_economiser",selector:W},{name:"periode",selector:J(mn)},{name:"note",selector:W},{name:"pour_a",selector:W}]),F("En d\xE9tail","mdi:view-grid-outline",[{name:"rubriques",selector:Ne(dn)},{name:"grises",selector:W}]),n];case"horloge":return[t,...r(),F("Affichage","mdi:palette-outline",[{name:"bandeau",selector:W},{name:"date",selector:W},{name:"hier",selector:W}]),n];case"maintenant":return[t,...r(),F("Affichage","mdi:palette-outline",[{name:"bandeau",selector:W},{name:"unite",selector:J([["auto","Automatique"],["w","Toujours en W"]])},{name:"bulles",selector:W}]),n];case"aujourdhui":return[t,...r(),F("Affichage","mdi:palette-outline",[{name:"chiffre",selector:J([["euros","Les euros"],["kwh","Les kWh"]])}]),n];case"conseils":return[t,...r(),F("Affichage","mdi:palette-outline",[{name:"periode",selector:J(mn)}]),n];case"appareils":return[t,...r(),F("Affichage","mdi:palette-outline",[{name:"appareils",selector:J([["top","Les 5 plus gros, et ceux en marche"],["tous","Tous"]])}]),n];case"chauffe_eau":return[t,...r(),F("Affichage","mdi:palette-outline",[{name:"cout",selector:J([["jour","Aujourd\u2019hui"],["semaine","La semaine"],["mois","Le mois"]])},{name:"marche_forcee",selector:W}]),n];case"tuile":return[t,F("Affichage","mdi:palette-outline",[{name:"bandeau",selector:W},{name:"valeur",selector:J([["puissance","La puissance du moment"],["euros","Les euros du jour"],["kwh","Les kWh du jour"]])},{name:"phrase",selector:J([["conseil","Le moment, ou un conseil"],["faire","Seulement ce qu\u2019il faut faire"],["rien","Aucune phrase"]])},{name:"pastille",selector:W}],!0),n];case"mini":return[t,F("Affichage","mdi:palette-outline",[{name:"valeurs",selector:Ne(at)},{name:"mots",selector:W}],!0),n];default:return[t,...r(),n]}}var as=o=>{o.preventDefault(),history.pushState(null,"",o.currentTarget.getAttribute("href")??"/hestia/energie"),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0}))},gn=(o,a)=>JSON.stringify(o)===JSON.stringify(a),Et=class extends te{static{this.properties={hass:{attribute:!1},config:{state:!0},_kind:{state:!0}}}static{this.styles=ft`.note{color:var(--secondary-text-color);font-size:12px;line-height:1.6;margin:4px 0 16px}a{color:var(--primary-color)}
  .formats{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px;margin:12px 0 8px}
  .formats button{all:unset;box-sizing:border-box;display:flex;flex-direction:column;gap:4px;padding:10px 12px;border:1px solid var(--divider-color);border-radius:12px;cursor:pointer;color:var(--primary-text-color);font-size:12px;line-height:1.45}
  .formats button:hover{border-color:var(--secondary-text-color)}
  .formats button:focus-visible{outline:2px solid var(--primary-color);outline-offset:2px}
  .formats button.on{border:2px solid var(--primary-color);padding:9px 11px}
  .formats ha-icon{--mdc-icon-size:20px;color:var(--secondary-text-color)}.formats button.on ha-icon{color:var(--primary-color)}
  .formats b{font-size:14px;font-weight:500}.formats span{color:var(--secondary-text-color)}`}setConfig(a){this.config={...a}}_emit(a){this.config=a,this.dispatchEvent(new CustomEvent("config-changed",{detail:{config:a},bubbles:!0,composed:!0}))}_format(a){let e={...this.config,card:a};delete e.contenu,a==="complete"&&delete e.card,this._emit(e)}_changed(a){let e={...this.config};for(let[n,t]of Object.entries(a))t===void 0||t===""||n==="name"&&typeof t=="string"&&!t.trim()||n in St&&gn(t,St[n])||n==="contenu"&&gn(t,(ie[this.config.card??"complete"]??[]).map(([i])=>i))?delete e[n]:e[n]=n==="name"?String(t).trim():t;this._emit(e)}render(){if(!this.config)return p;let a=this.config.card??"complete",e=this._kind??pn(a),n=ie[a]?.map(([r])=>r),t={...St,...n?{contenu:n}:{},...this.config};return s`
   <ha-form .hass=${this.hass} .data=${{kind:e}} .schema=${[{name:"kind",selector:{select:{mode:"list",options:Zn.map(([r,i])=>({value:r,label:i}))}}}]}
    .computeLabel=${()=>"Taille de la carte"}
    @value-changed=${r=>{r.stopPropagation();let i=r.detail.value.kind;!i||i===e||(this._kind=i,ge[i].includes(a)||this._format(ge[i][0]))}}></ha-form>
   <div class="formats" role="radiogroup" aria-label="Format">${ge[e].map(r=>{let[i,l,u]=Lt[r];return s`<button type="button" role="radio" aria-checked=${r===a} class=${r===a?"on":""}
     @click=${()=>{r!==a&&this._format(r)}}><ha-icon icon=${i}></ha-icon><b>${l}</b><span>${u}</span></button>`})}</div>
   <p class="note">${es[e]} Le contrat, les réglages et les extensions se règlent dans <a href="/hestia/energie" @click=${as}>l’onglet Énergie</a>.</p>
   <ha-form .hass=${this.hass} .data=${t} .schema=${ss(a,this.config)}
    .computeLabel=${r=>ts[r.name]??r.name} .computeHelper=${r=>ns[r.name]}
    @value-changed=${r=>{r.stopPropagation(),this._changed(r.detail.value)}}></ha-form>`}};customElements.get("hestia-energy-card-editor")||customElements.define("hestia-energy-card-editor",Et);var ye=new WeakMap;function wn(o,a){ye.get(o)===a&&ye.delete(o),clearTimeout(a.closing),a.stop?.then(e=>e()).catch(()=>{})}function bn(o,a,e,n){let t=ye.get(o),r={view:a,error:e,reload:n};if(t){clearTimeout(t.closing),t.closing=void 0;let l=t.last;l&&queueMicrotask(()=>{t.listeners.has(r)&&a(l)})}else{let l={listeners:new Set};t=l,ye.set(o,l),l.stop=o.subscribeMessage(u=>{if(u.reload){wn(o,l);for(let g of[...l.listeners])g.reload();return}let h;if(u.changes){if(!l.last)return;h={...l.last,...u.changes};for(let g of u.removed??[])delete h[g]}else if(u.view)h=u.view;else return;l.last=h;for(let g of[...l.listeners])g.view(h)},{type:"hestia_energy/subscribe"}),l.stop.catch(u=>{ye.get(o)===l&&ye.delete(o);for(let h of[...l.listeners])h.error(u)})}let i=t;return i.listeners.add(r),()=>{!i.listeners.delete(r)||i.listeners.size||(clearTimeout(i.closing),i.closing=setTimeout(()=>{i.listeners.size||wn(o,i)},5e3))}}var vn=[["A",70,"#009c6d"],["B",110,"#52b153"],["C",180,"#9cc23c"],["D",250,"#f2d51a"],["E",330,"#f0a92a"],["F",420,"#e8742e"],["G",null,"#d6261e"]],rs=[["jour","Hier"],["semaine","Semaine"],["mois","Mois"]],xn={jour:"que la veille",semaine:"que la semaine d\u2019avant",mois:"que le mois d\u2019avant, \xE0 la m\xEAme date"},_n={hc:["--nw-cold","moon","creuses"],hp:["--nw-peak",null,"pleines"],soleil:["--nw-sun","sun","soleil"]},$n=o=>o.id==="chauffe_eau_heures"?"heater":/vaisselle/i.test(o.nom??"")?"dish":/s[eè]che/i.test(o.nom??"")?"dryer":/linge|laver/i.test(o.nom??"")?"washer":"plug",Rt=o=>{let a=Math.floor(o/60)%24,e=o%60;return e?`${a}\xA0h\xA0${String(e).padStart(2,"0")}`:`${a}\xA0h`},kn={veille_haute:["moon","--nw-watch"],contrat_base:["doc","--nw-benefit"],jour_inhabituel:["home","--nw-home"],budget_mois:["doc","--nw-home"],chauffe_eau_heures:["drop","--nw-cold"],machine_heures:["clock","--nw-home"]},yn={sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>',home:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h13V9.5"/><path d="M10 20v-5.5h4V20"/></svg>',grid:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M8 21 11 3h2l3 18"/><path d="M5 7h14M6.5 12h11M9.5 16.5l5-4.5M14.5 16.5l-5-4.5"/></svg>',battery:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><rect x="7" y="4.5" width="10" height="16.5" rx="2.2"/><path d="M10 2.5h4M10 15h4M10 11h4"/></svg>',bolt:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z"/></svg>',drop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 3s6.5 7 6.5 11.2A6.5 6.5 0 0 1 5.5 14.2C5.5 10 12 3 12 3z"/></svg>',clock:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></svg>',moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z"/></svg>',plug:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3v5M15 3v5M6.5 8h11v3.5a5.5 5.5 0 0 1-11 0z"/><path d="M12 17v4"/></svg>',doc:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h8.5L19 7.5V21H6z"/><path d="M14 3v5h5M9 12.5h7M9 16.5h7"/></svg>',flame:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M12 21.5a6.5 6.5 0 0 0 6.5-6.5c0-4.5-4-6.5-4.5-11-2.5 2-4 4.5-4 7-1-.5-2-1.8-2.2-3C6.5 9.8 5.5 12.3 5.5 15a6.5 6.5 0 0 0 6.5 6.5z"/></svg>',washer:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="3" width="15" height="18" rx="2.5"/><circle cx="12" cy="13.5" r="4.3"/><path d="M8 6.5h1.5M13 6.5h3"/></svg>',dryer:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="3" width="15" height="18" rx="2.5"/><circle cx="12" cy="13.5" r="4.3"/><path d="M8 6.5h1.5M10 13.8c.7-.8 1.3-.8 2 0s1.3.8 2 0"/></svg>',dish:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4.5" y="3" width="15" height="18" rx="2.5"/><path d="M4.5 8h15M8 5.5h1.5"/><path d="M8.5 17.5a3.5 3.5 0 0 1 7 0M12 14v-1.5"/></svg>',heater:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6.5" y="2.5" width="11" height="16" rx="5.5"/><path d="M9.5 18.5v3M14.5 18.5v3M12 7.5c-1.4 1.8-2 2.8-2 3.8a2 2 0 0 0 4 0c0-1-.6-2-2-3.8z"/></svg>',check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',chev:'<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>'},U=o=>ln(yn[o]??yn.bolt),M=(o,a=1)=>{let e=o.toLocaleString("fr-FR",{maximumFractionDigits:a,minimumFractionDigits:0,useGrouping:!1}),[n,t]=e.split(",");return n.replace(/\B(?=(\d{3})+(?!\d))/g,"\u202F")+(t?","+t:"")},Ge=o=>o.toLocaleString("fr-FR",{minimumFractionDigits:2,maximumFractionDigits:2}),P=o=>o==null?"\u2014":M(o/1e3,1),$=o=>o==null?"\u2014":Math.abs(o)<10?Ge(o):M(o,0),fe=o=>o==null?"\u2014":Ge(o),Ie=o=>o==null?"\u2014":M(Math.abs(o)>=100?Math.round(o/10)*10:Math.round(o),0),A=o=>o==null?"\u2014":M(o,Math.abs(o)<20?1:0),K=o=>o==null?"\u2014":Ge(o),is=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"],je=o=>{if(!o)return"hier";let a=new Date(o+"T12:00"),e=new Date;e.setHours(12,0,0,0);let n=Math.round((e.getTime()-a.getTime())/864e5);return n===1?"hier":n===2?"avant-hier":is[a.getDay()]},Fe=o=>o.charAt(0).toUpperCase()+o.slice(1),it=o=>{o.preventDefault(),history.pushState(null,"",o.currentTarget.getAttribute("href")??"/hestia/energie"),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0}))},zt={soleil:["sun","--nw-sun","Soleil"],chauffage:["flame","--nw-heat","Chauffage"],veille:["moon","--nw-watch","Veille"],eau:["drop","--nw-water","Eau"],gaz:["flame","--nw-act","Gaz"],appareils:["plug","--nw-home","Appareils"],pointe:["bolt","--nw-grid","Pointe"],contrat:["doc","--nw-benefit","Contrat"],chauffe_eau:["heater","--nw-water","Chauffe-eau"],etiquette:["home","--nw-home","\xC9tiquette"],batterie_virtuelle:["battery","--nw-sun","Batterie virtuelle"]},Ce=["janvier","f\xE9vrier","mars","avril","mai","juin","juillet","ao\xFBt","septembre","octobre","novembre","d\xE9cembre"],os=["janv.","f\xE9vr.","mars","avr.","mai","juin","juil.","ao\xFBt","sept.","oct.","nov.","d\xE9c."],Ke,ls=o=>{if(Ke??=document.createElement("canvas").getContext("2d"),!Ke||!CSS.supports("color",o))return null;Ke.fillStyle=o;let a=/^#(..)(..)(..)$/.exec(Ke.fillStyle),e=a?a.slice(1).map(n=>parseInt(n,16)):/^rgba?\(([^)]+)\)$/.exec(Ke.fillStyle)?.[1].split(",").map(Number);return e?(.299*e[0]+.587*e[1]+.114*e[2])/255:null},jn={bleu:"ok",vert:"benefit",orange:"action",rouge:"urgent"},us={bleu:"calm",vert:"benefit",orange:"action",rouge:"urgent"},An={bleu:"--nw-benefit",vert:"--nw-benefit",orange:"--nw-act",rouge:"--nw-alert"},cs={fuite_eau:"drop",disjoncteur:"bolt",chauffe_eau_reseau:"drop",soleil_en_trop:"sun",soleil_machine_ok:"sun",soleil_chaleur:"sun",machines_ensemble:"plug",machine_sans_soleil:"sun",machine_heures_pleines:"clock",oublie:"plug",rien_hc:"clock",rien_hc_bientot:"clock",rien_soleil_juste:"sun",rien_soleil_petit:"sun",rien_soleil_plus_tard:"sun",rien:"home",jour_rouge:"bolt",jour_rouge_demain:"clock"},Mn={bleu:"--nw-cold",blanc:"--nw-fg",rouge:"--nw-alert"},Q=o=>o===12?"midi":o===0||o===24?"minuit":`${o}\xA0h`,we=o=>o.replace(/ /g,"\xA0"),Y=o=>o.getHours()+"\xA0h\xA0"+String(o.getMinutes()).padStart(2,"0"),be=o=>new Date(o+"T12:00:00"),Tt=o=>{let a=be(o).getDate();return a===1?"1er":String(a)},Z=o=>`${Tt(o)} ${Ce[be(o).getMonth()]}`,Cn=o=>o<=.3?"un quart":o<=.4?"un tiers":o<=.58?"la moiti\xE9":o<=.7?"deux tiers":o<=.85?"trois quarts":"presque tout",Pt=o=>{let a=o.match(/(\d+) h(?: (\d+))?/);return a?Number(a[1])*60+(a[2]?Number(a[2]):0):0};function oe(o){return(o??[]).flatMap(([a,e])=>{let n=Pt(a),t=Pt(e);return t>n?[[n,t]]:[[n,1440],[0,t]]})}var ot=o=>o.length>0&&o.every(([a,e])=>a>=1200||e<=570);function Ae(o,a){let e=Math.max(...o.map(n=>n.v),0)||1;return s`<div class="hb" style="--c:var(${a})">${o.map(n=>s`<span class="n${n.muted?" muted":""}"><span>${n.n}</span>${n.live?s`<span class="live">${n.live}</span>`:p}</span>
  <span class="t${n.dash?" dash":""}"><i class=${n.soft?"soft":""} style="width:${Math.max(1,n.v/e*100)}%"></i></span>
  <span class="v${n.muted?" muted":""}">${n.txt}${n.sub?s`<small>${n.sub}</small>`:p}</span>`)}</div>`}function qn(o,a){let e=o.filter((r,i)=>i<5||r.live),n=o.filter(r=>!e.includes(r));if(n.length<2)return o;let t=n.reduce((r,i)=>r+i.v,0);return[...e,{n:`Et ${n.length} autres`,v:t,txt:a(t),muted:!0,soft:!0}]}function le(o,a,e={}){let n=Math.max(...o.map(l=>l??0),0),t=e.max??(n*1.15||1),r=n>0?o.indexOf(n):-1,i=o.length;return s`<div class="cols${e.tall?" tall":""}" style="--c:var(${a})">${o.map((l,u)=>{let h=l==null?2:Math.max(2,l/t*100);return s`<div class="c${e.bands?.(u)?" band":""}">${u===r&&e.pin?s`<span class="pin ${u<2?"l":u>i-3?"r":""}" style="bottom:${h}%">${e.pin(l)}</span>`:p}<i class="${l==null?"none":""}${e.part===u?" part":""}" style="height:${h}%"></i></div>`})}
  ${e.limit?s`<div class="limit" style="bottom:${e.limit/t*100}%"><span>${e.limitLabel}</span></div>`:p}</div>`}var lt=s`<div class="ticks"><span>0 h</span><span>6 h</span><span>12 h</span><span>18 h</span><span>24 h</span></div>`,Ht=class extends te{constructor(){super();this._config={type:"custom:hestia-energy-card",card:"complete"};this._held=!1;this._down=e=>{window.clearTimeout(this._press),this._held=!1,!(this._own(e)||(this._config.hold_action??"rien")==="rien")&&(this._press=window.setTimeout(()=>{this._held=!0,this._do(this._config.hold_action)},500))};this._up=()=>{window.clearTimeout(this._press)};this._tap=e=>{if(this._held){this._held=!1;return}this._own(e)||this._do(this._config.tap_action??"rien")};this._sheetKey=e=>{if(e.key==="Escape"){e.stopPropagation(),this._open=void 0;return}if(e.key!=="Tab")return;let n=this.renderRoot.querySelector(".sheet");if(!n)return;let t=[...n.querySelectorAll('button,[href],input,select,[tabindex]:not([tabindex="-1"])')].filter(u=>!u.hasAttribute("disabled"));if(!t.length){e.preventDefault(),n.focus();return}let r=t[0],i=t[t.length-1],l=this.renderRoot.activeElement;e.shiftKey&&(l===r||l===n)?(e.preventDefault(),i.focus()):!e.shiftKey&&l===i&&(e.preventDefault(),r.focus())};this._goKeys=[];this._folded=new Set}static{this.styles=[Ee(un),Ee(cn)]}static{this.properties={preview:{type:Boolean},editMode:{type:Boolean},_span:{state:!0},_wspan:{state:!0},_view:{state:!0},_open:{state:!0},_folded:{state:!0},_error:{state:!0},_hover:{state:!0},_pin:{state:!0},_popup:{state:!0}}}static getStubConfig(){return{card:"complete"}}static getConfigElement(){return document.createElement("hestia-energy-card-editor")}setConfig(e){let n=e.card??"complete";if(!qt.includes(n))throw new Error(`card: ${n} ? (${qt.join(", ")})`);this._config={...e,card:n},this.toggleAttribute("notitles",e.titres===!1),e.couleurs==="tamisees"?this.setAttribute("couleurs","tamisees"):this.removeAttribute("couleurs")}getCardSize(){let e=this._config.card;return e==="mini"?1:e==="tuile"?2:e==="complete"?8:4}getGridOptions(){let e=this._config.card;return e==="complete"||e==="conseils"?{columns:"full",rows:"auto"}:e==="mini"?{columns:12,rows:"auto",min_columns:3}:{columns:12,rows:"auto",min_columns:6}}set hass(e){let n=this._hass?.connection!==e.connection;this._hass=e,(!this.hasAttribute("theme")||e.themes!==this._themes)&&(this._themes=e.themes,this._shade(e),requestAnimationFrame(()=>this._shade(e))),(n||!this._stop&&this._again===void 0)&&this._follow()}_shade(e){let n=this.isConnected?getComputedStyle(this).getPropertyValue("--primary-text-color").trim():"",t=n?ls(n):null;this.setAttribute("theme",(t==null?e.themes?.darkMode===!1:t<.5)?"light":"dark")}connectedCallback(){super.connectedCallback(),this._hass&&this._shade(this._hass),this._follow(),this.addEventListener("click",this._tap),this.addEventListener("pointerdown",this._down);for(let e of["pointerup","pointercancel","pointerleave"])this.addEventListener(e,this._up)}disconnectedCallback(){super.disconnectedCallback(),this._unfollow(),this.removeEventListener("click",this._tap),this.removeEventListener("pointerdown",this._down);for(let e of["pointerup","pointercancel","pointerleave"])this.removeEventListener(e,this._up)}_own(e){return e.composedPath().some(n=>n instanceof Element&&n.matches("button,a,input,select,textarea,[role=button],[role=tab],.ov"))}_do(e){this.editMode||this.preview||(e==="complete"&&this._config.card!=="complete"?this._popup=!0:(e==="onglet"||e==="page"&&this._config.page)&&(history.pushState(null,"",e==="page"?this._config.page:"/hestia/energie"),window.dispatchEvent(new CustomEvent("location-changed",{bubbles:!0,composed:!0}))))}_show(e){return!e||!this._parts||this._parts.includes(e)}_order(e){let n=e&&this._parts?this._parts.indexOf(e):-1;return n<0?"":`order:${n}`}_unfollow(){this._stop?.(),this._stop=void 0,window.clearTimeout(this._again),this._again=void 0}_follow(){this._unfollow(),!(!this._hass||!this.isConnected)&&(this._stop=bn(this._hass.connection,e=>{this._view=e,this._error=void 0},e=>{this._stop=void 0,this._error=e.message??"Hestia \xC9nergie ne r\xE9pond pas.",this._again=window.setTimeout(()=>this._follow(),3e4)},()=>{this._stop=void 0,this._again=window.setTimeout(()=>this._follow(),2e3)}))}render(){let e=this._view;if(this._error&&!e)return s`<ha-card><div class="empty">${this._error}</div></ha-card>`;if(!e||!e.pret)return s`<ha-card><div class="empty">Hestia Énergie lit la page Énergie…</div></ha-card>`;let n=this._config.card,t=n==="chauffage"&&!e.cout_chauffage&&!this.preview&&!this.editMode;if(this.style.display=t?"none":"",t)return p;let r=ie[n];this._parts=n!=="complete"&&r?Oe(this._config.contenu,r):void 0;let i=this._card(e,n);return this._parts=void 0,s`${i}${this._sheet(e)}${this._popup?this._big(e):p}`}_card(e,n){switch(n){case"complete":return this._parts=void 0,this._full(e);case"tuile":return this._tile(e);case"mini":return this._mini(e);case"conseils":return this._advice(e);case"horloge":return this._clockCard(e);case"maintenant":return this._nowCard(e);case"aujourdhui":return this._todayCard(e);case"mois":return this._monthCard(e);default:return s`<ha-card>${this._detail(e,n,!1)}</ha-card>`}}_big(e){let n=this._parts;this._parts=void 0;let t=s`<div class="ov" @click=${r=>{r.target===r.currentTarget&&(this._popup=void 0)}}
   @keydown=${r=>{r.key==="Escape"&&(r.stopPropagation(),this._popup=void 0)}}>
   <div class="sheet pop" role="dialog" aria-modal="true" aria-label="Énergie">${this._full(e,!0)}</div></div>`;return this._parts=n,t}_sheet(e){return this._open?(this._parts=void 0,s`<div class="ov" @click=${n=>{n.target===n.currentTarget&&(this._open=void 0)}} @keydown=${this._sheetKey}>
   <ha-card class="sheet" role="dialog" aria-modal="true" tabindex="-1">${this._detail(e,this._open,!0)}</ha-card></div>`):p}updated(e){if(super.updated(e),!!e.has("_open"))if(this._open&&!e.get("_open")){let n=this.renderRoot.activeElement;this._opener=n instanceof HTMLElement?n:void 0;let t=this.renderRoot.querySelector(".sheet");(t?.querySelector(".d-close")??t)?.focus()}else this._open||(this._opener?.focus(),this._opener=void 0)}_name(){return this._config.name??"Maison"}_live(e){return!!(e.equipement.direct&&e.direct?.maison_w!=null)}_when(e){return e?.periode==="hc"?"en heures creuses":e?.periode==="hp"?"en heures pleines":""}_nowSay(e,n){let t=e.direct,r=t.maison_w??0,i=Math.min(t.soleil_w??0,r),l=t.achat_w??0,u=t.revente_w??0,h=t.batterie,g=Math.min(h?.decharge_w??0,Math.max(0,r-i)),c=h?.charge_w??0,m=this._when(t),d=t.prix!=null?s`<b>${$(l/1e3*t.prix)} € de l'heure</b>${m?`, ${m}`:""}`:null,f=n?s`La maison consomme <b>${P(r)} kW</b>. `:p,w=!!e.equipement.soleil&&i>=30,_=l>=30,j=B=>r>0?Math.round(B/r*100):0,q=s`le reste vient du réseau${d?s` : ${d}`:""}`,E=g>=30||c>=30,k=this._batteryLasts(t,E),z=this._paid(e)?"partent au r\xE9seau":"sont inject\xE9s dans le r\xE9seau";return w&&u>=30&&!_?s`${f}Le soleil couvre tout${c>=30?s`, charge la batterie (<b>${P(c)} kW</b>)`:""} et <b>${P(u)} kW</b> ${z}.${k}`:g>=30?_?s`${f}${w?s`Le soleil en couvre <b>${j(i)} %</b>, la batterie <b>${j(g)} %</b>`:s`La batterie en couvre <b>${j(g)} %</b>`} ; ${q}.${k}`:s`${f}${w?s`Le soleil en couvre <b>${j(i)} %</b>, la batterie le reste : <b>${P(g)} kW</b>.`:s`La batterie couvre toute la maison : <b>${P(g)} kW</b>.`}${k}`:w?_?n?s`${f}Le soleil en couvre <b>${j(i)} %</b>, ${q}.${k}`:s`Le soleil en donne <b>${P(i)} kW</b> ; ${q}.${k}`:s`${f}Le soleil couvre toute la maison${c>=30?s` et charge la batterie : <b>${P(c)} kW</b>`:""}.${k}`:c>=30&&_&&d?s`${f}Tout vient du réseau, la charge de la batterie aussi (<b>${P(c)} kW</b>) : ${d}.${k}`:d?s`${f}Tout vient du réseau : ${d}.${k}`:s`${f}${k}`}_paid(e){return(e.contrat?.revente??0)>0}_batteryLasts(e,n){let t=e.batterie;if(!t||t.pourcent==null)return p;let r=n?"Elle":"La batterie";if(t.pourcent>=99&&(t.decharge_w??0)<30)return s` ${r} est pleine.`;let i=s` ${r} est à <b>${t.pourcent} %</b>`;if(t.pleine_a)return s`${i} : pleine vers <b>${Y(new Date(t.pleine_a))}</b> à ce rythme.`;if(!t.jusqu_a||(t.decharge_w??0)<30)return s`${i}.`;let l=new Date(t.jusqu_a),u=e.prochain_changement,h=u?new Date(u.a):null;if(e.periode==="hp"&&h&&u.periode==="hc"){let c=e.couleur==="rouge"?" du jour rouge":"";return l>=h?s`${i} : à ce rythme, elle couvre les heures pleines${c} jusqu'à <b>${Y(h)}</b>.`:s`${i} : à ce rythme, jusque vers <b>${Y(l)}</b>, avant la fin des heures pleines${c} (${Y(h)}).`}let g=(l.getTime()-Date.now())/36e5;return g>=20?s`${i} : à ce rythme, de quoi tenir jusqu'à demain.`:s`${i} : à ce rythme, environ <b>${g<1?`${Math.max(5,Math.round(g*12)*5)}\xA0min`:`${M(g,g<3?1:0)}\xA0h`}</b>, jusque vers ${Y(l)}.`}_tile(e){let n=e.direct?.bandeau,t=n?An[n.couleur]??"--nw-benefit":"--nw-benefit",r=this._live(e),i=this._config,l=n&&i.pastille!==!1?[n.pastille,t]:void 0,u={ic:"home",c:"--nw-home",subject:i.name??"\xC9nergie",pill:l,over:!1},h=i.phrase==="faire"||i.phrase==="rien"?void 0:(e.pistes??[]).find(_=>_.euros_an!=null),g=_=>i.phrase==="rien"?void 0:_,c=e.jusqu_ici,m=i.valeur==="euros"||i.valeur==="kwh";if(m&&c){let _=i.valeur==="euros"&&c.euros!=null;return s`<ha-card class="tile">${this._ans({...u,period:"depuis minuit",..._?{val:$(c.euros),unit:"\u20AC"}:{val:A(c.kwh),unit:"kWh"},cap:"pour toute la maison",why:g(r?n?.couleur==="bleu"&&h?s`Rien à faire maintenant. ${this._saySave(h)}`:this._nowSay(e,!1):h?this._saySave(h):void 0)})}</ha-card>`}let d=r&&!m?this._crest(e,i.name??"\xC9nergie",`${P(e.direct.maison_w)} kW pour la maison`,{fondu:!1}):void 0;if(d)return s`<ha-card class="tile nu">${d}</ha-card>`;if(r)return s`<ha-card class="tile">${this._ans({...u,period:"en ce moment",val:P(e.direct.maison_w),unit:"kW",cap:"pour toute la maison",why:g(n?.couleur==="bleu"&&h?s`Rien à faire maintenant. ${this._saySave(h)}`:this._nowSay(e,!1))})}</ha-card>`;let f=e.dernier_jour,w=je(f?.jour);return f?s`<ha-card class="tile">${this._ans({...u,period:w,...f.euros!=null?{val:$(f.euros),unit:"\u20AC"}:{val:A(f.kwh_achetes),unit:"kWh"},cap:"pour toute la maison",why:i.phrase==="rien"?void 0:h?this._saySave(h):f.euros!=null?s`<b>${A(f.kwh_achetes)} kWh</b> achetés au réseau${f.soleil_couvre!=null?s` ; le soleil a couvert <b>${f.soleil_couvre} %</b> de la maison`:""}.`:"Le prix sera connu avec le contrat."})}</ha-card>`:s`<ha-card class="tile">${this._ans({...u,period:"",msg:"Les premiers jours arrivent",why:"Enedis envoie chaque journ\xE9e le lendemain."})}</ha-card>`}_full(e,n=!1){let t=this._config,r=e.direct?.bandeau,i=new Date,l=t.tete??"horloge",u=t.date===!1?"":i.toLocaleDateString("fr-FR",{weekday:"long",day:"numeric",month:"long"})+" \xB7 "+Y(i),h=l==="rien"?void 0:this._crest(e,this._name(),u,{close:n,clock:l==="horloge"}),g=l==="horloge"&&!h?this._clock(e):void 0,c=[t.section_maintenant===!1||g&&!this._live(e)?p:this._nowSection(e),t.section_aujourdhui===!1?p:this._todaySection(e),t.section_mois===!1?p:this._monthSection(e)].filter(d=>d!==p),m=this._goes(e);return s`<ha-card class=${n?"sheet":""}>
   ${h??s`<div class="head"><div style="min-width:0"><div class="nw-label">Énergie</div><div class="nw-title">${this._name()}</div></div>${u?s`<div class="when">${u}</div>`:p}
    ${n?s`<button class="d-close" aria-label="Fermer" @click=${()=>{this._popup=void 0}}>×</button>`:p}</div>`}
   ${g??(l!=="rien"&&!h&&r&&this._live(e)?s`<div class="nw-band nw-glass" data-level=${jn[r.couleur]??"ok"}><div class="nw-band-row"><span class="nw-band-pic box">${U(cs[r.id]??"home")}</span>
    <div class="nw-band-text"><p class="nw-band-kicker">En ce moment</p><p class="nw-band-title">${r.titre}</p>${r.pourquoi||this._periodSay(e)?s`<p class="nw-band-line">${r.pourquoi||this._periodSay(e)}</p>`:p}</div></div></div>`:p)}
   ${c.length?s`<div class="periods${c.length===2?" two":c.length===1?" one":""}">${c}</div>`:p}
   ${e.usage&&t.section_usage!==!1?this._section("usage","Votre contrat, bien utilis\xE9","sur 12 mois",this._usage(e)):p}
   ${t.section_economiser===!1?p:this._coachOf(e)?this._section("save","Pour \xE9conomiser",this._coachSum(e),this._coach(e)):e.pistes?.length?this._section("save","Pour \xE9conomiser","sur 12 mois, en euros",s`<div class="pistes better">${e.pistes.slice(0,6).map(d=>d.maintenant?this._better(d):this._piste(d))}</div>`):p}
   ${m.length?this._section("more","En d\xE9tail","touchez pour ouvrir",s`<div class="more">${m}</div>`):p}
  </ha-card>`}_crest(e,n,t,r={}){let i=e.direct,l=i?.bandeau;if(!l||!this._live(e)||this._config.bandeau===!1)return;let u=l.court??l.titre,h=l.court?l.ligne??l.pourquoi:l.pourquoi||this._periodSay(e),g=!!r.clock&&this._timed(e),c=s`<div class="nw-band-text"><p class="nw-band-kicker">${l.rubrique??"En ce moment"}</p>
    <p class=${`nw-band-title${u.length>24?" long":""}`}>${u}</p>${h?s`<p class="nw-band-line">${h}</p>`:p}${g?this._gauge(e):p}</div>`;return s`<div class=${`nw-band crest${r.fondu===!1?"":" fondu"}${g?" timed":""}`} data-c=${us[l.couleur]??"calm"}>
   <div class="cr-top"><span class="nw-title">${n}</span>${t?s`<span class="cr-r">${t}</span>`:p}
    ${r.close?s`<button class="d-close" aria-label="Fermer" @click=${()=>{this._popup=void 0}}>×</button>`:p}</div>
   ${g?this._clock(e,c):s`<div class="nw-band-row">${this._cadran(e)}${c}</div>`}</div>`}_stake(e){let n=e.direct,t=n.bandeau,r=e.contrat?.kva,i=n.maison_w??0,l=n.soleil_w??0,u=n.revente_w??0;if(t.couleur==="bleu")return null;if(t.id==="fuite_eau"&&n.fuite?.debit)return{n:M(n.fuite.debit,1),unit:"L/min",rest:"en ce moment",parts:[[1,"var(--tone)"]]};if(t.couleur==="vert"&&u>0&&l>0){let h=Math.min(1,u/l);return{n:P(u),unit:"kW en trop",rest:`sur ${P(l)} kW de soleil`,parts:[[h,"var(--tone)"],[1-h,"var(--gold)"]]}}return r?{n:P(i),unit:`kW sur ${r}`,rest:"de votre abonnement",parts:[[Math.min(1,i/(r*1e3)),"var(--tone)"]]}:{n:P(i),unit:"kW",rest:"pour la maison",parts:[[1,"var(--tone)"]]}}_gauge(e){let n=this._stake(e);return n?s`<div class="gauge"><p><b>${n.n} ${n.unit}</b> ${n.rest}</p><div aria-hidden="true">${n.parts.filter(([t])=>t>0).map(([t,r])=>s`<i style=${`width:${t*100}%;background:${r}`}></i>`)}</div></div>`:p}_cadran(e){let n=this._stake(e),t=0,r=(n?.parts.length??0)>1;return s`<span class="nw-band-pic cadran" aria-hidden="true"><svg viewBox="0 0 120 120">${n?T`<circle class="fond" cx="60" cy="60" r="50"></circle>
   ${!r&&n.parts[0][0]>=1?T`<circle class="tour" cx="60" cy="60" r="50"></circle>`:n.parts.map(([i,l])=>{let u=T`<circle class="arc" cx="60" cy="60" r="50" pathLength="100" style=${`stroke:${l}`} stroke-dasharray=${`${Math.max(0,i*100-(r?1.5:0))} 100`}
    stroke-dashoffset=${-t*100} transform="rotate(-90 60 60)"></circle>`;return t+=i,u})}`:T`<circle class="arc" cx="60" cy="60" r="50"></circle>`}</svg>
   <span>${n?s`<b>${n.n}</b><small>${n.unit}</small>`:s`<svg class="coche" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"></path></svg>`}</span></span>`}_timed(e){return[e.heures?.aujourdhui,e.heures?.hier].some(n=>n?.some(t=>t.achat!=null))}_clock(e,n){let t=e.heures?.aujourdhui??[],r=e.heures?.hier??[],i=t.some(x=>x.achat!=null),l=i?t:r;if(!l.some(x=>x.achat!=null))return;let u=new Date,h=u.getHours()+u.getMinutes()/60,g=oe(e.heures_creuses),c=x=>g.some(([R,N])=>x*60+30>=R&&x*60+30<N),m=Math.max(.3,...l.map(x=>x.achat??0),...i?r.map(x=>x.achat??0):[]),d=Math.max(.3,...l.map(x=>x.soleil??0)),f=170,w=98,_=46,j=86,q=32,E=x=>x/24*Math.PI*2-Math.PI/2,k=(x,R)=>`${(f+Math.cos(E(x))*R).toFixed(1)} ${(f+Math.sin(E(x))*R).toFixed(1)}`,z=(x,R,N)=>`M${k(x+.5,R)} L${k(x+.5,N)} `,B=e.contrat,H=B?.prix_hp??null,v=B?.prix_hc??null,y=B?.prix_base??null,D=x=>B?.option==="base"?y:B?.option==="hphc"?c(x)?v:H:null,L=[],O=0,I=!1,ee=!1;for(let x=0;x<24;x++){let R=l[x],N=i&&x>u.getHours(),xe=N?this._config.hier===!1?null:r[x]?.achat??null:R?.achat??null,Qe=N?null:(R?.soleil??0)>=.01?R.soleil:null;!N&&xe!=null&&(O+=xe),Qe!=null&&(I=!0),N&&xe!=null&&(ee=!0),L.push({i:x,cls:N?"next":c(x)?"off":"peak",val:xe,sun:Qe,future:N})}let b=x=>x<1?M(x,2):A(x),C=this._pin??this._hover,V=(x,R)=>{let N=Math.abs(x-R);return Math.min(N,24-N)},S=x=>C==null?0:V(x,C)===0?16:V(x,C)===1?5:0,G=x=>{let R=x.val!=null?D(x.i):null;return`de ${Q(x.i)} \xE0 ${Q(x.i+1)} : ${x.val!=null?`${b(x.val)} kWh ${x.future?"hier":"achet\xE9s"}`:"rien de mesur\xE9"}${R!=null&&x.val!=null?`, environ ${Ge(x.val*R)} \u20AC`:""}${x.sun!=null?`, ${b(x.sun)} kWh de soleil`:""}`},Je=L.map(x=>{let R=S(x.i),N=C==null?"":V(x.i,C)===0?" on":V(x.i,C)===1?" near":" far";return T`<g class=${`h${N}`}>${x.val!=null?T`<path class=${x.cls} d=${z(x.i,w-(R?2:0),w+3+x.val/m*_+R)}></path>`:p}
    ${x.sun!=null?T`<path class="sun" d=${z(x.i,j+(R?2:0),j-3-x.sun/d*q-R*.6)}></path>`:p}</g>`}),Ye=x=>{this._hover=x},Wt=x=>{this._pin=this._pin===x?void 0:x},Rn=L.map(x=>T`<path class="hit" d=${z(x.i,44,164)} tabindex="0" role="button" aria-label=${G(x)} aria-pressed=${this._pin===x.i?"true":"false"}
   @pointerenter=${()=>Ye(x.i)} @focus=${()=>Ye(x.i)} @blur=${()=>Ye()} @click=${()=>Wt(x.i)}
   @keydown=${R=>{R.key==="Enter"||R.key===" "?(R.preventDefault(),Wt(x.i)):R.key==="Escape"&&(this._pin=void 0)}}></path>`),qe=this._live(e),ht=e.direct,ce=ht?.bandeau,Dt=e.jusqu_ici,pe=e.dernier_jour,Vt=qe?[`${P(ht.maison_w)} kW`,"en ce moment"]:i&&Dt?.euros!=null?[`${$(Dt.euros)} \u20AC`,"depuis minuit"]:!i&&pe?.euros!=null?[`${$(pe.euros)} \u20AC`,je(pe.jour)]:[`${A(O)} kWh`,i?"depuis minuit":je(pe?.jour)],X=C!=null?L[C]:void 0,ve=X?[X.val!=null?`${b(X.val)} kWh`:"\u2014",`${Q(X.i)} \u2013 ${Q(X.i+1)}${X.future?" \xB7 hier":""}`,[X.val!=null&&D(X.i)!=null?`\u2248 ${Ge(X.val*D(X.i))} \u20AC`:"",X.sun!=null?`soleil ${b(X.sun)} kWh`:""].filter(Boolean).join(" \xB7 ")]:[Vt[0],Vt[1],""],mt=i?e.jour?.soleil_kwh:pe?.soleil_kwh,Le=this._tempo(ht),Tn=qe&&ce?ce.titre:`${i?"Aujourd'hui":Fe(je(pe?.jour))}, en un tour d'horloge`,Bt=qe&&ce?ce.pourquoi||this._periodSay(e):i?"":"Le compteur envoie chaque journ\xE9e le lendemain.",Pn=`${i?"Aujourd'hui":Fe(je(pe?.jour))} heure par heure : ${A(O)} kWh achet\xE9s au r\xE9seau${mt!=null&&mt>=.05?`, ${A(mt)} kWh de soleil`:""}.`,Xe=(x,R,N,xe=4)=>{let[Qe,Hn]=k(x,w+_+16).split(" ");return T`<text x=${Qe} y=${Number(Hn)+xe} text-anchor=${N}>${R}</text>`};return s`<div class="clock" data-level=${qe&&ce?jn[ce.couleur]??"ok":"ok"}>${n??p}
   <svg class="dial" viewBox="0 0 340 340" role="group" aria-label=${Pn} @pointerleave=${()=>Ye()}>
    <circle class="ring" cx="170" cy="170" r=${w}></circle>
    <g class=${`bars${C!=null?" picking":""}`}>${Je}</g>
    ${Xe(0,"0 h","middle",0)}${Xe(6,"6 h","end")}${Xe(12,"12 h","middle",7)}${Xe(18,"18 h","start")}
    ${i?T`<path class="hand" d=${`M${k(h,w-6)} L${k(h,w+_+6)}`}></path>
     <circle class="ping" cx=${k(h,w+_+6).split(" ")[0]} cy=${k(h,w+_+6).split(" ")[1]} r="4.5"></circle>
     <circle class="tip" cx=${k(h,w+_+6).split(" ")[0]} cy=${k(h,w+_+6).split(" ")[1]} r="4.5"></circle>`:p}
    <text class=${`cv${X?" pk":""}`} x="170" y=${ve[2]?166:172}>${ve[0]}</text><text class="cl" x="170" y=${ve[2]?188:194}>${ve[1]}</text>
    ${ve[2]?T`<text class="cl cs" x="170" y="206">${ve[2]}</text>`:p}
    <g class="hits">${Rn}</g>
   </svg>
   <div class="ct">
    ${this._show("phrase")&&!n?s`${qe&&ce?s`<p class="nw-label">En ce moment</p>`:p}
    <p class="ctt">${Tn}</p>${Bt?s`<p class="ans-w">${Bt}</p>`:p}`:p}
    ${Le&&this._show("tempo")?s`<div class="cstats"><div class="cstat" style="--c:var(${Le[3]})"><span>${Le[0]}</span><b>${Le[1]}</b><small>${Le[2]}</small></div></div>`:p}
    ${this._show("tuiles")?this._todayTiles(e):p}
    ${this._show("legende")?s`<div class="nw-legend">${g.length?s`<span><i style="--c:var(--nw-home)"></i>heures pleines</span><span><i style="--c:var(--nw-cold)"></i>heures creuses</span>`:s`<span><i style="--c:var(--nw-home)"></i>acheté</span>`}
     ${I?s`<span><i style="--c:var(--nw-sun)"></i>soleil produit</span>`:p}${ee?s`<span><i style="--c:color-mix(in srgb, var(--nw-fg) 18%, transparent)"></i>hier, à la même heure</span>`:p}
     <span class="hint">touchez une heure pour ses chiffres</span></div>`:p}
   </div>
  </div>`}_todayTiles(e){let n=e.heures?.aujourdhui??[],t=n.some(c=>c.achat!=null),r=oe(e.heures_creuses),i=c=>r.some(([m,d])=>c*60+30>=m&&c*60+30<d),l=0,u=0;for(let c=0;c<24;c++){let m=n[c]?.achat;m!=null&&(i(c)?u+=m:l+=m)}let h=c=>c.reduce((d,[,f])=>d+f,0)>.05?c.filter(([,d])=>d>0):null,g=t?(e.aujourdhui??[]).map(c=>c.id==="soleil"?{k:"Soleil",val:A(c.kwh),unit:"kWh",money:c.euros,word:"gagn\xE9s",c:"--nw-sun",bar:c.utilise_kwh!=null?h([["--nw-sun",c.utilise_kwh,`${A(c.utilise_kwh)} utilis\xE9s`],["--nw-line",c.revendu_kwh??0,`${A(c.revendu_kwh??0)} ${e.batterie_virtuelle?.niveau_kwh!=null?"mis de c\xF4t\xE9":"revendus"}`]]):null}:c.id==="electricite"?{k:"\xC9lectricit\xE9",val:A(c.kwh),unit:"kWh",money:c.euros,word:"d\xE9pens\xE9s",c:"--nw-home",bar:r.length?h([["--nw-home",l,`${A(l)} en heures pleines`],["--nw-cold",u,`${A(u)} en creuses`]]):null}:c.id==="gaz"?{k:"Gaz",val:A(c.kwh),unit:"kWh",money:c.euros,word:"d\xE9pens\xE9s",c:"--nw-act",bar:null}:{k:"Eau",val:M(c.litres??0,0),unit:"L",money:c.euros,word:"d\xE9pens\xE9s",c:"--nw-water",bar:null}):[];return s`${g.length?s`<p class="cday">Aujourd’hui</p><div class="cstats">${g.map(c=>s`<div class="cstat" style="--c:var(${c.c})"><span><i></i>${c.k}</span><b>${c.val}<small class="u"> ${c.unit}</small></b>${c.money!=null?s`<small><strong>${$(c.money)} €</strong> ${c.word}</small>`:p}
     ${c.bar?s`<div class="cbar">${c.bar.map(([m,d])=>s`<i style="flex:${d};background:var(${m})"></i>`)}</div><div class="cbk">${c.bar.map(([m,,d])=>s`<span><i style="background:var(${m})"></i>${d}</span>`)}</div>`:p}</div>`)}</div>`:p}`}_tempo(e){let n=e?.couleur,t=e?.couleur_demain;return!n&&!t?null:t==="rouge"&&n!=="rouge"?["Tempo demain","Rouge",n?`jour ${n} aujourd'hui`:"de 6 h \xE0 6 h",Mn.rouge]:["Tempo aujourd'hui",Fe(n??"\u2014"),t?`demain ${t}`:"demain pas encore connu",Mn[n??""]??"--nw-fg"]}_periodSay(e){let n=e.direct,t=n?.prochain_changement;if(!t||n?.periode!=="hp"&&n?.periode!=="hc")return"";let r=new Date(t.a),i=n.periode==="hp"?"Heures pleines":"Heures creuses",l=r.getHours()*60+r.getMinutes(),u=(e.heures_creuses??[]).find(([g])=>Pt(g)===l),h=t.periode==="hc"&&u?`, puis heures creuses jusqu'\xE0 ${we(u[1])}`:"";return`${i} jusqu'\xE0 ${Y(r)}${h}.`}_section(e,n,t,r){let i=!this._folded.has(e);return s`<div class="sec"><button class="nw-fold-head" aria-expanded=${String(i)} @click=${()=>{let l=new Set(this._folded);i?l.add(e):l.delete(e),this._folded=l}}>
   <span class="nw-title">${n}</span><span class="nw-sum">${t}</span><span class="nw-chevron">${U("chev")}</span></button>${i?r:p}</div>`}_nowHas(e){return(this._parts??Oe(this._config.maintenant,Be)).includes(e)}_flow(e){let n=e.direct,t=(n.periode??"").includes("hc"),r=t?"--nw-cold":"--nw-alert",i=e.equipement.soleil?Math.max(0,n.soleil_w??0):null,l=Math.max(0,n.maison_w??0),u=(n.achat_w??0)>=30,h=!u&&(n.revente_w??0)>=30,g=i==null?0:Math.min(i,l),c=v=>this._nowHas(v),m=c("batterie")?n.batterie:null,d=v=>v<1e3||this._config.unite==="w"?`${M(v,0)} W`:`${M(v/1e3,2)} kW`,f=(v,y,D,L,O,I=!1,ee=p)=>s`<div class="fnode${I?" dim":""}" style="--c:var(${y});--a:${Math.min(1,Math.max(.25,O)).toFixed(2)}"><span class="fdot">${U(v)}</span><span class="fl">${L}</span><span class="fv">${D}</span>${ee}</div>`,w=(v,y,D,L=!1)=>{let O=y>=30,I=O?Math.max(1.2,3.2-y/1500):0;return s`<div class="flink${O?"":" off"}${L?" back":""}" style="--c:var(${v});--dur:${I.toFixed(2)}s"><span class="fsay">${O?s`<b>${D[0]}</b><span>${D[1]}</span>`:""}</span><span class="fline">${O?s`<i></i><i></i><i></i>`:p}</span></div>`},_=u?n.achat_w:h?n.revente_w:0,j=u?[`\u2199 ${d(_)}`,"achet\xE9s"]:[`\u2197 ${d(_)}`,this._paid(e)?"revendus":"inject\xE9s"],q=(m?.decharge_w??0)>=30,E=!q&&(m?.charge_w??0)>=30,k=q?m.decharge_w:E?m.charge_w:0,z=m?.pourcent,B=m?s`<div class="fbat${q||E?"":" rest"}" style="--c:var(--nw-battery);--dur:${Math.max(1.2,3.2-k/1500).toFixed(2)}s;--p:${z??0}">
    <span class="fvline${q?" up":""}">${q||E?s`<i></i><i></i><i></i>`:p}</span>
    <span class="fbat-n"><span class="fring${z==null?" none":""}"><span class="fdot">${U("battery")}</span></span>
     <span class="fbat-t"><span class="fl">Batterie${z!=null?s` · <b>${z} %</b>`:""}</span>
      <span class="fv">${q?`\u2191 ${d(k)}`:E?`\u2193 ${d(k)}`:"au repos"}</span>${q||E?s`<small>${q?"vers la maison":"en charge"}</small>`:p}</span></span></div>`:p,H=c("eau")&&e.eau&&e.eau.jour_l>0?s`<span class="fw">${U("drop")}${M(e.eau.jour_l,0)} L d'eau aujourd'hui</span>`:p;return s`<div class="flow2${i==null?" two":""}${this._config.bulles===!1?" still":""}">
   ${i!=null?s`${f("sun","--nw-prod",d(i),"Production",i/1500,i<30)}${w("--nw-prod",g,[d(g),"en direct"])}`:p}
   ${f("home",r,d(l),"Maison",l/1500,!1,H)}
   ${w(r,_,j,u)}
   ${f("grid",r,`${h?"+":""}${d(_)}`,"R\xE9seau",_/1500,!u&&!h)}
   ${B}
  </div>`}_nowSection(e){let n=e.direct;if(!n)return p;if(!this._live(e)){if(n.prix==null||(e.contrat?.a_confirmer??[]).includes("option"))return p;let t=n.prochain_changement?` jusqu'\xE0 ${Y(new Date(n.prochain_changement.a))}`:"";return this._section("now","En ce moment",this._when(n),s`<div class="lines"><div class="line"><span class="ico" style="--c:var(--nw-grid)">${U("clock")}</span>
    <span>Le kWh coûte <b>${K(n.prix)} €</b>${this._when(n)?` ${this._when(n)}`:""}${t}.${n.couleur_demain?` Demain, jour ${n.couleur_demain}.`:""}</span></div></div>`)}return this._section("now","En ce moment",`${P(n.maison_w)}\xA0kW pour toute la maison`,this._nowBody(e))}_nowBody(e){return s`${this._nowHas("flux")?this._flow(e):p}
   ${this._nowHas("phrase")?s`<div class="lines"><div class="line"><span class="ico" style="--c:var(--nw-home)">${U("home")}</span><span>${this._nowSay(e,!0)}</span></div></div>`:p}`}_todaySection(e){let n=this._today(e,this._config.comparer!==!1);return n?this._section("today",n[0],n[1],n[2]):p}_today(e,n){let t=e.jusqu_ici;if(t){let l=new Date(t.jusqu_a).getHours(),u=this._config.chiffre!=="kwh"&&t.euros!=null&&t.hier_euros!=null,h=u?t.euros:t.kwh,g=u?t.hier_euros:t.hier_kwh,c=h-g,m=u?Math.abs(c)<.1:Math.abs(c)<.5,d=u?"\u20AC":"kWh",f=w=>u?$(w):A(w);return["Aujourd'hui","depuis minuit",s`<div class="big"><b>${f(h)} ${d}</b><span>${u?"d\xE9pens\xE9s":"consomm\xE9s"} depuis minuit</span></div>
    ${n?s`<p class="say">${m?s`Comme hier à la même heure.`:s`<b>${f(Math.abs(c))} ${d} de ${c>0?"plus":"moins"}</b> qu'hier à la même heure.`}</p>
    ${Ae([{n:"Aujourd'hui",v:h,txt:`${f(h)} ${d}`},{n:`Hier \xE0 ${Q(l)}`,v:g,txt:`${f(g)} ${d}`,muted:!0,soft:!0}],"--nw-home")}`:p}`]}let r=e.dernier_jour;if(!r)return;let i=this._config.chiffre!=="kwh"&&r.euros!=null;return[Fe(je(r.jour)),"toute la journ\xE9e",s`<div class="big"><b>${i?`${$(r.euros)} \u20AC`:`${A(r.kwh_achetes)} kWh`}</b><span>${i?"pour toute la journ\xE9e":"achet\xE9s au r\xE9seau"}</span></div>
   ${i?s`<p class="say"><b>${A(r.kwh_achetes)} kWh</b> achetés au réseau${r.soleil_couvre!=null?s` ; le soleil a couvert <b>${r.soleil_couvre} %</b> de la maison`:""}.</p>`:p}`]}_monthSection(e){let n=this._month(e,!0,this._config.comparer!==!1);return n?this._section("month","Ce mois-ci",n[0],n[1]):p}_month(e,n,t){let r=e.mois;if(!r)return;let i=new Date,l=r.euros??r.euros_energie,u=e.mois_an_dernier,h=n?e.projection:null,g=e.jour_facture??1,c=g>1&&r.debut?`depuis le ${Tt(r.debut.slice(0,10))} ${Ce[be(r.debut.slice(0,10)).getMonth()]}`:`depuis le 1er ${Ce[i.getMonth()]}`,m=t&&u?.euros!=null?g>1?` Un an plus t\xF4t, la m\xEAme p\xE9riode avait co\xFBt\xE9 ${$(u.euros)} \u20AC.`:` L'an dernier, ${Ce[i.getMonth()]} avait co\xFBt\xE9 ${$(u.euros)} \u20AC.`:"";return[c,s`<div class="big"><b>${l!=null?`${fe(l)} \u20AC`:`${A(r.kwh_achetes)} kWh`}</b><span>${l==null?"achet\xE9s au r\xE9seau":r.euros!=null?"abonnement compris":"sans l'abonnement"}</span></div>
   ${h!=null?s`<p class="say">Au même rythme, <b>environ ${$(h)} €</b> à la fin du mois.${m}</p>
    <div><div class="track" style="--c:var(--nw-ok)"><i style="width:${Math.min(100,(l??0)/h*100)}%"></i></div>
     <div class="track-l"><span>déjà <b>${$(l)} €</b></span><span>fin du mois <b>${$(h)} €</b></span></div></div>`:m?s`<p class="say">${m.trim()}</p>`:p}`]}_plain(e,n,t,r=""){return s`<ha-card class=${`part ${r}`}><div class="sec solo"><div class="nw-fold-head"><span class="nw-title">${this._config.name??e}</span><span class="nw-sum">${n}</span></div>${t}</div></ha-card>`}_empty(e,n,t){return s`<ha-card>${this._ans({ic:"home",c:"--nw-home",subject:this._config.name??e,period:"",msg:n,why:t,over:!1})}</ha-card>`}_nowCard(e){let n=e.direct;if(!n)return this._empty("En ce moment","Pas encore de mesure en direct","Hestia lit la puissance de la maison dans la page \xC9nergie.");if(!this._live(e))return this._plain("En ce moment",this._when(n),n.prix!=null?s`<div class="lines"><div class="line"><span class="ico" style="--c:var(--nw-grid)">${U("clock")}</span>
   <span>Le kWh coûte <b>${K(n.prix)} €</b>${this._when(n)?` ${this._when(n)}`:""}${n.prochain_changement?` jusqu'\xE0 ${Y(new Date(n.prochain_changement.a))}`:""}.</span></div></div>`:s`<p class="say">Sans puissance en direct, Hestia ne voit pas ce que tire la maison en ce moment.</p>`);let t=this._crest(e,this._config.name??"En ce moment",`${P(n.maison_w)} kW pour la maison`);return t?s`<ha-card class="part">${t}<div class="sec solo">${this._nowBody(e)}</div></ha-card>`:this._plain("En ce moment",`${P(n.maison_w)} kW pour toute la maison`,this._nowBody(e))}_todayCard(e){let n=this._today(e,this._show("comparer"));if(!n)return this._empty("Aujourd\u2019hui","Les premiers jours arrivent","Enedis envoie chaque journ\xE9e le lendemain.");let t=this._show("tuiles")?this._todayTiles(e):p,r=e.heures?.aujourdhui??[],i=oe(e.heures_creuses),l=h=>i.some(([g,c])=>h*60+30>=g&&h*60+30<c),u=this._show("heures")&&r.some(h=>h.achat!=null)?s`<div style=${this._order("heures")}>${le(r.map(h=>h.achat),"--nw-home",{pin:h=>`${A(h)} kWh`,bands:i.length?l:void 0})}${lt}</div>`:p;return this._plain(n[0],n[1],s`${n[2]}${t}${u}`)}_monthCard(e){let n=this._month(e,this._show("fin"),this._show("an_dernier"));return n?this._plain("Ce mois-ci",n[0],n[1]):this._empty("Ce mois-ci","Le mois commence","Hestia compte le mois d\xE8s ses premi\xE8res heures mesur\xE9es.")}_clockCard(e){let n=new Date,t=this._config.date===!1?"":Y(n),r=this._crest(e,this._name(),t,{clock:!0});return s`<ha-card>${r??s`<div class="head"><div style="min-width:0"><div class="nw-label">Énergie</div><div class="nw-title">${this._name()}</div></div>${t?s`<div class="when">${t}</div>`:p}</div>`}
   ${this._timed(e)?r?p:this._clock(e):s`<p class="say">L’horloge se dessine dès la première heure mesurée.</p>`}</ha-card>`}_mini(e){let n=e.direct,t=this._live(e),r=n?.bandeau,i=r?An[r.couleur]??"--nw-home":"--nw-home",l=this._config.valeurs?.length?this._config.valeurs:rt,u={puissance:t?`${P(n.maison_w)} kW`:null,prix:n?.prix!=null?t?`${$((n.achat_w??0)/1e3*n.prix)} \u20AC/h`:`${K(n.prix)} \u20AC/kWh`:null,soleil:e.equipement.soleil&&n?.soleil_w!=null?`${P(n.soleil_w)} kW de soleil`:null,jour:e.jusqu_ici?.euros!=null?`${$(e.jusqu_ici.euros)} \u20AC aujourd\u2019hui`:null,periode:this._when(n)?Fe(this._when(n).replace(/^en /,"")):null},h=l.filter(c=>at.some(([m])=>m===c)).map(c=>u[c]).filter(c=>!!c),g=this._config.mots===!1?"":[this._name(),r?.pastille].filter(Boolean).join(" \xB7 ");return s`<ha-card class="mini"><span class="ico" style="--c:var(${i})">${U("home")}</span>
   ${g?s`<span class="mw">${g}</span>`:p}
   <span class="mv">${h.length?h.map((c,m)=>s`<b class=${m?"":"first"}>${c}</b>`):s`<b>—</b>`}</span></ha-card>`}_go(e,n,t,r,i,l,u,h=!1){this._goKeys.push(e);let[g,c]=r.split(" \xB7 ");return s`<button class="go${h?" dim":""}" style="--c:var(${t})" @click=${()=>{this._open=e}}><span class="g-h"><span class="ico">${U(n)}</span><span class="g-t">${g}<small>${c}</small></span><span class="ar">›</span></span>
   <span class="g-v">${i}<small>${l}</small></span><span class="g-s">${u}</span></button>`}_goes(e){let n=[];this._goKeys=[];let t=e.jour;e.equipement.soleil&&t?.soleil_kwh!=null&&n.push(this._go("soleil","sun","--nw-sun","Soleil \xB7 aujourd'hui",A(t.soleil_kwh),"kWh produits",t.soleil_garde!=null?`La maison en a gard\xE9 ${t.soleil_garde}\xA0%.`:t.soleil_kwh>0?"Une partie de la production n'a pas \xE9t\xE9 mesur\xE9e.":"Rien encore aujourd'hui."));let r=e.cout_chauffage;r&&n.push(this._go("chauffage","flame","--nw-heat","Chauffage \xB7 ce mois-ci",r.mois.chauffage_eur!=null?$(r.mois.chauffage_eur):"\u2014","\u20AC",r.aujourdhui.chauffage_eur!=null?`Aujourd'hui ${$(r.aujourdhui.chauffage_eur)} \u20AC, compt\xE9 par Hestia Chauffage.`:"Compt\xE9 par Hestia Chauffage.")),e.veille&&n.push(this._go("veille","moon","--nw-watch","Veille \xB7 chaque nuit",String(e.veille.w),"W quand tout dort",e.veille.euros_par_an!=null?`Environ ${Ie(e.veille.euros_par_an)}\xA0\u20AC par an.`:"Ce que tire la maison quand tout dort."));let i=e.eau,l=e.direct?.fuite?.minutes;i&&n.push(this._go("eau","drop","--nw-water","Eau \xB7 ce mois-ci",i.mois_euros!=null?fe(i.mois_euros):M(i.mois_l,0),i.mois_euros!=null?"\u20AC":"litres",`${i.mois_euros!=null?`${M(i.mois_l,0)}\xA0litres. `:""}${l?`L'eau coule depuis ${Math.round(l)}\xA0min.`:"Pas de fuite."}`));let u=e.gaz;u&&n.push(this._go("gaz","flame","--nw-act","Gaz \xB7 ce mois-ci",u.mois.euros!=null?fe(u.mois.euros):M(u.mois.q,u.unite==="m\xB3"?1:0),u.mois.euros!=null?"\u20AC":u.unite,`${u.mois.euros!=null?`${M(u.mois.q,u.unite==="m\xB3"?1:0)} ${u.unite}. `:""}${u.mois.fin_de_mois!=null?`Environ ${$(u.mois.fin_de_mois)} \u20AC pour le mois.`:"Chauffage, cuisine et eau chaude ensemble."}`));let h=e.appareils_jour?.appareils?.[0];h&&n.push(this._go("appareils","plug","--nw-home","Appareils \xB7 aujourd'hui",A(h.kwh),`kWh \xB7 ${h.nom}`,"Celui qui a le plus consomm\xE9."));let g=e.pointe;g&&n.push(this._go("pointe","bolt","--nw-grid","Pointe \xB7 aujourd'hui",P(g.kw*1e3),"kW au plus fort",e.contrat?.kva?`Sur ${e.contrat.kva}\xA0kVA : ${g.part!=null&&g.part>=.7?"pr\xE8s de la limite":"de la marge"}.`:"L'heure la plus charg\xE9e."));let c=e.chauffe_eau;c&&n.push(this._go("chauffe_eau","heater","--nw-water",`Chauffe-eau \xB7 ${c.simulation?"simulation":"pilot\xE9"}`,(c.reserve_reelle??c.reserve)!=null?String(c.reserve_reelle??c.reserve):"\u2014","% de r\xE9serve",c.chauffer?Ln[c.raison]??"Il chauffe.":c.prochaine_chauffe?`Prochaine chauffe \xE0 ${Y(new Date(c.prochaine_chauffe))}.`:"Pas de chauffe pr\xE9vue."));let m=e.batterie_virtuelle;m?.niveau_kwh!=null&&n.push(this._go("batterie_virtuelle","battery","--nw-sun","Batterie virtuelle \xB7 en ce moment",M(m.niveau_kwh,0),"kWh de c\xF4t\xE9",this._vbatAhead(m)));let d=e.contrat;d?.option==="hphc"&&d.part_hc!=null?n.push(this._go("contrat","doc","--nw-benefit","Contrat \xB7 ce mois-ci",String(Math.round(d.part_hc*100)),ot(oe(e.heures_creuses))?"% la nuit":"% en heures creuses","de vos achats en heures creuses.")):d&&n.push(this._go("contrat","doc","--nw-benefit","Contrat \xB7 ce mois-ci",d.option==="tempo"?"Tempo":d.option==="hphc"?"HP / HC":"Base",d.kva?` \xB7 ${d.kva}\xA0kVA`:"",d.option==="base"&&d.prix_base!=null?`${K(d.prix_base)}\xA0\u20AC le kWh \xE0 toute heure.`:"Vos prix et vos heures."));let f=e.etiquette;f?.pret&&f.lettre&&f.kwh_m2!=null&&n.push(this._go("etiquette","home","--nw-home","\xC9tiquette \xB7 12 derniers mois",f.lettre,` \xB7 ${f.kwh_m2} kWh/m\xB2`,"La maison sur l\u2019\xE9chelle du DPE."));let w=new Map(this._goKeys.map((j,q)=>[j,n[q]]));return(this._config.rubriques??Ue).filter(j=>Ve.includes(j)).map(j=>w.get(j)??(this._config.grises?this._go(j,zt[j][0],zt[j][1],`${zt[j][2]} \xB7 pas encore`,"\u2014","","Rien \xE0 montrer pour l\u2019instant.",!0):void 0)).filter(j=>!!j)}_usage(e){let n=e.usage,t=ot(oe(e.heures_creuses)),r=t?"la nuit":"en heures creuses",i=n.appareils.find(z=>z.type==="chauffe_eau"&&z.euros_an>=2),l=z=>Math.round(z*100),u=n.part_hc_chauffe_eau!=null&&i&&n.part_hc_chauffe_eau-n.part_hc>=.02?n.part_hc_chauffe_eau:null,h=e.contrat?.part_hc,g=s`<div class="u-gauge"><p class="u-k">Vos achats pris ${r}</p>
    <p class="u-v"><b>${l(n.part_hc)} %</b>${u!=null?s`<span>→ <b class="ok">${l(u)} %</b> avec le chauffe-eau ${r}</span>`:p}</p>
    <div class="track" style="--c:var(--nw-cold)">${u!=null?s`<i class="next" style="width:${u*100}%"></i>`:p}<i style="width:${n.part_hc*100}%"></i>
     ${n.seuil_hc!=null?s`<span class="mark" style="left:${Math.min(100,n.seuil_hc*100)}%"></span>`:p}</div>
    <div class="track-l"><span>sur 12 mois</span>${n.seuil_hc!=null?s`<span>rentable dès <b>${l(n.seuil_hc)} %</b></span>`:p}</div>
    ${h!=null&&Math.abs(h-n.part_hc)>=.05?s`<p class="u-n">Ce mois-ci : ${l(h)} %.${h<n.part_hc&&i?" En hiver, le chauffe-eau chauffe sans soleil, en heures pleines.":""}</p>`:p}</div>`,c=n.puissance,m=c?.plus_bas,d=c&&m&&Oe(this._config.usage,ke).includes("puissance")?s`<p class="u-n u-kva">${m.jours_au_dessus===0&&m.euros_an!=null&&m.euros_an>=5?s`Puissance : <b>${m.kva} kVA suffiraient</b>, ${M(m.euros_an,0)} € de moins par an d'abonnement. Votre plus forte pointe : ${P(c.pointe_w)} kW.`:s`Puissance : <b>gardez ${c.kva} kVA</b>. La maison a dépassé ${m.kva} kW ${m.jours_au_dessus} jour${m.jours_au_dessus>1?"s":""} en 12 mois.`}</p>`:p,f=n.base_de_plus,w=i!=null&&f!=null&&f<0&&i.euros_an>-f,_=f==null?p:f>=0?s`<div class="u-verdict good"><p class="u-k">Votre option heures creuses</p><p class="u-big">C'est la bonne</p>
    <p class="u-n">En Base, ces 12 mois auraient coûté <b>${$(f)} € de plus</b>.${i?s` Avec le chauffe-eau ${r}, l'écart passerait à <b>${M(f+i.euros_an,0)} €</b>.`:""}</p>${d}</div>`:s`<div class="u-verdict"><p class="u-k">Votre option heures creuses</p><p class="u-big">${w?"Rentable, si\u2026":"La Base co\xFBterait moins"}</p>
    <p class="u-n">En Base, ces 12 mois auraient coûté <b>${$(-f)} € de moins</b>.${w?` Avec le chauffe-eau ${r}, les heures creuses redeviendraient rentables.`:""}</p>${d}</div>`,j=_===p?c&&m?s`<div class="u-verdict"><p class="u-k">Votre contrat</p>${d}</div>`:p:s`${_}`,q=e.direct,E=q?.prix!=null&&!(e.contrat?.a_confirmer??[]).includes("option")?s`<p class="u-n u-now">Le kWh maintenant : <b>${K(q.prix)} €</b>${this._when(q)?`, ${this._when(q)}`:""}${q.prochain_changement?` jusqu'\xE0 ${Y(new Date(q.prochain_changement.a))}`:""}.</p>`:p,k=Oe(this._config.usage,ke);return s`<div class="usage">${k.includes("prix")?E:p}<div class="u-top">${k.includes("jauge")?g:p}${k.includes("option")?j:k.includes("puissance")&&c&&m?s`<div class="u-verdict"><p class="u-k">Votre contrat</p>${d}</div>`:p}</div></div>`}_machines(e){let n=e.usage;if(!n?.appareils.length)return p;let t=!!e.equipement.soleil,r=ot(oe(e.heures_creuses)),i=d=>Math.round(d*100),l=n.prix,u=s`${t&&l.soleil!=null?s`Au soleil, un kWh ne coûte que la revente perdue, <b>${K(l.soleil)} €</b> ; `:""}${r?"la nuit":"en heures creuses"}, <b>${K(l.hc)} €</b> ; en heures pleines, <b>${K(l.hp)} €</b>.`,h=s`<div class="mach">${n.appareils.map(d=>s`<span class="mn">${d.nom}<small>${A(d.kwh)} kWh par an</small></span>
    <span class="stack" role="img" aria-label="${t?`${i(d.soleil)}\xA0% au soleil, `:""}${i(d.nuit)} % ${r?"la nuit":"en heures creuses"}, ${i(d.pleines)} % en heures pleines">${t?s`<i style="width:${d.soleil*100}%;--c:var(--nw-sun)"></i>`:p}<i style="width:${d.nuit*100}%;--c:var(--nw-cold)"></i><i style="width:${d.pleines*100}%;--c:var(--nw-home)"></i></span>
    <span class="me">${d.euros_an>=1?s`<b>${M(d.euros_an,0)} €</b><small>par an</small>`:s`<small>rien à gagner</small>`}</span>`)}</div>
   <div class="nw-legend">${t?s`<span><i style="--c:var(--nw-sun)"></i>au soleil</span>`:p}<span><i style="--c:var(--nw-cold)"></i>${r?"la nuit":"en heures creuses"}</span><span><i style="--c:var(--nw-home)"></i>en heures pleines</span></div>`,g=n.soleil_mois.filter(d=>d.sur>=20),c="JFMAMJJASOND",m=t&&g.length>=6?this._enc("Du soleil en trop, mois par mois",`Les jours o\xF9 le soleil en trop suffit pour une machine. Les autres jours, Hestia dit d'attendre ${r?"la nuit":"les heures creuses"}, d'apr\xE8s la pr\xE9vision du jour.`,s`<div class="smonths">${g.map(d=>s`<span class="sm" title="${d.jours} jours sur ${d.sur}"><i style="height:${Math.max(4,d.jours/d.sur*100)}%"></i><small>${c[Number(d.mois.slice(5))-1]}</small></span>`)}</div>`,{id:"soleil_mois",wide:!0}):p;return s`${this._enc("Quand tournent vos machines",u,h,{id:"machines",wide:!0,aside:"12 derniers mois"})}${m}`}_coachOf(e){let n=e.economies;if(!n)return null;let t=this._span??this._config.periode??"jour";return n[t]??n.jour??n.semaine??n.mois??null}_coachSum(e){let n=this._coachOf(e);return n.lettre?`not\xE9 ${n.lettre}, ${n.titre.toLowerCase()}`:n.titre.toLowerCase()}_coach(e){let n=this._coachOf(e),t=e.economies,r=n.periode,i=w=>this._parts?this._parts.includes(w):w==="note"?this._config.note!==!1:w==="pour_a"?this._config.pour_a!==!1:!0,l=w=>w.replace(/ ([:;!?%€])/g,"\xA0$1").replace(/(\d) (?=(W|kWh|h|€)(\s|$|[ .,:]))/g,"$1\xA0"),u=s`<div class="co-tabs" role="tablist">${rs.filter(([w])=>t[w]).map(([w,_])=>s`<button role="tab" aria-selected=${String(w===r)} class=${w===r?"on":""} @click=${()=>{this._span=w}}>${_}</button>`)}</div>`,h=n.ecart==null||n.ecart===0?n.ecart===0?s`<span class="co-trend">Même note ${xn[r]}.</span>`:p:s`<span class="co-trend ${n.ecart>0?"up":"down"}">${n.ecart>0?"\u25B2":"\u25BC"} ${Math.abs(n.ecart)} point${Math.abs(n.ecart)>1?"s":""} de ${n.ecart>0?"plus":"moins"} ${xn[r]}.</span>`,g=s`<div class="co-head">${n.lettre?s`<span class="co-mark lt-${n.lettre}" role="img" aria-label="Note ${n.lettre}, ${n.note} sur 100"><b>${n.lettre}</b><small>${n.note} / 100</small></span>`:p}
   <div class="co-say"><span>${l(n.resume)}</span>${h}</div></div>`,c=n.tuiles.length?s`<div class="co-tiles">${n.tuiles.map(w=>s`<div class="co-tile"><span class="co-tn">${w.nom}${w.lettre?s`<i class="lt-${w.lettre}">${w.lettre}</i>`:p}</span>
   <b>${l(w.valeur)}</b><small>${w.texte}</small></div>`)}</div>`:p,m=n.appareils.length?s`<div class="co-rows"><span class="co-h">Ce qui s'est passé${r==="jour"?" hier":""}</span>${n.appareils.map(w=>s`<div class="co-row">
   <span class="co-nm">${w.nom}</span><span class="co-was">${l(w.passe)}</span><span class="co-ar" aria-hidden="true">→</span>
   <span class="co-bt${w.gain?"":" calm"}">${l(w.mieux)}</span><span class="co-g">${w.gain?s`<b>${$(w.gain)} €</b>`:s`<small>—</small>`}</span></div>`)}</div>`:p,d=n.pour_a?s`<div class="co-toa"><b>Pour passer en A</b><span>${l(n.pour_a)}</span></div>`:p,f=(e.pistes??[]).filter(w=>!w.maintenant&&!w.zones);return s`<div class="coach">${u}${i("note")?g:p}${i("tuiles")?c:p}${i("appareils")?m:p}${i("pour_a")?d:p}
   ${i("note")?s`<p class="co-foot">La note suit l'échelle de Hestia Confort : A à partir de 85, puis B, C, D, E. Elle ne juge que ce que vous pouvez changer.${e.cout_chauffage?" Le chauffage est jug\xE9 par Hestia Chauffage.":""}</p>`:p}
   ${f.length&&i("autres")?s`<div class="pistes">${f.map(w=>this._piste(w))}</div>`:p}</div>`}_saySave(e){return s`Pour économiser : ${e.titre.charAt(0).toLowerCase()+e.titre.slice(1)}, <b>${M(e.euros_an,0)} € ${e.unite??"par an"}</b>.`}_better(e){let n=g=>g.replace(/ ([:;!?%€])/g,"\xA0$1").replace(/(\d) (?=(W|kWh|h|centimes)(\s|$|[ .,:]))/g,"$1\xA0").replace(/ h (\d)/g,"\xA0h\xA0$1"),[t,r]=kn[e.id]??["home","--nw-home"],i=e.zones?$n(e):t,l=e.rubrique&&Ve.includes(e.rubrique)?e.rubrique:void 0,u=e.gain??e.euros_an,h=s`<span class="ico" style="--c:var(${r})">${U(i)}</span><span class="bt">${e.nom??e.titre}</span>
   <span class="bn"><small>${e.zones?"D'habitude":"Aujourd'hui"}</small>${n(e.maintenant)}</span>
   <span class="ba" aria-hidden="true">→</span>
   <span class="bm"><small>Mieux</small>${n(e.mieux??"")}</span>
   ${u!=null?s`<span class="pe"><b>${M(u,0)} €</b><small>${n(e.sous??e.unite??"par an")}</small></span>`:p}
   ${e.zones?this._frise(e):p}`;return l?s`<button class="piste wide" style="--c:var(${r})" @click=${()=>{this._open=l}}>${h}</button>`:s`<div class="piste wide" style="--c:var(${r})">${h}</div>`}_frise(e){let n=e.zones,t=m=>n.find(d=>d[0]<=m%1440&&m%1440<d[1])?.[2]??"hp",r=e.lancer??null,i=$n(e),l=(e.departs??[]).map(([m])=>({m,tone:_n[t(m)][0],ic:i,good:!1}));if(r!=null){let m=l.find(d=>Math.min(Math.abs(d.m-r),1440-Math.abs(d.m-r))<=90);m?(m.good=!0,m.tone="--nw-benefit"):l.push({m:r,tone:"--nw-benefit",ic:"check",good:!0})}l.sort((m,d)=>m.m-d.m);let u=l.some((m,d)=>d>0&&m.m-l[d-1].m<240),h=m=>m/1440*100,g=m=>h(m)<7?"l":h(m)>93?"r":"",c=e.jours&&e.jours<365?`les ${Math.round(e.jours/30)} derniers mois`:"les 12 derniers mois";return s`<span class="fr${u?" tight":""}" aria-hidden="true">
   <span class="fr-pins">${l.map(m=>s`<span class="fr-pin ${g(m.m)}${m.good?" good":""}" style="left:${h(m.m).toFixed(2)}%;--tone:var(${m.tone})"><span class="chip">${m.good&&m.ic!=="check"?s`${U("check")}${U(m.ic)}`:U(m.ic)}<span class="fr-h">${Rt(m.m)}</span></span><span class="stem"></span></span>`)}</span>
   <span class="fr-lane">${n.map(([m,d,f])=>{let[w,_,j]=_n[f],q=(d-m)/60;return s`<span class="fr-seg" style="flex:${d-m};--tone:var(${w})">${_&&q>=2?U(_):p}${q>=4?s`<span class="w">${j}</span>`:p}</span>`})}</span>
   <span class="hrs-x"><span>0 h</span><span>6 h</span><span>12 h</span><span>18 h</span><span>24 h</span></span>
   <span class="fr-say">${e.departs?.length?s`<span><i>${U(i)}</i>ses départs habituels, sur ${c}</span>`:s`<span>il démarre à toute heure, sur ${c}</span>`}${r!=null?s`<span><i class="ok">${U("check")}</i>l'heure à viser</span>`:p}</span>
  </span>`}_piste(e){let[n,t]=kn[e.id]??["home","--nw-home"],r=e.rubrique&&Ve.includes(e.rubrique)?e.rubrique:void 0,i=s`<span class="ico" style="--c:var(${t})">${U(n)}</span><span class="pt">${e.titre}</span><span class="pw">${e.pourquoi}</span>
   ${e.euros_an!=null?s`<span class="pe"><b>${M(e.euros_an,0)} €</b><small>${e.unite??"par an"}</small></span>`:p}`;return r?s`<button class="piste" style="--c:var(${t})" @click=${()=>{this._open=r}}>${i}</button>`:s`<div class="piste" style="--c:var(${t})">${i}</div>`}_ups(e){let n=[];return(e.contrat?.a_confirmer??[]).includes("option")&&n.push(["doc","Un conseil sur votre contrat ?","Dites votre option et vos heures creuses dans les R\xE9glages : Hestia vous dira si elles rapportent."]),e.equipement.direct?e.equipement.appareils||n.push(["plug","Savoir ce qui consomme","Une prise mesur\xE9e sur le frigo ou le chauffe-eau : la veille appareil par appareil, l\u2019appareil oubli\xE9."]):n.push(["bolt","Les gestes au bon moment","Un module sur la prise du Linky : heures creuses, disjoncteur, le prix de l\u2019heure."]),n.map(([t,r,i])=>s`<div class="piste up"><span class="ico">${U(t)}</span><span class="pt">${r}</span><span class="pw">${i}</span></div>`)}_advice(e){if(this._coachOf(e)){let l=this._coachOf(e);return s`<ha-card>${this._ans({ic:"home",c:"--nw-home",subject:"Pour \xE9conomiser",period:l.titre.toLowerCase(),over:!1,...l.lettre?{val:l.lettre,cap:`${l.note} sur 100, ${l.evitable>0?`${$(l.evitable)} \u20AC \xE9vitables`:"rien \xE0 \xE9viter"}`}:{msg:l.titre}})}${this._coach(e)}</ha-card>`}let n=e.pistes??[],t=n.filter(l=>l.unite==="par an").reduce((l,u)=>l+(u.euros_an??0),0),r=t>0?{val:M(t,0),unit:"\u20AC",cap:"par an \xE0 gagner, au plus"}:n.length?{val:String(n.length),cap:`conseil${n.length>1?"s":""} pour vous`}:{msg:"Rien \xE0 changer pour l\u2019instant"},i=n.length?`${n.length>1?`${n.length} conseils tir\xE9s`:"Un conseil tir\xE9"} de vos 12 derniers mois, du plus rentable au moins rentable.`:"Hestia regarde chaque jour vos habitudes et votre contrat ; un conseil appara\xEEtra ici d\xE8s qu\u2019il vaut la peine.";return s`<ha-card>${this._ans({ic:"home",c:"--nw-home",subject:"Pour \xE9conomiser",period:"\xE0 froid, en euros",...r,why:i,over:!1})}
   ${this._show("autres")?s`<div class="pistes">${n.map(l=>this._piste(l))}${this._ups(e)}</div>`:p}</ha-card>`}_ans(e){return s`<div class="ans-k"><span class="ico" style="--c:var(${e.c})">${U(e.ic)}</span><span class="nw-title">${e.subject}</span><span class="per">${e.period}</span>
    ${e.pill?s`<span class="pastille" style="--c:var(${e.pill[1]})">${e.pill[0]}</span>`:p}
    ${e.over?s`<button class="d-close" aria-label="Fermer" @click=${()=>{this._open=void 0}}>×</button>`:p}</div>
   <div class="ans">${e.val!=null?s`<p class="hero"><b>${e.val}${e.unit?s`<small>${e.unit}</small>`:p}</b>${e.cap?s`<span>${e.cap}</span>`:p}</p>`:e.msg?s`<p class="ans-m">${e.msg}</p>`:p}${e.why?s`<p class="ans-w">${e.why}</p>`:p}</div>`}_enc(e,n,t,r={}){return this._show(r.id)?s`<div class="nw-panel${r.wide?" wide":""}" style=${this._order(r.id)}><div class="nw-panel-head"><h3><span>${e}</span></h3>${r.aside?s`<span class="aside">${r.aside}</span>`:p}</div>
   ${n?s`<p class="say">${n}</p>`:p}${t??p}${r.foot?s`<div class="foot">${r.foot}</div>`:p}</div>`:p}_until(e){let n=e.jusqu_ici;return n?`aujourd'hui, jusqu'\xE0 ${Q(new Date(n.jusqu_a).getHours())}`:"aujourd'hui"}_detail(e,n,t){switch(n){case"soleil":return this._sun(e,t);case"chauffage":return this._heat(e,t);case"veille":return this._night(e,t);case"eau":return this._water(e,t);case"gaz":return this._gas(e,t);case"appareils":return this._devices(e,t);case"pointe":return this._peak(e,t);case"chauffe_eau":return this._heater(e,t);case"etiquette":return this._label(e,t);case"batterie_virtuelle":return this._vbat(e,t);default:return this._contract(e,t)}}_sun(e,n){let t=e.jour,r=e.soleil_jour,i={ic:"sun",c:"--nw-sun",subject:"Soleil",period:this._until(e),over:n};if(!e.equipement.soleil||t?.soleil_kwh==null)return this._ans({...i,period:"aujourd'hui",msg:"Pas de panneaux dans la page \xC9nergie",why:"Ajoutez leur production dans la page \xC9nergie de Home Assistant : Hestia la lira."});if(t.soleil_kwh<.05)return this._ans({...i,msg:"Les panneaux n'ont encore rien produit",why:"Le soleil arrive : cette carte se remplit au fil des heures."});let l=t.revendu_kwh??0,u=Math.max(0,t.soleil_kwh-l),h=r?.plus_fort,g=(e.heures?.aujourdhui??[]).map(f=>f.soleil),c=e.panneaux,m=r?.groupes??[],d=c?.onduleur_muet_min?s`L'onduleur ne répond plus depuis <b>${c.onduleur_muet_min<120?`${c.onduleur_muet_min}\xA0min`:`${Math.round(c.onduleur_muet_min/60)} h`}</b>.`:c?.en_retrait?.length?s`<b>${c.en_retrait[0].nom}</b> produit ${c.en_retrait[0].pourcent_de_moins} % de moins que d'habitude : à regarder.`:s`Les <b>${m.length} groupes</b> ont produit comme d'habitude : aucun ne faiblit.`;return s`${this._ans({...i,val:A(t.soleil_kwh),unit:"kWh",cap:"produits par les panneaux",why:t.soleil_garde!=null?s`La maison en a gardé <b>${t.soleil_garde} %</b>.${l>=.05?s` Le reste, ${A(l)} kWh, est parti au réseau${t.revendu_euros!=null&&this._paid(e)?s` pour <b>${$(t.revendu_euros)} €</b>`:""}.`:""}`:p})}
   <div class="encs">
    ${this._enc("Heure par heure",h?s`Le soleil a donné le plus entre <b>${Q(h.h)} et ${Q(h.h+1)} : ${A(h.kwh)} kWh</b>. C'est à ces heures-là qu'une machine tourne au soleil.`:p,s`${le(g,"--nw-sun",{pin:f=>`${A(f)}\xA0kWh`})}${lt}`,{id:"heures",wide:!0})}
    ${this._enc("O\xF9 est parti le soleil",r?.prix_evite!=null&&this._paid(e)?s`Le garder vaut mieux que le vendre : il évite <b>${K(r.prix_evite)} €</b> le kWh, la revente n'en paie que <b>${K(e.contrat.revente)} €</b>.`:s`La maison en a gardé <b>${A(u)} kWh</b>.`,s`<div><div class="split"><i style="width:${u/t.soleil_kwh*100}%;--c:var(--nw-benefit)"></i><i style="width:${l/t.soleil_kwh*100}%;--c:var(--nw-sun)"></i></div>
      <div class="split-l"><span>gardé <b>${A(u)} kWh</b></span><span>${this._paid(e)?"vendu":"inject\xE9"} <b>${A(l)} kWh${t.revendu_euros!=null&&this._paid(e)?` \xB7 ${$(t.revendu_euros)}\xA0\u20AC`:""}</b></span></div></div>`,{id:"destination"})}
    ${m.length?this._enc("Chaque groupe de panneaux",d,Ae(qn(m.map(f=>({n:f.nom,v:f.kwh,txt:`${A(f.kwh)}\xA0kWh`})),f=>`${A(f)}\xA0kWh`),"--nw-sun"),{id:"groupes"}):p}
   </div>`}_heat(e,n){return e.cout_chauffage?this._heatCost(e.cout_chauffage,n):this._ans({ic:"flame",c:"--nw-heat",subject:"Chauffage",period:"ce mois-ci",over:n,msg:"Cette carte a besoin de Hestia Chauffage",why:"Sans Hestia Chauffage, elle reste cach\xE9e sur le tableau de bord. Install\xE9e, elle dit ce que co\xFBtent les radiateurs, le po\xEAle et le gaz pour chauffer."})}_heatCost(e,n){let t=e.mois,r=e.aujourdhui,i=e.hier,l=(d,f=!0)=>{let w=[...d.electrique_kwh?[s`${f?"R":"r"}adiateurs <b>${d.electrique_eur!=null?`${$(d.electrique_eur)} \u20AC`:`${A(d.electrique_kwh)} kWh`}</b>`]:[],...d.granules_kg?[s`${f&&!d.electrique_kwh?"P":"p"}oêle <b>${d.granules_eur!=null?`${$(d.granules_eur)} \u20AC`:`${M(d.granules_kg,0)} kg`}</b>`]:[]];return w.length?s`${w[0]}${w[1]?s`, ${w[1]}`:p}.`:p},u=[...t.electrique_eur!=null&&t.electrique_kwh?[{n:"Radiateurs",v:t.electrique_eur,txt:`${$(t.electrique_eur)} \u20AC`,sub:`${A(t.electrique_kwh)} kWh`}]:[],...t.granules_eur!=null&&t.granules_kg?[{n:"Po\xEAle",v:t.granules_eur,txt:`${$(t.granules_eur)} \u20AC`,sub:`${M(t.granules_kg,0)} kg`}]:[]],h=this._enc("Aujourd'hui et hier",s`Aujourd'hui <b>${r.chauffage_eur!=null?`${$(r.chauffage_eur)} \u20AC`:"\u2014"}</b> : ${l(r,!1)}${i?s` Hier <b>${i.chauffage_eur!=null?`${$(i.chauffage_eur)} \u20AC`:"\u2014"}</b> : ${l(i,!1)}`:p}`,p,{id:"jours"}),g=u.length>1?this._enc("Qui chauffe",s`Ce mois-ci, ${l(t,!1)}`,Ae(u,"--nw-heat"),{id:"qui"}):p,c=t.gagne_eur!=null&&t.gagne_eur>0?this._enc("Le po\xEAle fait gagner",s`Ce mois-ci, <b>${$(t.gagne_eur)} €</b> de moins qu'avec la même chaleur à l'électricité.`,p,{id:"poele"}):p,m=t.chauffage_eur!=null;return s`${this._ans({ic:"flame",c:"--nw-heat",subject:"Chauffage",period:"ce mois-ci",over:n,val:m?$(t.chauffage_eur):"\u2014",unit:m?"\u20AC":"",cap:"pour se chauffer",why:s`Compté par <b>Hestia Chauffage</b>, au prix de chaque heure${t.jours<new Date().getDate()?` (${t.jours} jours connus)`:""}.${m?"":" Une partie n'a pas encore de prix connu."}`})}
   <div class="encs">${h}${g}${c}</div>`}_label(e,n){let t=e.etiquette,r={ic:"home",c:"--nw-home",subject:"\xC9tiquette",period:"les 12 derniers mois",over:n};if(!t||!t.pret||!t.lettre||t.kwh_m2==null)return this._ans({...r,msg:t?.manque?.titre??"Pas encore d\u2019\xE9tiquette",why:t?.manque?.texte??"Elle se calcule avec la surface chauff\xE9e de Ma maison et un an de mesures."});let i=vn.find(l=>l[0]===t.lettre)?.[2]??"#888";return s`${this._ans({...r,val:String(t.kwh_m2),unit:"kWh/m\xB2",cap:"par an, sur l\u2019\xE9chelle du DPE",why:s`En <b>${t.lettre}</b>${t.suivante?s`, à <b>${t.suivante.ecart} kWh/m²</b> du ${t.suivante.lettre}`:p}.${t.epoque?` ${t.epoque.texte}`:""}${t.dpe?` Votre DPE officiel : ${t.dpe}.`:""}`})}
   ${this._show("echelle")?s`<div class="lbl-row"><span class="lbl-arrow" style=${`background:${i}`}>${t.lettre}</span>
    <div class="lbl-scale" aria-hidden="true">${vn.map(([l,,u])=>s`<i class=${l===t.lettre?"on":""} style=${`background:${u}`}></i>`)}</div></div>`:p}
   ${this._show("maison")?t.maison&&t.maison.kwh_m2!==t.kwh_m2?s`<p class="lbl-foot">Toute la maison, cuisine, linge et écrans compris : ${t.maison.kwh_m2} kWh/m² (${t.maison.lettre}). Votre consommation réelle, pas un DPE.</p>`:s`<p class="lbl-foot">Votre consommation réelle, posée sur l’échelle du DPE : ce n’est pas un DPE.</p>`:p}`}_night(e,n){let t=e.veille,r=e.veille_historique??[],i={ic:"moon",c:"--nw-watch",subject:"Veille",over:n};if(!t)return this._ans({...i,period:"les derni\xE8res nuits",msg:"La veille n'est pas encore connue",why:"Il faut deux semaines de nuits mesur\xE9es heure par heure."});let l=t.nuit,u=t.evolution,h=(l?.appareils??[]).map(d=>({n:d.nom,v:d.w,txt:`${d.w}\xA0W`,sub:d.euros_par_an!=null?`${Ie(d.euros_par_an)}\xA0\u20AC par an`:void 0}));l?.sans_prise_w&&h.push({n:"Sans prise mesur\xE9e",v:l.sans_prise_w,txt:`${l.sans_prise_w}\xA0W`,sub:l.sans_prise_euros_par_an!=null?`${Ie(l.sans_prise_euros_par_an)}\xA0\u20AC par an`:void 0,dash:!0}),h.sort((d,f)=>f.v-d.v);let g=l&&h.length?this._enc("Ce qui tourne la nuit",l.sans_prise_w?s`Les prises mesurées expliquent <b>${l.mesure_w} W</b>. Les <b>${l.sans_prise_w} W</b> qui restent viennent d'appareils sans prise mesurée : c'est là qu'il faut chercher.`:s`Les prises mesurées expliquent toute la veille : <b>${l.mesure_w} W</b>.`,Ae(qn(h,d=>`${Math.round(d)}\xA0W`),"--nw-watch"),{id:"nuit",wide:!0,aside:"au plus calme de la nuit"}):p,c=u?Z(u.debut):"",m=r.length>1?this._enc("Nuit apr\xE8s nuit",u&&Math.abs(u.ecart_w)>=10?s`Elle est passée de <b>${u.debut_w} W à ${t.w} W</b> depuis le ${c}${u.ecart_euros_par_an!=null?s` : <b>environ ${Ie(Math.abs(u.ecart_euros_par_an))} € par an</b> de ${u.ecart_w<0?"moins":"plus"}`:""}.`:s`Elle reste autour de <b>${t.w} W</b> depuis le ${c}.`,s`${le(r.map(d=>d.w),"--nw-watch",{pin:d=>`${d}\xA0W`,max:Math.max(...r.map(d=>d.w))*1.09})}<div class="ticks"><span>${Tt(r[0].jour)} ${os[be(r[0].jour).getMonth()]}</span><span>cette nuit</span></div>`,{id:"nuits",wide:!0}):p;return s`${this._ans({...i,period:`les ${r.length>1?r.length:t.nuits} derni\xE8res nuits`,val:String(t.w),unit:"W",cap:"quand tout dort",why:t.euros_par_an!=null?s`La maison les tire jour et nuit, même sans rien allumer : <b>environ ${Ie(t.euros_par_an)} € par an</b>.`:"Ce fond tourne jour et nuit, m\xEAme sans rien allumer."})}
   <div class="encs">${g}${m}</div>`}_vbatAhead(e){let n=e.prevision;return n?n.vide_le?`Au rythme de l'an dernier, vide vers le ${Z(n.vide_le)}.`:`Au plus bas vers le ${Z(n.bas_le)} : environ ${M(n.bas_kwh,0)} kWh.`:"Le surplus gard\xE9 par votre fournisseur."}_vbat(e,n){let t=e.batterie_virtuelle,r={ic:"battery",c:"--nw-sun",subject:"Batterie virtuelle",over:n};if(!t)return this._ans({...r,period:"",msg:"Pas de batterie virtuelle",why:s`Urban Solar, MyLight… <a class="to-hub" href="/hestia/energie/reglages" @click=${it}>Réglez-la dans les Réglages ›</a>`});if(t.niveau_kwh==null)return this._ans({...r,period:"",msg:t.manque==="revente"?"La revente n\u2019est pas mesur\xE9e":"Il manque son niveau",why:t.manque==="revente"?"Ajoutez la revente dans la page \xC9nergie de Home Assistant : c\u2019est elle qui remplit la batterie.":s`Donnez le niveau de la dernière facture et sa date, ou un capteur. <a class="to-hub" href="/hestia/energie/reglages" @click=${it}>Réglages ›</a>`});let i=t.niveau_kwh,l=t.plus_haut,u=t.prevision,h=t.aujourdhui,g=t.annee,c=t.mois??[],m=Math.max(i,l?.kwh??0,1)*1.15,d=L=>`${Math.min(100,L/m*100)}%`,f=t.source==="capteur"?"Lu sur votre capteur.":t.depuis?`Recal\xE9e sur la facture du ${Z(t.depuis)}.`:"",w=u?.vide_le?`Assez jusqu\u2019au ${Z(u.vide_le)} environ.`:u?"Assez pour les mois qui viennent.":"",_=s`<div class="vtank"><i style="width:${d(i)}"></i>${l?s`<b style="left:${d(l.kwh)}"><span>plus haut : ${M(l.kwh,0)} kWh</span></b>`:p}
   ${u&&!u.vide_le?s`<em style="left:${d(u.bas_kwh)}"><span>vers le ${Z(u.bas_le)} : ~${M(u.bas_kwh,0)}</span></em>`:p}</div>`,j=(L,O,I,ee,b)=>s`<div class="cstat" style="--c:var(${O})"><span><i></i>${L}</span><b>${I}<small class="u"> ${ee}</small></b>${b}</div>`,q=h?s`<p class="cday">Aujourd’hui</p><div class="cstats">
   ${j("Mis de c\xF4t\xE9","--nw-sun",A(h.entre_kwh),"kWh",s`<small>le soleil revendu, gardé</small>`)}
   ${j("Repris","--nw-cold",A(h.repris_kwh),"kWh",h.repris_euros!=null?s`<small><strong>${$(h.repris_euros)} €</strong> d’acheminement</small>`:p)}
   ${h.economise_euros!=null?j("\xC9conomis\xE9","--nw-benefit",$(h.economise_euros),"\u20AC",g?.economise_euros!=null?s`<small><strong>${$(g.economise_euros)} €</strong> depuis le 1er janvier</small>`:p):p}</div>`:p,E=["janv.","f\xE9vr.","mars","avr.","mai","juin","juil.","ao\xFBt","sept.","oct.","nov.","d\xE9c."],k=c.map(L=>E[be(L.mois).getMonth()]),z=t.jour_facture??1,B=z>1?`Du ${z} au ${z-1} du mois suivant, comme votre facture. `:"",H=Math.max(...c.flatMap(L=>[L.entre_kwh,L.repris_kwh]),0)*1.15||1,v=c.length?this._enc("Mois par mois",`${B}Ce que le soleil y a mis, et ce que vos achats en ont repris.`,s`${le(c.map(L=>L.entre_kwh),"--nw-sun",{pin:L=>`${M(L,0)} kWh`,max:H})}${le(c.map(L=>L.repris_kwh),"--nw-cold",{pin:L=>`${M(L,0)} kWh`,max:H})}
    <div class="ticks days">${k.map(L=>s`<span>${L}</span>`)}</div>
    <div class="nw-legend"><span><i style="--c:var(--nw-sun)"></i>mis de côté</span><span><i style="--c:var(--nw-cold)"></i>repris</span></div>`,{id:"mois",aside:String(new Date().getFullYear())}):p,y=g?.achats_plein_tarif,D=g?this._enc("L\u2019ann\xE9e",l?s`Au plus haut : <b>${M(l.kwh,0)} kWh</b>, le ${Z(l.jour)}.`:p,s`<div class="gas-bill"><div><span>Charge la plus forte</span><b>${M(g.charge_max_kw,1)} kW</b></div><div><span>Reprise la plus forte</span><b>${M(g.reprise_max_kw,1)} kW</b></div>
    <div><span>Repris depuis le 1er janvier</span><b>${M(g.repris_kwh,0)} kWh</b></div></div>
    ${y?s`<p class="say">Achats payés au prix plein :</p>${Ae([{n:"sans la batterie",v:y.sans,txt:`${y.sans} %`},{n:"avec",v:y.avec,txt:`${y.avec} %`}],"--nw-cold")}`:p}`,{id:"annee",aside:"depuis le 1er janvier"}):p;return s`${this._ans({...r,period:"en ce moment",val:M(i,0),unit:"kWh de c\xF4t\xE9",cap:w||p,why:f})}
   ${this._show("reservoir")?_:p}${this._show("aujourdhui")?q:p}<div class="encs">${v}${D}</div>`}_gas(e,n){let t=e.gaz,r=new Date,i={ic:"flame",c:"--nw-act",subject:"Gaz",over:n};if(!t)return this._ans({...i,period:"ce mois-ci",msg:"Pas de compteur de gaz",why:"Ajoutez-le dans la page \xC9nergie de Home Assistant : Hestia le lira."});let l=t.mois,u=t.jours??[],h=Ce[r.getMonth()],g=t.unite==="m\xB3"?1:0,c=t.plus_gros,m=u.map((_,j)=>j===u.length-1?"auj.":u.length<=12||[0,7,14,21,28].includes(j)?String(be(_.jour).getDate()):""),d=e.cout_chauffage?" La part du chauffage est dans la carte Chauffage, compt\xE9e par Hestia Chauffage.":" Chauffage, cuisine et eau chaude ensemble.",f=l.euros!=null&&l.abonnement_euros!=null,w=f?s`<div class="gas-bill">
    <div><span>Gaz brûlé</span><b>${fe(l.gaz_euros)} €</b></div><div><span>Abonnement, depuis le 1er</span><b>${fe(l.abonnement_euros)} €</b></div>
    ${l.fin_de_mois!=null?s`<div><span>Fin du mois prévue</span><b>≈ ${$(l.fin_de_mois)} €</b></div>`:p}</div>`:p;return s`${this._ans({...i,period:`${h}, du 1er au ${r.getDate()}`,val:M(l.q,g),unit:t.unite,cap:l.euros!=null?s`soit <b>${fe(l.euros)} €</b>${l.abonnement_euros!=null?" abonnement compris":""}`:p,why:s`${l.fin_de_mois!=null?s`À ce rythme, <b>environ ${$(l.fin_de_mois)} €</b> pour ${h}.`:""}${d}`})}
   ${u.length?s`<div class="encs">${this._enc("Jour par jour",c?s`Le plus gros jour : <b>le ${Z(c.jour)}, ${M(c.q,g)} ${t.unite}</b>${c.euros!=null?`, soit ${$(c.euros)} \u20AC`:""}.`:p,s`${le(u.map(_=>_.q),"--nw-act",{pin:_=>`${M(_,g)} ${t.unite}`,part:u.length-1})}<div class="ticks days">${m.map(_=>s`<span>${_}</span>`)}</div>`,{id:"jours",wide:!0})}
    ${f?this._enc("La facture du mois",p,w,{id:"facture"}):p}</div>`:p}`}_water(e,n){let t=e.eau,r=new Date,i=e.direct?.fuite?.minutes,l={ic:"drop",c:"--nw-water",subject:"Eau",over:n};if(!t)return this._ans({...l,period:"ce mois-ci",msg:"Pas de compteur d'eau",why:"Ajoutez-le dans la page \xC9nergie de Home Assistant : Hestia le lira."});let u=t.jours??[],h=Ce[r.getMonth()],g=i?[`L'eau coule depuis ${Math.round(i)}\xA0min`,i>=60?"--nw-alert":"--nw-act"]:["Pas de fuite","--nw-benefit"],c=t.plus_gros,m=u.map((d,f)=>f===u.length-1?"auj.":u.length<=12||[0,7,14,21,28].includes(f)?String(be(d.jour).getDate()):"");return s`${this._ans({...l,period:`${h}, du 1er au ${r.getDate()}`,pill:g,val:M(t.mois_l,0),unit:"litres",cap:t.mois_euros!=null?s`soit <b>${fe(t.mois_euros)} €</b>`:p,why:s`${t.l_par_jour!=null?s`Environ <b>${M(t.l_par_jour,0)} litres par jour</b>. `:""}${t.prix_m3!=null?s`L'eau coûte ${K(t.prix_m3)} € le m³, soit <b>${K(t.euros_100_l)} € les 100 litres</b>.`:""}`})}
   ${u.length?s`<div class="encs">${this._enc("Jour par jour",c?s`Le plus gros jour : <b>le ${Z(c.jour)}, ${M(c.l,0)} litres</b>${c.euros!=null?`, soit ${$(c.euros)}\xA0\u20AC`:""}. Un jour qui sort du lot se voit tout de suite.`:p,s`${le(u.map(d=>d.l),"--nw-water",{pin:d=>`${M(d,0)}\xA0L`,part:u.length-1})}<div class="ticks days">${m.map(d=>s`<span>${d}</span>`)}</div>`,{id:"jours",wide:!0})}</div>`:p}`}_devices(e,n){let t=e.appareils_jour,r=e.direct?.en_marche??[],i={ic:"plug",c:"--nw-home",subject:"Appareils",period:this._until(e),over:n};if(!t||!t.appareils.length)return this._ans({...i,msg:"Aucun appareil mesur\xE9",why:"Ajoutez vos prises mesur\xE9es dans la page \xC9nergie de Home Assistant (consommation individuelle)."});let l=new Map(r.map(w=>[w.nom,w.w])),u=t.appareils[0],h=t.appareils.map(w=>({n:w.nom,v:w.kwh,txt:`${A(w.kwh)}\xA0kWh`,sub:w.euros!=null?`${$(w.euros)}\xA0\u20AC`:void 0,live:l.has(w.nom)?`${P(l.get(w.nom))}\xA0kW`:void 0}));for(let w of r)h.some(_=>_.n===w.nom)||h.push({n:w.nom,v:0,txt:"0 kWh",live:`${P(w.w)}\xA0kW`});let g=h.filter((w,_)=>this._config.appareils==="tous"||_<5||w.live),c=h.filter(w=>!g.includes(w)),m=c.reduce((w,_)=>w+_.v,0),d=c.length>1?"s":"",f=c.length||t.sans_prise_kwh?s`${c.length?s`Et ${c.length} autre${d} appareil${d} mesuré${d} : <b>${A(m)} kWh</b>. `:""}${t.sans_prise_kwh?s`Les ${A(t.sans_prise_kwh)} kWh restants viennent d'appareils sans prise mesurée.`:""}`:p;return s`${this._ans({...i,val:A(u.kwh),unit:"kWh",cap:s`<b>${u.nom}</b>, le plus gros`,why:s`Les appareils mesurés font <b>${A(t.mesure_kwh)} kWh</b> sur les ${A(t.maison_kwh)} kWh de la maison.`})}
   <div class="encs">${this._enc("Appareil par appareil",u.euros!=null?s`Ce que chacun a coûté depuis minuit, soleil déduit : ${u.nom} <b>${$(u.euros)} €</b>.`:"Ce que chacun a consomm\xE9 depuis minuit.",Ae(g,"--nw-home"),{id:"appareils",wide:!0,aside:r.length?s`<span class="live">en marche</span>`:p,foot:f})}</div>`}_peak(e,n){let t=e.pointe,r=e.contrat?.kva,i=(e.heures?.aujourdhui??[]).map(m=>m.achat),l={ic:"bolt",c:"--nw-grid",subject:"Pointe",period:"aujourd'hui",over:n};if(!t)return this._ans({...l,msg:"Pas encore d'heure mesur\xE9e aujourd'hui",why:"La pointe se lit heure par heure : il faut le compteur heure par heure."});let u=t.part!=null&&t.part>=.7,h=oe(e.heures_creuses),g=m=>h.some(([d,f])=>m*60+30>=d&&m*60+30<f),c=t.part==null?"":t.part<.5?"vous en \xEAtes loin":t.part<.8?"il reste de la marge":"vous en \xEAtes tout pr\xE8s";return s`${this._ans({...l,pill:r?u?["Pr\xE8s de la limite","--nw-act"]:["De la marge","--nw-benefit"]:void 0,val:P(t.kw*1e3),unit:"kW",cap:`pris au r\xE9seau entre ${Q(t.h)} et ${Q(t.h+1)}`,why:s`${r?s` Le compteur coupe au-delà de <b>${r} kVA</b> (environ ${r} kW) : ${c}.`:"L'heure la plus charg\xE9e de la journ\xE9e."}`})}
   <div class="encs">${this._enc("Heure par heure",t.part!=null?s`La barre la plus haute reste à <b>${Cn(t.part)} de la limite</b> : ${u?"deux gros appareils de plus pourraient faire couper le compteur":"rien ne risque de faire couper le compteur"}.`:p,s`${le(i,"--nw-grid",{pin:m=>`${P(m*1e3)}\xA0kW`,bands:h.length?g:void 0,tall:!0,...r?{max:r*1.07,limit:r,limitLabel:`limite ${r}\xA0kVA`}:{}})}${lt}
     <div class="nw-legend"><span><i style="--c:var(--nw-grid)"></i>pris au réseau, en moyenne sur l'heure</span>${h.length?s`<span><i style="--c:color-mix(in oklab, var(--nw-cold) 40%, transparent)"></i>heures creuses</span>`:p}</div>`,{id:"heures",wide:!0})}</div>`}async _force(e){try{await this._hass?.callWS({type:"hestia_energy/chauffe_eau_force",arret:e})}catch(n){console.warn("Hestia \xC9nergie : marche forc\xE9e refus\xE9e",n)}}_heater(e,n){let t=e.chauffe_eau,r={ic:"heater",c:"--nw-water",subject:"Chauffe-eau",period:"hier, aujourd\u2019hui, demain",over:n};if(!t)return this._ans({...r,msg:"Pas de chauffe-eau dans la page \xC9nergie",why:"Ajoutez sa prise mesur\xE9e dans la page \xC9nergie de Home Assistant (consommation individuelle) : Hestia pr\xE9parera son plan de chauffe."});let i=(t.simulation&&t.reserve_reelle!=null?t.plein_reel_le:t.plein_le)??null,l=i?(Date.now()-new Date(i).getTime())/36e5:null,u=t.simulation?["Simulation : rien n\u2019est command\xE9","--nw-watch"]:t.chauffer?["Chauffe","--nw-act"]:t.raison==="plein"?["Plein","--nw-benefit"]:l!=null&&l<24?["Chauffe du jour faite","--nw-benefit"]:["En attente","--nw-cold"],h=t.plan.slice(0,5),g=t.soleil_prevu==="prevision"?"la pr\xE9vision solaire de la page \xC9nergie":t.soleil_prevu==="nuages"?"les nuages pr\xE9vus par Hestia M\xE9t\xE9o":t.soleil_prevu==="habitude"?"la production habituelle des panneaux":null,c=this._enc("Ce qui s\u2019est pass\xE9, ce qui est pr\xE9vu",s`À gauche les 24 dernières heures, à droite les 24 prochaines. Une chauffe complète par jour, jusqu’à la coupure du thermostat : au soleil s’il y en a assez, sinon au moment le moins cher.`,ms(t),{id:"plan",wide:!0,foot:t.kwh_prevus!=null?s`Prévu d'ici demain soir : <b>${A(t.kwh_prevus)} kWh</b>${t.cout_prevu!=null?s`, soit <b>${$(t.cout_prevu)} €</b>`:""}.`:p}),m=h.length?this._enc("Les prochaines chauffes",p,s`<div class="whn">${h.map(S=>s`<div class="r">
    <i class="dot" style="--c:var(${ue[S.source]??"--nw-home"})"></i>
    <div class="w"><b>${Sn(S.debut,S.fin)}</b><small>${ct[S.source]??""}</small></div>
    <div class="v"><b>${$(S.euros)} €</b><small>${A(S.kwh)} kWh</small></div></div>`)}</div>`,{id:"prochaines"}):p,d=t.bilan.filter(S=>S.reel_kwh>=.05||S.hestia_kwh>=.05||(S.force_kwh??0)>=.05),f=d.reduce((S,G)=>S+G.reel_eur,0),w=d.reduce((S,G)=>S+G.hestia_eur,0),_=d.reduce((S,G)=>S+G.hc_eur,0),j=d.reduce((S,G)=>S+(G.force_eur??0),0),q=t.simulation?f:_,E=q-w,k=d.length,z=ne(new Date),B=t.simulation?"sans Hestia (ce que vous avez pay\xE9)":"en heures creuses seules",H=k?this._enc(t.simulation?"Ce que le plan aurait co\xFBt\xE9":"Ce que le plan a co\xFBt\xE9",t.simulation?s`Sans Hestia, votre chauffe-eau a coûté <b>${$(f)} €</b>. Avec le plan, il aurait coûté <b>${$(w)} €</b>${Math.abs(E)>=.005?s` : <b>${$(Math.abs(E))} € de ${E>0?"moins":"plus"}</b>`:""}.`:s`Avec le plan, <b>${$(w)} €</b>. En heures creuses seules, la même eau aurait coûté <b>${$(_)} €</b>${Math.abs(E)>=.005?s` : <b>${$(Math.abs(E))} € de ${E>0?"plus":"moins"}</b>`:""}.${j>=.005?s` Les marches forcées, comptées à part : <b>${$(j)} €</b>.`:""}`,s`${ds(d.map(S=>({n:S.jour===z?"aujourd\u2019hui":Z(S.jour),a:t.simulation?S.reel_eur:S.hc_eur,b:S.hestia_eur})))}
     <div class="nw-legend"><span><i style="--c:var(--nw-fg2)"></i>${B}</span><span><i style="--c:var(--nw-water)"></i>avec le plan de Hestia</span></div>`,{id:"cout",aside:`sur ${k} jour${k>1?"s":""}`,foot:t.simulation?"Le plan est rejou\xE9 sur la m\xEAme eau chaude, minute par minute : rien n\u2019a \xE9t\xE9 command\xE9.":p}):p,v=[];t.manque.includes("litres")&&v.push("le volume du ballon, pour une r\xE9serve juste"),t.manque.includes("prise")&&v.push("la prise qui le commande"),t.manque.includes("besoin")&&v.push("quelques jours encore, pour apprendre combien d\u2019eau chaude la maison tire");let y=this._enc("R\xE9glages",s`Mode <b>${ps[t.mode]??t.mode}</b>${t.simulation?" : Hestia montre ce qu\u2019il ferait, votre automatisation ne fait rien.":"."}
    ${t.suit===!1?s` <b>La prise ne suit pas le plan</b> : vérifiez l’automatisation.`:p}${v.length?s` Il manque ${v.join(", ")}.`:p}`,p,{foot:s`<div class="whf">${this._hass?.user?.is_admin===!1||this._config.marche_forcee===!1?p:s`<button type="button" class="whb" @click=${()=>void this._force(!!t.force_jusqu_a)}>${t.force_jusqu_a?`Arr\xEAter la marche forc\xE9e (jusqu\u2019\xE0 ${pt(new Date(t.force_jusqu_a))})`:"Chauffer maintenant"}</button>`}
    <a class="to-hub" href="/hestia/energie/chauffe-eau" @click=${it}>Régler le chauffe-eau ›</a></div>`,id:"reglages"}),D=t.simulation&&t.reserve_reelle!=null,L=D?t.reserve_reelle:t.reserve,O=D?t.reserve_reelle_kwh:t.reserve_kwh,I=t.sonde?"":", estim\xE9e",ee=l==null?"":l<1?`. Plein il y a ${Math.max(1,Math.round(l*60))} min`:`. Plein il y a ${En(l)}`,b=D?s`${t.phrase} <span class="ans-n">Le plan part du ballon qu’aurait Hestia en le pilotant : ${t.reserve??"\u2014"} %.</span>`:t.phrase,C=t.chauffer?Ln[t.raison]??"Il chauffe.":t.manque_a?`De l\u2019eau chaude jusqu\u2019\xE0 ${pt(new Date(t.manque_a))} environ.`:"Assez d\u2019eau chaude.",V=s`<div class="ans-k"><span class="ico" style="--c:var(--nw-water)">${U("heater")}</span><span class="nw-title">Chauffe-eau</span>
    <span class="pastille" style="--c:var(${u[1]})">${u[0]}</span>${n?s`<button class="d-close" aria-label="Fermer" @click=${()=>{this._open=void 0}}>×</button>`:p}</div>
   <div class="clock" data-level="ok">${hs(t,L)}
    <div class="ct"><p class="nw-label">En ce moment</p><p class="ctt">${C}</p>${b?s`<p class="ans-w">${b}</p>`:p}
     ${this._show("aujourdhui")?this._heaterTiles(t,L,O,l):p}
     <div class="nw-legend"><span><i class="ln" style="--c:var(--nw-water)"></i>eau chaude</span><span><i style="--c:var(--nw-sun)"></i>au soleil</span>
      <span><i style="--c:var(--nw-cold)"></i>heures creuses</span><span><i style="--c:var(--nw-home)"></i>heures pleines</span><span><i class="pl"></i>prévu</span></div></div></div>`;return s`${V}<div class="encs">${m}${this._heaterCost(t)}${y}${c}</div>`}_heaterTiles(e,n,t,r){let i=ne(new Date),l=(e.bilan??[]).find(f=>f.jour===i),u={};for(let f of e.passe??[])f[4]&&ne(new Date(f[0]))===i&&(u[f[4]]=(u[f[4]]??0)+(f[6]??0));let h=Object.values(u).reduce((f,w)=>f+w,0),g=l?.reel_kwh??0;if(h>0&&g>0)for(let f in u)u[f]=u[f]*g/h;let c=["soleil","soleil_partiel","heures_creuses","heures_pleines"].filter(f=>(u[f]??0)>=.05),m=e.plan[0],d=(f,w,_,j,q,E)=>s`<div class="cstat" style="--c:var(${w})"><span><i></i>${f}</span><b>${_}<small class="u"> ${j}</small></b>${q}${E}</div>`;return s`<p class="cday">Aujourd’hui</p><div class="cstats">
   ${d("Eau chaude","--nw-water",n!=null?String(n):"\u2014","%",t!=null?s`<small><strong>${A(t)} kWh</strong> sur ${A(e.capacite_kwh)}</small>`:p,s`<div class="cbar"><i style="flex:${n??0};background:var(--nw-water)"></i><i style="flex:${100-(n??0)}"></i></div>${r!=null?s`<div class="cbk"><span>plein il y a ${r<1?`${Math.max(1,Math.round(r*60))} min`:En(r)}</span></div>`:p}`)}
   ${d("Chauff\xE9","--nw-act",A(l?.reel_kwh??0),"kWh",l?s`<small><strong>${$(l.reel_eur)} €</strong> dépensés</small>`:p,c.length?s`<div class="cbar">${c.map(f=>s`<i style="flex:${u[f]};background:var(${ue[f]})"></i>`)}</div>
      <div class="cbk">${c.map(f=>s`<span><i style="background:var(${ue[f]})"></i>${A(u[f])} ${ct[f]}</span>`)}</div>`:p)}
   ${m?d("Pr\xE9vu","--nw-fg2",A(m.kwh),"kWh",s`<small><strong>${$(m.euros)} €</strong> ${ct[m.source]??""}</small>`,s`<div class="cbar"><i style="flex:1;background:var(${ue[m.source]??"--nw-home"})"></i></div><div class="cbk"><span>${Sn(m.debut,m.fin)}</span></div>`):p}
  </div>`}_heaterCost(e){let n=this._wspan??this._config.cout??"semaine",t=ne(new Date),r=[],i=0,l=0;if(n==="jour"){let g=(e.bilan??[]).find(f=>f.jour===t),c=Array.from({length:new Date().getHours()+1},()=>0);for(let f of e.passe??[]){let w=new Date(f[0]);ne(w)===t&&w.getHours()<c.length&&(c[w.getHours()]+=f[6]??0)}let m=c.reduce((f,w)=>f+w,0),d=g&&m>0?g.reel_eur/m:0;r=c.map((f,w)=>({n:w%6===0?Q(w):"",e:f*d,f:0})),i=g?.reel_eur??0,l=g?.force_eur??0}else{let g=n==="mois"?(e.mois??[]).map(([c,,m,d])=>({jour:c,e:m,f:d})):(e.bilan??[]).map(c=>({jour:c.jour,e:c.reel_eur,f:c.force_eur??0}));r=g.map(c=>({n:n==="mois"?String(Number(c.jour.slice(8))):new Date(c.jour+"T12:00").toLocaleDateString("fr-FR",{weekday:"short"}).replace(".",""),e:Math.max(0,c.e-c.f),f:c.f})),i=g.reduce((c,m)=>c+m.e,0),l=g.reduce((c,m)=>c+m.f,0)}let u=Math.max(...r.map(g=>g.e+g.f),.01),h=s`<span class="seg" role="group" aria-label="Période">${[["jour","Aujourd\u2019hui"],["semaine","Semaine"],["mois","Mois"]].map(([g,c])=>s`<button type="button" aria-pressed=${String(g===n)} @click=${()=>{this._wspan=g}}>${c}</button>`)}</span>`;return this._enc("Ce qu\u2019il a co\xFBt\xE9",p,s`<p class="wcost">${$(i)} €</p>
   <div class="wbars${r.length>10?" many":""}" style="grid-template-columns:repeat(${Math.max(1,r.length)},minmax(0,1fr))">${r.map(g=>s`<div>${g.f>0?s`<i class="f" style="height:${g.f/u*70}%"></i>`:p}<i style="height:${Math.max(2,g.e/u*70)}%"></i><small>${g.n}</small></div>`)}</div>
   <div class="nw-legend"><span><i style="--c:var(--nw-water)"></i>chauffes de Hestia : ${$(i-l)} €</span>${l>=.005?s`<span><i style="--c:var(--nw-peak)"></i>marches forcées : ${$(l)} €</span>`:p}</div>`,{id:"cout",aside:h})}_contract(e,n){let t=e.contrat,r=new Date,i={ic:"doc",c:"--nw-benefit",subject:"Contrat",period:"ce mois-ci",over:n},l=oe(e.heures_creuses),u=ot(l),h=t?.a_confirmer??[],g=s`${t?.kva?`Puissance : ${t.kva}\xA0kVA${h.includes("kva")?" (suppos\xE9e)":""}.`:""}${h.length?s` <a class="to-hub" href="/hestia/energie/reglages" @click=${it}>${h.includes("option")?h.length>1?"Option et puissance":"Option":"Puissance"} à confirmer dans les Réglages ›</a>`:p}`,c=[...t?.option==="hphc"?[["Heures pleines",t.prix_hp,"le kWh"],["Heures creuses",t.prix_hc,"le kWh"]]:t?.option==="base"?[["Le kWh",t.prix_base,"\xE0 toute heure"]]:[],[`Abonnement${t?.kva?` ${t.kva}\xA0kVA`:""}`,t?.abonnement_mois,"par mois"],["Revente du soleil",t?.revente,"le kWh"]],m=this._enc("Vos prix",t?.abonnement_mois!=null?s`L'abonnement, <b>${$(t.abonnement_mois)} € par mois</b>, se paie même sans rien consommer.`:p,s`<div class="hb list">${c.filter(H=>H[1]!=null).map(([H,v,y])=>s`<span class="n">${H}</span><span class="v">${y==="par mois"?$(v):K(v)} €<small>${y}</small></span>`)}</div>`,{id:"prix"});if(t?.option!=="hphc"){let H=t?.option==="base";return s`${this._ans({...i,...H&&t?.prix_base!=null?{val:K(t.prix_base),unit:"\u20AC",cap:`le kWh \xE0 toute heure, option Base${h.includes("option")?" (suppos\xE9e)":""}`}:{msg:`Option ${t?.option==="tempo"?"Tempo":"Base"}`},why:g})}
    <div class="encs">${m}</div>`}let d=e.heures_creuses?.length?e.heures_creuses.map(([H,v])=>`${we(H)} \xE0 ${we(v)}`).join(" et de "):null,f=r.getHours()*60+r.getMinutes(),w=t.prix_hp&&t.prix_hc?1-t.prix_hc/t.prix_hp:null,_=t.part_hc,j=t.seuil_hc,q=e.mois?.euros,E=t.base_euros!=null&&q!=null?t.base_euros-q:null,k=e.usage,z=k&&k.seuil_hc!=null?this._enc("Les heures creuses rapportent-elles ?",s`Sur 12 mois, <b>${Math.round(k.part_hc*100)} %</b> de vos achats sont tombés ${u?"la nuit":"en heures creuses"}${_!=null?` (ce mois-ci ${Math.round(_*100)} %)`:""}. Elles rapportent à partir de <b>${Math.round(k.seuil_hc*100)} %</b>${k.base_de_plus!=null?s` : en Base, vous auriez payé <b>${$(Math.abs(k.base_de_plus))} € de ${k.base_de_plus>=0?"plus":"moins"}</b>`:""}.`,s`<div><div class="track" style="--c:var(--nw-cold)"><i style="width:${k.part_hc*100}%"></i><span class="mark" style="left:${Math.min(100,k.seuil_hc*100)}%"></span></div>
    <div class="track-l"><span>vous <b>${Math.round(k.part_hc*100)} %</b></span><span>rentable dès <b>${Math.round(k.seuil_hc*100)} %</b></span></div></div>`,{id:"rentable"}):_!=null&&j!=null?this._enc("Les heures creuses rapportent-elles ?",s`Ce mois-ci, <b>${Math.round(_*100)} %</b> de vos achats sont tombés ${u?"la nuit":"en heures creuses"}. Elles rapportent à partir de <b>${Math.round(j*100)} %</b>${E!=null?s` : sans elles (option Base), vous auriez payé <b>${$(Math.abs(E))} € de ${E<0?"moins":"plus"}</b>`:""}.`,s`<div><div class="track" style="--c:var(--nw-cold)"><i style="width:${_*100}%"></i><span class="mark" style="left:${Math.min(100,j*100)}%"></span></div>
    <div class="track-l"><span>vous <b>${Math.round(_*100)} %</b></span><span>rentable dès <b>${Math.round(j*100)} %</b></span></div></div>`,{id:"rentable"}):p,B=e.heures_creuses?.[0];return s`${this._ans({...i,...B?{val:`${we(B[0])} \u2013 ${we(B[1])}`,cap:e.heures_creuses.length>1?`heures creuses, et de ${e.heures_creuses.slice(1).map(([H,v])=>`${we(H)} \xE0 ${we(v)}`).join(", ")}`:"les heures creuses"}:{msg:"Heures pleines et heures creuses"},why:s`${t.prix_hc!=null&&t.prix_hp!=null?s`${u?"La nuit":"En heures creuses"}, le kWh coûte <b>${K(t.prix_hc)} €</b> au lieu de <b>${K(t.prix_hp)} €</b>${u?" le jour":""}. `:""}${g}`})}
   <div class="encs">
    ${l.length?this._enc("Votre journ\xE9e",w!=null?s`En bleu, les heures creuses : tout ce qui peut attendre y coûte <b>${Cn(w)} de moins</b>.`:"En bleu, les heures creuses.",s`<div><div class="day">${l.map(([H,v])=>s`<i style="left:${H/14.4}%;width:${(v-H)/14.4}%"></i>`)}<span class="now" style="left:${f/14.4}%"></span></div>${lt}</div>`,{id:"journee",wide:!0,aside:`il est ${Y(r)}`}):p}
    ${m}${z}${this._machines(e)}
   </div>`}},Ln={soleil:"Il chauffe au soleil.",soleil_partiel:"Il chauffe, en partie au soleil.",heures_creuses:"Il chauffe en heures creuses.",heures_pleines:"Il chauffe en heures pleines.",eau_chaude_d_abord:"Il chauffe : l\u2019eau chaude d\u2019abord.",hygiene:"Chauffe compl\xE8te de la semaine.",boost:"Chauffe demand\xE9e."},ue={soleil:"--nw-sun",soleil_partiel:"--nw-act",heures_creuses:"--nw-cold",heures_pleines:"--nw-peak",base:"--nw-home"},ct={soleil:"au soleil",soleil_partiel:"en partie au soleil",heures_creuses:"en heures creuses",heures_pleines:"en heures pleines",base:"au prix de base"},ps={simulation:"Simulation",apprentissage:"Apprentissage",automatique:"Automatique",heures_creuses:"Heures creuses seules",vacances:"Vacances"},pt=o=>o.getMinutes()?Y(o):Q(o.getHours()),ne=o=>`${o.getFullYear()}-${String(o.getMonth()+1).padStart(2,"0")}-${String(o.getDate()).padStart(2,"0")}`;function Sn(o,a){let e=new Date(o),n=new Date(a),t=new Date,r=new Date(t);return r.setDate(r.getDate()+1),`${ne(e)===ne(t)?"":ne(e)===ne(r)?"demain, ":`le ${Z(ne(e))}, `}${pt(e)} \u2013 ${pt(n)}`}function ds(o){let a=Math.max(...o.flatMap(n=>[n.a,n.b]),0)||1,e=n=>`${Math.max(1,n/a*100)}%`;return s`<div class="duo">${o.map(n=>s`<span class="n">${n.n}</span>
  <span class="t"><i class="a" style="width:${e(n.a)}"></i><i class="b" style="width:${e(n.b)}"></i></span>
  <span class="v"><small>${$(n.a)} €</small><b>${$(n.b)} €</b></span>`)}</div>`}function ut(o,a){let e=[];return o.forEach((n,t)=>{let r=a(n);if(r==null)return;let i=e[e.length-1];i&&i[1]===t&&i[2]===r?i[1]=t+1:e.push([t,t+1,r])}),e}function En(o){if(o>=48)return`${Math.floor(o/24)} jours`;let a=Math.floor(o),e=Math.round((o-a)*60);return e===60?`${a+1} h`:e?`${a} h ${String(e).padStart(2,"0")}`:`${a} h`}var Me=9,zn=15;function hs(o,a){let e=new Date,n=new Date(e);n.setMinutes(0,0,0);let t=[];for(let v=-Me;v<zn;v++){let y=new Date(n.getTime()+v*36e5);t.push({k:v,h:y.getHours(),kwh:0,src:null,r:null,future:v>0})}let r=v=>Math.floor((new Date(v).getTime()-n.getTime())/36e5);for(let v of o.passe??[]){let y=t[r(v[0])+Me];y&&(y.kwh+=v[6]??(v[4]?o.puissance_kw/2:0),v[4]&&(y.src=v[4]),v[1]!=null&&(y.r=v[1]))}for(let v of o.courbe){let y=t[r(v[0])+Me];!y||y.k<=0||(v[5]&&(y.kwh+=o.puissance_kw/2,y.src=v[5]),y.r==null&&(y.r=v[1]))}let i=170,l=98,u=40,h=Math.max(.3,o.puissance_kw||2),g=v=>(v+Me-Me+.5)/24*Math.PI*2-Math.PI/2,c=(v,y)=>[i+Math.cos(g(v-.5))*y,i+Math.sin(g(v-.5))*y],m=(v,y)=>[i+Math.cos(g(v))*y,i+Math.sin(g(v))*y],d=v=>20+Math.max(0,Math.min(100,v))/100*(l-28),f=t.map(v=>{let[y,D]=m(v.k,l+4),L=v.kwh>.02?Math.min(1,v.kwh/h)*u:3,[O,I]=m(v.k,l+4+L);return T`<line x1=${y} y1=${D} x2=${O} y2=${I} class=${v.kwh>.02?v.future?"wf":"wp":"wn"} style=${v.kwh>.02?`stroke:var(${ue[v.src??""]??"--nw-home"})`:""}></line>`}),w=v=>v.filter(y=>y.r!=null).map((y,D)=>{let[L,O]=m(y.k,d(y.r));return`${D?"L":"M"}${L.toFixed(1)} ${O.toFixed(1)}`}).join(" "),_=w(t.filter(v=>v.k<=0)),j=w(t.filter(v=>v.k>=0)),[q,E]=c(0,l+u+10),[k,z]=c(0,l-8),B=t.filter(v=>v.h%6===0&&Math.abs(v.k)>2).map(v=>{let[y,D]=c(v.k,l+u+24);return T`<text x=${y} y=${D+4} text-anchor="middle">${v.h===0?"minuit":`${v.h} h`}</text>`}),H=d(o.reserve_min*100);return s`<svg class="dial wdial" viewBox="-10 -10 360 360" role="img" aria-label=${`Le chauffe-eau : ${a??"\u2014"} % d\u2019eau chaude. \xC0 gauche de l\u2019aiguille les ${Me} derni\xE8res heures, \xE0 droite les ${zn} prochaines.`}>
  <circle class="ring" cx=${i} cy=${i} r=${l}></circle>${f}
  <circle class="wmin" cx=${i} cy=${i} r=${H}></circle>
  ${_?T`<path class="wres" d=${_}></path>`:p}${j?T`<path class="wres fut" d=${j}></path>`:p}
  <path class="hand" d=${`M${k} ${z} L${q} ${E}`}></path><circle class="tip" cx=${q} cy=${E} r="4.5"></circle>
  <text class="wnow" x=${i} y=${E-12} text-anchor="middle">maintenant</text>${B}
  <text class="cv" x=${i} y="172">${a??"\u2014"} %</text><text class="cl" x=${i} y="194">eau chaude</text></svg>`}function ms(o){let a=(o.passe??[]).map(b=>({t:b[0],r:b[1],sun:b[2],off:b[3],src:b[4],past:!0,force:!!b[5]})),e=o.courbe.slice(0,48).map(b=>({t:b[0],r:b[1],sun:b[2],off:b[4],src:b[5],past:!1})),n=[...a,...e],t=n.length,r=a.length;if(e.length<2)return p;let i=b=>`${b/t*100}%`,l=b=>100-Math.max(0,Math.min(100,b)),u=Math.max(3,...n.map(b=>b.sun)),h=a.some(b=>b.sun>.05),g=e.some(b=>b.sun>.05),c=(b,C)=>{let V=`M${b},100`;for(let S=b;S<C;S++)V+=` L${S+.5},${100-n[S].sun/u*80}`;return V+` L${C},100 Z`},m=(b,C)=>{let V="",S=!1;for(let G=b;G<C;G++){let Je=n[G].r;if(Je==null){S=!1;continue}V+=`${S?" L":" M"}${G+.5},${l(Je)}`,S=!0}return V.trim()},d=r?m(0,r+1):"",f=m(r,t),w=b=>{let C=new Date(b.t);return C.getHours()*60+C.getMinutes()},_=o.plages??[],j=b=>_.some(([C,V])=>(b-C+1440)%1440<(V-C+1440)%1440),q=ut(n,b=>j(w(b))?"x":null),E=ut(n,b=>b.off?"hc":"hp"),k=ut(n,b=>b.src?`${b.past?"p":"f"}${b.src}`:null),z=ut(a,b=>b.force?"x":null),B=z.some(([b,C])=>a.slice(b,C).every(V=>!V.src)),H=n.length?new Date(n[0].t).getTime():0,v=18e5,y=(o.pleins??[]).map(b=>(new Date(b).getTime()-H)/v).filter(b=>b>=0&&b<=r),D=n.map((b,C)=>[C,w(b)]).filter(([b,C])=>C%360===0&&b>=2&&b<=t-3&&Math.abs(b-r)>=10),L=new Set(n.filter(b=>b.past).map(b=>b.src).filter(Boolean)),O=e.some(b=>b.src),I=Math.round(o.reserve_min*100),ee=_.map(([b,C])=>`${Rt(b)} \u2013 ${Rt(C)}`).join(", ");return s`<div class="whc" role="img" aria-label="Le chauffe-eau sur 48 heures : les 24 dernières heures, puis le plan des 24 prochaines">
   <div class="ya"><span class="t" style="top:0">100 %</span><span style="top:50%">50 %</span><span class="b" style="top:100%">0 %</span></div>
   <div class="plot">
    <svg viewBox="0 0 ${t} 100" preserveAspectRatio="none" aria-hidden="true">
     ${r?T`<rect x="0" y="0" width=${r} height="100" class="pst"></rect>`:p}
     ${q.map(([b,C])=>T`<rect x=${b} y="0" width=${C-b} height="100" class="hwr"></rect>`)}
     ${[0,50,100].map(b=>T`<line x1="0" x2=${t} y1=${l(b)} y2=${l(b)} class="gl"></line>`)}
     ${h?T`<path d=${c(0,r)} class="sun"></path>`:p}
     ${g?T`<path d=${c(r,t)} class="sun fut"></path>`:p}
     ${k.map(([b,C,V])=>T`<rect x=${b+.08} y="86" width=${C-b-.16} height="14" class=${V[0]==="f"?"fut":""} style="fill:var(${ue[V.slice(1)]??"--nw-home"});stroke:var(${ue[V.slice(1)]??"--nw-home"})"></rect>`)}
     ${z.map(([b,C])=>T`<rect x=${b+.08} y="80" width=${C-b-.16} height="20" class="frc"></rect>`)}
     <line x1="0" x2=${t} y1=${l(I)} y2=${l(I)} class="min"></line>
     ${d?T`<path d=${d} class="res"></path>`:p}
     ${f?T`<path d=${f} class="res fut"></path>`:p}
     ${y.map(b=>T`<line x1=${b} x2=${b} y1="0" y2="100" class="cut"></line>`)}
     ${r?T`<line x1=${r} x2=${r} y1="0" y2="100" class="now"></line>`:p}
    </svg>
    ${y.map(b=>s`<span class="cutl" style="left:${i(b)}">plein</span>`)}
    ${z.map(([b])=>s`<span class="frcl" style="left:${i(b)}">marche forcée</span>`)}
   </div>
   <div class="yl">prix</div>
   <div class="pb">${E.map(([b,C,V])=>s`<i class=${V} style="left:${i(b)};width:${i(C-b)}"></i>`)}</div>
   <div></div>
   <div class="tk">${D.map(([b,C])=>s`<span style="left:${i(b)}">${C===0?"minuit":Q(C/60)}</span>`)}<span class="nw" style="left:${i(r)}">maintenant</span></div>
  </div>
  <div class="nw-legend whl">
   <span><i class="ln" style="--c:var(--nw-water)"></i>eau chaude en réserve${r?" (pointill\xE9s : pr\xE9vue)":""}</span>
   ${y.length?s`<span><i class="ct"></i>plein : le thermostat a coupé</span>`:p}
   <span><i class="dsh"></i>jamais sous ${I} %</span>
   ${_.length?s`<span><i style="--c:color-mix(in oklab, var(--nw-water) 16%, transparent)"></i>quand vous tirez l'eau chaude (${ee})</span>`:p}
   ${h||g?s`<span><i style="--c:color-mix(in oklab, var(--nw-sun) 45%, transparent)"></i>soleil en trop${h&&g?" (mesur\xE9, puis pr\xE9vu)":h?", mesur\xE9":", pr\xE9vu"}</span>`:p}
   ${["soleil","soleil_partiel","heures_creuses","heures_pleines","base"].filter(b=>L.has(b)).map(b=>s`<span><i style="--c:var(${ue[b]})"></i>chauffé ${ct[b]}</span>`)}
   ${z.length?s`<span><i class="frc"></i>marche forcée${B?" : le ballon \xE9tait d\xE9j\xE0 plein, il n\u2019a presque rien pris":""}</span>`:p}
   ${O?s`<span><i class="pl"></i>chauffe prévue</span>`:p}
   <span>prix :</span><span><i style="--c:color-mix(in oklab, var(--nw-cold) 60%, transparent)"></i>heures creuses</span><span><i style="--c:color-mix(in oklab, var(--nw-peak) 45%, transparent)"></i>heures pleines</span>
  </div>`}customElements.get("hestia-energy-card")||customElements.define("hestia-energy-card",Ht);var dt=window;dt.customCards=dt.customCards??[];dt.customCards.some(o=>o.type==="hestia-energy-card")||dt.customCards.push({type:"hestia-energy-card",name:"Hestia \xC9nergie",description:"Le conseiller \xE9nergie de la maison : tuile, carte compl\xE8te, cartes de d\xE9tail.",preview:!0});})();
