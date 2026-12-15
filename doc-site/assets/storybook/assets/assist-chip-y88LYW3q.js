import{a as u,i as b,A as h,b as r}from"./lit-element-D_R2mqmO.js";import{n as a,t as g}from"./property-Dm4jgkQH.js";import{r as f}from"./state-Dil1y_mb.js";import{o as v}from"./style-map-D2SEVPGE.js";import{c as m}from"./chip-base.styles-D7Qaf8kk.js";import{d as y}from"./chip-C5ZXw1wG.js";import"./icon-D1eK0fjK.js";const z=u`

/* ---- color (neutral default): border and label; fill follows state ----- */
.zds-assist-chip {
  --zds-assist-color-fg: var(--interactive-neutral-foreground-default);
  --zds-assist-color-border: var(--interactive-neutral-border-default);
  --zds-chip-bg: var(--zds-assist-bg, var(--interactive-neutral-background-default));
  --zds-chip-border: var(--zds-assist-border, var(--zds-assist-color-border));
  --zds-chip-fg: var(--zds-assist-fg, var(--zds-assist-color-fg));
}
.zds-assist-chip[data-color="green"] {
  --zds-assist-color-fg: var(--feedback-success-foreground);
  --zds-assist-color-border: var(--border-success);
}
.zds-assist-chip[data-color="orange"] {
  --zds-assist-color-fg: var(--feedback-warning-foreground);
  --zds-assist-color-border: var(--border-warning);
}
.zds-assist-chip[data-color="blue"] {
  --zds-assist-color-fg: var(--feedback-info-foreground);
  --zds-assist-color-border: var(--border-info);
}
.zds-assist-chip[data-color="red"] {
  --zds-assist-color-fg: var(--feedback-error-foreground);
  --zds-assist-color-border: var(--border-error);
}

/* ---- root: space/3xs gap; the label frame adds space/2xs either side ---- */
.zds-assist-chip {
  gap: var(--space-3xs);
  /* spec issue "Height jumps between states": Figma is 30px at rest and 28px
     at focus and disabled because its inside border counts in layout. Built
     28px throughout with the border out of layout (chip-base.styles.ts draws it as an
     inset shadow): space/xs above and below a control/icon-sm row. */
  height: calc(var(--space-xs) * 2 + var(--control-icon-sm));
  padding: var(--space-xs) var(--space-sm);
  cursor: pointer;
}
.zds-assist-chip[data-discardable] {
  cursor: default;
}

/* ---- label: indicator/medium in a frame padded space/2xs either side ---- */
.zds-assist-chip .zds-chip__label {
  padding-inline: var(--space-2xs);
  font-family: var(--indicator-medium-font-family), system-ui, sans-serif;
  font-size: var(--indicator-medium-font-size);
  font-weight: var(--indicator-medium-font-weight);
  line-height: var(--indicator-medium-line-height);
  letter-spacing: var(--indicator-medium-letter-spacing);
}

/* ---- discardable: label (action button when clickable) + remove -------- */
.zds-assist-chip__action,
.zds-assist-chip__remove {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  /* The action wraps icon + label, so it repeats the root's space/3xs gap. */
  gap: var(--space-3xs);
  margin: 0;
  padding: 0;
  border: 0;
  background: none;
  color: inherit;
  font: inherit;
  cursor: pointer;
  /* The chip draws the focus ring around itself (:has(:focus-visible)). */
  outline: none;
}
/* The glyph is 16px; widen the hit area without changing layout. */
.zds-assist-chip__remove::before {
  content: "";
  position: absolute;
  inset: calc(var(--space-xs) * -1);
}

/* ---- state ------------------------------------------------------------- */
.zds-assist-chip:hover:not([data-disabled]) {
  --zds-chip-bg: var(--zds-assist-bg, var(--interactive-neutral-background-hover));
}
.zds-assist-chip:is(:focus-visible, :has(:focus-visible)):not([data-disabled]) {
  --zds-chip-bg: var(--zds-assist-bg, var(--interactive-neutral-background-focused));
}
/* Not built: State=selected (spec issue "selected on an action chip" — an
   action does not stay selected; a sticky chip is a FilterChip), the
   single-value "active" axis (unfinished copy from Filter Chip), and
   State=dragged (belongs to a reorder interaction this chip does not own). */
`;var x=Object.defineProperty,w=Object.getOwnPropertyDescriptor,e=(t,i,n,d)=>{for(var o=d>1?void 0:d?w(i,n):i,c=t.length-1,l;c>=0;c--)(l=t[c])&&(o=(d?l(i,n,o):l(o))||o);return d&&o&&x(i,n,o),o};const p=t=>t&&/^[a-z0-9-]+(\/[a-z0-9-]+)+$/.test(t)?`var(--${t.replace(/\//g,"-")})`:t??void 0;let s=class extends b{constructor(){super(...arguments),this.showLeadingIcon=!0,this.icon="star",this.disabled=!1,this.shape="rounded",this.color="neutral",this.foreground=null,this.background=null,this.border=null,this.discardable=!1,this.clickable=!1,this.discardLabel=null,this.type="button",this.text=""}connectedCallback(){super.connectedCallback(),this.text=(this.textContent??"").trim()}onSlotChange(){this.text=(this.textContent??"").trim()}discard(){this.dispatchEvent(new CustomEvent("zds-discard",{detail:{label:this.text},bubbles:!0,composed:!0}))}onKeyDown(t){(t.key==="Backspace"||t.key==="Delete")&&(t.preventDefault(),this.discard())}render(){const t=v({"--zds-assist-fg":p(this.foreground),"--zds-assist-bg":p(this.background),"--zds-assist-border":p(this.border)}),i=r`
      <!-- Decorative: the label names the action. Rounded family, Icon xsmall (control/icon-xs, Figma). -->
      ${this.showLeadingIcon&&this.icon?r`<zds-icon class="zds-chip__glyph" name=${this.icon} size="xsmall" .iconStyle=${"rounded"}></zds-icon>`:h}
      <span class="zds-chip__label"><slot @slotchange=${this.onSlotChange}></slot></span>`;return!this.discardable||this.disabled?r`<button
        part="chip"
        type=${this.type}
        class="zds-chip zds-assist-chip"
        data-interactive=""
        data-shape=${this.shape}
        data-color=${this.color}
        data-disabled=${this.disabled?"":h}
        style=${t}
        ?disabled=${this.disabled}
      >${i}</button>`:r`<span
      part="chip"
      class="zds-chip zds-assist-chip"
      data-interactive=""
      data-discardable=""
      data-shape=${this.shape}
      data-color=${this.color}
      style=${t}
    >
      ${this.clickable?r`<button type=${this.type} class="zds-assist-chip__action">${i}</button>`:i}
      <button
        part="remove"
        type="button"
        class="zds-assist-chip__remove"
        aria-label=${this.discardLabel??(this.text?`Remove ${this.text}`:"Remove")}
        @click=${this.discard}
        @keydown=${this.onKeyDown}
      >
        <!-- Figma pins the close glyph to the rounded family at Icon small. -->
        <zds-icon class="zds-chip__glyph" name="close" size="small" .iconStyle=${"rounded"}></zds-icon>
      </button>
    </span>`}};s.styles=[m,z];e([a({type:Boolean,attribute:"show-leading-icon",reflect:!0,converter:y})],s.prototype,"showLeadingIcon",2);e([a({type:String})],s.prototype,"icon",2);e([a({type:Boolean,reflect:!0})],s.prototype,"disabled",2);e([a({type:String,reflect:!0})],s.prototype,"shape",2);e([a({type:String,reflect:!0})],s.prototype,"color",2);e([a({type:String})],s.prototype,"foreground",2);e([a({type:String})],s.prototype,"background",2);e([a({type:String})],s.prototype,"border",2);e([a({type:Boolean,reflect:!0})],s.prototype,"discardable",2);e([a({type:Boolean})],s.prototype,"clickable",2);e([a({type:String,attribute:"discard-label"})],s.prototype,"discardLabel",2);e([a({type:String})],s.prototype,"type",2);e([f()],s.prototype,"text",2);s=e([g("zds-assist-chip")],s);
