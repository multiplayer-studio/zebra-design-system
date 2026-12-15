import{a as p,i as d,A as h,b as f}from"./lit-element-D_R2mqmO.js";import{n as i,t as y}from"./property-Dm4jgkQH.js";import{i as g,a as m}from"./codepoints-DpncRXOs.js";const z=p`
  :host {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: inherit;
    /* An icon is decoration unless it is given a label. */
    -webkit-user-select: none;
    user-select: none;

    /* ---- size: glyph's own box ------------------------------------- */
    --zds-icon-box: var(--control-icon-sm);
    width: var(--zds-icon-box);
    height: var(--zds-icon-box);
  }
  :host([size="xsmall"]) {
    --zds-icon-box: var(--control-icon-xs);
  }
  :host([size="medium"]) {
    --zds-icon-box: var(--control-icon-md);
  }
  :host([size="large"]) {
    --zds-icon-box: var(--control-icon-lg);
  }
  /* custom: no token (spec, Size=custom). The glyph takes --zds-icon-size,
     or the host's own font-size when that is not set. */
  :host([size="custom"]) {
    --zds-icon-box: var(--zds-icon-size, 1em);
  }

  /* ---- framed: fixed 40px touch target, glyph keeps its own size ---- */
  :host([framed]) {
    width: var(--control-target-min);
    height: var(--control-target-min);
  }
  /* xsmall frames to 24px (control/xs), as Figma draws it. */
  :host([framed][size="xsmall"]) {
    width: var(--control-xs);
    height: var(--control-xs);
  }

  .glyph {
    font-family: var(--zds-icon-family), sans-serif;
    font-weight: normal;
    font-style: normal;
    font-size: var(--zds-icon-box);
    line-height: 1;
    letter-spacing: normal;
    text-transform: none;
    white-space: nowrap;
    direction: ltr;
    -webkit-font-smoothing: antialiased;
    text-rendering: optimizeLegibility;
  }
`;var u=Object.defineProperty,x=Object.getOwnPropertyDescriptor,o=(s,n,l,r)=>{for(var t=r>1?void 0:r?x(n,l):n,a=s.length-1,c;a>=0;a--)(c=s[a])&&(t=(r?c(n,l,t):c(t))||t);return r&&t&&u(n,l,t),t};let e=class extends d{constructor(){super(...arguments),this.name=null,this.iconStyle="rounded",this.size="small",this.framed=!1,this.label=null}render(){const s=this.name?g[this.name]:void 0;return this.name&&!s&&console.warn(`<zds-icon>: unknown icon "${this.name}"`),f`
      <span
        part="glyph"
        class="glyph"
        style="--zds-icon-family:${m[this.iconStyle]??m.rounded}"
        role=${this.label?"img":h}
        aria-label=${this.label??h}
        aria-hidden=${this.label?h:"true"}
        >${s??""}</span
      >
    `}};e.styles=z;o([i({type:String})],e.prototype,"name",2);o([i({type:String,reflect:!0})],e.prototype,"iconStyle",2);o([i({type:String,reflect:!0})],e.prototype,"size",2);o([i({type:Boolean,reflect:!0})],e.prototype,"framed",2);o([i({type:String})],e.prototype,"label",2);e=o([y("zds-icon")],e);
