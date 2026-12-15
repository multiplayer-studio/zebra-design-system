import{a as p,i as b,b as n,A as u}from"./lit-element-D_R2mqmO.js";import{n as o,t as f}from"./property-Dm4jgkQH.js";import{r as h}from"./state-Dil1y_mb.js";import"./icon-D1eK0fjK.js";const v=p`
  :host {
    /* ---- status (neutral default) ------------------------------------- */
    --zds-status-fill: var(--feedback-neutral-background-subtle);
    --zds-status-border: var(--border-default);
    --zds-status-lead: var(--foreground-primary);
    display: inline-flex;
    vertical-align: middle;
  }
  :host([hidden]) {
    display: none;
  }
  :host([status="info"]) {
    --zds-status-fill: var(--feedback-info-background-subtle);
    --zds-status-border: var(--border-info);
    --zds-status-lead: var(--foreground-info);
  }
  :host([status="positive"]) {
    --zds-status-fill: var(--feedback-success-background-subtle);
    --zds-status-border: var(--border-success);
    --zds-status-lead: var(--foreground-success);
  }
  :host([status="warning"]) {
    --zds-status-fill: var(--feedback-warning-background-subtle);
    --zds-status-border: var(--border-warning);
    --zds-status-lead: var(--foreground-warning);
  }
  :host([status="negative"]) {
    --zds-status-fill: var(--feedback-error-background-subtle);
    --zds-status-border: var(--border-error);
    --zds-status-lead: var(--foreground-error);
  }

  /* ---- surround: space/3xs top and bottom, space/xs left and right (24 tall;
     the metadata's "28" and "space/xs on all four sides" are stale) ------ */
  .root {
    display: inline-flex;
    align-items: center;
    gap: var(--space-none);
    padding: var(--space-3xs) var(--space-2xs);
    border: var(--stroke-thin) solid var(--zds-status-border);
    border-radius: var(--radius-pill);
    background: var(--zds-status-fill);
  }

  /* ---- leading: a control/icon-sm box with a control/icon-xxs dot, or an
     Icon at Size=small, in the status colour --------------------------- */
  .lead {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    inline-size: var(--control-icon-sm);
    block-size: var(--control-icon-sm);
    color: var(--zds-status-lead);
  }
  .dot {
    inline-size: var(--control-icon-xxs);
    block-size: var(--control-icon-xxs);
    border-radius: var(--radius-pill);
    background: currentColor;
  }

  /* ---- label: body/small, foreground/primary at every status ----------- */
  .label {
    padding-inline: var(--space-2xs);
    color: var(--foreground-primary);
    font-family: var(--body-small-font-family), system-ui, sans-serif;
    font-size: var(--body-small-font-size);
    font-weight: var(--body-small-font-weight);
    line-height: var(--body-small-line-height);
    letter-spacing: var(--body-small-letter-spacing);
    white-space: nowrap;
  }

  /* ---- discard: Icon close, small (16), after the label, currentColor --- */
  /* Figma has no states for it yet (spec note); the focus ring and the 24px
     hit area are the minimum a real target needs. */
  .discard {
    position: relative;
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--radius-pill);
    background: none;
    color: var(--foreground-primary);
    font: inherit;
    cursor: pointer;
  }
  .discard::before {
    content: "";
    position: absolute;
    inset: calc(var(--space-2xs) * -1);
  }
  .discard:focus-visible {
    outline: var(--stroke-thick) solid var(--focus-outline);
    outline-offset: var(--stroke-thin);
  }

  /* ---- shape ----------------------------------------------------------- */
  :host([shape="sharp"]) .root {
    border-radius: var(--radius-none);
  }
`;var g=Object.defineProperty,m=Object.getOwnPropertyDescriptor,a=(e,r,l,i)=>{for(var s=i>1?void 0:i?m(r,l):r,d=e.length-1,c;d>=0;d--)(c=e[d])&&(s=(i?c(r,l,s):c(s))||s);return i&&s&&g(r,l,s),s};const y={neutral:"info",info:"info",positive:"check-circle",warning:"warning",negative:"error"};let t=class extends b{constructor(){super(...arguments),this.status="neutral",this.leading="indicator",this.shape="rounded",this.discardable=!1,this.discardLabel=null,this.text=""}connectedCallback(){super.connectedCallback(),this.text=(this.textContent??"").trim()}onSlotChange(){this.text=(this.textContent??"").trim()}discard(){this.dispatchEvent(new CustomEvent("zds-discard",{detail:{label:this.text},bubbles:!0,composed:!0}))}onKeyDown(e){(e.key==="Backspace"||e.key==="Delete")&&(e.preventDefault(),this.discard())}render(){const e=this.leading==="indicator"?n`<span class="lead"><span class="dot"></span></span>`:this.leading==="icon"?n`<zds-icon class="lead" name=${y[this.status]??"info"} size="small" .iconStyle=${"rounded"}></zds-icon>`:u,r=this.discardable?n`<button
          part="discard"
          type="button"
          class="discard"
          aria-label=${this.discardLabel??(this.text?`Remove ${this.text}`:"Remove")}
          @click=${this.discard}
          @keydown=${this.onKeyDown}
        >
          <!-- Figma pins the close glyph to the rounded family at Icon small. -->
          <zds-icon name="close" size="small" .iconStyle=${"rounded"}></zds-icon>
        </button>`:u;return n`<span part="root" class="root">${e}<span class="label"><slot @slotchange=${this.onSlotChange}></slot></span>${r}</span>`}};t.styles=v;a([o({type:String,reflect:!0})],t.prototype,"status",2);a([o({type:String,reflect:!0})],t.prototype,"leading",2);a([o({type:String,reflect:!0})],t.prototype,"shape",2);a([o({type:Boolean,reflect:!0})],t.prototype,"discardable",2);a([o({type:String,attribute:"discard-label"})],t.prototype,"discardLabel",2);a([h()],t.prototype,"text",2);t=a([f("zds-status-label")],t);
