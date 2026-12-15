import{a as p,i as h,b as m}from"./lit-element-D_R2mqmO.js";import{n as c,t as u}from"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";const f=p`
  :host {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    line-height: 0;
    /* Switch's motion: tokens/ has no motion collection, so the duration and
       the spring are literals, the same ones switch.styles uses. */
    --zds-caret-indicator-duration: 250ms;
    --zds-caret-indicator-ease: cubic-bezier(0.34, 1.36, 0.64, 1);
  }
  :host([hidden]) {
    display: none;
  }

  .glyph {
    /* Hook: --zds-caret-indicator-motion (duration + timing, e.g.
       var(--animations-smooth)) overrides the spring for a scope — the
       Navigation Rail family sets it. Unset, the default spring applies. */
    transition: transform var(--zds-caret-indicator-motion, var(--zds-caret-indicator-duration) var(--zds-caret-indicator-ease));
  }

  /* ---- open: one glyph turned, in place of Figma's glyph swap ----------- */
  :host([direction="vertical"][open]) .glyph {
    transform: rotate(180deg);
  }
  :host([direction="horizontal"][open]) .glyph {
    transform: rotate(90deg);
  }

  @media (prefers-reduced-motion: reduce) {
    .glyph {
      transition: none;
    }
  }
`;var g=Object.defineProperty,y=Object.getOwnPropertyDescriptor,o=(l,i,n,r)=>{for(var e=r>1?void 0:r?y(i,n):i,s=l.length-1,a;s>=0;s--)(a=l[s])&&(e=(r?a(i,n,e):a(e))||e);return r&&e&&g(i,n,e),e};const d={vertical:"expand-more",horizontal:"chevron-right"};let t=class extends h{constructor(){super(...arguments),this.open=!1,this.direction="vertical",this.size="small"}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}render(){return m`<zds-icon class="glyph" name=${d[this.direction]??d.vertical} size=${this.size}></zds-icon>`}};t.styles=f;o([c({type:Boolean,reflect:!0})],t.prototype,"open",2);o([c({type:String,reflect:!0})],t.prototype,"direction",2);o([c({type:String,reflect:!0})],t.prototype,"size",2);t=o([u("zds-caret-indicator")],t);
