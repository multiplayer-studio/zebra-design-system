import{a as c,i as p,b as h}from"./lit-element-D_R2mqmO.js";import{n as l,t as f}from"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";const u=c`
    :host {
      --zds-indicator-box: var(--control-icon-md);
      display: inline-flex;
      vertical-align: middle;
    }
    :host([hidden]) {
      display: none;
    }
    :host([size="small"]) {
      --zds-indicator-box: var(--control-icon-sm);
    }
    :host([size="large"]) {
      --zds-indicator-box: var(--control-icon-lg);
    }
    .root {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      box-sizing: border-box;
      inline-size: var(--zds-indicator-box);
      block-size: var(--zds-indicator-box);
      border-radius: var(--radius-pill);
      background: var(--zds-icon-indicator-fill, var(--foreground-secondary));
      color: var(--zds-icon-indicator-foreground, var(--foreground-inverse));
    }
    /* The glyph is the box less space/3xs each side (12 / 16 / 24). */
    zds-icon {
      --zds-icon-box: calc(var(--zds-indicator-box) - 2 * var(--space-3xs));
    }
  `;var y=Object.defineProperty,b=Object.getOwnPropertyDescriptor,n=(o,e,i,t)=>{for(var s=t>1?void 0:t?b(e,i):e,a=o.length-1,d;a>=0;a--)(d=o[a])&&(s=(t?d(e,i,s):d(s))||s);return t&&s&&y(e,i,s),s};const z=o=>o.startsWith("--")?`var(${o})`:o;let r=class extends p{constructor(){super(...arguments),this.icon="clock",this.fill=null,this.foreground=null,this.size="small",this.label=null,this.owned=new Set}willUpdate(o){this.applyColour(o,"fill","--zds-icon-indicator-fill"),this.applyColour(o,"foreground","--zds-icon-indicator-foreground")}applyColour(o,e,i){if(!o.has(e))return;const t=this[e];t?(this.style.setProperty(i,z(t)),this.owned.add(i)):this.owned.delete(i)&&this.style.removeProperty(i)}render(){return h`<span part="root" class="root" role=${this.label?"img":"presentation"} aria-label=${this.label??""} aria-hidden=${this.label?"false":"true"}
      ><zds-icon name=${this.icon}></zds-icon
    ></span>`}};r.styles=u;n([l({type:String})],r.prototype,"icon",2);n([l({type:String})],r.prototype,"fill",2);n([l({type:String})],r.prototype,"foreground",2);n([l({type:String,reflect:!0})],r.prototype,"size",2);n([l({type:String})],r.prototype,"label",2);r=n([f("zds-icon-indicator")],r);
