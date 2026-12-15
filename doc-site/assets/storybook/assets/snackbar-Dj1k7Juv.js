import{a as m,i as v,A as u,b as c}from"./lit-element-D_R2mqmO.js";import{n as i,t as g}from"./property-Dm4jgkQH.js";import{r as b}from"./state-Dil1y_mb.js";import"./icon-D1eK0fjK.js";import"./button-yPeZfqHV.js";import"./icon-button-DyM33cAH.js";const y=m`
  /* min-inline-size 0: as a grid or flex item the bar's automatic minimum
     would be its whole one-line message, so it could never shrink to the
     ellipsis (spec: Width). */
  :host {
    display: block;
    max-inline-size: 100%;
    min-inline-size: 0;
  }

  :host(:not([data-shown])) {
    display: none;
  }

  /* Floating (the default): a manual popover, so it is in the top layer,
     above every z-index on the page. Reset the UA popover box and sit
     centred, space/xl above the bottom of the viewport. */
  :host([popover]) {
    position: fixed;
    inset: auto 0 var(--space-xl) 0;
    margin: 0 auto;
    inline-size: fit-content;
    max-inline-size: calc(100vw - 2 * var(--space-lg));
    padding: 0;
    border: 0;
    background: none;
    color: inherit;
    overflow: visible;
  }

  /* Spacing. space/lg at the leading end (the round end needs more than the
     sides), and space/xs on the bar plus space/sm on the message, 12, top
     and bottom, so one line is exactly control/lg. */
  .surface {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: var(--space-md);
    min-block-size: var(--control-lg);
    padding-block: var(--space-2xs);
    padding-inline: var(--space-lg);
    border-radius: var(--zds-snackbar-radius);
    background: var(--zds-snackbar-bg);
    color: var(--zds-snackbar-fg);
    box-shadow: var(--shadow-medium-x) var(--shadow-medium-y) var(--shadow-medium-blur) var(--shadow-soft);
    font-family: var(--body-medium-font-family), system-ui, sans-serif;
    font-size: var(--body-medium-font-size);
    font-weight: var(--body-medium-font-weight);
    line-height: var(--body-medium-line-height);
    letter-spacing: var(--body-medium-letter-spacing);
  }

  /* Controls at the end (Button and Icon Button, both control/md): the end
     gap equals the top gap, space/xs, so the last control sits concentric
     in the bar's end. */
  .surface[data-end] {
    padding-inline-end: var(--space-2xs);
  }

  .lead {
    flex: none;
    color: var(--zds-snackbar-icon);
  }
  span.lead {
    display: inline-flex;
  }
  span.lead[hidden] {
    display: none;
  }
  /* A slotted icon is sized like the built-in glyphs. <zds-icon> reflects
     its default size, so a size set by the caller cannot be told apart from
     it; the slot sizes every icon. */
  ::slotted(zds-icon) {
    --zds-icon-box: var(--control-icon-md);
  }

  /* One line, never wrapping (spec: Width); an ellipsis where it runs out. */
  .message {
    flex: 1 1 auto;
    min-inline-size: 0;
    padding-block: var(--space-sm);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Message to controls reads space/lg: space/md of gap plus this margin;
     action to close space/xs. */
  .controls {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: var(--space-2xs);
    margin-inline-start: var(--space-2xs);
  }

  /* The close's glyph takes the bar's text colour like every icon here,
     foreground/primary as in Figma; the subtle Icon Button keeps its own
     hover and pressed scrim, which change the background only. */
  .close {
    --zds-button-fg: var(--zds-snackbar-fg);
  }

  /* ---- shape --------------------------------------------------------- */
  :host {
    /* contextual: radius/pill (spec: Radius). The message never wraps, so
       the bar stays one line tall. */
    --zds-snackbar-radius: var(--radius-pill);
    --zds-snackbar-icon: currentColor;
  }
  :host([variant="standard"]) {
    --zds-snackbar-radius: var(--radius-md);
  }
  :host([shape="sharp"]) {
    --zds-snackbar-radius: var(--radius-none);
  }

  /* ---- fill per status; the dark bars by default ------------------- */
  :host {
    --zds-snackbar-bg: var(--surface-overlay);
    --zds-snackbar-fg: var(--foreground-primary);
  }
  :host([status="info"]:not([variant="standard"])) {
    --zds-snackbar-bg: var(--feedback-info-background-subtle);
  }
  :host([status="positive"]:not([variant="standard"])) {
    --zds-snackbar-bg: var(--feedback-success-background-subtle);
  }
  :host([status="warning"]:not([variant="standard"])) {
    --zds-snackbar-bg: var(--feedback-warning-background-subtle);
  }
  :host([status="negative"]:not([variant="standard"])),
  :host([status="deletion"]:not([variant="standard"])) {
    --zds-snackbar-bg: var(--feedback-error-background-subtle);
  }
  :host([status="view"]:not([variant="standard"])) {
    --zds-snackbar-bg: var(--feedback-neutral-background-subtle);
  }
`;var k=Object.defineProperty,w=Object.getOwnPropertyDescriptor,s=(t,o,n,r)=>{for(var a=r>1?void 0:r?w(o,n):o,d=t.length-1,l;d>=0;d--)(l=t[d])&&(a=(r?l(o,n,a):l(a))||a);return r&&a&&k(o,n,a),a};const h={info:{icon:"info",close:!0,actionFlavour:"subtle"},positive:{icon:"check-circle",close:!0,actionFlavour:"subtle"},warning:{icon:"warning",close:!0,actionFlavour:"subtle"},negative:{icon:"error",close:!0,actionFlavour:"subtle"},deletion:{icon:"delete",action:"Undo",close:!0,actionFlavour:"subtle"},view:{icon:"open-in-new-window",action:"View",close:!1,actionFlavour:"subtle"},action:{action:"Action",close:!1,actionFlavour:"outline-subtle",dark:!0},default:{close:!0,actionFlavour:"subtle",dark:!0}};let e=class extends v{constructor(){super(...arguments),this.variant="contextual",this.shape="rounded",this.status="info",this.open=!1,this.duration=0,this.actionLabel=null,this.showClose=null,this.closeLabel="Dismiss",this.inline=!1,this.leaving=!1,this.slottedIcon=!1,this.internals=this.attachInternals(),this.paused=!1,this.pause=()=>{this.paused=!0,clearTimeout(this.timer)},this.resume=t=>{t instanceof FocusEvent&&this.renderRoot.contains(t.relatedTarget)||(this.paused=!1,this.arm())}}get contextual(){return this.variant!=="standard"}get action(){var t;return this.actionLabel!==null?this.actionLabel:this.contextual?((t=h[this.status])==null?void 0:t.action)??"":""}get close(){var t;return this.showClose??(this.contextual?((t=h[this.status])==null?void 0:t.close)??!0:!1)}get dark(){var t;return this.contextual?!!((t=h[this.status])!=null&&t.dark):!0}pageIsDark(){let t=this.parentElement??this.getRootNode().host??null;for(;t;){if(t.classList.contains("mode-dark"))return!0;if(t.classList.contains("mode-light"))return!1;t=t.parentElement??t.getRootNode().host??null}return!1}syncMode(){const t=this.dark?this.pageIsDark()?"mode-light":"mode-dark":null;this.classList.toggle("mode-dark",t==="mode-dark"),this.classList.toggle("mode-light",t==="mode-light")}willUpdate(t){t.has("flavour")&&this.flavour&&(this.status=this.flavour==="error"?"negative":this.flavour),(t.has("variant")||t.has("status")||t.has("open")&&this.open)&&this.syncMode(),t.has("open")&&!this.open&&t.get("open")===!0&&!this.inline&&(this.leaving=!0),this.toggleAttribute("data-shown",this.open||this.leaving)}updated(t){this.internals.role=this.contextual&&this.status==="negative"?"alert":"status",t.has("inline")&&(this.inline?this.popover&&(this.matches(":popover-open")&&this.hidePopover(),this.removeAttribute("popover")):this.popover="manual"),t.has("open")&&(this.open?this.enter():this.leaving&&this.exit()),(t.has("open")||t.has("duration"))&&this.arm()}get reducedMotion(){return matchMedia("(prefers-reduced-motion: reduce)").matches}enter(){if(this.inline)return;this.matches(":popover-open")||this.showPopover();const t=this.renderRoot.querySelector(".surface");t==null||t.getAnimations().forEach(o=>o.cancel()),t==null||t.animate(this.reducedMotion?[{opacity:0},{opacity:1}]:[{opacity:0,transform:"translateY(100%)"},{opacity:1,transform:"none"}],{duration:this.reducedMotion?150:300,easing:"cubic-bezier(0.2, 0, 0, 1)"})}async exit(){const t=this.renderRoot.querySelector(".surface");t&&await t.animate(this.reducedMotion?[{opacity:1},{opacity:0}]:[{opacity:1,transform:"none"},{opacity:0,transform:"translateY(-50%)"}],{duration:this.reducedMotion?150:200,easing:"cubic-bezier(0.3, 0, 1, 1)",fill:"forwards"}).finished.catch(()=>{}),!this.open&&(this.leaving=!1,this.matches(":popover-open")&&this.hidePopover())}connectedCallback(){super.connectedCallback(),this.syncMode(),this.inline||(this.popover="manual")}disconnectedCallback(){super.disconnectedCallback(),clearTimeout(this.timer)}hide(t="dismiss"){this.open&&(this.open=!1,clearTimeout(this.timer),this.dispatchEvent(new CustomEvent("close",{detail:{reason:t},bubbles:!0,composed:!0})))}arm(){clearTimeout(this.timer),this.open&&this.duration>0&&!this.paused&&(this.timer=setTimeout(()=>this.hide("timeout"),this.duration))}onAction(){this.dispatchEvent(new Event("action",{bubbles:!0,composed:!0})),this.hide("action")}render(){var l,p;if(!this.open&&!this.leaving)return u;const t=this.contextual?(l=h[this.status])==null?void 0:l.icon:void 0,o=f=>{this.slottedIcon=f.target.assignedNodes({flatten:!0}).length>0},n=this.action,r=this.contextual?((p=h[this.status])==null?void 0:p.actionFlavour)??"subtle":"subtle",a=this.shape==="sharp"?"sharp":this.contextual?"full":"rounded",d=n||this.close?"control":u;return c`<div
      part="surface"
      class="surface"
      data-end=${d}
      @pointerenter=${this.pause}
      @pointerleave=${this.resume}
      @focusin=${this.pause}
      @focusout=${this.resume}
    >
      ${t?c`<zds-icon class="lead" name=${t} size="medium"></zds-icon>`:c`<span class="lead" ?hidden=${!this.slottedIcon}><slot name="icon" @slotchange=${o}></slot></span>`}
      <span class="message"><slot></slot></span>
      ${n||this.close?c`<span class="controls">
            ${n?c`<zds-button class="action" flavour=${r} size="medium" shape=${a} @click=${this.onAction}
                  >${n}</zds-button
                >`:u}
            ${this.close?c`<zds-icon-button
                  class="close"
                  flavour="subtle"
                  size="medium"
                  shape=${a}
                  icon="close"
                  label=${this.closeLabel}
                  @click=${()=>this.hide("dismiss")}
                ></zds-icon-button>`:u}
          </span>`:u}
    </div>`}};e.styles=y;s([i({type:String,reflect:!0})],e.prototype,"variant",2);s([i({type:String,reflect:!0})],e.prototype,"shape",2);s([i({type:String,reflect:!0})],e.prototype,"status",2);s([i({type:String})],e.prototype,"flavour",2);s([i({type:Boolean,reflect:!0})],e.prototype,"open",2);s([i({type:Number})],e.prototype,"duration",2);s([i({type:String,attribute:"action-label"})],e.prototype,"actionLabel",2);s([i({attribute:"show-close",converter:{fromAttribute:t=>t===null?null:t!=="false",toAttribute:t=>t===null?null:String(t)}})],e.prototype,"showClose",2);s([i({type:String,attribute:"close-label"})],e.prototype,"closeLabel",2);s([i({type:Boolean,reflect:!0})],e.prototype,"inline",2);s([b()],e.prototype,"leaving",2);s([b()],e.prototype,"slottedIcon",2);e=s([g("zds-snackbar")],e);
