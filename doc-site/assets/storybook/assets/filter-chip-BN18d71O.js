import{a as v,i as h,A as o,b as p}from"./lit-element-D_R2mqmO.js";import{n as r,t as u}from"./property-Dm4jgkQH.js";import{c as b}from"./chip-base.styles-D7Qaf8kk.js";import"./icon-D1eK0fjK.js";const f=v`

/* ---- root -------------------------------------------------------------- */
.zds-filter-chip {
  --zds-chip-bg: var(--interactive-neutral-background-default);
  --zds-chip-border: var(--interactive-neutral-border-default);
  --zds-chip-fg: var(--interactive-neutral-foreground-default);
  gap: var(--space-2xs);
  /* Height hugs: space/sm above and below a label row that stands at
     control/icon-sm (spec, updated 2026-11-29). The border is the base's
     inset shadow, so it never changes the size, in any state. */
  padding: var(--space-sm) var(--space-md);
  cursor: pointer;
}

/* ---- label: indicator/medium ------------------------------------------- */
.zds-filter-chip .zds-chip__label {
  display: inline-flex;
  align-items: center;
  min-block-size: var(--control-icon-sm);
  font-family: var(--indicator-medium-font-family), system-ui, sans-serif;
  font-size: var(--indicator-medium-font-size);
  font-weight: var(--indicator-medium-font-weight);
  line-height: var(--indicator-medium-line-height);
  letter-spacing: var(--indicator-medium-letter-spacing);
}

/* ---- state (active=false) ---------------------------------------------- */
.zds-filter-chip:hover:not([data-disabled]) {
  --zds-chip-bg: var(--interactive-neutral-background-hover);
}
.zds-filter-chip:focus-visible:not([data-disabled]) {
  --zds-chip-bg: var(--interactive-neutral-background-focused);
}
/* State=selected is not built: it overlaps "active" (spec issue "selected
   overlaps active"; the metadata says prefer active). State=dragged belongs
   to a reorder interaction this chip does not own. */

/* ---- active=true: inverse palette, space/sm gap (the check mark is
   rendered only while active) ------------------------------------------ */
.zds-filter-chip[data-pressed] {
  --zds-chip-bg: var(--interactive-inverse-background-selected);
  --zds-chip-border: var(--interactive-inverse-border-pressed);
  --zds-chip-fg: var(--interactive-inverse-foreground-default);
  gap: var(--space-sm);
}
/* spec issue "Missing combinations": Figma draws an active chip only at
   default and focus. Hover and disabled follow the inverse family's own
   tokens so an active chip still answers the pointer and can be locked. */
.zds-filter-chip[data-pressed]:hover:not([data-disabled]) {
  --zds-chip-bg: var(--interactive-inverse-background-hover);
  --zds-chip-border: var(--interactive-inverse-border-hover);
}
.zds-filter-chip[data-pressed]:focus-visible:not([data-disabled]) {
  --zds-chip-bg: var(--interactive-inverse-background-selected);
}
.zds-filter-chip[data-pressed][data-disabled] {
  --zds-chip-bg: var(--interactive-inverse-background-disabled);
  --zds-chip-fg: var(--interactive-inverse-foreground-disabled);
}
`;var g=Object.defineProperty,m=Object.getOwnPropertyDescriptor,i=(l,a,d,s)=>{for(var e=s>1?void 0:s?m(a,d):a,c=l.length-1,n;c>=0;c--)(n=l[c])&&(e=(s?n(a,d,e):n(e))||e);return s&&e&&g(a,d,e),e};let t=class extends h{constructor(){super(...arguments),this.active=!1,this.disabled=!1,this.shape="rounded",this.value=null}toggle(){this.disabled||(this.active=!this.active,this.dispatchEvent(new CustomEvent("zds-active-change",{detail:{active:this.active},bubbles:!0,composed:!0})))}render(){return p`<button
      part="chip"
      type="button"
      class="zds-chip zds-filter-chip"
      data-interactive=""
      data-shape=${this.shape}
      data-pressed=${this.active?"":o}
      data-disabled=${this.disabled?"":o}
      aria-pressed=${this.active?"true":"false"}
      ?disabled=${this.disabled}
      @click=${this.toggle}
    >
      <!-- Only while on. Rounded family, Icon small (Figma). -->
      ${this.active?p`<zds-icon class="zds-chip__glyph" name="check-mark" size="small" .iconStyle=${"rounded"}></zds-icon>`:o}
      <span class="zds-chip__label"><slot></slot></span>
    </button>`}};t.styles=[b,f];i([r({type:Boolean,reflect:!0})],t.prototype,"active",2);i([r({type:Boolean,reflect:!0})],t.prototype,"disabled",2);i([r({type:String,reflect:!0})],t.prototype,"shape",2);i([r({type:String})],t.prototype,"value",2);t=i([u("zds-filter-chip")],t);
