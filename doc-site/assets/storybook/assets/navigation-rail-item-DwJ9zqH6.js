import{a as u,i as g,A as n,b as p}from"./lit-element-D_R2mqmO.js";import{n as s,t as f}from"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";import"./notification-indicator-CqpNgrCm.js";const m=u`
  :host {
    display: inline-flex;
    vertical-align: top;
    max-width: 100%;
  }
  :host([hidden]) {
    display: none;
  }
  :host([expanded]) {
    display: flex;
    width: 100%;
  }

  .item {
    /* reset the <a> / <button> UA styles so both render identically */
    appearance: none;
    margin: 0;
    border: none;
    font: inherit;
    font-weight: inherit; /* a <button>'s UA weight differs from an <a>'s */
    text-decoration: none;
    text-align: inherit;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;

    /* --- geometry: narrow form (Expanded=false) ----------------------- */
    box-sizing: border-box;
    position: relative;
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--space-3xs);
    padding: var(--space-lg) var(--space-2xs);
    min-width: var(--control-lg);
    /* Height hugs: space/lg above and below a row at least control/icon-md
       tall (spec, updated 2026-11-29). The control/lg floor is on width only. */
    min-height: calc(2 * var(--space-lg) + var(--control-icon-md));
    max-width: 100%;
    /* Shape=rounded (the default): radius/sm. Placed in the rail Figma
       rebinds it to radius/element-sm (spec warn "Radius rebound"); same
       value today — the item's own binding is kept. Sharp is below. */
    border-radius: var(--radius-sm);

    /* --- colour: state axis ------------------------------------------ */
    background: var(--zds-navigation-rail-item-bg);
    color: var(--zds-navigation-rail-item-fg);
    --zds-navigation-rail-item-bg: var(--interactive-ghost-background-default);
    --zds-navigation-rail-item-fg: var(--interactive-neutral-foreground-default);
  }

  /* ---- shape: the rail's, code-only (owner decision) -------------------- */
  .item[data-shape="sharp"] {
    border-radius: var(--radius-none);
  }

  /* Condensed: the narrow caption doesn't shrink as far as the controls, so
     the column never drops below its Desktop width (48px). React does this
     with a .bp-condensed rule; a shadow root can't see that class, so the
     floor is a max() here. Same result in every size mode. */
  .item:not([data-expanded]) {
    min-width: max(var(--control-lg), var(--primitives-scale-15));
  }

  /* ---- expanded: the wide form ----------------------------------------- */
  .item[data-expanded] {
    flex-direction: row;
    justify-content: flex-start;
    gap: var(--space-lg);
    padding: var(--space-lg);
    /* Figma fixes it at 176px and fills it inside the wide rail; no width
       token exists, so it fills whatever the rail gives it. */
    width: 100%;
  }

  /* ---- icon box + badge ------------------------------------------------- */
  .icon {
    position: relative;
    display: inline-flex;
    flex: none;
    line-height: 0;
  }
  .badge {
    /* Figma's 12,-4 against the 16px box: overhang the top-right corner by
       space/xs on both axes. Absolute, so it never reflows the item. */
    position: absolute;
    top: calc(-1 * var(--space-2xs));
    inset-inline-start: calc(100% - var(--space-2xs));
  }

  /* ---- label ------------------------------------------------------------ */
  .label {
    /* One line, end-truncated, as Figma draws it. The metadata says "no
       truncation" (spec warn "Truncation") — the drawing wins. */
    display: block;
    min-width: 0;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    width: 100%;
    text-align: center;
    font-family: var(--indicator-small-font-family), system-ui, sans-serif;
    font-size: var(--indicator-small-font-size);
    font-weight: var(--indicator-small-font-weight);
    line-height: var(--indicator-small-line-height);
    letter-spacing: var(--indicator-small-letter-spacing);
  }
  .item[data-expanded] .label {
    width: auto;
    text-align: start;
    font-family: var(--label-medium-font-family), system-ui, sans-serif;
    font-size: var(--label-medium-font-size);
    font-weight: var(--label-medium-font-weight);
    line-height: var(--label-medium-line-height);
    letter-spacing: var(--label-medium-letter-spacing);
  }

  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }

  /* ---- state: hover / active (pressed) — CSS, never props --------------- */
  .item:hover:not([data-disabled]) {
    --zds-navigation-rail-item-bg: var(--interactive-ghost-background-hover);
  }
  .item:active:not([data-disabled]) {
    --zds-navigation-rail-item-bg: var(--interactive-ghost-background-pressed);
  }

  /* ---- state: selected -------------------------------------------------- */
  .item[data-selected] {
    --zds-navigation-rail-item-fg: var(--interactive-subtle-foreground-default);
  }

  /* ---- disabled --------------------------------------------------------- */
  .item[data-disabled] {
    --zds-navigation-rail-item-bg: transparent;
    --zds-navigation-rail-item-fg: var(--interactive-subtle-foreground-disabled);
    cursor: default;
  }

  /* ---- focus: not modelled in Figma (spec) ------------------------------ */
  .item:focus-visible {
    --zds-navigation-rail-item-bg: var(--interactive-ghost-background-focused);
    outline: var(--stroke-thick) solid var(--border-focus);
    outline-offset: calc(-1 * var(--stroke-thick));
  }
`;var v=Object.defineProperty,w=Object.getOwnPropertyDescriptor,b=e=>{throw TypeError(e)},i=(e,a,o,d)=>{for(var l=d>1?void 0:d?w(a,o):a,r=e.length-1,h;r>=0;r--)(h=e[r])&&(l=(d?h(a,o,l):h(l))||l);return d&&l&&v(a,o,l),l},x=(e,a,o)=>a.has(e)||b("Cannot "+o),y=(e,a,o)=>(x(e,a,"read from private field"),o?o.call(e):a.get(e)),$=(e,a,o)=>a.has(e)?b("Cannot add the same private member more than once"):a instanceof WeakSet?a.add(e):a.set(e,o),c;let t=class extends g{constructor(){super(...arguments),this.label="Label",this.icon="star",this.selected=!1,this.disabled=!1,this.expanded=!1,this.showLabel=!1,this.shape="rounded",this.showIcon=!0,this.badge=!1,this.badgeLabel=null,this.toggleExpanded=null,this.href=null,this.target=null,this.rel=null,$(this,c,e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())})}render(){const e=this.selected&&!this.disabled,a=this.expanded||this.showLabel,o=p`
      ${this.showIcon?p`<span class="icon" aria-hidden="true">
            <!-- Icon pinned to Size=small, Framed off (spec); colour is currentColor. -->
            <zds-icon name=${this.icon} size="small"></zds-icon>
            ${this.badge?p`<zds-notification-indicator class="badge" size="small"></zds-notification-indicator>`:n}
          </span>`:n}
      <span part="label" class=${a?"label":"sr"}>${this.label}</span>
      ${this.badge&&this.badgeLabel?p`<span class="sr">, ${this.badgeLabel}</span>`:n}
    `,d=e?"page":n,l=a?n:this.label,r=h=>h?"":n;return this.href!==null?p`<a
        part="item"
        class="item"
        href=${this.disabled?n:this.href}
        target=${this.target??n}
        rel=${this.rel??n}
        title=${l}
        aria-disabled=${this.disabled?"true":n}
        aria-current=${d}
        data-expanded=${r(this.expanded)}
        data-show-label=${r(this.showLabel)}
        data-shape=${this.shape}
        data-selected=${r(e)}
        data-disabled=${r(this.disabled)}
        @click=${y(this,c)}
      >${o}</a>`:p`<button
      part="item"
      class="item"
      type="button"
      title=${l}
      ?disabled=${this.disabled}
      aria-current=${d}
      aria-expanded=${this.toggleExpanded===null?n:String(this.toggleExpanded)}
      data-expanded=${r(this.expanded)}
      data-show-label=${r(this.showLabel)}
      data-shape=${this.shape}
      data-selected=${r(e)}
      data-disabled=${r(this.disabled)}
    >${o}</button>`}};c=new WeakMap;t.styles=m;t.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0};i([s({type:String})],t.prototype,"label",2);i([s({type:String})],t.prototype,"icon",2);i([s({type:Boolean,reflect:!0})],t.prototype,"selected",2);i([s({type:Boolean,reflect:!0})],t.prototype,"disabled",2);i([s({type:Boolean,reflect:!0})],t.prototype,"expanded",2);i([s({type:Boolean,reflect:!0,attribute:"show-label"})],t.prototype,"showLabel",2);i([s({type:String,reflect:!0})],t.prototype,"shape",2);i([s({type:Boolean,reflect:!0,attribute:"show-icon"})],t.prototype,"showIcon",2);i([s({type:Boolean})],t.prototype,"badge",2);i([s({type:String,attribute:"badge-label"})],t.prototype,"badgeLabel",2);i([s({type:Boolean,attribute:"toggle-expanded"})],t.prototype,"toggleExpanded",2);i([s({type:String})],t.prototype,"href",2);i([s({type:String})],t.prototype,"target",2);i([s({type:String})],t.prototype,"rel",2);t=i([f("zds-navigation-rail-item")],t);
