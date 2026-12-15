import{a as b,i as u,A as l,b as d}from"./lit-element-D_R2mqmO.js";import{n as s,t as f}from"./property-Dm4jgkQH.js";import{r as p}from"./state-Dil1y_mb.js";import{e as g}from"./query-BApjzB0v.js";import{e as v}from"./class-map-DfUhhTl4.js";import{l as m}from"./live-oCp-_riX.js";import"./icon-D1eK0fjK.js";import"./divider-1SkGxRxf.js";const y=b`
  :host {
    /* 280 is a start width, not a fixed one (spec note): the field never
       outgrows its container, and block fills it. */
    display: block;
    inline-size: 280px;
    max-inline-size: 100%;
    min-inline-size: min(calc(6 * var(--control-sm)), 100%);
  }

  :host([block]) {
    inline-size: 100%;
  }

  :host([hidden]) {
    display: none;
  }

  .field {
    /* --- geometry: size axis ------------------------------------------ */
    display: flex;
    align-items: center;
    box-sizing: border-box;
    gap: var(--space-2xs);
    /* space/sm block padding at every size (spec warn: two medium/rounded
       variants bind space/3xs; space/sm is the stated intent). */
    padding: var(--space-sm) var(--space-md);
    block-size: var(--control-lg);
    border-radius: var(--zds-search-radius);

    /* --- colour: flavour x state axis --------------------------------- */
    background: var(--zds-search-bg);
    border: var(--zds-search-border-width) solid var(--zds-search-border);
    outline: var(--zds-search-outline, none);
    outline-offset: 0;
    color: var(--zds-search-fg);
    cursor: text;
  }

  .leading {
    flex: none;
    color: var(--zds-search-fg);
  }

  input {
    flex: 1 1 auto;
    min-inline-size: 0;
    margin: 0;
    /* The text carries space/xs of its own on both sides: next to an icon it
       adds to the field's space/xs gap; with no icon it adds to the field's
       space/md padding (spec designerClarifications, "text padding"). */
    padding-block: 0;
    padding-inline: var(--space-2xs);
    box-sizing: border-box;
    border: 0;
    outline: none;
    background: transparent;
    color: var(--zds-search-text);
    caret-color: var(--foreground-cursor);
    font-family: var(--body-medium-font-family), system-ui, sans-serif;
    font-size: var(--body-medium-font-size);
    font-weight: var(--body-medium-font-weight);
    line-height: var(--body-medium-line-height);
    letter-spacing: var(--body-medium-letter-spacing);
    -webkit-appearance: none;
    appearance: none;
  }
  input::placeholder {
    /* Placeholder contrast is below 4.5:1 in Light (spec warn). Built
       faithfully; never let the placeholder carry meaning. */
    color: var(--foreground-disabled);
    opacity: 1;
  }
  /* The native clear button: the spec's own clear control replaces it. */
  input::-webkit-search-cancel-button,
  input::-webkit-search-decoration {
    -webkit-appearance: none;
    appearance: none;
  }

  /* 3. Trailing area: one control, or (while typing) clear + divider +
     control. space/sm between parts; the divider is the shared Divider. */
  .trailing {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: var(--space-sm);
    /* The divider's measured height (24) has no token: the glyph box plus
       space/3xs above and below. */
    block-size: calc(var(--control-icon-md) + 2 * var(--space-3xs));
  }
  .divider {
    align-self: stretch;
  }

  /* Each control is pressable past its glyph: the metadata asks for roughly
     a 36 square target (the glyph plus about space/sm all round), which the
     space/sm either side of the divider leaves room for without two targets
     meeting. Drawn as an invisible ::before so the layout keeps the glyph's
     size (spec warn "the control targets aren't modelled"). */
  .control {
    position: relative;
    display: inline-flex;
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: var(--zds-search-fg);
    cursor: pointer;
    border-radius: var(--radius-pill);
  }
  .control::before {
    content: "";
    position: absolute;
    inset: calc(-1 * var(--space-sm));
    border-radius: inherit;
  }
  .control:focus-visible {
    outline: var(--stroke-thick) solid var(--border-focus);
    outline-offset: var(--space-3xs);
  }
  .control:disabled {
    cursor: not-allowed;
  }

  /* ---- size --------------------------------------------------------- */
  :host([size="medium"]) .field {
    block-size: var(--control-md);
  }
  :host([size="small"]) .field {
    block-size: var(--control-sm);
  }
  :host([size="small"]) input {
    font-family: var(--body-small-font-family), system-ui, sans-serif;
    font-size: var(--body-small-font-size);
    font-weight: var(--body-small-font-weight);
    line-height: var(--body-small-line-height);
    letter-spacing: var(--body-small-letter-spacing);
  }

  /* ---- shape -------------------------------------------------------- */
  :host {
    --zds-search-radius: var(--radius-none);
  }
  :host([shape="rounded"]) {
    /* radius/sm everywhere (spec warn: three rounded/typing/ghost variants
       bind radius/element-sm). */
    --zds-search-radius: var(--radius-sm);
  }
  :host([shape="full"]) {
    --zds-search-radius: var(--radius-pill);
  }

  /* ---- flavour: default --------------------------------------------- */
  :host {
    --zds-search-bg: var(--interactive-neutral-background-default);
    --zds-search-border: var(--interactive-neutral-border-default);
    --zds-search-border-width: var(--stroke-thin);
    /* Icon colour: every icon and control (magnifier, trailing control,
       clear) takes the value's colour, foreground/primary, and
       foreground/disabled when disabled — the field-family rule. Figma has
       moved the resting icons there; its typing group and disabled icons
       still bind interactive/neutral/foreground/* (spec warn "Icon colour is
       half-migrated"). Delivered as the glyph's currentColor. */
    --zds-search-fg: var(--foreground-primary);
    --zds-search-text: var(--foreground-primary);
  }
  /* Hover answers only at rest: once the field is focused, selected or
     typing, their border wins even with the pointer over it. */
  .state-enabled:hover,
  .state-filled:hover {
    --zds-search-border: var(--interactive-neutral-border-hover);
  }
  .state-selected,
  .state-typing {
    --zds-search-border: var(--border-focus);
  }
  /* Focus: the heaviest border, stroke/thick drawn OUTSIDE the field in
     place of the inside border (spec note). */
  .state-focus {
    --zds-search-border: transparent;
    --zds-search-outline: var(--stroke-thick) solid var(--border-focus);
  }

  /* ---- flavour: gradient -------------------------------------------- */
  /* At rest (enabled, filled) the border is a gradient from
     foreground/gradient/start to /end, running left to right (Figma's
     handles are tilted by a few degrees). It is drawn as a second background
     clipped to the border box under the field's surface; hover, selected
     and typing use solid border/gradient tokens; focus uses border/focus
     like every flavour (spec warn "the gradient border is more varied than
     the metadata says"). */
  :host([flavour="gradient"]) .state-enabled,
  :host([flavour="gradient"]) .state-filled {
    --zds-search-border: transparent;
    background:
      linear-gradient(var(--zds-search-bg), var(--zds-search-bg)) padding-box,
      linear-gradient(to right, var(--foreground-gradient-start), var(--foreground-gradient-end)) border-box;
  }
  :host([flavour="gradient"]) .state-enabled:hover,
  :host([flavour="gradient"]) .state-filled:hover {
    --zds-search-border: var(--border-gradient-end);
    background: var(--zds-search-bg);
  }
  :host([flavour="gradient"]) .state-selected,
  :host([flavour="gradient"]) .state-typing {
    --zds-search-border: var(--border-gradient-start);
  }

  /* ---- flavour: ghost ----------------------------------------------- */
  /* No visible border in any state but focus (stroke/base), and a
     transparent surface. Figma paints interactive/ghost/background/default
     at opacity 0, so the token never shows (spec warn "ghost's surface is
     its token at paint opacity 0"); transparent is what renders. Hover,
     selected and typing therefore show no visible change on ghost (spec
     warn). */
  :host([flavour="ghost"]) {
    --zds-search-bg: transparent;
    --zds-search-border: var(--interactive-ghost-border-default);
    --zds-search-border-width: var(--stroke-base);
  }
  :host([flavour="ghost"][hide-focus-outline]) .state-focus {
    --zds-search-outline: none;
  }

  /* ---- state: disabled ---------------------------------------------- */
  :host([disabled]) .field {
    --zds-search-bg: var(--interactive-neutral-background-disabled);
    --zds-search-border: var(--interactive-neutral-border-disabled);
    --zds-search-fg: var(--foreground-disabled);
    --zds-search-text: var(--foreground-disabled);
    cursor: not-allowed;
  }
  :host([flavour="ghost"][disabled]) .field {
    --zds-search-bg: transparent;
    --zds-search-border: var(--interactive-ghost-border-disabled);
  }
  :host([disabled]) input {
    cursor: not-allowed;
  }

  /* No transitions: the spec defines no motion ("No transition is
     defined"). */
`;var z=Object.defineProperty,w=Object.getOwnPropertyDescriptor,r=(t,a,o,i)=>{for(var n=i>1?void 0:i?w(a,o):a,c=t.length-1,h;c>=0;c--)(h=t[c])&&(n=(i?h(a,o,n):h(n))||n);return i&&n&&z(a,o,n),n};let e=class extends u{constructor(){super(),this.shape="sharp",this.size="large",this.flavour="default",this.disabled=!1,this.block=!1,this.hideFocusOutline=!1,this.value="",this.placeholder="Search",this.label=null,this.name=null,this.leadingIcon="search",this.trailingIcon=null,this.trailingLabel=null,this.clearLabel="Clear search",this.focused=!1,this.focusVisible=!1,this.pointerPressed=!1,this.defaultValue="",this.internals=this.attachInternals(),this.addEventListener("pointerdown",()=>{this.pointerPressed=!0})}connectedCallback(){super.connectedCallback(),this.defaultValue=this.value}updated(t){t.has("value")&&this.internals.setFormValue(this.value)}formResetCallback(){this.value=this.defaultValue}formDisabledCallback(t){this.disabled=t}focus(t){var a;(a=this.input)==null||a.focus(t)}onInput(t){this.value=t.target.value}onChange(){this.dispatchEvent(new Event("change",{bubbles:!0}))}onKeyDown(t){t.key==="Enter"&&this.dispatchEvent(new CustomEvent("search",{detail:{value:this.value},bubbles:!0,composed:!0}))}onFocus(){this.focused=!0,this.focusVisible=!this.pointerPressed,this.pointerPressed=!1}onBlur(t){this.renderRoot.contains(t.relatedTarget)||(this.focused=!1,this.focusVisible=!1,this.pointerPressed=!1)}clear(){this.value="",this.input.focus(),this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("clear",{bubbles:!0,composed:!0}))}onTrailing(){this.dispatchEvent(new Event("trailing-click",{bubbles:!0,composed:!0}))}get uiState(){if(this.disabled)return"disabled";const t=this.value.length>0;return this.focused?t?"typing":this.focusVisible?"focus":"selected":t?"filled":"enabled"}render(){const t=this.uiState,a=this.size==="small"?"small":"medium",o=t==="typing",i=!!this.trailingIcon;return d`
      <div part="field" class=${v({field:!0,["state-"+t]:!0})}>
        ${this.leadingIcon?d`<zds-icon class="leading" name=${this.leadingIcon} size=${a} .iconStyle=${"rounded"}></zds-icon>`:l}
        <input
          part="input"
          type="search"
          .value=${m(this.value)}
          placeholder=${this.placeholder}
          ?disabled=${this.disabled}
          aria-label=${this.label??l}
          enterkeyhint="search"
          autocomplete="off"
          @input=${this.onInput}
          @change=${this.onChange}
          @keydown=${this.onKeyDown}
          @focus=${this.onFocus}
          @blur=${this.onBlur}
        />
        ${o||i?d`<span class="trailing">
              ${o?d`<button class="control" type="button" aria-label=${this.clearLabel} @click=${this.clear} @blur=${this.onBlur}>
                    <zds-icon name="cancel" size=${a} .iconStyle=${"rounded"}></zds-icon>
                  </button>`:l}
              ${o&&i?d`<zds-divider class="divider" orientation="vertical" aria-hidden="true"></zds-divider>`:l}
              ${i?d`<button class="control" type="button" aria-label=${this.trailingLabel??l} ?disabled=${this.disabled} @click=${this.onTrailing} @blur=${this.onBlur}>
                    <zds-icon name=${this.trailingIcon} size=${a} .iconStyle=${"rounded"}></zds-icon>
                  </button>`:l}
            </span>`:l}
      </div>
    `}};e.styles=y;e.formAssociated=!0;e.shadowRootOptions={...u.shadowRootOptions,delegatesFocus:!0};r([s({type:String,reflect:!0})],e.prototype,"shape",2);r([s({type:String,reflect:!0})],e.prototype,"size",2);r([s({type:String,reflect:!0})],e.prototype,"flavour",2);r([s({type:Boolean,reflect:!0})],e.prototype,"disabled",2);r([s({type:Boolean,reflect:!0})],e.prototype,"block",2);r([s({type:Boolean,reflect:!0,attribute:"hide-focus-outline"})],e.prototype,"hideFocusOutline",2);r([s({type:String})],e.prototype,"value",2);r([s({type:String})],e.prototype,"placeholder",2);r([s({type:String})],e.prototype,"label",2);r([s({type:String})],e.prototype,"name",2);r([s({type:String,attribute:"leading-icon"})],e.prototype,"leadingIcon",2);r([s({type:String,attribute:"trailing-icon"})],e.prototype,"trailingIcon",2);r([s({type:String,attribute:"trailing-label"})],e.prototype,"trailingLabel",2);r([s({type:String,attribute:"clear-label"})],e.prototype,"clearLabel",2);r([p()],e.prototype,"focused",2);r([p()],e.prototype,"focusVisible",2);r([g("input")],e.prototype,"input",2);e=r([f("zds-search")],e);
