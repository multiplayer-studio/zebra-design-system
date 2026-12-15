import{a as g,i as v,b as p}from"./lit-element-D_R2mqmO.js";import{n as l,t as y}from"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";const m=g`
  :host {
    /* ---- level (low default) ------------------------------------------- */
    /* pill = the fill; ink = the circle's fill and the label (the circle is
       a knockout: its glyph or number takes the pill's fill). */
    --zds-priority-pill: var(--foreground-secondary);
    --zds-priority-ink: var(--foreground-inverse);
    /* ---- size (large default) ------------------------------------------ */
    --zds-priority-pad: var(--space-2xs);
    --zds-priority-circle: var(--control-icon-md);
    --zds-priority-label-end: var(--space-2xs);
    display: inline-flex;
    vertical-align: middle;
  }
  :host([hidden]) {
    display: none;
  }
  /* Medium and urgent borrow button 'on' tokens, as Figma binds them (spec
     warn; foreground/on-strong now covers them). */
  :host([level="medium"]) {
    --zds-priority-pill: var(--feedback-info-background-strong);
    --zds-priority-ink: var(--interactive-primary-foreground-default);
  }
  :host([level="high"]) {
    --zds-priority-pill: var(--feedback-warning-background-strong);
    --zds-priority-ink: var(--foreground-inverse);
  }
  :host([level="urgent"]) {
    --zds-priority-pill: var(--feedback-error-background-strong);
    --zds-priority-ink: var(--interactive-destructive-foreground-default);
  }

  /* ---- pill ------------------------------------------------------------- */
  .root {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2xs);
    padding-block: var(--zds-priority-pad);
    /* A wider trailing edge so the label clears the end of the pill. */
    padding-inline: var(--zds-priority-pad) var(--space-sm);
    border-radius: var(--radius-pill);
    background: var(--zds-priority-pill);
  }

  /* ---- circle (knockout) -------------------------------------------------- */
  .circle {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    inline-size: var(--zds-priority-circle);
    block-size: var(--zds-priority-circle);
    border-radius: var(--radius-pill);
    background: var(--zds-priority-ink);
    color: var(--zds-priority-pill);
  }
  /* Glyph: Icon Size=small (16) at large; scaled to the circle less space/3xs
     each side (12) at small — spec warn, no 12 icon token. */
  :host([size="small"]) zds-icon {
    --zds-icon-box: calc(var(--zds-priority-circle) - 2 * var(--space-3xs));
  }
  .rank {
    font-family: var(--indicator-medium-font-family), system-ui, sans-serif;
    font-size: var(--indicator-medium-font-size);
    font-weight: var(--indicator-medium-font-weight);
    line-height: var(--indicator-medium-line-height);
    letter-spacing: var(--indicator-medium-letter-spacing);
    font-variant-numeric: tabular-nums;
  }

  /* ---- label --------------------------------------------------------------- */
  .label {
    padding-inline-end: var(--zds-priority-label-end);
    color: var(--zds-priority-ink);
    font-family: var(--body-small-font-family), system-ui, sans-serif;
    font-size: var(--body-small-font-size);
    font-weight: var(--body-small-font-weight);
    line-height: var(--body-small-line-height);
    letter-spacing: var(--body-small-letter-spacing);
    white-space: nowrap;
  }

  /* ---- size: small ----------------------------------------------------------- */
  :host([size="small"]) {
    --zds-priority-pad: var(--space-3xs);
    --zds-priority-circle: var(--control-icon-sm);
    --zds-priority-label-end: var(--space-3xs);
  }
  :host([size="small"]) .rank,
  :host([size="small"]) .label {
    font-family: var(--indicator-small-font-family), system-ui, sans-serif;
    font-size: var(--indicator-small-font-size);
    font-weight: var(--indicator-small-font-weight);
    line-height: var(--indicator-small-line-height);
    letter-spacing: var(--indicator-small-letter-spacing);
  }

  /* ---- variant: badge — the circle alone, an even square ----------------------- */
  :host([variant="badge"]) .root {
    padding-inline: var(--zds-priority-pad);
  }
  :host([variant="badge"]) .label {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    margin: -1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
`;var h=Object.defineProperty,u=Object.getOwnPropertyDescriptor,a=(e,t,s,n)=>{for(var r=n>1?void 0:n?u(t,s):t,o=e.length-1,d;o>=0;o--)(d=e[o])&&(r=(n?d(t,s,r):d(r))||r);return n&&r&&h(t,s,r),r};const c={low:{glyph:"arrow-down",rank:"4",text:"Low"},medium:{glyph:"remove",rank:"3",text:"Medium"},high:{glyph:"arrow-up",rank:"2",text:"High"},urgent:{glyph:"priority",rank:"1",text:"Urgent"}};let i=class extends v{constructor(){super(...arguments),this.level="low",this.variant="lozenge",this.size="large",this.leading="icon",this.priorityNumber=null}render(){const e=c[this.level]??c.low,t=this.leading==="number"?p`<span class="rank">${this.priorityNumber??e.rank}</span>`:p`<zds-icon name=${e.glyph} size="small" .iconStyle=${"rounded"}></zds-icon>`;return p`<span part="root" class="root"><span class="circle" aria-hidden="true">${t}</span><span class="label"><slot>${e.text}</slot></span></span>`}};i.styles=m;a([l({type:String,reflect:!0})],i.prototype,"level",2);a([l({type:String,reflect:!0})],i.prototype,"variant",2);a([l({type:String,reflect:!0})],i.prototype,"size",2);a([l({type:String,reflect:!0})],i.prototype,"leading",2);a([l({type:String,attribute:"priority-number"})],i.prototype,"priorityNumber",2);i=a([y("zds-priority-pill")],i);
