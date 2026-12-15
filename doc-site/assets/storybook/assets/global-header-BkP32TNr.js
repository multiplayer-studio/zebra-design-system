import{a as x,i as w,A as n,b as l}from"./lit-element-D_R2mqmO.js";import{n as s,t as S}from"./property-Dm4jgkQH.js";import{r as B}from"./state-Dil1y_mb.js";import"./divider-1SkGxRxf.js";import"./dropdown-DzDWKDKf.js";import"./icon-button-DyM33cAH.js";import"./search-BkrEbNAR.js";import"./avatar-8oBMecke.js";import"./icon-D1eK0fjK.js";const Z=x`
  :host {
    display: inline-flex;
  }

  :host([hidden]) {
    display: none;
  }

  .control {
    appearance: none;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    gap: var(--space-2xs);
    block-size: var(--control-md);
    margin: 0;
    padding: var(--space-2xs) var(--space-sm);
    border: var(--stroke-base) solid var(--interactive-neutral-border-default);
    border-radius: var(--radius-none);
    background: var(--interactive-neutral-background-default);
    color: var(--foreground-primary);
    font: inherit;
    cursor: pointer;
  }

  :host([rounded]) .control {
    border-radius: var(--radius-sm);
  }

  .control:hover:not(:disabled) {
    background: var(--interactive-neutral-background-hover);
  }

  .control:active:not(:disabled) {
    background: var(--interactive-neutral-background-pressed);
  }

  .control:focus-visible {
    background: var(--interactive-neutral-background-focused);
    border: var(--stroke-thin) solid var(--border-focus);
    outline: none;
  }

  .control:disabled {
    background: var(--interactive-neutral-background-disabled);
    border-color: var(--interactive-neutral-border-disabled);
    color: var(--interactive-ghost-foreground-disabled);
    cursor: not-allowed;
  }

  .username {
    font-family: var(--label-small-font-family), system-ui, sans-serif;
    font-size: var(--label-small-font-size);
    font-weight: var(--label-small-font-weight);
    line-height: var(--label-small-line-height);
    letter-spacing: var(--label-small-letter-spacing);
    white-space: nowrap;
  }
`;var L=Object.defineProperty,C=Object.getOwnPropertyDescriptor,_=e=>{throw TypeError(e)},v=(e,t,a,h)=>{for(var o=h>1?void 0:h?C(t,a):t,u=e.length-1,m;u>=0;u--)(m=e[u])&&(o=(h?m(t,a,o):m(o))||o);return h&&o&&L(t,a,o),o},N=(e,t,a)=>t.has(e)||_("Cannot "+a),M=(e,t,a)=>t.has(e)?_("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,a),T=(e,t,a)=>(N(e,t,"access private method"),a),b,k;let d=class extends w{constructor(){super(...arguments),M(this,b),this.username="Username",this.avatarSrc=null,this.initials=null,this.rounded=!1,this.disabled=!1,this.expanded=!1}render(){return l`
      <button
        part="control"
        class="control"
        type="button"
        ?disabled=${this.disabled}
        aria-haspopup="menu"
        aria-expanded=${this.expanded?"true":"false"}
      >
        <span class="username">${this.username}</span>
        <slot name="avatar" @slotchange=${T(this,b,k)}>
          <zds-avatar
            size="xxsmall"
            type=${this.avatarSrc?"photo":"initials"}
            src=${this.avatarSrc??n}
            initials=${this.initials??n}
            alt=""
            .showClose=${!1}
            .showStatus=${!1}
            .showRing=${!1}
          ></zds-avatar>
        </slot>
        <zds-icon name="expand-more" size="small"></zds-icon>
      </button>
    `}};b=new WeakSet;k=function(e){for(const t of e.target.assignedElements({flatten:!0}))t.localName==="zds-avatar"&&t.setAttribute("size","xxsmall")};d.styles=Z;d.shadowRootOptions={...w.shadowRootOptions,delegatesFocus:!0};v([s({type:String})],d.prototype,"username",2);v([s({type:String,attribute:"avatar-src"})],d.prototype,"avatarSrc",2);v([s({type:String})],d.prototype,"initials",2);v([s({type:Boolean,reflect:!0})],d.prototype,"rounded",2);v([s({type:Boolean,reflect:!0})],d.prototype,"disabled",2);v([s({attribute:!1})],d.prototype,"expanded",2);d=v([S("zds-user-profile")],d);const E=x`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  /* ---- bar --------------------------------------------------------------- */
  .bar {
    display: flex;
    align-items: stretch;
    gap: var(--space-gutter);
    box-sizing: border-box;
    padding: var(--space-sm);
    background: var(--surface-section);
    border: var(--stroke-base) solid var(--border-default);
    border-radius: var(--radius-none);
    color: var(--foreground-primary);
  }

  /* Only a floating bar rounds its own corners (rounded and not anchored). */
  .bar[data-floating] {
    border-radius: var(--radius-element-sm);
    /* Figma's Shadow/medium effect style: the medium and small shadows on shadow/soft. */
    box-shadow:
      var(--shadow-medium-x) var(--shadow-medium-y) var(--shadow-medium-blur) var(--shadow-soft),
      var(--shadow-small-x) var(--shadow-small-y) var(--shadow-small-blur) var(--shadow-soft);
  }

  /* The bar's height is auto, so the divider's own 100% has nothing to resolve
     against. The bar stretches it instead. */
  zds-divider {
    height: auto;
  }

  /* ---- regions ----------------------------------------------------------- */
  .leading,
  .account-group {
    flex: none;
    display: flex;
    align-items: center;
    gap: var(--space-gutter);
  }

  .middle {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: var(--space-sm);
  }

  /* Keeps its content: search gives way first, so the two never overlap. */
  .navigation {
    flex: 1 0 auto;
    display: flex;
    align-items: center;
    gap: var(--space-3xs);
  }

  .actions {
    flex: none;
    display: flex;
    align-items: center;
    gap: var(--space-3xs);
  }

  /* Fills what's spare up to 280 (raw in Figma, spec gap), down to the width
     that still shows its icon. */
  .search {
    /* The input's intrinsic width would otherwise hold the band open. */
    contain: inline-size;
    flex: 1 1 280px;
    max-inline-size: 280px;
    min-inline-size: calc(2 * var(--control-md));
  }

  /* ---- identity ---------------------------------------------------------- */
  .logo {
    display: inline-flex;
    align-items: center;
    color: var(--foreground-primary);
  }

  .logo svg {
    display: block;
    inline-size: 80px;
    block-size: 32px;
    fill: currentColor;
  }

  .platform-name {
    font-family: var(--title-medium-font-family), system-ui, sans-serif;
    font-size: var(--title-medium-font-size);
    font-weight: var(--title-medium-font-weight);
    line-height: var(--title-medium-line-height);
    letter-spacing: var(--title-medium-letter-spacing);
    white-space: nowrap;
  }
`;var U=Object.defineProperty,A=Object.getOwnPropertyDescriptor,P=e=>{throw TypeError(e)},i=(e,t,a,h)=>{for(var o=h>1?void 0:h?A(t,a):t,u=e.length-1,m;u>=0;u--)(m=e[u])&&(o=(h?m(t,a,o):m(o))||o);return h&&o&&U(t,a,o),o},O=(e,t,a)=>t.has(e)||P("Cannot "+a),c=(e,t,a)=>(O(e,t,"read from private field"),a?a.call(e):t.get(e)),z=(e,t,a)=>t.has(e)?P("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,a),$=(e,t,a)=>(O(e,t,"access private method"),a),p,f,g,y;const D=new Set(["ZDS-BUTTON","ZDS-ICON-BUTTON"]);let r=class extends w{constructor(){super(...arguments),z(this,p),this.mode="dark",this.rounded=!1,this.anchored=!0,this.showProfile=!0,this.appSwitcher=!0,this.searchBar=!0,this.menuItems=!1,this.actionMenu=!1,this.dividers=!1,this.platformName="Platform Name",this.showPlatformName=!0,this.showLogo=!0,this.username="Username",this.avatarSrc=null,this.initials=null,this.menuLabel="Menu",this.appSwitcherLabel="Switch app",this.navigationLabel="Main",this.accountOpen=!1,z(this,g,()=>{for(const e of this.renderRoot.querySelectorAll("slot[data-shaped]"))for(const t of e.assignedElements({flatten:!0})){if(!D.has(t.tagName))continue;const a=t;a.shape!==c(this,p,f)&&(a.shape=c(this,p,f))}})}willUpdate(){this.classList.toggle("mode-dark",this.mode==="dark"),this.classList.toggle("mode-light",this.mode==="light")}updated(){c(this,g).call(this)}render(){return l`
      <header part="bar" class="bar" data-floating=${this.rounded&&!this.anchored?"":n}>
        <div class="leading">
          <zds-icon-button
            flavour="subtle"
            size="medium"
            shape=${c(this,p,f)}
            icon="hamburger-menu"
            .label=${this.menuLabel}
            @click=${()=>$(this,p,y).call(this,"zds-menu-click")}
          ></zds-icon-button>
          ${this.showLogo?l`<span class="logo"><slot name="logo"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 121 40" width="80" height="32" ><defs><clipPath id="a" clipPathUnits="userSpaceOnUse"><path d="M0 792h1224V0H0Z" /></clipPath></defs><path d="M25.94 20.55 23.2 17.8v7.79h2.75Z" /><g clip-path="url(#a)" transform="matrix(.2222 0 0 -.2222 -75.5 107.79)"><path d="M407.08 429.98h30.17l-12.34 12.33-.05.06H409a20.4 20.4 0 0 1-1.92 40.7v-40.75l-33.9 33.79a61 61 0 0 1-10.56-6.97l32.08-31.95v-70.17l24.77-24.77v17.51l-12.39 12.39Z"/><path d="m419.47 429.9-.06-59.82h12.38l.06 47.38zm42.5-24.84-12.39 12.38h-17.73l12.37-12.38Zm-79.66-26.39v53.29l-28.45 28.45a62 62 0 0 1-6.98-10.55l23.04-23.04V409.3l-27.95 27.97a62 62 0 0 1-2.1-15.42s41.05-41.74 42.44-43.18m-42.23 25.46v-17.51l79.4-79.39v17.51zm141.32-18.48h-12.39v-15.66h-12.38a20.4 20.4 0 1 1 40.8 0zm100.88-15.92-9.3-17.67h-57.87l37.63 72.3h-33.32l9.3 17.67h57.88l-37.64-72.3Zm33.61 36.28h29.68v-17.67h-29.68v-18.61h29.68v-17.67h-51.53v89.97h51.53v-17.67h-29.68Zm62.24-38.31h7.96c9.17 0 13.09 3.1 13.09 10.4 0 4.3-1.62 7.41-4.86 9.17-2.43 1.34-4.59 1.61-11.2 1.61h-4.99Zm0 37.1h5.4c9.98 0 14.16 3.1 14.16 10.52 0 7.29-4.18 10.39-14.43 10.39h-5.13Zm8.9 37.23c11.47 0 18.08-1.22 22.94-4.32 6.2-3.77 9.98-11.46 9.98-20.1 0-6.33-2.03-11.6-6.07-15.64-2.57-2.7-4.59-3.92-9.44-5.26 5.53-1.22 7.95-2.43 10.79-5.13 4.04-3.77 6.07-9.04 6.07-15.65 0-8.36-3.38-15.78-9.18-19.69-4.45-2.97-9.84-4.18-19.01-4.18h-36.83v89.97zm71.62-42.89c8.9 0 14.3 4.58 14.3 12.4 0 7.42-5.27 12.55-12.95 12.55h-8.37v-24.95Zm-7.02-47.08h-21.85v89.97h29.14c11.87 0 20.5-2.16 26.43-6.74 6.2-4.86 9.72-12.95 9.72-22.8 0-13.76-5.8-22.8-17.4-27.38l19.82-33.05h-26.16l-19.7 34.8zm80.01 35.39 9.04 28.8 9.02-28.8Zm29.15-35.4h23.71l-29.54 89.98h-27.79l-29.67-89.97h23.04l5.55 17.7h29.16z"/></g></svg></slot></span>`:n}
          ${this.showPlatformName?l`<span class="platform-name">${this.platformName}</span>`:n}
        </div>
        ${this.dividers?l`<zds-divider orientation="vertical"></zds-divider>`:n}
        <div class="middle">
          ${this.menuItems?l`<nav class="navigation" aria-label=${this.navigationLabel}><slot name="menu-items" data-shaped @slotchange=${c(this,g)}></slot></nav>`:n}
          ${this.searchBar?l`<zds-search part="search" class="search" block size="medium" shape=${c(this,p,f)}></zds-search>`:n}
          ${this.actionMenu?l`<div class="actions"><slot name="actions" data-shaped @slotchange=${c(this,g)}></slot></div>`:n}
        </div>
        ${this.dividers?l`<zds-divider orientation="vertical"></zds-divider>`:n}
        ${this.showProfile||this.appSwitcher?l`<div class="account-group">
          ${this.showProfile?l`<zds-dropdown .rounded=${this.rounded} align="right" @open-change=${e=>this.accountOpen=e.detail.open}>
            <zds-user-profile
              slot="trigger"
              part="account"
              username=${this.username}
              avatar-src=${this.avatarSrc??n}
              initials=${this.initials??n}
              ?rounded=${this.rounded}
              .expanded=${this.accountOpen}
            ><slot name="avatar" slot="avatar"></slot></zds-user-profile>
            <slot name="account-menu"></slot>
          </zds-dropdown>`:n}
          ${this.appSwitcher?l`<zds-icon-button
                flavour="subtle"
                size="medium"
                shape=${c(this,p,f)}
                icon="apps"
                .label=${this.appSwitcherLabel}
                @click=${()=>$(this,p,y).call(this,"zds-app-switcher-click")}
              ></zds-icon-button>`:n}
        </div>`:n}
      </header>
    `}};p=new WeakSet;f=function(){return this.rounded?"rounded":"sharp"};g=new WeakMap;y=function(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))};r.styles=E;i([s({type:String,reflect:!0})],r.prototype,"mode",2);i([s({type:Boolean,reflect:!0})],r.prototype,"rounded",2);i([s({type:Boolean})],r.prototype,"anchored",2);i([s({type:Boolean,attribute:"show-profile"})],r.prototype,"showProfile",2);i([s({type:Boolean,attribute:"app-switcher"})],r.prototype,"appSwitcher",2);i([s({type:Boolean,attribute:"search-bar"})],r.prototype,"searchBar",2);i([s({type:Boolean,attribute:"menu-items"})],r.prototype,"menuItems",2);i([s({type:Boolean,attribute:"action-menu"})],r.prototype,"actionMenu",2);i([s({type:Boolean,reflect:!0})],r.prototype,"dividers",2);i([s({type:String,attribute:"platform-name"})],r.prototype,"platformName",2);i([s({type:Boolean,attribute:"show-platform-name"})],r.prototype,"showPlatformName",2);i([s({type:Boolean,attribute:"show-logo"})],r.prototype,"showLogo",2);i([s({type:String})],r.prototype,"username",2);i([s({type:String,attribute:"avatar-src"})],r.prototype,"avatarSrc",2);i([s({type:String})],r.prototype,"initials",2);i([s({type:String,attribute:"menu-label"})],r.prototype,"menuLabel",2);i([s({type:String,attribute:"app-switcher-label"})],r.prototype,"appSwitcherLabel",2);i([s({type:String,attribute:"navigation-label"})],r.prototype,"navigationLabel",2);i([B()],r.prototype,"accountOpen",2);r=i([S("zds-global-header")],r);
