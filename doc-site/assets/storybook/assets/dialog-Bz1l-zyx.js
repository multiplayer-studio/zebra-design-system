import{a as y,i as v,b as n,A as c}from"./lit-element-D_R2mqmO.js";import{n as a,t as w}from"./property-Dm4jgkQH.js";import{e as m}from"./query-BApjzB0v.js";import"./icon-D1eK0fjK.js";import"./icon-button-DyM33cAH.js";import"./button-yPeZfqHV.js";import{l as x,r as k}from"./scrim-BNg1VOTC.js";import{d as f}from"./chip-C5ZXw1wG.js";const z=y`
  :host {
    display: inline-block;
    vertical-align: top;
  }
  :host([hidden]) {
    display: none;
  }

  /* ---- backdrop ---------------------------------------------------------- */
  /* The backdrop is the <zds-scrim> before the dialog (tone scrim, see
     specs/scrim). The native ::backdrop stays only to catch the click. */
  dialog::backdrop {
    background: transparent;
  }

  /* ---- anatomy: root (the panel) ------------------------------------------ */
  .panel {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: var(--space-none);
    /* Width. The dialog follows the page width, less --space-page each side,
       up to a max width. 480px is the tentative default (spec: root sizing);
       a project sets its own with --zds-dialog-max-width. The older
       --zds-dialog-width still works. */
    inline-size: min(var(--zds-dialog-max-width, var(--zds-dialog-width, 480px)), 100vw - 2 * var(--space-page));
    max-inline-size: none;
    /* Size & placement are unmodelled in the spec: the panel stops short of
       the viewport and the body scrolls (below) rather than clipping. */
    max-block-size: calc(100dvh - 2 * var(--space-page));
    padding: var(--space-md);
    border: var(--stroke-thin) solid var(--border-default);
    border-radius: var(--radius-element-md);
    background: var(--surface-overlay);
    color: var(--foreground-primary);
    /* spec note "There is no elevation": shadow/large on shadow/soft is used
       so the panel reads as raised above the scrim, as the dropdown menu and
       snackbar are raised with shadow/medium. */
    box-shadow: var(--shadow-large-x) var(--shadow-large-y) var(--shadow-large-blur) var(--shadow-soft);
    outline: none;
    /* Motion: none — the spec defines no transition for the dialog. */
  }

  /* Modal: the native dialog sits in the top layer (no z-index needed),
     fixed and centred in the viewport. */
  dialog.panel {
    position: fixed;
    inset: 0;
    margin: auto;
    block-size: fit-content;
  }
  dialog.panel:not([open]) {
    display: none;
  }

  /* Inline: the spec's static drawing, in normal flow. */
  .panel.inline {
    position: relative;
  }

  /* ---- shape ------------------------------------------------------------- */
  :host([shape="sharp"]) .panel {
    border-radius: var(--radius-none);
  }

  /* ---- anatomy: header ----------------------------------------------------- */
  .header {
    box-sizing: border-box;
    flex: none;
    display: flex;
    /* Children sit at the top, so a wrapped title grows the header downwards
       and the close button stays on the first line (spec: _Dialog Header). */
    align-items: flex-start;
    gap: var(--space-sm);
    padding: var(--space-md);
  }

  .title-group {
    flex: 1 1 auto;
    min-inline-size: 0;
    display: flex;
    align-items: center;
    gap: var(--space-sm);
  }

  .icon {
    flex: none;
    color: var(--foreground-primary);
  }

  .title {
    margin: 0;
    min-inline-size: 0;
    font-family: var(--title-large-font-family), system-ui, sans-serif;
    font-size: var(--title-large-font-size);
    font-weight: var(--title-large-font-weight);
    line-height: var(--title-large-line-height);
    letter-spacing: var(--title-large-letter-spacing);
    color: var(--foreground-primary);
    /* Long titles wrap (spec: title) rather than pushing the close button
       out. */
    overflow-wrap: anywhere;
  }

  /* The close button's hit area (control/md) spills into the header's own
     padding, so the header lays out as if the bare control/icon-md glyph the
     spec draws sat there: same height, and the glyph's edge on the content
     edge. */
  .close {
    flex: none;
    display: flex;
    margin-block: calc((var(--title-large-line-height) - var(--control-md)) / 2);
    margin-inline-end: calc((var(--control-icon-md) - var(--control-md)) / 2);
  }

  /* ---- anatomy: body ------------------------------------------------------- */
  .body {
    box-sizing: border-box;
    flex: 1 1 auto;
    min-block-size: 0;
    margin: 0;
    /* spec note "Long-content scrolling isn't modelled": the body scrolls. */
    overflow: auto;
    padding: var(--space-md) var(--space-md) var(--space-section);
    font-family: var(--body-medium-font-family), system-ui, sans-serif;
    font-size: var(--body-medium-font-size);
    font-weight: var(--body-medium-font-weight);
    line-height: var(--body-medium-line-height);
    letter-spacing: var(--body-medium-letter-spacing);
    color: var(--foreground-primary);
  }

  /* ---- anatomy: footer ----------------------------------------------------- */
  /* The footer fills the panel like the header and body (spec: footer). */
  .footer {
    box-sizing: border-box;
    flex: none;
    display: flex;
    align-items: center;
    justify-content: flex-end;
    flex-wrap: wrap;
    gap: var(--space-sm);
    padding: var(--space-md);
  }
  .footer[data-layout="split"] {
    justify-content: space-between;
  }

  .footer-start,
  .footer-end {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
  }
`;var $=Object.defineProperty,L=Object.getOwnPropertyDescriptor,i=(e,t,s,r)=>{for(var l=r>1?void 0:r?L(t,s):t,h=e.length-1,d;h>=0;h--)(d=e[h])&&(l=(r?d(t,s,l):d(l))||l);return r&&l&&$(t,s,l),l};const C='button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"]), [contenteditable=""], [contenteditable="true"]';function g(e){for(const t of e){if(!(t instanceof HTMLElement)||t.hidden||t.getAttribute("aria-hidden")==="true")continue;if(t.matches(C)&&!t.disabled&&t.getClientRects().length)return t;const s=t instanceof HTMLSlotElement?t.assignedNodes({flatten:!0}).length?t.assignedNodes({flatten:!0}):t.childNodes:t.shadowRoot?t.shadowRoot.childNodes:t.childNodes,r=g(s);if(r)return r}return null}function E(){var t;let e=document.activeElement;for(;(t=e==null?void 0:e.shadowRoot)!=null&&t.activeElement;)e=e.shadowRoot.activeElement;return e}let u=0,b="";function O(){u++===0&&(b=document.documentElement.style.overflow,document.documentElement.style.overflow="hidden")}function p(){u>0&&--u===0&&(document.documentElement.style.overflow=b)}let o=class extends v{constructor(){super(...arguments),this.open=!1,this.heading="",this.showLeadingIcon=!1,this.leadingIcon="block",this.shape="rounded",this.showFooter=!0,this.showClose=!0,this.closeLabel="Close",this.primaryLabel="",this.secondaryLabel="",this.tertiaryLabel="",this.keepOpenOnAction=!1,this.dismissible=!0,this.inline=!1,this.returnFocus=null,this.locked=!1,this.observer=new MutationObserver(()=>this.requestUpdate()),this.onTriggerClick=()=>{this.inline||this.setOpen(!0,"trigger")},this.onKeydown=e=>{e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.dismissible&&this.setOpen(!1,"escape"))},this.onCancel=e=>{e.preventDefault(),this.dismissible&&this.setOpen(!1,"escape")},this.onNativeClose=()=>{this.open&&(this.dismissible?this.setOpen(!1,"escape"):this.syncDialog())},this.onDialogClick=e=>{const t=this.dialogEl;if(!t||e.target!==t||!this.dismissible)return;const s=t.getBoundingClientRect();e.clientX>=s.left&&e.clientX<=s.right&&e.clientY>=s.top&&e.clientY<=s.bottom||this.setOpen(!1,"backdrop")}}connectedCallback(){super.connectedCallback(),this.observer.observe(this,{childList:!0,attributes:!0,attributeFilter:["slot"],subtree:!1})}disconnectedCallback(){super.disconnectedCallback(),this.observer.disconnect(),this.locked&&(p(),this.locked=!1)}show(){this.open=!0}close(){this.open=!1}hasSlotted(e){return!!this.querySelector(`:scope > [slot="${e}"]`)}setOpen(e,t){this.open!==e&&(this.open=e,this.dispatchEvent(new CustomEvent("zds-open-change",{detail:{open:e,reason:t},bubbles:!0,composed:!0})))}onAction(e){this.dispatchEvent(new CustomEvent("zds-action",{detail:{action:e},bubbles:!0,composed:!0})),!this.inline&&!this.keepOpenOnAction&&this.setOpen(!1,"action")}updated(e){(e.has("open")||e.has("inline"))&&this.syncDialog()}syncDialog(){const e=this.dialogEl;if(this.inline||!e){this.locked&&(p(),this.locked=!1);return}if(this.open||x(this.scrimEl),this.open&&!e.open)this.returnFocus=E(),k(this.scrimEl),e.showModal(),this.locked||(O(),this.locked=!0),this.focusInitial(e);else if(!this.open&&e.open){e.close(),this.locked&&(p(),this.locked=!1);const t=this.returnFocus;this.returnFocus=null,t!=null&&t.isConnected&&t.focus()}}focusInitial(e){(this.querySelector(':scope > [autofocus]:not([slot="trigger"]), :scope > :not([slot="trigger"]) [autofocus]')??g(e.childNodes)??e).focus()}renderAction(e,t,s){return n`<zds-button flavour=${s} size="medium" shape=${this.shape} @click=${()=>this.onAction(e)}>${t}</zds-button>`}render(){const e=this.shape==="sharp"?"sharp":"rounded",t=this.hasSlotted("footer-start")||this.hasSlotted("footer-end"),s=t||!!(this.primaryLabel||this.secondaryLabel||this.tertiaryLabel),r=t||!!this.tertiaryLabel,l=n`
      <div class="header" part="header">
        <div class="title-group">
          ${this.showLeadingIcon?n`<!-- spec issue "header icon drawn without Icon at 24px": zds-icon at
                   medium (control/icon-md), the same size as the close glyph. -->
                <zds-icon class="icon" name=${this.leadingIcon} .iconStyle=${e} size="medium"></zds-icon>`:c}
          <h2 class="title" id="title">${this.heading}</h2>
        </div>
        ${this.showClose?n`<!-- spec issue "The close control is a bare Icon": an icon
                 button with states, a hit area and an accessible name. -->
              <zds-icon-button class="close" flavour="subtle" size="medium" shape=${this.shape} icon="close"
                label=${this.closeLabel} @click=${()=>!this.inline&&this.setOpen(!1,"close")}></zds-icon-button>`:c}
      </div>
    `,h=this.showFooter&&s?n`
        <div class="footer" part="footer" data-layout=${r?"split":"end"}>
          ${r?n`<div class="footer-start">${t?n`<slot name="footer-start"></slot>`:this.renderAction("tertiary",this.tertiaryLabel,"text")}</div>`:c}
          <div class="footer-end">${t?n`<slot name="footer-end"></slot>`:n`${this.secondaryLabel?this.renderAction("secondary",this.secondaryLabel,"outline-subtle"):c}${this.primaryLabel?this.renderAction("primary",this.primaryLabel,"primary"):c}`}</div>
        </div>`:c,d=n`${l}<div class="body" id="body" part="body"><slot></slot></div>${h}`;return n`
      <slot name="trigger" @click=${this.onTriggerClick}></slot>
      ${this.inline?n`<div class="panel inline" part="dialog" role="dialog" aria-labelledby="title" aria-describedby="body">${d}</div>`:n`<zds-scrim popover="manual" tone="scrim"></zds-scrim><dialog class="panel" part="dialog" aria-labelledby="title" aria-describedby="body"
            @keydown=${this.onKeydown} @cancel=${this.onCancel} @close=${this.onNativeClose} @click=${this.onDialogClick}>${d}</dialog>`}
    `}};o.styles=z;i([a({type:Boolean,reflect:!0})],o.prototype,"open",2);i([a({type:String})],o.prototype,"heading",2);i([a({type:Boolean,attribute:"show-leading-icon",reflect:!0})],o.prototype,"showLeadingIcon",2);i([a({type:String,attribute:"leading-icon"})],o.prototype,"leadingIcon",2);i([a({type:String,reflect:!0})],o.prototype,"shape",2);i([a({type:Boolean,attribute:"show-footer",reflect:!0,converter:f})],o.prototype,"showFooter",2);i([a({type:Boolean,attribute:"show-close",reflect:!0,converter:f})],o.prototype,"showClose",2);i([a({type:String,attribute:"close-label"})],o.prototype,"closeLabel",2);i([a({type:String,attribute:"primary-label"})],o.prototype,"primaryLabel",2);i([a({type:String,attribute:"secondary-label"})],o.prototype,"secondaryLabel",2);i([a({type:String,attribute:"tertiary-label"})],o.prototype,"tertiaryLabel",2);i([a({type:Boolean,attribute:"keep-open-on-action"})],o.prototype,"keepOpenOnAction",2);i([a({type:Boolean,reflect:!0,converter:f})],o.prototype,"dismissible",2);i([a({type:Boolean,reflect:!0})],o.prototype,"inline",2);i([m("dialog")],o.prototype,"dialogEl",2);i([m("zds-scrim")],o.prototype,"scrimEl",2);o=i([w("zds-dialog")],o);export{E as d,g as f,O as l,p as u};
