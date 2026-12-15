import{a as p,i as u,b as a,A as l}from"./lit-element-D_R2mqmO.js";import{n,t as g}from"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";import"./checkbox-CFevqZmK.js";import"./radio-C7yQAq6P.js";const b=p`
  :host {
    display: block;
    width: 100%;
  }

  :host([hidden]) {
    display: none;
  }

  .row {
    /* --- geometry: fixed per the spec's own layoutTheming --------------- */
    display: flex;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    height: var(--control-md);
    gap: var(--space-sm);
    padding: var(--space-2xs) var(--space-md);
    border-radius: var(--radius-none);
    border: var(--stroke-thin) solid transparent;

    /* --- colour: state axis ---------------------------------------------- */
    background: var(--zds-menu-item-bg);
    cursor: pointer;
    /* Colour-only transitions: the spec records no motion for this row. */
    transition: background-color 120ms ease, border-color 120ms ease;
  }

  .row:focus-visible {
    outline: none;
  }

  .label {
    flex: 1 1 auto;
    display: flex;
    align-items: center;
    min-width: 0;
    padding-left: var(--space-2xs);
    padding-right: var(--space-xl);

    /* type: fixed per every variant */
    font-family: var(--label-medium-font-family), system-ui, sans-serif;
    font-size: var(--label-medium-font-size);
    font-weight: 500;
    line-height: var(--label-medium-line-height);
    letter-spacing: var(--label-medium-letter-spacing);
    color: var(--zds-menu-item-fg);

    /* "the text neither wraps nor truncates, so a long label widens the
       entire menu" (spec) */
    white-space: nowrap;
  }

  .leading,
  .trailing {
    flex: none;
    color: var(--zds-menu-item-fg);
  }

  /* ---- type: checkbox / radio -------------------------------------------
     The real control's own 40px target spaces the label, so the row's gap
     and leading padding drop to none, which lines the control's box up with an
     Icon row's glyph. The target overflows the row's 4px padding and stays
     centred (spec note). */
  :host([type="checkbox"]) .row,
  :host([type="radio"]) .row {
    gap: var(--space-none);
    padding-left: var(--space-none);
  }
  .control {
    color: inherit;
  }

  /* ---- rounded --------------------------------------------------------- */
  :host([rounded]) .row {
    border-radius: var(--radius-sm);
  }

  /* ---- state: resting ---------------------------------------------------
     interactive/ghost/background/* is fully transparent at rest. Hover is a
     5% neutral tint; selected is a 10% brand tint, so it reads stronger. */
  :host {
    --zds-menu-item-bg: var(--interactive-ghost-background-default);
    --zds-menu-item-fg: var(--interactive-neutral-foreground-default);
  }

  /* ---- state: hover (real :hover, not a property) ----------------------- */
  :host(:hover:not([disabled])) {
    --zds-menu-item-bg: var(--interactive-ghost-background-hover);
  }

  /* ---- state: selected --------------------------------------------------- */
  /* The label moves to foreground/primary, the same colour as the resting
     label. Selected focus keeps it too (spec note: Figma binds neutral there,
     same value). */
  :host([selected]) {
    --zds-menu-item-bg: var(--interactive-ghost-background-selected);
    --zds-menu-item-fg: var(--foreground-primary);
  }
  /* Hovering an already-selected row keeps the selected tint rather than
     dropping to the weaker hover one. */
  :host([selected]:hover:not([disabled])) {
    --zds-menu-item-bg: var(--interactive-ghost-background-selected);
  }

  /* ---- state: focus (real :focus-visible) --------------------------------
     The only state that adds a border; background is left alone unless the
     row is also selected ("selected focus"). */
  .row:focus-visible {
    --zds-menu-item-bg: var(--interactive-ghost-background-focused);
    border-color: var(--border-focus);
  }
  :host([selected]) .row:focus-visible {
    --zds-menu-item-bg: var(--interactive-ghost-background-selected);
    border-color: var(--border-focus);
  }

  /* ---- state: disabled --------------------------------------------------
     The label and its icons mute together; the background stays transparent. */
  :host([disabled]) {
    --zds-menu-item-bg: var(--interactive-ghost-background-disabled);
  }
  :host([disabled]) .row {
    cursor: not-allowed;
    pointer-events: none;
  }
  :host([disabled]) .label,
  :host([disabled]) .leading,
  :host([disabled]) .trailing {
    color: var(--interactive-neutral-foreground-disabled);
  }
`;var m=Object.defineProperty,v=Object.getOwnPropertyDescriptor,o=(e,s,r,d)=>{for(var i=d>1?void 0:d?v(s,r):s,c=e.length-1,h;c>=0;c--)(h=e[c])&&(i=(d?h(s,r,i):h(i))||i);return d&&i&&m(s,r,i),i};let t=class extends u{constructor(){super(...arguments),this.type="icon",this.rounded=!1,this.disabled=!1,this.selected=!1,this.leadingIcon=null,this.trailingIcon=null}onKeydown(e){this.disabled||(e.key==="Enter"||e.key===" ")&&(e.preventDefault(),e.currentTarget.click())}onClick(e){var s;if(this.disabled){e.stopImmediatePropagation(),e.preventDefault();return}if(this.type==="checkbox")this.setSelected(!this.selected);else if(this.type==="radio"&&!this.selected){for(const r of((s=this.parentElement)==null?void 0:s.children)??[])r!==this&&r instanceof t&&r.type==="radio"&&(r.selected=!1);this.setSelected(!0)}}setSelected(e){this.selected=e,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}renderLeading(){return this.type==="custom"?a`<span class="leading"><slot name="leading"></slot></span>`:this.type==="checkbox"?a`<zds-checkbox class="leading control" size="small" inert aria-hidden="true" .checked=${this.selected} .disabled=${this.disabled}></zds-checkbox>`:this.type==="radio"?a`<zds-radio class="leading control" size="small" inert aria-hidden="true" .checked=${this.selected} .disabled=${this.disabled}></zds-radio>`:this.leadingIcon?a`<zds-icon class="leading" name=${this.leadingIcon} size="small"></zds-icon>`:l}render(){const e=this.type==="radio"?"menuitemradio":this.type==="checkbox"?"menuitemcheckbox":"menuitem",s=this.type==="radio"||this.type==="checkbox";return a`
      <div
        part="row"
        class="row"
        role=${e}
        tabindex=${this.disabled?"-1":"0"}
        aria-disabled=${this.disabled?"true":l}
        aria-checked=${s?String(this.selected):l}
        @keydown=${this.onKeydown}
        @click=${this.onClick}
      >
        ${this.renderLeading()}
        <span class="label"><slot></slot></span>
        ${this.trailingIcon?a`<zds-icon class="trailing" name=${this.trailingIcon} size="small"></zds-icon>`:l}
      </div>
    `}};t.styles=b;o([n({type:String,reflect:!0})],t.prototype,"type",2);o([n({type:Boolean,reflect:!0})],t.prototype,"rounded",2);o([n({type:Boolean,reflect:!0})],t.prototype,"disabled",2);o([n({type:Boolean,reflect:!0})],t.prototype,"selected",2);o([n({type:String,attribute:"leading-icon"})],t.prototype,"leadingIcon",2);o([n({type:String,attribute:"trailing-icon"})],t.prototype,"trailingIcon",2);t=o([g("zds-menu-item")],t);
