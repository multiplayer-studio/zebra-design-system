import{a as c,i as v,b as h}from"./lit-element-D_R2mqmO.js";import{n as p,t as u}from"./property-Dm4jgkQH.js";import{o as d}from"./style-map-D2SEVPGE.js";const m=c`
  :host {
    display: inline-flex;
    align-items: center;
    gap: var(--space-3xs);
    block-size: var(--control-xs);
  }
  :host([hidden]) { display: none; }

  span {
    inline-size: var(--space-3xs);
    block-size: 45%;
    border-radius: var(--radius-pill);
    background: currentColor;
  }
  span:nth-child(3n + 1) { block-size: 30%; }
  span:nth-child(4n + 2) { block-size: 70%; }

  @media (prefers-reduced-motion: no-preference) {
    :host(:not([still])) span {
      animation: zds-prompt-wave 1.1s ease-in-out infinite;
      animation-delay: calc(var(--i) * -0.09s);
    }
  }
  /* Sound levels given: each bar follows its level instead of the loop. */
  :host([live]:not([still])) span {
    block-size: calc(20% + var(--level, 0) * 80%);
    animation: none;
    transition: block-size 0.1s ease-out;
  }
  @keyframes zds-prompt-wave {
    0%, 100% { transform: scaleY(0.45); }
    50% { transform: scaleY(1.35); }
  }
`;var f=Object.defineProperty,b=Object.getOwnPropertyDescriptor,o=(l,e,n,s)=>{for(var t=s>1?void 0:s?b(e,n):e,a=l.length-1,i;a>=0;a--)(i=l[a])&&(t=(s?i(e,n,t):i(t))||t);return s&&t&&f(e,n,t),t};const g=Array.from({length:15},(l,e)=>e);let r=class extends v{constructor(){super(...arguments),this.still=!1,this.levels=null}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}willUpdate(l){var e;l.has("levels")&&this.toggleAttribute("live",!!((e=this.levels)!=null&&e.length))}render(){var e;const l=(e=this.levels)!=null&&e.length?this.levels:null;return g.map(n=>{const s=l?Math.min(1,Math.max(0,l[n%l.length]??0)):null;return h`<span style=${d({"--i":String(n),"--level":s===null?null:String(s)})}></span>`})}};r.styles=m;o([p({type:Boolean,reflect:!0})],r.prototype,"still",2);o([p({attribute:!1})],r.prototype,"levels",2);r=o([u("zds-prompt-wave")],r);
