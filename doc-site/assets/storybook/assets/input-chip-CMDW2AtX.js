import{a as d,i as u,A as r,b as h}from"./lit-element-D_R2mqmO.js";import{n as i,t as v}from"./property-Dm4jgkQH.js";import{r as m}from"./state-Dil1y_mb.js";import{c as b}from"./chip-base.styles-D7Qaf8kk.js";import{d as f,i as g}from"./chip-C5ZXw1wG.js";import"./avatar-8oBMecke.js";import"./icon-D1eK0fjK.js";const y=d`

/* ---- root: control/target-min tall, space/sm gap, space/xs x space/sm pad */
.zds-input-chip {
  --zds-chip-bg: var(--interactive-ghost-background-default);
  --zds-chip-border: var(--interactive-neutral-border-default);
  --zds-chip-fg: var(--interactive-neutral-foreground-default);
  gap: var(--space-sm);
  /* spec issue: control/target-min's description says 44px; it resolves to
     40px, which is what Figma draws. */
  height: var(--control-target-min);
  padding: var(--space-2xs) var(--space-sm);
}

/* ---- avatar: Avatar xxxsmall (24) with status, ring and close off ------- */
.zds-input-chip__avatar {
  flex: none;
}

/* ---- label: label/medium ---------------------------------------------- */
.zds-input-chip .zds-chip__label {
  font-family: var(--label-medium-font-family), system-ui, sans-serif;
  font-size: var(--label-medium-font-size);
  font-weight: var(--label-medium-font-weight);
  line-height: var(--label-medium-line-height);
  letter-spacing: var(--label-medium-letter-spacing);
}

/* ---- remove control: Icon close, small (16), currentColor -------------- */
.zds-input-chip__remove {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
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
/* The glyph is 16px; widen the hit area to 24px (WCAG 2.5.8) without
   changing layout — space/xs on each side. */
.zds-input-chip__remove::before {
  content: "";
  position: absolute;
  inset: calc(var(--space-2xs) * -1);
}

/* ---- state: hover ------------------------------------------------------ */
/* spec issue "Hover is effectively invisible": Figma multiplies a 5% paint
   opacity onto interactive/ghost/background/hover, which is already a 5%
   alpha colour. The token is used alone here. */
.zds-input-chip:hover:not([data-disabled]) {
  --zds-chip-bg: var(--interactive-ghost-background-hover);
}

/* ---- state: focus (ring and border swap in chip.css) ------------------- */
.zds-input-chip:has(:focus-visible):not([data-disabled]) {
  --zds-chip-bg: var(--interactive-ghost-background-focused);
}
`;var x=Object.defineProperty,z=Object.getOwnPropertyDescriptor,e=(a,o,l,n)=>{for(var s=n>1?void 0:n?z(o,l):o,p=a.length-1,c;p>=0;p--)(c=a[p])&&(s=(n?c(o,l,s):c(s))||s);return n&&s&&x(o,l,s),s};let t=class extends u{constructor(){super(...arguments),this.showAvatar=!0,this.avatarSrc=null,this.avatarInitials=null,this.avatarColor=null,this.disabled=!1,this.shape="rounded",this.removable=!1,this.removeLabel=null,this.text=""}connectedCallback(){super.connectedCallback(),this.text=(this.textContent??"").trim()}onSlotChange(){this.text=(this.textContent??"").trim()}remove_(){this.dispatchEvent(new CustomEvent("zds-remove",{detail:{label:this.text},bubbles:!0,composed:!0}))}onKeyDown(a){(a.key==="Backspace"||a.key==="Delete")&&(a.preventDefault(),this.remove_())}render(){const a=this.removable&&!this.disabled;return h`<span
      part="chip"
      class="zds-chip zds-input-chip"
      data-interactive=""
      data-shape=${this.shape}
      data-disabled=${this.disabled?"":r}
      aria-disabled=${this.disabled?"true":r}
    >
      ${this.showAvatar?h`<zds-avatar
            class="zds-input-chip__avatar"
            aria-hidden="true"
            size="xxxsmall"
            type=${this.avatarSrc?"photo":"initials"}
            src=${this.avatarSrc??r}
            initials=${this.avatarInitials??g(this.text)}
            swatch-color=${this.avatarColor??r}
            .showStatus=${!1}
            .showRing=${!1}
            .showClose=${!1}
          ></zds-avatar>`:r}
      <span class="zds-chip__label"><slot @slotchange=${this.onSlotChange}></slot></span>
      ${a?h`<button
            part="remove"
            type="button"
            class="zds-input-chip__remove"
            aria-label=${this.removeLabel??(this.text?`Remove ${this.text}`:"Remove")}
            @click=${this.remove_}
            @keydown=${this.onKeyDown}
          >
            <!-- Figma pins the close glyph to the rounded family at Icon small. -->
            <zds-icon class="zds-chip__glyph" name="close" size="small" .iconStyle=${"rounded"}></zds-icon>
          </button>`:r}
    </span>`}};t.styles=[b,y];e([i({type:Boolean,attribute:"show-avatar",reflect:!0,converter:f})],t.prototype,"showAvatar",2);e([i({type:String,attribute:"avatar-src"})],t.prototype,"avatarSrc",2);e([i({type:String,attribute:"avatar-initials"})],t.prototype,"avatarInitials",2);e([i({type:String,attribute:"avatar-color"})],t.prototype,"avatarColor",2);e([i({type:Boolean,reflect:!0})],t.prototype,"disabled",2);e([i({type:String,reflect:!0})],t.prototype,"shape",2);e([i({type:Boolean,reflect:!0})],t.prototype,"removable",2);e([i({type:String,attribute:"remove-label"})],t.prototype,"removeLabel",2);e([m()],t.prototype,"text",2);t=e([v("zds-input-chip")],t);
