import{a as v,i as g,A as l,b as d}from"./lit-element-D_R2mqmO.js";import{n as r,t as b}from"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";import"./notification-indicator-CqpNgrCm.js";const f=v`
  :host {
    display: inline-flex;
    align-items: stretch;
    vertical-align: bottom;
  }

  :host([hidden]) {
    display: none;
  }

  .item {
    /* reset the <a> / <button> UA styles so both render identically */
    appearance: none;
    margin: 0;
    border: none;
    font: inherit;
    text-decoration: none;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;

    /* --- geometry ----------------------------------------------------- */
    box-sizing: border-box;
    flex: 1 1 auto;
    display: inline-flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--space-sm);
    /* Height hugs: icon, gap, label and space/md above and below (spec,
       updated 2026-11-29). Nothing fixes it. */
    padding: var(--space-md) var(--space-lg);
    border-radius: var(--radius-none);

    /* --- colour: active x disabled x interaction state ---------------- */
    --zds-navigation-item-bg: var(--interactive-ghost-background-default);
    --zds-navigation-item-fg: var(--foreground-primary);
    background: var(--zds-navigation-item-bg);
    color: var(--zds-navigation-item-fg);
  }

  /* ---- icon box + badge ------------------------------------------------ */
  .icon {
    /* The anchor the badge is positioned against. Does not clip, so the
       badge can overhang its corner. */
    position: relative;
    display: inline-flex;
    line-height: 0;
  }

  .badge {
    /* Overhangs the icon's top-right corner by space/xs on both axes:
       exactly Figma's measured 16,-4 for the 8px dot on the 20px icon (spec
       issue: the offset was untokenised). A count badge grows outward from
       that anchor, away from the glyph, instead of covering it. */
    position: absolute;
    top: calc(-1 * var(--space-2xs));
    inset-inline-start: calc(100% - var(--space-2xs));
  }

  /* ---- label ----------------------------------------------------------- */
  .label {
    /* Figma binds the remote Body/body small style (spec issue); the local
       body/small text style is the same 14/20 Regular. */
    font-family: var(--body-small-font-family), system-ui, sans-serif;
    font-size: var(--body-small-font-size);
    font-weight: var(--body-small-font-weight);
    line-height: var(--body-small-line-height);
    letter-spacing: var(--body-small-letter-spacing);
    white-space: nowrap; /* no wrapping, no truncation: the item hugs its label */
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

  /* ---- active ---------------------------------------------------------- */
  :host([active]:not([disabled])) .item {
    /* Colour alone carries selection (spec); aria-current carries it in code. */
    --zds-navigation-item-fg: var(--interactive-subtle-foreground-default);
  }

  /* ---- disabled -------------------------------------------------------- */
  :host([disabled]) .item {
    --zds-navigation-item-fg: var(--interactive-subtle-foreground-disabled);
    cursor: default;
  }

  /* ---- interaction states ---------------------------------------------- */
  /* Not modelled in Figma (spec issue: no hover, pressed or focus). Taken
     from the ghost interactive tokens, the same family the root's
     (transparent) fill is bound to. */
  :host(:not([disabled])) .item:hover {
    --zds-navigation-item-bg: var(--interactive-ghost-background-hover);
  }
  :host(:not([disabled])) .item:active {
    --zds-navigation-item-bg: var(--interactive-ghost-background-pressed);
  }
  .item:focus-visible {
    --zds-navigation-item-bg: var(--interactive-ghost-background-focused);
    /* Inset, so a neighbouring item never paints over the ring. */
    outline: var(--stroke-thick) solid var(--border-focus);
    outline-offset: calc(-1 * var(--stroke-thick));
  }
`;var m=Object.defineProperty,y=Object.getOwnPropertyDescriptor,u=e=>{throw TypeError(e)},o=(e,t,i,n)=>{for(var s=n>1?void 0:n?y(t,i):t,c=e.length-1,p;c>=0;c--)(p=e[c])&&(s=(n?p(t,i,s):p(s))||s);return n&&s&&m(t,i,s),s},x=(e,t,i)=>t.has(e)||u("Cannot "+i),z=(e,t,i)=>(x(e,t,"read from private field"),i?i.call(e):t.get(e)),w=(e,t,i)=>t.has(e)?u("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,i),h;function $(e){if(e===!0)return{size:"small"};if(e===!1||e===null||e===void 0||e===""||e===0)return null;const t=typeof e=="number"&&e>99?"99+":String(e);return{size:t.length>1?"large":"medium",value:t}}let a=class extends g{constructor(){super(...arguments),this.label="Label",this.icon="star",this.active=!1,this.disabled=!1,this.badge=null,this.badgeLabel=null,this.href=null,this.target=null,this.rel=null,w(this,h,e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())})}render(){const e=this.active&&!this.disabled,t=$(this.badge),i=t?this.badgeLabel??t.value:void 0,n=d`
      <span class="icon" aria-hidden="true">
        <!-- Icon pinned to Size=medium, Framed off (spec); colour is currentColor. -->
        <zds-icon name=${this.icon} size="medium"></zds-icon>
        ${t?d`<zds-notification-indicator class="badge" size=${t.size} .value=${t.value??""}></zds-notification-indicator>`:l}
      </span>
      <span part="label" class="label">${this.label}</span>
      ${i?d`<span class="sr">, ${i}</span>`:l}
    `,s=e?"page":l;return this.href!==null?d`<a
        part="item"
        class="item"
        href=${this.disabled?l:this.href}
        target=${this.target??l}
        rel=${this.rel??l}
        aria-disabled=${this.disabled?"true":l}
        aria-current=${s}
        @click=${z(this,h)}
      >${n}</a>`:d`<button part="item" class="item" type="button" ?disabled=${this.disabled} aria-current=${s}>
      ${n}
    </button>`}};h=new WeakMap;a.styles=f;a.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0};o([r({type:String})],a.prototype,"label",2);o([r({type:String})],a.prototype,"icon",2);o([r({type:Boolean,reflect:!0})],a.prototype,"active",2);o([r({type:Boolean,reflect:!0})],a.prototype,"disabled",2);o([r({converter:{fromAttribute:e=>e===null?null:e===""?!0:e}})],a.prototype,"badge",2);o([r({type:String,attribute:"badge-label"})],a.prototype,"badgeLabel",2);o([r({type:String})],a.prototype,"href",2);o([r({type:String})],a.prototype,"target",2);o([r({type:String})],a.prototype,"rel",2);a=o([b("zds-navigation-item")],a);
