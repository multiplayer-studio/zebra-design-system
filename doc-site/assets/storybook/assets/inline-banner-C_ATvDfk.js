import{a as h,i as g,A as p,b as l}from"./lit-element-D_R2mqmO.js";import{n as t,t as u}from"./property-Dm4jgkQH.js";import{r as f}from"./state-Dil1y_mb.js";import"./icon-D1eK0fjK.js";import"./icon-button-DyM33cAH.js";const v=h`
  :host {
    /* It spans its container (the 640 Figma width is the preview frame's). */
    display: block;
    inline-size: 100%;
    box-sizing: border-box;
  }
  [hidden] { display: none !important; }

  .banner {
    display: flex;
    align-items: flex-start;
    gap: var(--space-sm);
    box-sizing: border-box;
    padding: var(--space-md) var(--space-lg);
    border: var(--stroke-thin) solid var(--zds-inline-banner-border);
    border-radius: var(--radius-sm);
    background: var(--zds-inline-banner-bg);
    color: var(--zds-inline-banner-fg);
  }

  /* ---- shape ---------------------------------------------------------- */
  :host([shape="sharp"]) .banner { border-radius: var(--radius-none); }

  /* ---- status x appearance: subtle ------------------------------------ */
  :host,
  :host([appearance="subtle"]) {
    --zds-inline-banner-fg: var(--foreground-primary);
    --zds-inline-banner-muted: var(--foreground-primary);
  }
  :host([status="neutral"]) {
    --zds-inline-banner-bg: var(--feedback-neutral-background-subtle);
    --zds-inline-banner-border: var(--border-default);
    --zds-inline-banner-glyph: var(--feedback-neutral-foreground);
  }
  :host,
  :host([status="info"]) {
    --zds-inline-banner-bg: var(--feedback-info-background-subtle);
    --zds-inline-banner-border: var(--border-info);
    --zds-inline-banner-glyph: var(--feedback-info-foreground);
  }
  :host([status="positive"]) {
    --zds-inline-banner-bg: var(--feedback-success-background-subtle);
    --zds-inline-banner-border: var(--border-success);
    --zds-inline-banner-glyph: var(--feedback-success-foreground);
  }
  :host([status="warning"]) {
    --zds-inline-banner-bg: var(--feedback-warning-background-subtle);
    --zds-inline-banner-border: var(--border-warning);
    --zds-inline-banner-glyph: var(--feedback-warning-foreground);
  }
  :host([status="negative"]) {
    --zds-inline-banner-bg: var(--feedback-error-background-subtle);
    --zds-inline-banner-border: var(--border-error);
    --zds-inline-banner-glyph: var(--feedback-error-foreground);
  }

  /* ---- solid: the border takes the fill so both appearances share a size -- */
  :host([appearance="solid"]) {
    --zds-inline-banner-fg: var(--foreground-on-strong);
    --zds-inline-banner-muted: var(--foreground-on-strong);
    --zds-inline-banner-glyph: var(--foreground-on-strong);
    --zds-inline-banner-border: var(--zds-inline-banner-bg);
  }
  :host([appearance="solid"][status="neutral"]) { --zds-inline-banner-bg: var(--feedback-neutral-background-strong); }
  :host([appearance="solid"]:not([status])),
  :host([appearance="solid"][status="info"]) { --zds-inline-banner-bg: var(--feedback-info-background-strong); }
  :host([appearance="solid"][status="positive"]) { --zds-inline-banner-bg: var(--feedback-success-background-strong); }
  :host([appearance="solid"][status="warning"]) { --zds-inline-banner-bg: var(--feedback-warning-background-strong); }
  :host([appearance="solid"][status="negative"]) { --zds-inline-banner-bg: var(--feedback-error-background-strong); }

  /* AAA modes turn the strong fills pale, and solid text is always white, so
     solid keeps the deep fills. Only solid reads the strong fills, so the
     overrides need no appearance condition. :host-context is Chromium-only;
     elsewhere AAA solid falls back to the pale fills (the known web-components
     AAA gap). */
  :host-context(.mode-aaa-light),
  :host-context(.mode-aaa-dark),
  :host-context([data-theme-mode^="aaa-"]) {
    --feedback-success-background-strong: var(--primitives-color-system-positive-80);
    --feedback-error-background-strong: var(--primitives-color-system-negative-80);
    --feedback-warning-background-strong: var(--primitives-color-system-warning-80);
    --feedback-info-background-strong: var(--primitives-color-system-info-80);
  }

  /* ---- glyph: centred on the title's first line ----------------------- */
  .glyph {
    display: grid;
    flex: none;
    place-items: center;
    block-size: var(--label-large-line-height);
    color: var(--zds-inline-banner-glyph);
  }

  /* ---- content: text, then actions; actions wrap below when narrow ---- */
  .content {
    display: flex;
    flex: 1 1 auto;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-sm) var(--space-lg);
    min-inline-size: 0;
  }
  .text {
    display: flex;
    /* 16rem minimum before the actions wrap (spec gap: no size token). */
    flex: 1 1 16rem;
    flex-direction: column;
    gap: var(--space-2xs);
    min-inline-size: 0;
  }
  .title {
    font-family: var(--label-large-font-family), system-ui, sans-serif;
    font-size: var(--label-large-font-size);
    font-weight: var(--label-large-font-weight);
    line-height: var(--label-large-line-height);
    letter-spacing: var(--label-large-letter-spacing);
  }
  .description {
    color: var(--zds-inline-banner-muted);
    font-family: var(--body-small-font-family), system-ui, sans-serif;
    font-size: var(--body-small-font-size);
    font-weight: var(--body-small-font-weight);
    line-height: var(--body-small-line-height);
    letter-spacing: var(--body-small-letter-spacing);
  }
  .actions {
    display: flex;
    flex: none;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-sm);
  }
  ::slotted(*) { flex: none; }

  /* Sits in the corner with the same space-sm gap above it and to its right:
     the negative margins eat the banner's own padding down to that gap. */
  .dismiss {
    flex: none;
    margin-block: calc(var(--space-2xs) * -1);
    margin-inline-end: calc(var(--space-sm) * -1);
  }
  /* Figma pins palette=Dark on the solid dismiss. The document's mode classes
     can't reach into this shadow root, so the subtle icon button's foreground
     is mapped to foreground/on-strong instead (it draws light on any fill). */
  :host([appearance="solid"]) .dismiss {
    --interactive-neutral-foreground-default: var(--foreground-on-strong);
  }
`;var m=Object.defineProperty,y=Object.getOwnPropertyDescriptor,a=(e,r,s,i)=>{for(var o=i>1?void 0:i?y(r,s):r,d=e.length-1,c;d>=0;d--)(c=e[d])&&(o=(i?c(r,s,o):c(o))||o);return i&&o&&m(r,s,o),o};const z=new Set(["ZDS-BUTTON","ZDS-ICON-BUTTON"]),w={neutral:"lightbulb",info:"info",positive:"check-circle",warning:"warning",negative:"error"},b="data-zds-inline-banner-dark",k={fromAttribute:e=>e!=="false",toAttribute:e=>String(e)};let n=class extends g{constructor(){super(...arguments),this.status="info",this.appearance="subtle",this.shape="rounded",this.heading="",this.description="",this.showIcon=!0,this.showClose=!1,this.closeLabel="Dismiss",this.hasActions=!1}onSlotChange(e){this.hasActions=e.target.assignedElements().length>0,this.syncActions()}updated(e){(e.has("shape")||e.has("appearance"))&&this.syncActions()}syncActions(){const e=this.renderRoot.querySelector('slot[name="actions"]'),r=this.appearance==="solid";for(const s of(e==null?void 0:e.assignedElements({flatten:!0}))??[]){if(r&&!s.classList.contains("mode-dark")&&(s.classList.add("mode-dark"),s.setAttribute(b,"")),!r&&s.hasAttribute(b)&&(s.classList.remove("mode-dark"),s.removeAttribute(b)),!z.has(s.tagName))continue;const i=s;i.shape!==this.shape&&(i.shape=this.shape)}}dismiss(){this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))}render(){return l`
      <div class="banner" part="banner" role=${this.status==="negative"?"alert":"status"}>
        ${this.showIcon?l`<span class="glyph"><zds-icon name=${this.icon??w[this.status]} size="medium"></zds-icon></span>`:p}
        <div class="content">
          <div class="text">
            <span class="title">${this.heading}</span>
            ${this.description?l`<span class="description">${this.description}</span>`:p}
          </div>
          <div class="actions" ?hidden=${!this.hasActions}><slot name="actions" @slotchange=${this.onSlotChange}></slot></div>
        </div>
        ${this.showClose?l`<zds-icon-button class="dismiss" flavour="subtle" shape=${this.shape} size="small" icon="close" label=${this.closeLabel} @click=${this.dismiss}></zds-icon-button>`:p}
      </div>
    `}};n.styles=v;a([t({type:String,reflect:!0})],n.prototype,"status",2);a([t({type:String,reflect:!0})],n.prototype,"appearance",2);a([t({type:String,reflect:!0})],n.prototype,"shape",2);a([t({type:String})],n.prototype,"heading",2);a([t({type:String})],n.prototype,"description",2);a([t({attribute:"show-icon",converter:k})],n.prototype,"showIcon",2);a([t({type:String})],n.prototype,"icon",2);a([t({type:Boolean,attribute:"show-close"})],n.prototype,"showClose",2);a([t({type:String,attribute:"close-label"})],n.prototype,"closeLabel",2);a([f()],n.prototype,"hasActions",2);n=a([u("zds-inline-banner")],n);
