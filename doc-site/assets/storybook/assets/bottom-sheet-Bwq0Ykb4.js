import{a as k,i as z,A as w,b as h}from"./lit-element-D_R2mqmO.js";import{n as a,t as x}from"./property-Dm4jgkQH.js";import{r as _}from"./state-Dil1y_mb.js";import{e as g}from"./query-BApjzB0v.js";import"./card-footer-DSsyAWH5.js";import"./icon-button-DyM33cAH.js";import{l as $,r as E}from"./scrim-BNg1VOTC.js";import{u as p,d as S,l as C,f as A}from"./dialog-Bz1l-zyx.js";import{d as D}from"./chip-C5ZXw1wG.js";const B=k`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  /* ---- surface ----------------------------------------------------------- */
  .surface {
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    padding-block-end: var(--space-card);
    background: var(--surface-overlay);
    border-start-start-radius: var(--radius-container);
    border-start-end-radius: var(--radius-container);
  }

  /* ---- handle ------------------------------------------------------------ */
  .handle {
    display: flex;
    justify-content: center;
    padding: var(--space-lg) var(--space-section);
  }

  .bar {
    inline-size: var(--control-target-min);
    block-size: 4px; /* no token — spec gap */
    border-radius: var(--radius-pill);
    background: var(--border-default);
  }

  /* ---- header ------------------------------------------------------------ */
  .header {
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--space-2xs);
    padding: var(--space-sm) var(--space-lg);
    color: var(--foreground-primary);
  }

  .icon {
    flex: none;
  }

  .title {
    flex: 1 1 auto;
    min-inline-size: 0;
    margin: 0;
    font-family: var(--title-medium-font-family), system-ui, sans-serif;
    font-size: var(--title-medium-font-size);
    font-weight: var(--title-medium-font-weight);
    line-height: var(--title-medium-line-height);
    letter-spacing: var(--title-medium-letter-spacing);
  }

  :host([header-alignment="center"]) .header {
    gap: var(--space-gutter);
    padding: var(--space-gutter) var(--space-lg);
  }

  :host([header-alignment="center"]) .title {
    text-align: center;
  }

  :host([header-alignment="center"]) .icon {
    position: absolute;
    inset-inline-start: var(--space-lg);
  }

  /* ---- content ----------------------------------------------------------- */
  .content {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    padding: var(--space-md) var(--space-gutter);
  }

  :host([content-type="list"]) .content {
    gap: var(--space-2xs);
    padding-inline: var(--space-lg);
  }

  :host([content-type="grid"]) .content {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  /* ---- footer ------------------------------------------------------------ */
  /* zds-card-footer's own rule stops at this slot, so the share is set here. */
  ::slotted([slot="actions"]) {
    flex: 1 1 0;
  }

  /* ---- modal ------------------------------------------------------------- */
  /* With \`modal\`, the sheet is a native <dialog> pinned to the bottom of the
     viewport. The backdrop is the <zds-scrim> before it (tone scrim, see
     specs/scrim); the native ::backdrop stays only to catch the click. */
  dialog.sheet {
    position: fixed;
    inset: auto 0 0 0;
    box-sizing: border-box;
    inline-size: 100%;
    max-inline-size: none;
    /* Figma defines no height cap; stop short of the top so the page still reads behind. */
    max-block-size: calc(100dvh - var(--space-page));
    margin: 0;
    padding: 0;
    border: 0;
    background: transparent;
    color: inherit;
    overflow: hidden;
    outline: none;
  }
  dialog.sheet[open] {
    display: flex;
    flex-direction: column;
  }
  dialog.sheet::backdrop {
    background: transparent;
  }
  dialog.sheet .surface {
    min-block-size: 0;
  }
  /* When the cap is reached, the items scroll; the header and footer stay put. */
  dialog.sheet .content {
    min-block-size: 0;
    overflow-y: auto;
  }

  /* Figma defines no motion: rising from the bottom edge is a code decision. */
  @media (prefers-reduced-motion: no-preference) {
    dialog.sheet {
      transition: translate var(--animations-smooth);
    }
    @starting-style {
      dialog.sheet[open] {
        translate: 0 100%;
      }
    }
  }
`;var I=Object.defineProperty,O=Object.getOwnPropertyDescriptor,v=e=>{throw TypeError(e)},o=(e,t,s,r)=>{for(var n=r>1?void 0:r?O(t,s):t,c=e.length-1,d;c>=0;c--)(d=e[c])&&(n=(r?d(t,s,n):d(n))||n);return r&&n&&I(t,s,n),n},b=(e,t,s)=>t.has(e)||v("Cannot "+s),f=(e,t,s)=>(b(e,t,"read from private field"),s?s.call(e):t.get(e)),u=(e,t,s)=>t.has(e)?v("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,s),F=(e,t,s)=>(b(e,t,"access private method"),s),l,m,y;const L=()=>`zds-bottom-sheet-${Math.random().toString(36).slice(2)}`;let i=class extends z{constructor(){super(...arguments),u(this,m),this.contentType="list",this.heading="Sheet Title",this.headerIcon="arrow-back",this.showLeadingIcon=!0,this.leadingLabel="Back",this.headerAlignment="start",this.modal=!1,this.open=!1,this.dismissible=!0,this.hasActions=!1,this.returnFocus=null,this.locked=!1,this.onKeydown=e=>{e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.dismissible&&this.setOpen(!1,"escape"))},this.onCancel=e=>{e.preventDefault(),this.dismissible&&this.setOpen(!1,"escape")},this.onDialogClick=e=>{const t=this.dialogEl;if(!t||e.target!==t||!this.dismissible)return;const s=t.getBoundingClientRect();e.clientX>=s.left&&e.clientX<=s.right&&e.clientY>=s.top&&e.clientY<=s.bottom||this.setOpen(!1,"backdrop")},u(this,l,L())}disconnectedCallback(){super.disconnectedCallback(),this.locked&&(p(),this.locked=!1)}show(){this.open=!0}close(){this.open=!1}setOpen(e,t){this.open!==e&&(this.open=e,this.dispatchEvent(new CustomEvent("zds-open-change",{detail:{open:e,reason:t},bubbles:!0,composed:!0})))}updated(e){(e.has("open")||e.has("modal"))&&this.syncDialog()}syncDialog(){const e=this.dialogEl;if(!this.modal||!e){this.locked&&(p(),this.locked=!1);return}if(this.open||$(this.scrimEl),this.open&&!e.open)this.returnFocus=S(),E(this.scrimEl),e.showModal(),this.locked||(C(),this.locked=!0),(A(e.childNodes)??e).focus();else if(!this.open&&e.open){e.close(),this.locked&&(p(),this.locked=!1);const t=this.returnFocus;this.returnFocus=null,t!=null&&t.isConnected&&t.focus()}}render(){const e=h`
      <section part="surface" class="surface" aria-labelledby=${f(this,l)}>
        <div part="handle" class="handle"><span class="bar"></span></div>
        <div part="header" class="header">
          ${this.showLeadingIcon?h`<zds-icon-button
                class="icon"
                flavour="subtle"
                size="small"
                shape="rounded"
                icon=${this.headerIcon}
                .label=${this.leadingLabel}
                @click=${()=>this.dispatchEvent(new CustomEvent("zds-leading-click",{bubbles:!0,composed:!0}))}
              ></zds-icon-button>`:w}
          <h2 id=${f(this,l)} class="title">${this.heading}</h2>
        </div>
        <div part="content" class="content"><slot></slot></div>
        <zds-card-footer part="footer" class="footer" ?hidden=${!this.hasActions}>
          <slot name="actions" @slotchange=${F(this,m,y)}></slot>
        </zds-card-footer>
      </section>
    `;return this.modal?h`<zds-scrim popover="manual" tone="scrim"></zds-scrim><dialog class="sheet" aria-labelledby=${f(this,l)}
      @keydown=${this.onKeydown} @cancel=${this.onCancel} @click=${this.onDialogClick}>${e}</dialog>`:e}};l=new WeakMap;m=new WeakSet;y=function(e){this.hasActions=e.target.assignedElements({flatten:!0}).length>0};i.styles=B;o([a({type:String,reflect:!0,attribute:"content-type"})],i.prototype,"contentType",2);o([a({type:String})],i.prototype,"heading",2);o([a({type:String,attribute:"header-icon"})],i.prototype,"headerIcon",2);o([a({type:Boolean,attribute:"show-leading-icon"})],i.prototype,"showLeadingIcon",2);o([a({type:String,attribute:"leading-label"})],i.prototype,"leadingLabel",2);o([a({type:String,reflect:!0,attribute:"header-alignment"})],i.prototype,"headerAlignment",2);o([a({type:Boolean,reflect:!0})],i.prototype,"modal",2);o([a({type:Boolean,reflect:!0})],i.prototype,"open",2);o([a({type:Boolean,reflect:!0,converter:D})],i.prototype,"dismissible",2);o([_()],i.prototype,"hasActions",2);o([g("dialog")],i.prototype,"dialogEl",2);o([g("zds-scrim")],i.prototype,"scrimEl",2);i=o([x("zds-bottom-sheet")],i);
