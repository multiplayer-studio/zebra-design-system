import{a as u,i as b,A as c,b as p}from"./lit-element-D_R2mqmO.js";import{n as a,t as h}from"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";import"./notification-indicator-CqpNgrCm.js";const v=u`
  :host {
    display: block;
    /* Spec: a 92 square alone, an equal share of the row inside a sheet. */
    min-inline-size: 92px;
  }

  :host([hidden]) {
    display: none;
  }

  .tile {
    appearance: none;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: var(--space-sm);
    inline-size: 100%;
    block-size: 100%;
    margin: 0;
    padding: var(--space-lg);
    border: none;
    border-radius: var(--radius-none);
    background: var(--interactive-ghost-background-default);
    color: var(--foreground-primary);
    font: inherit;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  :host([rounded]) .tile {
    border-radius: var(--radius-element-sm);
  }

  /* ---- state ------------------------------------------------------------- */
  /* Figma draws active and disabled at the default state only, so hover and
     press never combine with either. */
  :host(:not([active]):not([disabled])) .tile:hover {
    background: var(--interactive-ghost-background-hover);
  }

  :host(:not([active]):not([disabled])) .tile:active {
    background: var(--interactive-ghost-background-pressed);
  }

  .tile:focus-visible {
    outline: var(--stroke-thin) solid var(--border-focus);
    outline-offset: calc(var(--stroke-thin) * -1);
  }

  /* Set on the tile so the glyph and the label take the same token. */
  :host([active]) .tile {
    color: var(--interactive-subtle-foreground-default);
  }

  :host([disabled]) .tile {
    color: var(--interactive-subtle-foreground-disabled);
    cursor: not-allowed;
  }

  /* ---- indicator --------------------------------------------------------- */
  .indicator {
    position: relative;
    display: inline-flex;
  }

  .badge {
    position: absolute;
    top: var(--space-none);
    right: var(--space-none);
  }

  /* ---- label ------------------------------------------------------------- */
  .label {
    font-family: var(--label-medium-font-family), system-ui, sans-serif;
    font-size: var(--label-medium-font-size);
    font-weight: var(--label-medium-font-weight);
    line-height: var(--label-medium-line-height);
    letter-spacing: var(--label-medium-letter-spacing);
    text-align: center;
  }
`;var f=Object.defineProperty,g=Object.getOwnPropertyDescriptor,i=(d,r,s,o)=>{for(var t=o>1?void 0:o?g(r,s):r,n=d.length-1,l;n>=0;n--)(l=d[n])&&(t=(o?l(r,s,t):l(t))||t);return o&&t&&f(r,s,t),t};let e=class extends b{constructor(){super(...arguments),this.label="Label",this.icon="star",this.active=!1,this.disabled=!1,this.rounded=!0,this.showBadge=!1}render(){return p`
      <button part="tile" class="tile" type="button" ?disabled=${this.disabled} aria-current=${this.active?"true":c}>
        <span class="indicator">
          <zds-icon name=${this.icon} size="large"></zds-icon>
          ${this.showBadge?p`<zds-notification-indicator class="badge" size="small"></zds-notification-indicator>`:c}
        </span>
        <span part="label" class="label">${this.label}</span>
      </button>
    `}};e.styles=v;i([a({type:String})],e.prototype,"label",2);i([a({type:String})],e.prototype,"icon",2);i([a({type:Boolean,reflect:!0})],e.prototype,"active",2);i([a({type:Boolean,reflect:!0})],e.prototype,"disabled",2);i([a({type:Boolean,reflect:!0})],e.prototype,"rounded",2);i([a({type:Boolean,reflect:!0,attribute:"show-badge"})],e.prototype,"showBadge",2);e=i([h("zds-grid-menu-item")],e);
