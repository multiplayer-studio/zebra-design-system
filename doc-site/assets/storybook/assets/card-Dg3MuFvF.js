import{a as u,i as c,A as p,b as h}from"./lit-element-D_R2mqmO.js";import{n as l,t as f}from"./property-Dm4jgkQH.js";const v=u`
  :host {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    background: var(--surface-card);
    border: var(--stroke-thin) solid var(--border-default);
    border-radius: var(--radius-none);
    overflow: hidden;
  }

  :host([hidden]) {
    display: none;
  }

  :host([shape="rounded"]) {
    border-radius: var(--radius-sm);
  }

  .header,
  .body,
  .footer {
    background: var(--surface-card);
  }
`;var b=Object.defineProperty,y=Object.getOwnPropertyDescriptor,s=(n,t,a,o)=>{for(var r=o>1?void 0:o?y(t,a):t,d=n.length-1,i;d>=0;d--)(i=n[d])&&(r=(o?i(t,a,r):i(r))||r);return o&&r&&b(t,a,r),r};let e=class extends c{constructor(){super(...arguments),this.shape="sharp",this.hasHeader=!0,this.hasFooter=!0}render(){return h`
      ${this.hasHeader?h`<div part="header" class="header"><slot name="header"></slot></div>`:p}
      <div part="body" class="body"><slot></slot></div>
      ${this.hasFooter?h`<div part="footer" class="footer"><slot name="footer"></slot></div>`:p}
    `}};e.styles=v;s([l({type:String,reflect:!0})],e.prototype,"shape",2);s([l({type:Boolean,attribute:"has-header",reflect:!0})],e.prototype,"hasHeader",2);s([l({type:Boolean,attribute:"has-footer",reflect:!0})],e.prototype,"hasFooter",2);e=s([f("zds-card")],e);
