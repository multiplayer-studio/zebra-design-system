import{a as C,i as I,A as w,b as l}from"./lit-element-D_R2mqmO.js";import{n as c,t as O}from"./property-Dm4jgkQH.js";import{r as E}from"./state-Dil1y_mb.js";import{e as T}from"./query-BApjzB0v.js";import"./icon-D1eK0fjK.js";import"./dropdown-DzDWKDKf.js";import"./icon-button-DyM33cAH.js";import"./menu-item-eGzeO7sI.js";const Z=C`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  /* ---- flavour ------------------------------------------------------------ */
  :host([flavour="accent"]) {
    --zds-breadcrumb-current: var(--foreground-link);
  }

  /* ---- trail -------------------------------------------------------------- */
  .list {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-2xs) var(--space-md);
  }

  /* ---- overflow ----------------------------------------------------------- */
  .overflow {
    display: flex;
    align-items: center;
    gap: var(--space-md);
  }

  .separator {
    flex: none;
    color: var(--foreground-primary);
  }
`,L=C`
  :host {
    display: flex;
    align-items: center;
    gap: var(--space-md);
    min-inline-size: 0;
    /* Every crumb stands at control/sm, so a full trail and a collapsed one
       are the same height (spec, updated 2026-11-29). */
    min-block-size: var(--control-sm);
  }

  :host([hidden]) {
    display: none;
  }

  .crumb {
    appearance: none;
    display: inline-flex;
    align-items: center;
    gap: var(--space-sm);
    margin: 0;
    padding: 0;
    border: none;
    border-radius: var(--radius-sm);
    background: none;
    color: var(--foreground-secondary);
    font-family: var(--body-medium-font-family), system-ui, sans-serif;
    font-size: var(--body-medium-font-size);
    font-weight: var(--body-medium-font-weight);
    line-height: var(--body-medium-line-height);
    letter-spacing: var(--body-medium-letter-spacing);
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  /* ---- state: CSS only ---------------------------------------------------- */
  .crumb:hover {
    color: var(--foreground-link);
  }

  .crumb:focus-visible {
    outline: var(--stroke-thick) solid var(--border-focus);
    outline-offset: var(--stroke-thick);
  }

  /* ---- current ------------------------------------------------------------ */
  :host([current]) .crumb {
    color: var(--zds-breadcrumb-current, var(--foreground-primary));
    cursor: default;
  }

  /* The glyph holds its colour through hover and focus, as drawn. */
  .icon,
  .separator {
    flex: none;
    color: var(--foreground-primary);
  }

  :host([current]) .icon {
    color: var(--zds-breadcrumb-current, var(--foreground-primary));
  }
`;var U=Object.defineProperty,G=Object.getOwnPropertyDescriptor,M=e=>{throw TypeError(e)},y=(e,t,r,s)=>{for(var o=s>1?void 0:s?G(t,r):t,h=e.length-1,p;h>=0;h--)(p=e[h])&&(o=(s?p(t,r,o):p(o))||o);return s&&o&&U(t,r,o),o},H=(e,t,r)=>t.has(e)||M("Cannot "+r),K=(e,t,r)=>t.has(e)?M("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),g=(e,t,r)=>(H(e,t,"access private method"),r),f,_,R;let u=class extends I{constructor(){super(...arguments),K(this,f),this.href=null,this.icon=null,this.current=!1,this.separator=!1}activate(){var e;(e=this.renderRoot.querySelector("a, button"))==null||e.click()}render(){return l`${g(this,f,R).call(this)}${this.separator?l`<zds-icon class="separator" name="chevron-right" size="small"></zds-icon>`:w}`}};f=new WeakSet;_=function(){return l`${this.icon?l`<zds-icon class="icon" name=${this.icon} size="small"></zds-icon>`:w}<span><slot></slot></span>`};R=function(){return this.current?l`<span part="crumb" class="crumb" aria-current="page">${g(this,f,_).call(this)}</span>`:this.href?l`<a part="crumb" class="crumb" href=${this.href}>${g(this,f,_).call(this)}</a>`:l`<button part="crumb" class="crumb" type="button">${g(this,f,_).call(this)}</button>`};u.styles=L;y([c({type:String})],u.prototype,"href",2);y([c({type:String})],u.prototype,"icon",2);y([c({type:Boolean,reflect:!0})],u.prototype,"current",2);y([c({type:Boolean,reflect:!0})],u.prototype,"separator",2);u=y([O("zds-breadcrumb-item")],u);var F=Object.defineProperty,J=Object.getOwnPropertyDescriptor,P=e=>{throw TypeError(e)},d=(e,t,r,s)=>{for(var o=s>1?void 0:s?J(t,r):t,h=e.length-1,p;h>=0;h--)(p=e[h])&&(o=(s?p(t,r,o):p(o))||o);return s&&o&&F(t,r,o),o},A=(e,t,r)=>t.has(e)||P("Cannot "+r),a=(e,t,r)=>(A(e,t,"read from private field"),r?r.call(e):t.get(e)),b=(e,t,r)=>t.has(e)?P("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,r),m=(e,t,r)=>(A(e,t,"access private method"),r),n,q,$,v,z,S,B,x,k,D,W,N;let i=class extends I{constructor(){super(...arguments),b(this,n),this.flavour="default",this.shape="rounded",this.maxItems=null,this.label="Breadcrumb",this.overflowLabel="Show hidden pages",this.hiddenItems=[],this.open=!1,b(this,v,()=>{const e=a(this,n,q),t=this.maxItems?Math.max(this.maxItems,2):e.length,r=Math.max(e.length-t,0);e.forEach((s,o)=>{s.slot=o===0?"leading":"",s.hidden=o>=1&&o<=r,s.current=o===e.length-1,s.separator=o<e.length-1,s.setAttribute("role","listitem")}),this.hiddenItems=e.slice(1,r+1)}),b(this,x,e=>{if(!this.open)return;const t=a(this,n,z),r={ArrowDown:t+1,ArrowUp:t-1,Home:0,End:-1};e.key in r&&(e.preventDefault(),m(this,n,S).call(this,r[e.key]))}),b(this,k,async e=>{const t=a(this,n,z)>=0;if(this.open=e.detail.open,!this.open){t&&m(this,n,B).call(this);return}await Promise.all(a(this,n,$).map(r=>r.updateComplete)),m(this,n,S).call(this,0)})}willUpdate(e){e.has("maxItems")&&a(this,v).call(this)}updated(){const e=this.renderRoot.querySelector("zds-icon-button");e==null||e.updateComplete.then(()=>{var t;return(t=e.renderRoot.querySelector("button"))==null?void 0:t.setAttribute("aria-haspopup","menu")})}render(){return l`<nav part="nav" aria-label=${this.label}>
      <div class="list" role="list">
        <slot name="leading" @slotchange=${a(this,v)}></slot>
        ${m(this,n,N).call(this)}
        <slot @slotchange=${a(this,v)}></slot>
      </div>
    </nav>`}};n=new WeakSet;q=function(){return[...this.children].filter(e=>e.localName==="zds-breadcrumb-item")};$=function(){return[...this.renderRoot.querySelectorAll("zds-menu-item")]};v=new WeakMap;z=function(){return a(this,n,$).indexOf(this.renderRoot.activeElement)};S=function(e){var s;const t=a(this,n,$),r=t[(e+t.length)%t.length];(s=r==null?void 0:r.renderRoot.querySelector("[tabindex]"))==null||s.focus()};B=function(){var e,t;(t=(e=this.renderRoot.querySelector("zds-icon-button"))==null?void 0:e.renderRoot.querySelector("button"))==null||t.focus()};x=new WeakMap;k=new WeakMap;D=function(e){this.dropdown&&(this.dropdown.open=!1),e.activate()};W=function(e){return[...e.childNodes].filter(t=>t.nodeType!==Node.COMMENT_NODE).map(t=>t.textContent).join("").trim()};N=function(){if(!this.hiddenItems.length)return w;const e=this.shape==="rounded";return l`<div class="overflow" role="listitem">
      <zds-dropdown compact .rounded=${e} @open-change=${a(this,k)} @keydown=${a(this,x)}>
        <zds-icon-button slot="trigger" flavour="outline-subtle" size="small" shape=${this.shape} icon="more-horizontal" .label=${this.overflowLabel} .expanded=${this.open}></zds-icon-button>
        ${this.hiddenItems.map(t=>l`<zds-menu-item leading-icon=${t.icon??w} ?rounded=${e} @click=${()=>m(this,n,D).call(this,t)}>${m(this,n,W).call(this,t)}</zds-menu-item>`)}
      </zds-dropdown>
      <zds-icon class="separator" name="chevron-right" size="small"></zds-icon>
    </div>`};i.styles=Z;d([c({type:String,reflect:!0})],i.prototype,"flavour",2);d([c({type:String,reflect:!0})],i.prototype,"shape",2);d([c({type:Number,attribute:"max-items"})],i.prototype,"maxItems",2);d([c({type:String})],i.prototype,"label",2);d([c({type:String,attribute:"overflow-label"})],i.prototype,"overflowLabel",2);d([E()],i.prototype,"hiddenItems",2);d([E()],i.prototype,"open",2);d([T("zds-dropdown")],i.prototype,"dropdown",2);i=d([O("zds-breadcrumb")],i);
