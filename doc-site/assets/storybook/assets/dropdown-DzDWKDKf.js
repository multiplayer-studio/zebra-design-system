import{a as h,i as c,b as g}from"./lit-element-D_R2mqmO.js";import{n as i,t as d}from"./property-Dm4jgkQH.js";import{e as u}from"./query-BApjzB0v.js";import"./dropdown-menu-nKUJTqTN.js";const m=h`
  :host {
    /* Hug the trigger only — the open menu reserves no layout space (spec:
       "a layout only reserves the trigger's space"). Also the containing
       block every .panel position is measured against. */
    display: inline-block;
    position: relative;
  }

  :host([hidden]) {
    display: none;
  }

  .trigger {
    display: inline-flex;
  }

  ::slotted([slot="trigger"]) {
    min-width: var(--control-sm);
  }

  .panel {
    position: absolute;
    z-index: 1;
  }

  /* ---- position: which side of :host the panel clears, by --space-sm ---- */
  :host([position="bottom"]) .panel { top: 100%; margin-top: var(--space-sm); }
  :host([position="top"]) .panel { bottom: 100%; margin-bottom: var(--space-sm); }
  :host([position="right"]) .panel { left: 100%; margin-left: var(--space-sm); }
  :host([position="left"]) .panel { right: 100%; margin-right: var(--space-sm); }

  /* ---- align: which cross-axis edge pins to the trigger's -----------------
     Only two of Align's four values apply to any one Position (spec:
     "It has no effect while Position is bottom/top" and vice versa) — the
     other two simply have no rule here, matching that "no effect" exactly
     rather than needing a guard to ignore them. */
  :host([position="bottom"][align="left"]) .panel,
  :host([position="top"][align="left"]) .panel {
    left: 0;
  }
  :host([position="bottom"][align="right"]) .panel,
  :host([position="top"][align="right"]) .panel {
    right: 0;
  }
  :host([position="right"][align="top"]) .panel,
  :host([position="left"][align="top"]) .panel {
    top: 0;
  }
  :host([position="right"][align="bottom"]) .panel,
  :host([position="left"][align="bottom"]) .panel {
    bottom: 0;
  }
`;var f=Object.defineProperty,y=Object.getOwnPropertyDescriptor,s=(t,e,p,r)=>{for(var n=r>1?void 0:r?y(e,p):e,a=t.length-1,l;a>=0;a--)(l=t[a])&&(n=(r?l(e,p,n):l(n))||n);return r&&n&&f(e,p,n),n};let o=class extends c{constructor(){super(...arguments),this.open=!1,this.position="bottom",this.align="left",this.rounded=!0,this.compact=!1,this.onDocumentPointerDown=t=>{this.open&&(t.composedPath().includes(this)||this.close())},this.onDocumentKeydown=t=>{this.open&&t.key==="Escape"&&(t.stopPropagation(),this.close())},this.hasRenderedOnce=!1,this.onTriggerClick=()=>{this.open=!this.open}}connectedCallback(){super.connectedCallback(),document.addEventListener("pointerdown",this.onDocumentPointerDown,!0),document.addEventListener("keydown",this.onDocumentKeydown,!0)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("pointerdown",this.onDocumentPointerDown,!0),document.removeEventListener("keydown",this.onDocumentKeydown,!0)}updated(t){const e=!this.hasRenderedOnce;this.hasRenderedOnce=!0,!(!t.has("open")||e)&&(this.dispatchEvent(new CustomEvent("open-change",{detail:{open:this.open},bubbles:!0,composed:!0})),this.open||this.returnFocusToTrigger())}getTrigger(){var e;const t=(e=this.triggerSlotEl)==null?void 0:e.assignedElements({flatten:!0});return(t==null?void 0:t[0])??null}returnFocusToTrigger(){var t,e;(e=(t=this.getTrigger())==null?void 0:t.focus)==null||e.call(t)}close(){this.open=!1}render(){return g`
      <span class="trigger" @click=${this.onTriggerClick}>
        <slot name="trigger"></slot>
      </span>
      <zds-dropdown-menu part="panel" class="panel" ?rounded=${this.rounded} ?compact=${this.compact} ?hidden=${!this.open}>
        <slot></slot>
      </zds-dropdown-menu>
    `}};o.styles=m;s([i({type:Boolean,reflect:!0})],o.prototype,"open",2);s([i({type:String,reflect:!0})],o.prototype,"position",2);s([i({type:String,reflect:!0})],o.prototype,"align",2);s([i({type:Boolean,reflect:!0})],o.prototype,"rounded",2);s([i({type:Boolean,reflect:!0})],o.prototype,"compact",2);s([u("slot[name='trigger']")],o.prototype,"triggerSlotEl",2);o=s([d("zds-dropdown")],o);
