import{a as p,i as u,A as l,b as c}from"./lit-element-D_R2mqmO.js";import{n as i,t as h}from"./property-Dm4jgkQH.js";import{d as b}from"./chip-C5ZXw1wG.js";import"./icon-D1eK0fjK.js";const v=p`

/* The host hugs the chip and can shrink with its row, so a long label is cut. */
:host {
  display: inline-flex;
  max-inline-size: 100%;
  vertical-align: middle;
}
:host([hidden]) {
  display: none;
}


/* ---- root: control/lg tall, space/lg before the icon, space/xl after --- */
.zds-suggestion-chip {
  --zds-suggestion-bg: var(--surface-subtle);
  --zds-suggestion-fg: var(--foreground-primary);
  /* The border is one paint: a gradient at rest, a flat colour in the other states, the fill where Figma draws none. */
  --zds-suggestion-border: linear-gradient(to top right, var(--surface-gradient-start), var(--surface-gradient-end));
  --zds-suggestion-radius: var(--radius-xl) var(--radius-none) var(--radius-xl) var(--radius-xl);

  display: inline-flex;
  flex: none;
  align-items: center;
  gap: var(--space-none);
  box-sizing: border-box;
  max-inline-size: 100%;
  block-size: var(--control-lg);
  margin: 0;
  /* Figma draws the border inside the padding, so its weight comes off each side. */
  padding-block: var(--space-none);
  padding-inline: calc(var(--space-lg) - var(--stroke-thick)) calc(var(--space-xl) - var(--stroke-thick));
  /* A transparent border painted by the background, so a gradient can follow the corners. The fill is an inset
     shadow over the padding box: a shadow root cannot register a custom property, and a shadow can still ease. */
  border: var(--stroke-thick) solid transparent;
  border-radius: var(--zds-suggestion-radius);
  background: var(--zds-suggestion-border) border-box;
  box-shadow: inset 0 0 0 100vmax var(--zds-suggestion-bg);
  color: var(--zds-suggestion-fg);
  font: inherit;
  text-align: start;
  white-space: nowrap;
  vertical-align: middle;
  cursor: pointer;
  /* Focus is the inside border (spec issue "focus"), so there is no outline. */
  outline: none;
  -webkit-tap-highlight-color: transparent;
  transition: box-shadow 0.2s ease-in-out, color 0.2s ease-in-out;
}

/* ---- anatomy: leading icon, label -------------------------------------- */
.zds-suggestion-chip__glyph {
  flex: none;
}
/* body/small in a frame padded space/sm before and space/md after. One line, cut with an ellipsis (spec "Overflow"). */
.zds-suggestion-chip__label {
  min-inline-size: 0;
  overflow: hidden;
  padding-inline: var(--space-sm) var(--space-md);
  font: var(--text-body-small);
  letter-spacing: var(--body-small-letter-spacing);
  text-overflow: ellipsis;
}

/* ---- action ------------------------------------------------------------ */
/* suggestion: inverse fill, gradient border, square bottom-left corner. */
.zds-suggestion-chip[data-action="suggestion"] {
  --zds-suggestion-bg: var(--interactive-inverse-background-default);
  --zds-suggestion-fg: var(--interactive-inverse-foreground-default);
  --zds-suggestion-radius: var(--radius-xl) var(--radius-xl) var(--radius-xl) var(--radius-none);
}
/* utility: inverse fill, no border, rounded all round. */
.zds-suggestion-chip[data-action="utility"] {
  --zds-suggestion-bg: var(--interactive-inverse-background-default);
  --zds-suggestion-fg: var(--interactive-inverse-foreground-default);
  --zds-suggestion-border: linear-gradient(var(--zds-suggestion-bg), var(--zds-suggestion-bg));
  --zds-suggestion-radius: var(--radius-xl);
}

/* ---- state: hover — border/gradient/end; the fill stays; utility does not change */
@media (hover: hover) {
  .zds-suggestion-chip:not([data-action="utility"]):hover:not([data-disabled]) {
    --zds-suggestion-border: linear-gradient(var(--border-gradient-end), var(--border-gradient-end));
  }
}

/* ---- state: pressed — a deeper fill and border/gradient/start ----------- */
.zds-suggestion-chip:active:not([data-disabled]) {
  --zds-suggestion-bg: var(--interactive-neutral-background-pressed);
}
.zds-suggestion-chip:is([data-action="suggestion"], [data-action="utility"]):active:not([data-disabled]) {
  --zds-suggestion-bg: var(--interactive-inverse-background-pressed);
}
.zds-suggestion-chip:not([data-action="utility"]):active:not([data-disabled]) {
  --zds-suggestion-border: linear-gradient(var(--border-gradient-start), var(--border-gradient-start));
}

/* ---- state: focus — the inside border turns border/focus, on utility too */
.zds-suggestion-chip:focus-visible {
  --zds-suggestion-border: linear-gradient(var(--border-focus), var(--border-focus));
}

/* ---- state: disabled — one look for all three actions, no border -------- */
.zds-suggestion-chip[data-disabled] {
  --zds-suggestion-bg: var(--interactive-neutral-background-disabled);
  --zds-suggestion-fg: var(--foreground-disabled);
  --zds-suggestion-border: linear-gradient(var(--zds-suggestion-bg), var(--zds-suggestion-bg));
  cursor: not-allowed;
}

@media (prefers-reduced-motion: reduce) {
  .zds-suggestion-chip {
    transition: none;
  }
}
`;var f=Object.defineProperty,z=Object.getOwnPropertyDescriptor,t=(g,a,o,r)=>{for(var s=r>1?void 0:r?z(a,o):a,n=g.length-1,d;n>=0;n--)(d=g[n])&&(s=(r?d(a,o,s):d(s))||s);return r&&s&&f(a,o,s),s};let e=class extends u{constructor(){super(...arguments),this.action="prompt",this.showLeadingIcon=!0,this.icon="info",this.disabled=!1,this.type="button"}render(){return c`<button
      part="chip"
      type=${this.type}
      class="zds-suggestion-chip"
      data-action=${this.action}
      data-disabled=${this.disabled?"":l}
      ?disabled=${this.disabled}
    >
      <!-- Decorative: the label names the action. Icon medium (control/icon-md), rounded family, as the spec pins. -->
      ${this.showLeadingIcon&&this.icon?c`<zds-icon class="zds-suggestion-chip__glyph" name=${this.icon} size="medium" .iconStyle=${"rounded"}></zds-icon>`:l}
      <span class="zds-suggestion-chip__label"><slot></slot></span>
    </button>`}};e.styles=v;e.shadowRootOptions={...u.shadowRootOptions,delegatesFocus:!0};t([i({type:String,reflect:!0})],e.prototype,"action",2);t([i({type:Boolean,attribute:"show-leading-icon",reflect:!0,converter:b})],e.prototype,"showLeadingIcon",2);t([i({type:String})],e.prototype,"icon",2);t([i({type:Boolean,reflect:!0})],e.prototype,"disabled",2);t([i({type:String})],e.prototype,"type",2);e=t([h("zds-suggestion-chip")],e);
