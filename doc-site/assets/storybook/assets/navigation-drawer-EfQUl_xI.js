import{a as E,i as L,A,b as f}from"./lit-element-D_R2mqmO.js";import{n,t as M}from"./property-Dm4jgkQH.js";import{r as D}from"./state-Dil1y_mb.js";import{e as $}from"./query-BApjzB0v.js";import"./button-yPeZfqHV.js";import{r as O,l as T}from"./scrim-BNg1VOTC.js";import{u as b,d as H,l as I,f as P}from"./dialog-Bz1l-zyx.js";import{d as m}from"./chip-C5ZXw1wG.js";const W=E`
  :host {
    /* No width token exists: 320px by default. A modal drawer always leaves
       control/lg of page visible. */
    --_width: min(var(--zds-navigation-drawer-width, 320px), 100vw - var(--control-lg));
    display: block;
    color: var(--foreground-primary);
  }
  :host([hidden]) {
    display: none;
  }

  /* ---- panel --------------------------------------------------------------- */
  /* Hugs its content, never shorter than the drawer: nothing inside scrolls
     on its own. The page (standard) or the drawer as one surface (modal)
     scrolls it. */
  .panel {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    inline-size: var(--_width);
    min-block-size: 100%;
    padding: 0 var(--space-md) var(--space-card);
    background: inherit;
  }

  /* The only frozen part: sticky at the top, on the drawer's own surface. */
  .header {
    position: sticky;
    inset-block-start: 0;
    z-index: 1;
    display: flex;
    flex: none;
    flex-direction: column;
    align-items: stretch;
    gap: var(--space-md);
    margin-inline: calc(-1 * var(--space-md));
    padding: var(--space-card) var(--space-md) var(--space-none);
    background: var(--_surface);
  }
  .header[data-empty] {
    position: static;
    margin-block-end: calc(-1 * var(--space-md));
  }
  .action {
    inline-size: 100%;
  }
  ::slotted([slot="header"]) {
    inline-size: 100%;
  }

  /* No internal scroll and no pinned footer: the footer follows the menu, and
     the menu takes the free height when the content is short. */
  .menu,
  .footer {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    gap: var(--space-2xs);
  }
  .menu {
    flex: 1 0 auto;
  }
  .footer {
    flex: none;
  }

  /* ---- modal --------------------------------------------------------------- */
  /* A native <dialog> at the screen's edge, raised like Dialog. The backdrop is
     the <zds-scrim> before it (tone scrim); the native ::backdrop only catches
     the click. No corner radius in either shape. */
  dialog.drawer {
    --_surface: var(--surface-overlay);
    position: fixed;
    inset-block: 0;
    inset-inline: 0 auto;
    box-sizing: border-box;
    inline-size: var(--_width);
    max-inline-size: none;
    block-size: 100dvh;
    max-block-size: none;
    margin: 0;
    padding: 0;
    border: 0;
    border-radius: var(--radius-none);
    background: var(--_surface);
    color: inherit;
    box-shadow: var(--shadow-large-x) var(--shadow-large-y) var(--shadow-large-blur) var(--shadow-soft);
    /* The whole drawer scrolls as one surface, header sticky, no scrollbar. */
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-width: none;
    outline: none;
  }
  dialog.drawer::-webkit-scrollbar {
    display: none;
  }
  :host([side="end"]) dialog.drawer {
    inset-inline: auto 0;
  }
  dialog.drawer[open] {
    display: flex;
  }
  dialog.drawer::backdrop {
    background: transparent;
  }
  dialog.drawer > .panel {
    flex: none;
  }

  /* ---- standard ------------------------------------------------------------ */
  /* In the layout on surface/section, the rail's surface. Closed, it narrows to
     nothing; the panel keeps its width and is clipped, so nothing reflows. */
  .standard {
    --_surface: var(--surface-section);
    display: flex;
    min-block-size: 100%;
    inline-size: var(--_width);
    overflow: clip;
    background: var(--_surface);
  }
  :host([side="end"]) .standard {
    justify-content: flex-end;
  }
  .standard > .panel {
    flex: none;
  }
  :host(:not([open])) .standard {
    inline-size: 0;
    visibility: hidden;
  }

  /* ---- motion -------------------------------------------------------------- */
  /* No Figma motion; a code decision. Modal slides from its edge, standard
     widens, both on animations/smooth. None under reduced motion. */
  @media (prefers-reduced-motion: no-preference) {
    /* Out as well as in: display and overlay transition discretely, so the
       closing drawer stays in the top layer while it slides away. */
    dialog.drawer {
      transition: translate var(--animations-smooth), display var(--animations-smooth) allow-discrete, overlay var(--animations-smooth) allow-discrete;
    }
    dialog.drawer:not([open]) {
      translate: -100% 0;
    }
    :host([side="end"]) dialog.drawer:not([open]),
    :host(:dir(rtl)) dialog.drawer:not([open]) {
      translate: 100% 0;
    }
    :host(:dir(rtl)[side="end"]) dialog.drawer:not([open]) {
      translate: -100% 0;
    }
    @starting-style {
      dialog.drawer[open] {
        translate: -100% 0;
      }
      :host([side="end"]) dialog.drawer[open],
      :host(:dir(rtl)) dialog.drawer[open] {
        translate: 100% 0;
      }
      :host(:dir(rtl)[side="end"]) dialog.drawer[open] {
        translate: -100% 0;
      }
    }
    .standard {
      transition: inline-size var(--animations-smooth), visibility var(--animations-smooth) allow-discrete;
    }
  }
`;var B=Object.defineProperty,F=Object.getOwnPropertyDescriptor,C=e=>{throw TypeError(e)},s=(e,t,a,p)=>{for(var l=p>1?void 0:p?F(t,a):t,v=e.length-1,g;v>=0;v--)(g=e[v])&&(l=(p?g(t,a,l):g(l))||l);return p&&l&&B(t,a,l),l},N=(e,t,a)=>t.has(e)||C("Cannot "+a),c=(e,t,a)=>(N(e,t,"read from private field"),a?a.call(e):t.get(e)),d=(e,t,a)=>t.has(e)?C("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,a),r=(e,t,a)=>(N(e,t,"access private method"),a),o,h,u,S,w,y,k,z,_,x;const R="zds-sub-menu-item, zds-collapsible-menu-item, zds-navigation-header",X=new Set(["zds-sub-menu-item","zds-navigation-rail-item","a"]);let i=class extends L{constructor(){super(...arguments),d(this,o),this.modal=!0,this.open=!1,this.side="start",this.shape="rounded",this.dismissible=!0,this.closeOnNavigate=!0,this.showClose=!0,this.closeLabel="Close navigation",this.navLabel="Main",this.actionLabel=null,this.actionIcon="add-circle-outline",this.hasHeader=!1,this.returnFocus=null,this.locked=!1,d(this,w,e=>{e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.dismissible&&r(this,o,h).call(this,!1,"escape"))}),d(this,y,e=>{e.preventDefault(),this.dismissible&&r(this,o,h).call(this,!1,"escape")}),d(this,k,e=>{const t=this.dialogEl;if(t&&e.target===t){const a=t.getBoundingClientRect();if(!(e.clientX>=a.left&&e.clientX<=a.right&&e.clientY>=a.top&&e.clientY<=a.bottom)){this.dismissible&&r(this,o,h).call(this,!1,"backdrop");return}}if(this.closeOnNavigate)for(const a of e.composedPath()){if(a===this)return;if(a instanceof HTMLElement){if(a.localName==="zds-navigation-header"||a.localName==="zds-collapsible-menu-item"||a.classList.contains("action"))return;if(X.has(a.localName)&&(a.localName!=="a"||a.hasAttribute("href"))){if(a.hasAttribute("disabled")||a.getAttribute("aria-disabled")==="true")return;r(this,o,h).call(this,!1,"navigate");return}}}}),d(this,z,e=>{this.showClose&&(e.stopPropagation(),r(this,o,h).call(this,!1,"close"))}),d(this,_,e=>{this.hasHeader=e.target.assignedElements({flatten:!0}).length>0,r(this,o,u).call(this)}),d(this,x,()=>{this.dispatchEvent(new CustomEvent("zds-action",{bubbles:!0,composed:!0}))})}disconnectedCallback(){super.disconnectedCallback(),this.locked&&(b(),this.locked=!1)}show(){this.open=!0}close(){this.open=!1}updated(e){r(this,o,u).call(this),(e.has("open")||e.has("modal"))&&r(this,o,S).call(this)}render(){const e=f`<nav part="panel" class="panel" aria-label=${this.navLabel}>
      <div class="header" ?data-empty=${!this.hasHeader&&!this.actionLabel}>
        <slot name="header" @slotchange=${c(this,_)} @zds-action=${c(this,z)}></slot>
        ${this.actionLabel?f`<zds-button class="action" size="large" shape=${this.shape} flavour="primary" leading-icon=${this.actionIcon} @click=${c(this,x)}>${this.actionLabel}</zds-button>`:A}
      </div>
      <div class="menu"><slot @slotchange=${()=>r(this,o,u).call(this)}></slot></div>
      <div class="footer"><slot name="footer" @slotchange=${()=>r(this,o,u).call(this)}></slot></div>
    </nav>`;return this.modal?f`<zds-scrim popover="manual" tone="scrim"></zds-scrim><dialog class="drawer" aria-label=${this.navLabel}
      @keydown=${c(this,w)} @cancel=${c(this,y)} @click=${c(this,k)}>${e}</dialog>`:f`<div class="standard" ?inert=${!this.open}>${e}</div>`}};o=new WeakSet;h=function(e,t){this.open!==e&&(this.open=e,this.dispatchEvent(new CustomEvent("zds-open-change",{detail:{open:e,reason:t},bubbles:!0,composed:!0})))};u=function(){for(const e of this.querySelectorAll(R))if(e.closest("zds-navigation-drawer")===this&&(e.shape=this.shape,e.localName==="zds-navigation-header")){const t=e;t.expanded=!0,this.showClose&&(t.showIconButton=!0,t.actionIcon="close",t.actionLabel=this.closeLabel)}};S=function(){const e=this.dialogEl;if(!this.modal||!e){this.locked&&(b(),this.locked=!1);return}if(this.open&&!e.open)this.returnFocus=H(),O(this.scrimEl),e.showModal(),this.locked||(I(),this.locked=!0),(P(e.childNodes)??e).focus();else if(!this.open&&e.open){T(this.scrimEl),e.close(),this.locked&&(b(),this.locked=!1);const t=this.returnFocus;this.returnFocus=null,t!=null&&t.isConnected&&t.focus()}};w=new WeakMap;y=new WeakMap;k=new WeakMap;z=new WeakMap;_=new WeakMap;x=new WeakMap;i.styles=W;s([n({type:Boolean,reflect:!0,converter:m})],i.prototype,"modal",2);s([n({type:Boolean,reflect:!0})],i.prototype,"open",2);s([n({type:String,reflect:!0})],i.prototype,"side",2);s([n({type:String,reflect:!0})],i.prototype,"shape",2);s([n({type:Boolean,reflect:!0,converter:m})],i.prototype,"dismissible",2);s([n({type:Boolean,attribute:"close-on-navigate",converter:m})],i.prototype,"closeOnNavigate",2);s([n({type:Boolean,attribute:"show-close",converter:m})],i.prototype,"showClose",2);s([n({type:String,attribute:"close-label"})],i.prototype,"closeLabel",2);s([n({type:String,attribute:"nav-label"})],i.prototype,"navLabel",2);s([n({type:String,attribute:"action-label"})],i.prototype,"actionLabel",2);s([n({type:String,attribute:"action-icon"})],i.prototype,"actionIcon",2);s([D()],i.prototype,"hasHeader",2);s([$("dialog")],i.prototype,"dialogEl",2);s([$("zds-scrim")],i.prototype,"scrimEl",2);i=s([M("zds-navigation-drawer")],i);
