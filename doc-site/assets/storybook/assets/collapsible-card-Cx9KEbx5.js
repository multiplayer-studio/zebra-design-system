import{a as c,i as g,A as h,b as n}from"./lit-element-D_R2mqmO.js";import{n as a,t as f}from"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";const u=c`
  :host {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    background: var(--surface-card);
    border-radius: var(--radius-none);
    overflow: hidden;
  }

  :host([hidden]) {
    display: none;
  }

  :host([shape="rounded"]) {
    border-radius: var(--radius-sm);
  }

  /* Gradient adds a 2px outline drawn on the frame itself, which is why it
     measures 4px taller/wider than the default flavour at the same content
     (spec issue's own framing, not something to normalise away). */
  :host([flavor="gradient"]) {
    border: var(--stroke-thick) solid transparent;
    background:
      linear-gradient(var(--surface-card), var(--surface-card)) padding-box,
      linear-gradient(135deg, var(--foreground-gradient-start), var(--foreground-gradient-end)) border-box;
  }

  .header {
    display: flex;
    align-items: flex-start;
    width: 100%;
    box-sizing: border-box;
    gap: var(--space-sm);
    padding: var(--space-lg) var(--space-xl);
    background: transparent;
    border: none;
    font: inherit;
    /* Set once here so the heading text and the chevron (currentColor, even
       across the zds-icon shadow boundary) both inherit it, rather than each
       repeating the same token. */
    color: var(--foreground-primary);
    text-align: left;
    cursor: pointer;
  }

  /* chevron-right, rotated: pointing right when collapsed, down when
     expanded. Not expand-more/expand-less — that glyph's ink sits high in
     its own box with dead space below, which reads as top-aligned no matter
     how the box itself is centered against the text. */
  .chevron {
    flex: none;
    transition: transform 160ms ease;
  }

  .chevron[expanded] {
    transform: rotate(90deg);
  }

  .text {
    display: flex;
    flex-direction: column;
    gap: var(--space-3xs);
    min-width: 0;
  }

  .heading {
    font-family: var(--title-large-font-family), system-ui, sans-serif;
    font-size: var(--title-large-font-size);
    font-weight: var(--title-large-font-weight);
    line-height: var(--title-large-line-height);
    letter-spacing: var(--title-large-letter-spacing);
    /* Inherits color from .header. */
  }

  .required {
    color: var(--foreground-error);
  }

  .description {
    font-family: var(--title-medium-font-family), system-ui, sans-serif;
    font-size: var(--title-medium-font-size);
    font-weight: var(--title-medium-font-weight);
    line-height: var(--title-medium-line-height);
    letter-spacing: var(--title-medium-letter-spacing);
    color: var(--foreground-secondary);
  }

  .body {
    padding: var(--space-none) var(--space-xl) var(--space-xl);
    box-sizing: border-box;
    /* This wrapper supplies the left/right/bottom inset (matching the
       header's own space-xl inset) — zds-card-body/zds-card-footer assume
       Card's own zero-padding shell and bring their own horizontal padding
       for that context, which would double up here, so it's zeroed via the
       custom properties they read (crosses their shadow boundary by
       inheritance). The wrapper has no top inset of its own, so
       zds-card-body keeps its own top+bottom padding and zds-card-footer
       keeps its own top padding (only its bottom is zeroed, since the
       wrapper already supplies that). */
    --zds-card-body-padding-inline: 0;
    --zds-card-footer-padding-inline: 0;
    --zds-card-footer-padding-block-end: 0;
  }
`;var m=Object.defineProperty,b=Object.getOwnPropertyDescriptor,r=(i,o,d,s)=>{for(var t=s>1?void 0:s?b(o,d):o,l=i.length-1,p;l>=0;l--)(p=i[l])&&(t=(s?p(o,d,t):p(t))||t);return s&&t&&m(o,d,t),t};let e=class extends g{constructor(){super(...arguments),this.shape="sharp",this.flavor="default",this.heading=null,this.required=!0,this.description=null,this.expanded=!1}toggle(){this.expanded=!this.expanded,this.dispatchEvent(new CustomEvent("toggle",{detail:{expanded:this.expanded},bubbles:!0,composed:!0}))}render(){const i=this.shape==="sharp"?"sharp":"rounded";return n`
      <button type="button" part="header" class="header" aria-expanded=${this.expanded} @click=${this.toggle}>
        <!-- expand-more's own glyph sits high in its box with dead space
             below, which reads as top-aligned no matter how the box itself
             is centered; chevron-right is optically centered, so it's
             rotated instead of swapping glyphs on toggle. -->
        <zds-icon class="chevron" name="chevron-right" .iconStyle=${i} size="large" ?expanded=${this.expanded}></zds-icon>
        <span class="text">
          <span class="heading"
            >${this.heading}${this.required?n`<span class="required" aria-hidden="true"> *</span>`:h}</span
          >
          ${this.description?n`<span class="description">${this.description}</span>`:h}
        </span>
      </button>
      ${this.expanded?n`<div part="body" class="body"><slot></slot></div>`:h}
    `}};e.styles=u;r([a({type:String,reflect:!0})],e.prototype,"shape",2);r([a({type:String,reflect:!0})],e.prototype,"flavor",2);r([a({type:String})],e.prototype,"heading",2);r([a({type:Boolean,reflect:!0})],e.prototype,"required",2);r([a({type:String})],e.prototype,"description",2);r([a({type:Boolean,reflect:!0})],e.prototype,"expanded",2);e=r([f("zds-collapsible-card")],e);
