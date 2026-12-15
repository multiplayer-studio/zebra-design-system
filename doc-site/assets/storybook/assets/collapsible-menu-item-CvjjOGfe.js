import{a as b,i as S,A as y,b as m}from"./lit-element-D_R2mqmO.js";import{n as i,t as T}from"./property-Dm4jgkQH.js";import"./avatar-8oBMecke.js";import"./icon-D1eK0fjK.js";import"./icon-button-DyM33cAH.js";import{r as F,s as B,t as L}from"./sub-menu-item-CFr2HQHl.js";const X=b`
  :host {
    display: flex;
    box-sizing: border-box;
    /* Fills its parent's height (spec warn "Height": Figma draws 991px
       fixed). With no definite parent height it hugs its content. */
    height: 100%;
    /* Figma's measured widths; no width tokens exist, so they are literals,
       named once. Wide rail: 176px items + padding. Panel: hugs its list,
       never narrower than Figma's 240px minimum. */
    /* rail-max-width / sub-menu-max-width set --zds-navigation-rail-max-width
       and --zds-navigation-rail-sub-menu-max-width on the host; unset, there
       is no cap. A cap below a minimum lowers the minimum, so the cap always
       applies. */
    /* Wide rail (spec, updated 2026-11-29): with no rail-width it hugs its
       widest item, never narrower than the floor and never wider than the
       cap. Both are literals; no width token exists yet. rail-max-width
       replaces the cap. A set rail-width is used as given, and only an
       explicit rail-max-width caps it. */
    --zds-navigation-rail-cap: var(--zds-navigation-rail-max-width, 320px);
    --zds-navigation-rail-floor: min(208px, var(--zds-navigation-rail-cap));
    --zds-navigation-rail-wide-width: min(var(--zds-navigation-rail-width, var(--zds-navigation-rail-floor)), var(--zds-navigation-rail-max-width, calc(infinity * 1px)));
    --zds-navigation-rail-panel-max-width: var(--zds-navigation-rail-sub-menu-max-width, calc(infinity * 1px));
    --zds-navigation-rail-panel-min-width: min(240px, var(--zds-navigation-rail-panel-max-width));
    /* Lets the panel animate to and from its content width (width: max-content). */
    interpolate-size: allow-keywords;
    /* Every opening and closing in the rail uses animations/smooth (owner
       decision), the caret included: zds-caret-indicator reads this hook
       (it inherits into slotted content and shadow roots) and keeps its own
       spring everywhere else. */
    --zds-caret-indicator-motion: var(--animations-smooth);
  }
  /* With inverse or locked the host carries a .mode-* class for the tokens;
     color-scheme keeps the UA's own parts (the menu's scrollbar) in step.
     Otherwise the rail inherits both from the page. */
  :host([data-mode="dark"]) {
    color-scheme: dark;
  }
  :host([data-mode="light"]) {
    color-scheme: light;
  }
  :host([hidden]) {
    display: none;
  }
  [hidden] {
    display: none !important;
  }
  /* showDivider: Figma's vertical Divider, the root's last child. A border on
     the trailing edge is the same 1px column. */
  .root[data-divider] {
    border-inline-end: var(--stroke-thin) solid var(--border-default);
  }

  .root {
    box-sizing: border-box;
    display: flex;
    flex: 1 1 auto;
    align-items: stretch;
    gap: var(--space-none);
    padding: var(--space-none);
    /* The only fill: rail and panel both show this surface through. */
    background: var(--surface-section);
    color: var(--foreground-primary);
  }

  /* ---- main rail -------------------------------------------------------- */
  .rail {
    box-sizing: border-box;
    display: flex;
    flex: none;
    flex-direction: column;
    gap: var(--space-md);
    padding: var(--space-card) var(--space-md);
    /* Narrow: the 48px (control/lg) items plus space/md either side =
       Figma's 72px. (The Dev Deviation frame records an older 64px
       collapsed-only build; Figma and the tokens say 72.) */
    width: calc(var(--control-lg) + 2 * var(--space-md));
    overflow: hidden; /* clips (spec) */
    /* Clip at the content edge where supported, so wide content held
       through a collapse leaves nothing in the padding at the end. */
    overflow: clip;
    overflow-clip-margin: content-box;
  }
  /* Hug: the content's own width, between the floor and the cap. The width
     follows the items, so it changes when they do and never on hover or
     selection. interpolate-size (on the host) lets it animate. */
  :host([expanded]) .rail {
    width: max-content;
    min-width: var(--zds-navigation-rail-floor);
    max-width: var(--zds-navigation-rail-cap);
  }
  /* rail-width set to a length: that width, capped only by rail-max-width. */
  :host([rail-width][expanded]) .rail {
    width: var(--zds-navigation-rail-wide-width);
    min-width: 0;
    max-width: none;
  }
  /* rail-width="fill": wide, the rail takes its container's width (the sub
     menu panel, when open, shares it), and wide content follows the rail. */
  :host([rail-width="fill"][expanded]) {
    inline-size: 100%;
  }
  :host([rail-width="fill"][expanded]) .rail {
    flex: 1 1 auto;
    width: auto;
    min-width: 0;
    max-width: var(--zds-navigation-rail-max-width, none);
  }
  :host([rail-width="fill"]) .root[data-wide] :is(.header, .menu, .footer) {
    min-width: 0;
  }

  .header {
    display: flex;
    flex: none;
    flex-direction: column;
    align-items: center;
    gap: var(--space-md);
  }
  /* The content's form follows [data-wide], not [expanded]: the rail holds
     the wide layout until a collapse has finished. */
  .root[data-wide] .header {
    align-items: stretch;
  }
  .action {
    flex: none;
  }
  .root[data-wide] .action {
    width: 100%; /* the wide Button fills (spec) */
  }

  /* The menu list absorbs the height left between header and footer, so the
     footer stays pinned. Basis auto (its content), never 0: with no definite
     rail height a 0 basis would collapse it. It scrolls when a fixed-height
     rail runs out of room. */
  .menu,
  .footer {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-2xs);
  }
  .menu {
    flex: 1 1 auto;
    overflow-x: hidden;
    overflow-y: auto;
    /* The Menu Slot's extra space/xs inline padding (narrow only, spec warn
       "Menu Slot padding") belongs to a Figma-only per-Label slot split;
       the menu is one list here. */
  }
  .footer {
    flex: none;
  }
  .root[data-wide] :is(.menu, .footer) {
    align-items: stretch;
  }
  :is(.menu, .footer) ::slotted(zds-divider) {
    align-self: stretch;
  }
  /* Wide content is laid out at its final width whatever the rail's current
     width, so the animating rail clips it (no reflow, no wrapping). */
  .root[data-wide] :is(.header, .menu, .footer) {
    min-width: calc(var(--zds-navigation-rail-wide-width) - 2 * var(--space-md));
  }

  /* ---- sub menu panel --------------------------------------------------- */
  /* Hug: one column as wide as the widest of the header and the rows (at
     least the 240px minimum), every one stretched to it, so rows share one
     width. The column keeps that size while the panel's own width animates,
     so the moving edge clips the content rather than reflowing it. Rows:
     the header, then the list, which shrinks and scrolls when the rail is
     short. */
  .panel {
    box-sizing: border-box;
    display: grid;
    flex: none;
    grid-template-columns: max-content;
    grid-template-rows: auto minmax(0, max-content);
    align-content: start; /* spare height stays below the list, not in the header */
    gap: var(--space-none);
    width: max-content;
    /* The one vertical border, on the leading edge. Figma's width is a raw
       1px (spec warn "Unbound border widths"): stroke/thin. */
    border-inline-start: var(--stroke-thin) solid var(--border-default);
    overflow: hidden;
  }
  /* Closed (no sub menu slot filled): zero-width and out of the
     accessibility tree, so the overall width follows. Its height is the
     rail's, never zero. */
  .panel:not([data-open]) {
    width: 0;
    border-inline-start-width: 0;
    visibility: hidden;
  }
  /* The panel's two grid items: the slotted header (only that slot — the
     rows in the sub-menu slot are the list's children, not the panel's) and
     the list. */
  .panel > .sub-menu,
  .panel > slot[name="sub-menu-header"]::slotted(*) {
    grid-row: 1;
    /* Border-box, so the list's padding sits inside the minimum and the cap. */
    box-sizing: border-box;
    min-width: calc(var(--zds-navigation-rail-panel-min-width) - var(--stroke-thin));
    /* The cap clamps each item's contribution to the hugged column, so the
       column stops at it and labels truncate rather than being clipped. */
    max-width: calc(var(--zds-navigation-rail-panel-max-width) - var(--stroke-thin));
  }
  .panel > .sub-menu { grid-row: 2; }
  .sub-menu {
    display: flex;
    flex-direction: column;
    gap: var(--space-2xs);
    padding: var(--space-sm);
    overflow-y: auto;
  }

  /* ---- motion: animations/smooth (owner decision) ----------------------- */
  /* Only once the rail has painted ([data-ready]), so nothing animates on
     the first render; each transition runs once per change, never
     continuously. */
  .root[data-ready] .rail {
    transition: width var(--animations-smooth);
  }
  .root[data-ready] .panel {
    transition:
      width var(--animations-smooth),
      border-inline-start-width var(--animations-smooth),
      visibility var(--animations-smooth);
  }
  @media (prefers-reduced-motion: reduce) {
    .root[data-ready] :is(.rail, .panel) {
      transition: none;
    }
  }
`,O=b`
  :host {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-none);
    padding: var(--space-none);
    min-width: var(--control-lg);
    /* Figma's 56px has no token: control/lg plus space/sm is the same value. */
    min-height: calc(var(--control-lg) + var(--space-sm));
    color: var(--foreground-primary);
  }
  :host([hidden]) {
    display: none;
  }
  :host([expanded]) {
    justify-content: space-between;
    width: 100%;
  }
  .brand {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    min-width: 0;
    padding-inline: var(--space-2xs);
  }
  .logo {
    height: var(--control-target-min);
  }
  /* The mark and the action keep their size; only the title gives way. */
  .brand > :not(.title),
  zds-icon-button {
    flex: none;
  }
  .title {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: var(--label-medium-font-family), system-ui, sans-serif;
    font-size: var(--label-medium-font-size);
    font-weight: var(--label-medium-font-weight);
    line-height: var(--label-medium-line-height);
    letter-spacing: var(--label-medium-letter-spacing);
  }
`,Y=b`
  :host {
    box-sizing: border-box;
    display: flex;
    flex: none;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-md);
    padding-inline: var(--space-lg);
    /* Figma fixes it at 72px tall; no token exists. The same sum as the
       narrow rail: control/lg + 2 × space/md. */
    min-height: calc(var(--control-lg) + 2 * var(--space-md));
    /* Raw 1px in Figma (spec warn): stroke/thin. */
    border-bottom: var(--stroke-thin) solid var(--border-default);
    color: var(--foreground-primary);
  }
  :host([hidden]),
  [hidden] {
    display: none !important;
  }
  .lead {
    display: flex;
    align-items: center;
    gap: var(--space-md);
    min-width: 0;
  }
  /* Type=sub page: the back Icon Button sits space/sm from the title (spec,
     changed 2026-10-21); Type=default keeps space/md. */
  :host([type="sub-page"]) .lead {
    gap: var(--space-sm);
  }
  .icon,
  .back {
    flex: none;
  }
  .title {
    margin: 0;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: var(--label-medium-font-family), system-ui, sans-serif;
    font-size: var(--label-medium-font-size);
    font-weight: var(--label-medium-font-weight);
    line-height: var(--label-medium-line-height);
    letter-spacing: var(--label-medium-letter-spacing);
  }
  .actions {
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--space-2xs);
  }
`,P=[F,b`
    :host {
      display: flex;
      /* Never shrinks inside a scrolling list: once open it clips
         (overflow: hidden), so as a flex item it would lose height and crop
         its rows. It keeps its content height and the list scrolls instead. */
      flex: none;
      flex-direction: column;
      gap: var(--space-none);
      width: 100%;
      min-width: 0;
      /* Never widens the sub menu (owner decision): its content does not
         count toward the panel's hugged width, and it stretches to the width
         the panel's other content (min 240px) gives it. Its labels truncate. */
      contain: inline-size;
      /* Shape=rounded (the default) is radius/sm, sharp radius/none — the
         rail's shape, code-only (owner decision). One value for the open
         group's corners, the header's top corners (via the row) and the
         children's. */
      --zds-collapsible-menu-item-radius: var(--radius-sm);
      /* The caret turns on animations/smooth with the rows (owner
         decision), inside a rail or not. */
      --zds-caret-indicator-motion: var(--animations-smooth);
    }
    :host([shape="sharp"]) {
      --zds-collapsible-menu-item-radius: var(--radius-none);
    }
    :host([hidden]) {
      display: none;
    }
    :host([open]) {
      border-radius: var(--zds-collapsible-menu-item-radius);
      overflow: hidden;
    }
    /* Open, the header reads as pressed (Figma State=active) with the radius
       on its top corners only — the token alone, no extra paint opacity
       (spec warn "Double alpha"). */
    :host([open]) .row.header:not([data-disabled]) {
      --zds-sub-menu-item-bg: var(--interactive-ghost-background-pressed);
      border-end-start-radius: var(--radius-none);
      border-end-end-radius: var(--radius-none);
    }
    .panel[hidden] {
      display: none;
    }
    /* Open and close: the rows' height on animations/smooth (owner
       decision). The element measures the rows into
       --collapsible-panel-height (auto at rest), marks the first and last
       frames with [data-starting-style] / [data-ending-style], and holds
       hidden until the transition ends — Base UI Collapsible's contract, so
       these rules match the React build's. No transition on first render. */
    .panel {
      height: var(--collapsible-panel-height);
      overflow: hidden;
      transition: height var(--animations-smooth);
    }
    .panel:is([data-starting-style], [data-ending-style]) {
      height: 0;
    }
    @media (prefers-reduced-motion: reduce) {
      .panel {
        transition: none;
      }
    }
    .children {
      box-sizing: border-box;
      display: flex;
      flex-direction: column;
      gap: var(--space-2xs);
      padding: var(--space-sm);
      background: var(--surface-subtle);
      border-end-start-radius: var(--zds-collapsible-menu-item-radius);
      border-end-end-radius: var(--zds-collapsible-menu-item-radius);
    }
  `];var W=Object.defineProperty,M=Object.getOwnPropertyDescriptor,I=e=>{throw TypeError(e)},l=(e,t,a,s)=>{for(var n=s>1?void 0:s?M(t,a):t,p=e.length-1,c;p>=0;p--)(c=e[p])&&(n=(s?c(t,a,n):c(n))||n);return s&&n&&W(t,a,n),n},R=(e,t,a)=>t.has(e)||I("Cannot "+a),D=(e,t,a)=>(R(e,t,"read from private field"),a?a.call(e):t.get(e)),E=(e,t,a)=>t.has(e)?I("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,a),x;let o=class extends S{constructor(){super(...arguments),this.type="avatar",this.expanded=!0,this.heading="Title",this.showTitle=!0,this.showIconButton=!0,this.actionIcon="settings",this.actionLabel="Settings",this.shape="rounded",this.avatarInitials="ZB",this.avatarSrc=null,E(this,x,()=>{this.dispatchEvent(new CustomEvent("zds-action",{bubbles:!0,composed:!0}))})}render(){return m`
      <div class="brand">
        ${this.type==="avatar"?m`<!-- Avatar Size=small, status on, ring and close off (spec). -->
              <zds-avatar
                size="small"
                type=${this.avatarSrc?"photo":"initials"}
                .src=${this.avatarSrc}
                .initials=${this.avatarInitials}
                .alt=${this.heading}
                .showStatus=${!0}
                .showRing=${!1}
                .showClose=${!1}
              ></zds-avatar>`:m`<!-- Icon Size=large, Framed (spec: height control/target-min). -->
              <zds-icon class="logo" name="zebra" size="large" framed .label=${this.expanded?null:this.heading}></zds-icon>`}
        ${this.expanded&&this.showTitle?m`<span part="title" class="title">${this.heading}</span>`:y}
      </div>
      ${this.expanded&&this.showIconButton?m`<zds-icon-button flavour="subtle" size="small" shape=${this.shape} icon=${this.actionIcon} label=${this.actionLabel} @click=${D(this,x)}></zds-icon-button>`:y}
    `}};x=new WeakMap;o.styles=O;l([i({type:String,reflect:!0})],o.prototype,"type",2);l([i({type:Boolean,reflect:!0})],o.prototype,"expanded",2);l([i({type:String})],o.prototype,"heading",2);l([i({type:Boolean,attribute:"show-title"})],o.prototype,"showTitle",2);l([i({type:Boolean,attribute:"show-icon-button"})],o.prototype,"showIconButton",2);l([i({type:String,attribute:"action-icon"})],o.prototype,"actionIcon",2);l([i({type:String,attribute:"action-label"})],o.prototype,"actionLabel",2);l([i({type:String,reflect:!0})],o.prototype,"shape",2);l([i({type:String,attribute:"avatar-initials"})],o.prototype,"avatarInitials",2);l([i({type:String,attribute:"avatar-src"})],o.prototype,"avatarSrc",2);o=l([T("zds-navigation-header")],o);var H=Object.defineProperty,N=Object.getOwnPropertyDescriptor,C=e=>{throw TypeError(e)},d=(e,t,a,s)=>{for(var n=s>1?void 0:s?N(t,a):t,p=e.length-1,c;p>=0;p--)(c=e[p])&&(n=(s?c(t,a,n):c(n))||n);return s&&n&&H(t,a,n),n},$=(e,t,a)=>t.has(e)||C("Cannot "+a),v=(e,t,a)=>($(e,t,"read from private field"),a?a.call(e):t.get(e)),w=(e,t,a)=>t.has(e)?C("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,a),U=(e,t,a,s)=>($(e,t,"write to private field"),t.set(e,a),a),u=(e,t,a)=>($(e,t,"access private method"),a),g,h,f,A,z,_,k;function Z(e){var s;const t=((s=getComputedStyle(e).transitionDuration.split(",")[0])==null?void 0:s.trim())??"0s",a=parseFloat(t);return Number.isFinite(a)?t.endsWith("ms")?a:a*1e3:0}let r=class extends S{constructor(){super(...arguments),w(this,h),this.label="Label",this.icon="verified",this.showLeadingIcon=!0,this.badge=null,this.badgeLabel=null,this.open=!1,this.shape="rounded",this.disabled=!1,w(this,g),w(this,z,()=>u(this,h,_).call(this)),w(this,k,()=>{this.disabled||(this.open=!this.open,this.dispatchEvent(new CustomEvent("zds-open-change",{detail:{open:this.open},bubbles:!0,composed:!0})))})}render(){return m`
      <button
        part="header"
        id="header"
        type="button"
        class="row header"
        aria-expanded=${String(this.open)}
        aria-controls="panel"
        ?disabled=${this.disabled}
        data-disabled=${this.disabled?"":y}
        data-shape=${this.shape}
        @click=${v(this,k)}
      >
        ${B({label:this.label,icon:this.icon,showLeadingIcon:this.showLeadingIcon,badge:this.badge,badgeLabel:this.badgeLabel,caret:"vertical",open:this.open})}
      </button>
      <!-- A truncated header label shows in full after a 3s hover, as on the rows. -->
      ${L({anchorId:"header",label:this.label,shape:this.shape,root:this.renderRoot})}
      <div part="panel" id="panel" class="panel" role="region" aria-labelledby="header">
        <div class="children"><slot @slotchange=${v(this,z)}></slot></div>
      </div>
    `}get panel(){return this.renderRoot.querySelector(".panel")}firstUpdated(){this.panel.hidden=!this.open}updated(e){e.has("shape")&&u(this,h,_).call(this),e.has("open")&&typeof e.get("open")=="boolean"&&u(this,h,A).call(this)}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(v(this,g)),this.hasUpdated&&u(this,h,f).call(this)}};g=new WeakMap;h=new WeakSet;f=function(){const e=this.panel;e.removeAttribute("data-starting-style"),e.removeAttribute("data-ending-style"),e.style.setProperty("--collapsible-panel-height","auto"),e.hidden=!this.open};A=function(){const e=this.panel;clearTimeout(v(this,g));const t=Z(e);if(!t)return u(this,h,f).call(this);this.open?(e.removeAttribute("data-ending-style"),e.hidden=!1,e.setAttribute("data-starting-style",""),e.style.setProperty("--collapsible-panel-height",`${e.scrollHeight}px`),e.offsetHeight,e.removeAttribute("data-starting-style")):(e.style.setProperty("--collapsible-panel-height",`${e.scrollHeight}px`),e.offsetHeight,e.setAttribute("data-ending-style","")),U(this,g,setTimeout(()=>u(this,h,f).call(this),t))};z=new WeakMap;_=function(){const e=this.renderRoot.querySelector("slot");for(const t of(e==null?void 0:e.assignedElements())??[])t.localName==="zds-sub-menu-item"&&(t.nested=!0,t.shape=this.shape)};k=new WeakMap;r.styles=P;r.shadowRootOptions={...S.shadowRootOptions,delegatesFocus:!0};d([i({type:String})],r.prototype,"label",2);d([i({type:String})],r.prototype,"icon",2);d([i({type:Boolean,attribute:"show-leading-icon"})],r.prototype,"showLeadingIcon",2);d([i({converter:{fromAttribute:e=>e===null||e===""?null:e}})],r.prototype,"badge",2);d([i({type:String,attribute:"badge-label"})],r.prototype,"badgeLabel",2);d([i({type:Boolean,reflect:!0})],r.prototype,"open",2);d([i({type:String,reflect:!0})],r.prototype,"shape",2);d([i({type:Boolean,reflect:!0})],r.prototype,"disabled",2);r=d([T("zds-collapsible-menu-item")],r);export{X as r,Y as s};
