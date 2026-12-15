import{a as x,i as z,b as s,A as p}from"./lit-element-D_R2mqmO.js";import{n,t as _}from"./property-Dm4jgkQH.js";import{u as w,s as S}from"./static-9g0S1E1o.js";import"./avatar-8oBMecke.js";import"./button-yPeZfqHV.js";import"./icon-button-DyM33cAH.js";import"./search-BkrEbNAR.js";const L=x`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  /* ---- bar --------------------------------------------------------------- */
  .bar {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
    box-sizing: border-box;
    padding: var(--space-md) var(--space-sm);
    background: var(--surface-section);
    border-radius: var(--radius-none);
    color: var(--foreground-primary);
  }

  :host([shape="rounded"]) .bar {
    border-radius: var(--radius-element-sm);
  }

  :host([type="extended"]) .bar {
    gap: var(--space-lg);
  }

  /* ---- content row ------------------------------------------------------- */
  .main {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .main.search {
    justify-content: flex-start;
    gap: var(--space-md);
  }

  .field {
    flex: 1 1 auto;
    min-inline-size: 0;
  }

  .leading {
    flex: 1 1 auto;
    min-inline-size: 0;
    display: flex;
    align-items: center;
    gap: var(--space-md);
  }

  .page-header {
    flex: 1 1 auto;
    min-inline-size: 0;
    display: flex;
    align-items: center;
    gap: var(--space-sm);
  }

  :host([type="centered"]) .page-header {
    justify-content: center;
  }

  .trailing {
    flex: none;
    display: flex;
    align-items: center;
    gap: var(--space-none);
  }

  /* ---- text -------------------------------------------------------------- */
  .title {
    margin: 0;
    font-family: var(--label-large-font-family), system-ui, sans-serif;
    font-size: var(--label-large-font-size);
    font-weight: var(--label-large-font-weight);
    line-height: var(--label-large-line-height);
    letter-spacing: var(--label-large-letter-spacing);
  }

  :host([type="centered"]) .title,
  .count {
    font-family: var(--label-medium-font-family), system-ui, sans-serif;
    font-size: var(--label-medium-font-size);
    font-weight: var(--label-medium-font-weight);
    line-height: var(--label-medium-line-height);
    letter-spacing: var(--label-medium-letter-spacing);
  }

  /* ---- second row -------------------------------------------------------- */
  .second-row {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    padding-inline: var(--space-sm);
  }
`;var k=Object.defineProperty,C=Object.getOwnPropertyDescriptor,m=e=>{throw TypeError(e)},l=(e,t,o,d)=>{for(var c=d>1?void 0:d?C(t,o):t,g=e.length-1,v;g>=0;g--)(v=e[g])&&(c=(d?v(t,o,c):v(c))||c);return d&&c&&k(t,o,c),c},T=(e,t,o)=>t.has(e)||m("Cannot "+o),A=(e,t,o)=>t.has(e)?m("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,o),r=(e,t,o)=>(T(e,t,"access private method"),o),i,u,f,h,y,$;const b={default:{icon:"hamburger-menu",label:"Menu"},centered:{icon:"hamburger-menu",label:"Menu"},extended:{icon:"hamburger-menu",label:"Menu"},contextual:{icon:"close",label:"Clear selection"},"contextual alt":{icon:"close",label:"Clear selection"},search:{icon:"arrow-back",label:"Back"}};let a=class extends z{constructor(){super(...arguments),A(this,i),this.type="default",this.shape="sharp",this.pageTitle="Title",this.headingLevel=1,this.count="2 Items",this.avatarSrc=null,this.avatarInitials=null,this.leadingLabel=null,this.trailingLabel="Account",this.searchValue=""}render(){return this.type==="search"?s`<div part="bar" class="bar">
        <div class="main search">
          ${r(this,i,f).call(this)}
          <zds-search class="field" block size="small" flavour="ghost" shape="rounded" .value=${this.searchValue}></zds-search>
        </div>
      </div>`:s`<div part="bar" class="bar">
      <div class="main">
        <div class="leading">${r(this,i,f).call(this)} ${r(this,i,y).call(this)}</div>
        ${r(this,i,$).call(this)}
      </div>
      ${this.type==="extended"?s`<div class="second-row">${r(this,i,h).call(this)}</div>`:p}
    </div>`}};i=new WeakSet;u=function(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))};f=function(){const{icon:e,label:t}=b[this.type]??b.default;return this.type==="contextual alt"?s`<zds-button flavour="subtle" size="small" shape="rounded" leading-icon=${e} aria-label=${this.leadingLabel??t} @click=${()=>r(this,i,u).call(this,"zds-leading-click")}>
        <span role="status">${this.count}</span>
      </zds-button>`:s`<zds-icon-button
      flavour="subtle"
      size="small"
      shape="rounded"
      icon=${e}
      .label=${this.leadingLabel??t}
      @click=${()=>r(this,i,u).call(this,"zds-leading-click")}
    ></zds-icon-button>`};h=function(){const e=[1,2,3,4,5,6].includes(Number(this.headingLevel))?Number(this.headingLevel):1,t=S(`h${e}`);return w`<${t} part="title" class="title">${this.pageTitle}</${t}>`};y=function(){switch(this.type){case"default":return s`<span class="page-header">
          ${this.avatarSrc||this.avatarInitials?s`<zds-avatar
                size="xxxsmall"
                type=${this.avatarSrc?"photo":"initials"}
                src=${this.avatarSrc??p}
                initials=${this.avatarInitials??p}
                alt=""
                .showClose=${!1}
                .showStatus=${!1}
                .showRing=${!1}
              ></zds-avatar>`:p}
          ${r(this,i,h).call(this)}
        </span>`;case"centered":return s`<span class="page-header">${r(this,i,h).call(this)}</span>`;case"contextual":return s`<span class="count" role="status">${this.count}</span>`;default:return p}};$=function(){switch(this.type){case"default":case"extended":return s`<div class="trailing"><slot name="trailing"></slot></div>`;case"contextual":case"contextual alt":return s`<div class="trailing"><slot name="contextual-controls"></slot></div>`;case"centered":return s`<zds-icon-button
          flavour="subtle"
          size="small"
          shape="rounded"
          icon="user-circle"
          .label=${this.trailingLabel}
          @click=${()=>r(this,i,u).call(this,"zds-trailing-click")}
        ></zds-icon-button>`;default:return p}};a.styles=L;l([n({type:String,reflect:!0})],a.prototype,"type",2);l([n({type:String,reflect:!0})],a.prototype,"shape",2);l([n({type:String,attribute:"page-title"})],a.prototype,"pageTitle",2);l([n({type:Number,attribute:"heading-level"})],a.prototype,"headingLevel",2);l([n({type:String})],a.prototype,"count",2);l([n({type:String,attribute:"avatar-src"})],a.prototype,"avatarSrc",2);l([n({type:String,attribute:"avatar-initials"})],a.prototype,"avatarInitials",2);l([n({type:String,attribute:"leading-label"})],a.prototype,"leadingLabel",2);l([n({type:String,attribute:"trailing-label"})],a.prototype,"trailingLabel",2);l([n({type:String,attribute:"search-value"})],a.prototype,"searchValue",2);a=l([_("zds-top-app-bar")],a);
