import{a as y,i as v,A as m,b as d}from"./lit-element-D_R2mqmO.js";import{n as l,t as w}from"./property-Dm4jgkQH.js";import{r as x}from"./state-Dil1y_mb.js";import"./icon-D1eK0fjK.js";import"./icon-button-DyM33cAH.js";const k=y`
  :host {
    /* It spans its container (the 412 / 983 Figma widths are the preview frame's). */
    display: block;
    inline-size: 100%;
    /* Its width comes from the container, never from the one-line desktop
       text, so it can shrink to the ellipsis inside a grid or flex track. */
    contain: inline-size;
    box-sizing: border-box;
    border-radius: var(--radius-none);
    background: var(--zds-system-banner-bg);
    color: var(--foreground-primary);
  }
  /* Hidden after the reverse has played; the host's own display would otherwise win. */
  :host([hidden]) { display: none; }
  [hidden] { display: none !important; }

  /* ---- shape: the banner stays square (radius/none) in both; only the
     controls inside take the shape attribute, which the element passes down. ---- */

  /* ---- status --------------------------------------------------------- */
  :host,
  :host([status="default"]) { --zds-system-banner-bg: var(--feedback-success-background-strong); }
  :host([status="negative"]) { --zds-system-banner-bg: var(--feedback-error-background-strong); }
  :host([status="warning"]) { --zds-system-banner-bg: var(--feedback-warning-background-strong); }
  :host([status="info"]) { --zds-system-banner-bg: var(--feedback-info-background-strong); }

  /* ---- message row: glyph, content, dismiss, held to the top ---------- */
  .row {
    display: flex;
    align-items: flex-start;
    gap: var(--space-sm);
    padding: var(--space-lg);
  }
  :host([layout="mobile"]) .row {
    gap: var(--space-2xs);
    padding: var(--space-sm);
  }

  /* The glyph takes currentColor, foreground/primary like the text. Desktop
     centres a medium glyph in a control/sm square; mobile uses the framed
     icon, control/target-min square. */
  .glyph {
    display: grid;
    flex: none;
    place-items: center;
    inline-size: var(--control-sm);
    block-size: var(--control-sm);
  }
  :host([layout="mobile"]) .glyph {
    inline-size: var(--control-target-min);
    block-size: var(--control-target-min);
  }

  .dismiss { flex: none; }

  /* ---- content -------------------------------------------------------- */
  .content {
    display: flex;
    flex: 1 1 auto;
    min-inline-size: 0;
    gap: var(--space-lg);
  }
  .text {
    display: flex;
    flex-direction: column;
    min-inline-size: 0;
  }
  .actions {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: var(--space-sm);
  }
  ::slotted(*) { flex: none; }

  .title {
    font-family: var(--label-medium-font-family), system-ui, sans-serif;
    font-size: var(--label-medium-font-size);
    font-weight: var(--label-medium-font-weight);
    line-height: var(--label-medium-line-height);
    letter-spacing: var(--label-medium-letter-spacing);
  }
  .description {
    font-family: var(--body-small-font-family), system-ui, sans-serif;
    font-size: var(--body-small-font-size);
    font-weight: var(--body-small-font-weight);
    line-height: var(--body-small-line-height);
    letter-spacing: var(--body-small-letter-spacing);
  }

  /* desktop, single line: title and actions on one row; the title ends in an
     ellipsis rather than wrapping. */
  :host(:not([layout="mobile"])) .content { align-items: center; }
  :host(:not([layout="mobile"])) .text {
    flex: 1 1 auto;
    padding-block: var(--space-sm);
  }
  :host(:not([layout="mobile"])) :is(.title, .description) {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  /* desktop, multiline: the actions drop beneath the text. The description is
     capped at one line as Figma draws it (spec warn: Reflow says it grows). */
  :host(:not([layout="mobile"])) .row[data-content="multiline"] .content {
    flex-direction: column;
    align-items: flex-start;
    padding-block: var(--space-2xs);
  }
  :host(:not([layout="mobile"])) .row[data-content="multiline"] .text {
    align-self: stretch;
    gap: var(--space-2xs);
    padding-block: var(--space-2xs);
  }

  /* mobile: a column of title, description and the action row beneath. The
     title wraps; the description is clamped at two lines. */
  :host([layout="mobile"]) .content {
    flex-direction: column;
    gap: var(--space-sm);
    padding-block: var(--space-sm);
  }
  :host([layout="mobile"]) .title {
    font-family: var(--label-large-font-family), system-ui, sans-serif;
    font-size: var(--label-large-font-size);
    font-weight: var(--label-large-font-weight);
    line-height: var(--label-large-line-height);
    letter-spacing: var(--label-large-letter-spacing);
  }
  :host([layout="mobile"]) .description {
    display: -webkit-box;
    overflow: hidden;
    padding-block: var(--space-sm);
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    line-clamp: 2;
  }
  :host([layout="mobile"]) .actions { padding-block: var(--space-2xs); }
`;var z=Object.defineProperty,S=Object.getOwnPropertyDescriptor,o=(e,t,i,n)=>{for(var r=n>1?void 0:n?S(t,i):t,h=e.length-1,c;h>=0;h--)(c=e[h])&&(r=(n?c(t,i,r):c(r))||r);return n&&r&&z(t,i,r),r};const $=new Set(["ZDS-BUTTON","ZDS-ICON-BUTTON"]),A={default:"check-circle",negative:"error",warning:"warning",info:"info"};function p(e,t,i){if(typeof e.animate!="function")return Promise.resolve(!0);e.getAnimations().forEach(a=>a.cancel()),t.getAnimations().forEach(a=>a.cancel());const n=i==="in",r=a=>a.finished.then(()=>!0,()=>!1);if(typeof matchMedia<"u"&&matchMedia("(prefers-reduced-motion: reduce)").matches){const a=[{opacity:0},{opacity:1}];return r(e.animate(n?a:a.reverse(),{duration:200,easing:"ease-out",fill:n?"none":"forwards"}))}const h=e.getBoundingClientRect().height,c=n?{duration:400,easing:"cubic-bezier(0.2, 0, 0, 1)"}:{duration:400,easing:"cubic-bezier(0.3, 0, 1, 1)",fill:"forwards"},g=[{height:"0px"},{height:`${h}px`}],u=[{transform:"translateY(-100%)"},{transform:"none"}];e.style.overflow="hidden";const b=e.animate(n?g:g.reverse(),c);return t.animate(n?u:u.reverse(),c),r(b).then(a=>(a&&n&&(e.style.overflow=""),a))}const f={fromAttribute:e=>e!=="false",toAttribute:e=>String(e)};let s=class extends v{constructor(){super(...arguments),this.layout="desktop",this.status="default",this.shape="sharp",this.heading="",this.description="",this.showLeadingIcon=!0,this.icon="verified",this.showClose=!0,this.closeLabel="Dismiss",this.open=!0,this.hasActions=!1}connectedCallback(){super.connectedCallback(),this.classList.add("mode-dark")}onSlotChange(e){this.hasActions=e.target.assignedElements().length>0,this.syncActions()}get row(){return this.renderRoot.querySelector(".row")}firstUpdated(){const e=this.row;this.open?e&&p(this,e,"in"):this.hidden=!0}updated(e){if(e.has("shape")&&this.syncActions(),e.has("open")&&e.get("open")!==void 0){const t=this.row;this.open?(this.hidden=!1,t&&p(this,t,"in")):t?p(this,t,"out").then(i=>{i&&(this.hidden=!0)}):this.hidden=!0}}syncActions(){const e=this.renderRoot.querySelector('slot[name="actions"]');for(const t of(e==null?void 0:e.assignedElements({flatten:!0}))??[]){if(!$.has(t.tagName))continue;const i=t;i.shape!==this.shape&&(i.shape=this.shape)}}dismiss(){const e=()=>{this.hidden=!0,this.dispatchEvent(new CustomEvent("close",{bubbles:!0,composed:!0}))},t=this.row;t?p(this,t,"out").then(i=>{i&&e()}):e()}render(){const e=this.layout==="mobile",t=this.showClose&&this.status!=="negative";return d`
      <div
        class="row"
        part="row"
        role=${this.status==="negative"?"alert":"status"}
        data-content=${this.description?"multiline":"single"}
      >
        ${this.showLeadingIcon?d`<span class="glyph"><zds-icon name=${e?this.icon:A[this.status]} size="medium" ?framed=${e}></zds-icon></span>`:m}
        <div class="content">
          <div class="text">
            <span class="title">${this.heading}</span>
            ${this.description?d`<span class="description">${this.description}</span>`:m}
          </div>
          <div class="actions" ?hidden=${!this.hasActions}><slot name="actions" @slotchange=${this.onSlotChange}></slot></div>
        </div>
        ${t?d`<zds-icon-button class="dismiss" flavour="subtle" shape=${this.shape} size=${e?"medium":"small"} icon="close" label=${this.closeLabel} @click=${this.dismiss}></zds-icon-button>`:m}
      </div>
    `}};s.styles=k;o([l({type:String,reflect:!0})],s.prototype,"layout",2);o([l({type:String,reflect:!0})],s.prototype,"status",2);o([l({type:String,reflect:!0})],s.prototype,"shape",2);o([l({type:String})],s.prototype,"heading",2);o([l({type:String})],s.prototype,"description",2);o([l({attribute:"show-leading-icon",converter:f})],s.prototype,"showLeadingIcon",2);o([l({type:String})],s.prototype,"icon",2);o([l({attribute:"show-close",converter:f})],s.prototype,"showClose",2);o([l({type:String,attribute:"close-label"})],s.prototype,"closeLabel",2);o([l({converter:f})],s.prototype,"open",2);o([x()],s.prototype,"hasActions",2);s=o([w("zds-system-banner")],s);
