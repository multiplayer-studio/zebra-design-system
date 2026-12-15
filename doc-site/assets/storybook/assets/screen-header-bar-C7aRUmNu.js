import{a as S,i as k,b as v}from"./lit-element-D_R2mqmO.js";import{n as l,t as x}from"./property-Dm4jgkQH.js";import{u as C,s as $}from"./static-9g0S1E1o.js";import"./icon-button-DyM33cAH.js";const L=S`
  /* ---- root -------------------------------------------------------------- */
  :host {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    box-sizing: border-box;
    /* Spec issue (layout): fills its container; Figma ships a fixed 474 width. */
    width: 100%;
    /* Spec issue (padding & gap): the bound tokens, not the metadata's
       space/sm + space/lg + space/sm gap. Height hugs: 64 around control/md. */
    gap: var(--space-2xs);
    padding: var(--space-md) var(--space-md) var(--space-md) var(--space-sm);
    /* Figma binds interactive/ghost/background/default at paint opacity 0, so
       the bar is transparent and sits on whatever surface the screen provides. */
    background: transparent;
  }

  :host([hidden]) {
    display: none;
  }

  /* ---- leading icon ------------------------------------------------------ */
  .leading {
    flex: none;
  }

  /* ---- heading content --------------------------------------------------- */
  .heading {
    flex: 1 1 auto;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: var(--space-2xs);
    /* space/gutter each side spaces the title from the back button and the action. */
    padding-inline: var(--space-gutter);
  }

  .title {
    margin: 0;
    font-family: var(--title-large-font-family), system-ui, sans-serif;
    font-size: var(--title-large-font-size);
    font-weight: var(--title-large-font-weight);
    line-height: var(--title-large-line-height);
    letter-spacing: var(--title-large-letter-spacing);
    color: var(--foreground-primary);
    text-align: start;
    /* No truncation in Figma: a long title wraps rather than overflowing. */
    overflow-wrap: anywhere;
  }

  /* ---- action slot ------------------------------------------------------- */
  .action {
    flex: none;
    display: flex;
    align-items: center;
    gap: var(--space-2xs);
  }

  .action[hidden] {
    display: none;
  }
`;var N=Object.defineProperty,z=Object.getOwnPropertyDescriptor,y=e=>{throw TypeError(e)},r=(e,t,a,i)=>{for(var n=i>1?void 0:i?z(t,a):t,d=e.length-1,p;d>=0;d--)(p=e[d])&&(n=(i?p(t,a,n):p(n))||n);return i&&n&&N(t,a,n),n},f=(e,t,a)=>t.has(e)||y("Cannot "+a),g=(e,t,a)=>(f(e,t,"read from private field"),t.get(e)),u=(e,t,a)=>t.has(e)?y("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,a),b=(e,t,a,i)=>(f(e,t,"write to private field"),t.set(e,a),a),m=(e,t,a)=>(f(e,t,"access private method"),a),o,c,_,h,w;const B=new Set(["ZDS-BUTTON","ZDS-ICON-BUTTON"]);let s=class extends k{constructor(){super(...arguments),u(this,c),this.title="",this.headingLevel=1,this.showLeadingIcon=!0,this.backLabel="Back",this.shape="rounded",u(this,o,!1),u(this,h,()=>{var t;const e=m(this,c,_).call(this);if(e){for(const a of e.assignedElements({flatten:!0})){if(!B.has(a.tagName))continue;const i=a;i.shape!==this.shape&&(i.shape=this.shape)}(t=e.parentElement)==null||t.toggleAttribute("hidden",e.assignedNodes({flatten:!0}).length===0)}})}attributeChangedCallback(e,t,a){if(e!=="title")return super.attributeChangedCallback(e,t,a);g(this,o)||(super.attributeChangedCallback(e,t,a),a!==null&&(b(this,o,!0),this.removeAttribute("title"),b(this,o,!1)))}updated(){g(this,h).call(this)}render(){const e=[1,2,3,4,5,6].includes(Number(this.headingLevel))?Number(this.headingLevel):1,t=$(`h${e}`);return v`
      ${this.showLeadingIcon?v`<zds-icon-button
            part="back"
            class="leading"
            flavour="subtle"
            size="medium"
            shape=${this.shape}
            icon="chevron-left"
            .label=${this.backLabel}
            @click=${m(this,c,w)}
          ></zds-icon-button>`:""}
      <div class="heading">${C`<${t} part="title" class="title">${this.title}</${t}>`}</div>
      <div class="action" hidden><slot name="action" @slotchange=${g(this,h)}></slot></div>
    `}};o=new WeakMap;c=new WeakSet;_=function(){return this.renderRoot.querySelector('slot[name="action"]')};h=new WeakMap;w=function(){this.dispatchEvent(new CustomEvent("zds-back",{bubbles:!0,composed:!0}))};s.styles=L;r([l({type:String})],s.prototype,"title",2);r([l({type:Number,attribute:"heading-level"})],s.prototype,"headingLevel",2);r([l({type:Boolean,attribute:"show-leading-icon"})],s.prototype,"showLeadingIcon",2);r([l({type:String,attribute:"back-label"})],s.prototype,"backLabel",2);r([l({type:String,reflect:!0})],s.prototype,"shape",2);s=r([x("zds-screen-header-bar")],s);
