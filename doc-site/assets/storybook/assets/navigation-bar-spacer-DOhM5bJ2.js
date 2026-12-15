import{a as b,i as y,A as w,b as g}from"./lit-element-D_R2mqmO.js";import{n as p,t as x}from"./property-Dm4jgkQH.js";import{r as A}from"./state-Dil1y_mb.js";import"./divider-1SkGxRxf.js";const D=b`
  :host {
    display: block;
    width: 100%;
  }

  :host([hidden]) {
    display: none;
  }

  .nav {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    width: 100%;
    margin: 0;
    padding: 0;
    /* Top edge only. Figma draws it outside the bounds with a raw 1px width
       (spec issue); here it is stroke/thin, inside the box. No fill. */
    border-top: var(--stroke-thin) solid var(--border-default);
    background: none;
  }

  /* ---- slot (the item row) ---------------------------------------------- */
  .list {
    display: flex;
    flex: 1 1 auto;
    align-items: stretch;
    min-width: 0;
    gap: var(--space-none);
  }

  /* ---- distribution (Figma: shrinkItems) -------------------------------- */
  /* start: groups hug and pack; the Spacer takes the free space. */
  :host([distribution="start"]) .list {
    justify-content: flex-start;
  }
  :host([distribution="start"]) ::slotted(zds-navigation-bar-spacer) {
    flex: 1 1 auto;
  }

  /* space-between: the row fills and spreads free space between items; a
     Spacer becomes one more evenly-placed separator (a combination Figma
     does not draw — it simply works). */
  :host([distribution="space-between"]) .list {
    justify-content: space-between;
  }

  /* In the bar, the groups' own padding already separates them. */
  ::slotted(zds-navigation-bar-spacer) {
    min-width: var(--space-none);
  }

  /* ---- action slot ------------------------------------------------------ */
  .divider-section {
    box-sizing: border-box;
    display: flex;
    align-self: stretch;
    padding-block: var(--space-sm);
  }

  .action {
    display: flex;
    flex: none;
    align-items: center;
    padding-inline: var(--space-lg) var(--space-none);
    /* Figma's 8px gap is unbound (spec issue): space/sm. */
    gap: var(--space-sm);
  }
  .action[hidden] {
    display: none;
  }
`;var $=Object.defineProperty,k=Object.getOwnPropertyDescriptor,_=t=>{throw TypeError(t)},d=(t,e,i,a)=>{for(var s=a>1?void 0:a?k(e,i):e,n=t.length-1,r;n>=0;n--)(r=t[n])&&(s=(a?r(e,i,s):r(s))||s);return a&&s&&$(e,i,s),s},N=(t,e,i)=>e.has(t)||_("Cannot "+i),h=(t,e,i)=>(N(t,e,"read from private field"),i?i.call(t):e.get(t)),v=(t,e,i)=>e.has(t)?_("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,i),f,u,m;let o=class extends y{constructor(){super(...arguments),this.label="Main",this.distribution="start",this.actionDivider=!1,this.hasAction=!1,v(this,f,t=>{for(const e of t.target.assignedElements())e.localName==="zds-navigation-item"?e.setAttribute("role","listitem"):e.localName==="zds-navigation-bar-spacer"&&e.setAttribute("aria-hidden","true")}),v(this,u,t=>{this.hasAction=t.target.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.ELEMENT_NODE||(e.textContent??"").trim()!=="")}),v(this,m,t=>{if(t.key!=="ArrowLeft"&&t.key!=="ArrowRight")return;const e=this.renderRoot.querySelector("slot:not([name])"),i=((e==null?void 0:e.assignedElements())??[]).filter(l=>l.localName==="zds-navigation-item"&&!l.disabled),a=i.findIndex(l=>t.composedPath().includes(l));if(a<0)return;const s=getComputedStyle(this).direction==="rtl",n=t.key==="ArrowRight"!==s?1:-1,r=i[a+n];t.preventDefault(),r==null||r.focus()})}render(){return g`<nav part="nav" class="nav" aria-label=${this.label}>
      <div part="list" class="list" role="list" @keydown=${h(this,m)}>
        <slot @slotchange=${h(this,f)}></slot>
      </div>
      ${this.hasAction&&this.actionDivider?g`<div class="divider-section" aria-hidden="true"><zds-divider orientation="vertical"></zds-divider></div>`:w}
      <div part="action" class="action" ?hidden=${!this.hasAction}>
        <slot name="action" @slotchange=${h(this,u)}></slot>
      </div>
    </nav>`}};f=new WeakMap;u=new WeakMap;m=new WeakMap;o.styles=D;d([p({type:String})],o.prototype,"label",2);d([p({type:String,reflect:!0})],o.prototype,"distribution",2);d([p({type:Boolean,reflect:!0,attribute:"action-divider"})],o.prototype,"actionDivider",2);d([A()],o.prototype,"hasAction",2);o=d([x("zds-navigation-bar")],o);const C=b`
  :host {
    box-sizing: border-box;
    display: flex;
    flex: none;
    justify-content: center;
    align-self: stretch;
    /* Figma's Spacer has a raw 50px minimum width (no token); space-2xl is
       the nearest spacing intent. Inside the bar it drops to none. */
    min-width: var(--space-2xl);
    /* The divider is inset from the top and bottom edges (groupDivider). */
    padding-block: var(--space-sm);
  }
  :host([hidden]) {
    display: none;
  }
`;var O=Object.defineProperty,P=Object.getOwnPropertyDescriptor,z=(t,e,i,a)=>{for(var s=a>1?void 0:a?P(e,i):e,n=t.length-1,r;n>=0;n--)(r=t[n])&&(s=(a?r(e,i,s):r(s))||s);return a&&s&&O(e,i,s),s};let c=class extends y{constructor(){super(...arguments),this.showDivider=!1}render(){return this.showDivider?g`<zds-divider orientation="vertical"></zds-divider>`:w}};c.styles=C;z([p({type:Boolean,reflect:!0,attribute:"show-divider"})],c.prototype,"showDivider",2);c=z([x("zds-navigation-bar-spacer")],c);
