import{a as m,i as y,b as u,A as h}from"./lit-element-D_R2mqmO.js";import{n as l,t as z}from"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";const w=m`
  :host {
    display: inline-flex;
    vertical-align: middle;
  }

  :host([hidden]) {
    display: none;
  }

  /* ---- root: horizontal, hugs, gap space/sm ---------------------------- */
  nav {
    display: inline-flex;
    flex-direction: row;
    align-items: center;
    gap: var(--space-sm);
    padding: var(--space-none);
  }

  /* ---- _controls / _indicators: the shared square ---------------------- */
  button {
    /* UA reset */
    margin: 0;
    appearance: none;
    font: inherit;
    background: none;

    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: none;
    box-sizing: border-box;
    inline-size: var(--control-sm);
    block-size: var(--control-sm);

    border-style: solid;
    border-width: var(--zds-pagination-border-width);
    border-radius: var(--zds-pagination-radius);

    background: var(--zds-pagination-bg);
    border-color: var(--zds-pagination-border);
    color: var(--zds-pagination-fg);

    cursor: pointer;
    transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
  }

  .control {
    padding: var(--space-sm);
  }

  .indicator {
    padding: var(--space-none);
    font-family: var(--body-small-font-family), system-ui, sans-serif;
    font-size: var(--body-small-font-size);
    font-weight: var(--body-small-font-weight);
    line-height: var(--body-small-line-height);
    letter-spacing: var(--body-small-letter-spacing);
    text-align: center;
    font-variant-numeric: tabular-nums;
  }

  /* ---- variants: outline × rounded ------------------------------------- */
  :host {
    --zds-pagination-border-width: var(--stroke-base);
    --zds-pagination-radius: var(--radius-none);
  }
  :host([outline]) {
    --zds-pagination-border-width: var(--stroke-thin);
  }
  :host([rounded]) {
    --zds-pagination-radius: var(--radius-sm);
  }

  /* ---- state: enabled -------------------------------------------------- */
  button {
    --zds-pagination-bg: var(--interactive-neutral-background-default);
    --zds-pagination-border: var(--interactive-neutral-border-default);
    --zds-pagination-fg: var(--foreground-primary);
  }

  /* ---- state: hover ---------------------------------------------------- */
  button:hover:not(:disabled) {
    --zds-pagination-bg: var(--interactive-neutral-background-hover);
  }
  :host([outline]) button:hover:not(:disabled) {
    --zds-pagination-border: var(--interactive-neutral-border-hover);
  }

  /* ---- state: pressed -------------------------------------------------- */
  /* Round outline indicators draw border/default in Figma; every other
     part uses interactive/neutral/border/pressed (spec warn "Odd pressed
     border"), so all use it here. */
  button:active:not(:disabled) {
    --zds-pagination-bg: var(--interactive-neutral-background-pressed);
    --zds-pagination-border: var(--interactive-neutral-border-pressed);
  }

  /* ---- state: focus ---------------------------------------------------- */
  /* An inset ring, so focus never shifts layout or grows the square. */
  button:focus-visible {
    outline: none;
    --zds-pagination-bg: var(--interactive-neutral-background-default);
    box-shadow: inset 0 0 0 var(--stroke-thick) var(--border-focus);
  }

  /* ---- state: disabled ------------------------------------------------- */
  /* Outline indicators use interactive/primary/border/disabled in Figma;
     everything else interactive/neutral/border/disabled (spec warn "Odd
     disabled border"), so all use the neutral one here. */
  button:disabled {
    cursor: not-allowed;
    --zds-pagination-bg: var(--interactive-neutral-background-disabled);
    --zds-pagination-border: var(--interactive-neutral-border-disabled);
    --zds-pagination-fg: var(--foreground-disabled);
  }

  /* ---- state: selected (indicator, aria-current) ----------------------- */
  /* Holds through hover and press: the current page is not a target. */
  .indicator[aria-current="page"],
  .indicator[aria-current="page"]:hover,
  .indicator[aria-current="page"]:active {
    --zds-pagination-bg: var(--interactive-inverse-background-selected);
    --zds-pagination-border: var(--interactive-inverse-border-default);
    --zds-pagination-fg: var(--foreground-inverse);
  }
  /* Selected drops the border on outline indicators (spec note). */
  :host([outline]) .indicator[aria-current="page"],
  :host([outline]) .indicator[aria-current="page"]:hover,
  :host([outline]) .indicator[aria-current="page"]:active {
    --zds-pagination-border: transparent;
  }
`;var M=Object.defineProperty,x=Object.getOwnPropertyDescriptor,s=(r,e,a,o)=>{for(var t=o>1?void 0:o?x(e,a):e,i=r.length-1,d;i>=0;i--)(d=r[i])&&(t=(o?d(e,a,t):d(t))||t);return o&&t&&M(e,a,t),t};function $(r,e,a,o){const t=Math.max(0,Math.floor(e));if(t<1)return[];const i=Math.min(Math.max(1,Math.floor(r)),t),d=Math.min(Math.max(1,Math.floor(a)),t),c=Math.min(Math.max(i-Math.floor((d-1)/2),1),t-d+1),p=c+d-1,g=(b,v)=>Array.from({length:v-b+1},(k,f)=>({type:"page",page:b+f}));return o&&p<t-1?[...g(c,p),{type:"overflow",page:Math.min(p+1,t)},{type:"page",page:t}]:p<t&&t-c+1<=d+1?g(c,t):g(c,p)}let n=class extends y{constructor(){super(...arguments),this.page=1,this.pageCount=1,this.showControls=!0,this.showMore=!0,this.outline=!1,this.rounded=!1,this.visiblePages=3,this.label="Pagination"}go(r){const e=Math.min(Math.max(1,r),Math.max(1,this.pageCount));e!==this.page&&(this.page=e,this.dispatchEvent(new CustomEvent("zds-page-change",{detail:{page:e},bubbles:!0,composed:!0})))}control(r,e,a,o=!1){return u`<button part="control" class="control" type="button" aria-label=${e} ?disabled=${o} @click=${()=>this.go(a)}>
      <zds-icon name=${r} size="medium" .iconStyle=${"rounded"}></zds-icon>
    </button>`}indicator(r,e){const a=r===e;return u`<button
      part="indicator"
      class="indicator"
      type="button"
      aria-label=${`Page ${r}`}
      aria-current=${a?"page":h}
      @click=${()=>this.go(r)}
    >${r}</button>`}render(){const r=Math.floor(this.pageCount);if(!(r>1))return h;const e=Math.min(Math.max(1,Math.floor(this.page)||1),r),a=e<=1,o=e>=r,t=$(e,r,this.visiblePages,this.showMore);return u`<nav part="nav" aria-label=${this.label}>
      ${this.showControls?u`${this.control("first-page","First page",1,a)}${this.control("chevron-left","Previous page",e-1,a)}`:h}
      ${t.map(i=>i.type==="overflow"?this.control("more-horizontal","More pages",i.page):this.indicator(i.page,e))}
      ${this.showControls?u`${this.control("chevron-right","Next page",e+1,o)}${this.control("last-page","Last page",r,o)}`:h}
    </nav>`}};n.styles=w;s([l({type:Number})],n.prototype,"page",2);s([l({type:Number,attribute:"page-count"})],n.prototype,"pageCount",2);s([l({type:Boolean,attribute:"show-controls",reflect:!0})],n.prototype,"showControls",2);s([l({type:Boolean,attribute:"show-more",reflect:!0})],n.prototype,"showMore",2);s([l({type:Boolean,reflect:!0})],n.prototype,"outline",2);s([l({type:Boolean,reflect:!0})],n.prototype,"rounded",2);s([l({type:Number,attribute:"visible-pages"})],n.prototype,"visiblePages",2);s([l({type:String})],n.prototype,"label",2);n=s([z("zds-pagination")],n);
