import{a as h,i as u,A as p,b as c}from"./lit-element-D_R2mqmO.js";import{n as d,t as m}from"./property-Dm4jgkQH.js";const v=h`
  :host {
    display: inline-flex;
  }

  :host([hidden]) {
    display: none;
  }

  /* The root carries the actual painted box (fill, border, size) — :host
     stays an unsized wrapper, matching Button's :host/[part="button"] split,
     so the host's own box always matches what's on screen 1:1. */
  .root {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    background: var(--interactive-destructive-background-default);
    border: var(--stroke-base) solid var(--border-inverse);
  }

  .label {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    overflow: hidden;
    text-align: center;
    font-family: var(--indicator-medium-font-family), system-ui, sans-serif;
    font-size: var(--indicator-medium-font-size);
    font-weight: var(--indicator-medium-font-weight);
    line-height: var(--indicator-medium-line-height);
    letter-spacing: var(--indicator-medium-letter-spacing);
    color: var(--foreground-on-strong);
  }

  /* ---- size --------------------------------------------------------------- */
  :host([size="small"]) .root {
    width: var(--control-icon-xxs);
    height: var(--control-icon-xxs);
    border-radius: var(--radius-pill);
  }

  :host([size="medium"]) .root {
    width: var(--control-icon-sm);
    height: var(--control-icon-sm);
    border-radius: var(--radius-pill);
  }
  :host([size="medium"]) .label {
    -webkit-line-clamp: 1;
  }

  :host([size="large"]) .root {
    min-width: var(--control-icon-lg);
    height: var(--control-icon-md);
    padding: 0 var(--space-2xs);
    border-radius: var(--radius-pill);
  }
  :host([size="large"]) .label {
    -webkit-line-clamp: 3;
  }
`;var b=Object.defineProperty,f=Object.getOwnPropertyDescriptor,n=(l,i,o,r)=>{for(var e=r>1?void 0:r?f(i,o):i,s=l.length-1,a;s>=0;s--)(a=l[s])&&(e=(r?a(i,o,e):a(e))||e);return r&&e&&b(i,o,e),e};let t=class extends u{constructor(){super(...arguments),this.size="large",this.value="2"}get count(){return Number(this.value)>99?"99+":(this.value??"").slice(0,3)}render(){return c`
      <span part="root" class="root">
        ${this.size!=="small"?c`<span part="label" class="label">${this.count}</span>`:p}
      </span>
    `}};t.styles=v;n([d({type:String,reflect:!0})],t.prototype,"size",2);n([d({type:String})],t.prototype,"value",2);t=n([m("zds-notification-indicator")],t);
