import{a as h,i as u,A as d,b as c}from"./lit-element-D_R2mqmO.js";import{n as s,t as y}from"./property-Dm4jgkQH.js";import{s as m}from"./button.styles-B-KEXxd9.js";import"./icon-D1eK0fjK.js";const b=[m,h`
    /* ---- size: a fixed square, never hugging its content ------------- */
    button {
      width: var(--control-sm);
      padding: var(--space-2xs);
    }
    :host([size="medium"]) button {
      width: var(--control-md);
      padding: var(--space-2xs);
    }
    :host([size="large"]) button {
      width: var(--control-lg);
      padding: var(--space-2xs);
    }
  `];var f=Object.defineProperty,g=Object.getOwnPropertyDescriptor,e=(o,i,a,n)=>{for(var r=n>1?void 0:n?g(i,a):i,p=o.length-1,l;p>=0;p--)(l=o[p])&&(r=(n?l(i,a,r):l(r))||r);return n&&r&&f(i,a,r),r};let t=class extends u{constructor(){super(...arguments),this.flavour="primary",this.size="medium",this.shape="rounded",this.disabled=!1,this.icon="more-horizontal",this.label="",this.type="button"}render(){const o=this.shape==="sharp"?"sharp":"rounded",i=this.size==="small"?"small":"medium";return c`<button
      part="button"
      type=${this.type}
      ?disabled=${this.disabled}
      aria-label=${this.label||d}
      aria-expanded=${this.expanded===void 0?d:String(this.expanded)}
    >
      ${this.icon?c`<zds-icon class="icon" name=${this.icon} .iconStyle=${o} size=${i}></zds-icon>`:d}
    </button>`}};t.styles=b;e([s({type:String,reflect:!0})],t.prototype,"flavour",2);e([s({type:String,reflect:!0})],t.prototype,"size",2);e([s({type:String,reflect:!0})],t.prototype,"shape",2);e([s({type:Boolean,reflect:!0})],t.prototype,"disabled",2);e([s({type:String})],t.prototype,"icon",2);e([s({type:String})],t.prototype,"label",2);e([s({type:String})],t.prototype,"type",2);e([s({attribute:!1})],t.prototype,"expanded",2);t=e([y("zds-icon-button")],t);
