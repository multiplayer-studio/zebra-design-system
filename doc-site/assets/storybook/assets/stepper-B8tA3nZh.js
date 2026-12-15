var P=t=>{throw TypeError(t)};var A=(t,e,s)=>e.has(t)||P("Cannot "+s);var C=(t,e,s)=>(A(t,e,"read from private field"),s?s.call(t):e.get(t)),T=(t,e,s)=>e.has(t)?P("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,s),O=(t,e,s,a)=>(A(t,e,"write to private field"),a?a.call(t,s):e.set(t,s),s);import{a as c,A as h,b as l,i as k}from"./lit-element-D_R2mqmO.js";import{n as r,t as g}from"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";const L=c`
  :host {
    /* ---- status: one set of roles, read by every kind ------------------- */
    --zds-step-indicator-bg: var(--interactive-neutral-background-default);
    --zds-step-indicator-border: var(--border-default);
    --zds-step-indicator-fg: var(--foreground-primary);
    --zds-step-label: var(--foreground-tertiary);
    --zds-step-subtitle: var(--foreground-tertiary);
    --zds-step-line: var(--border-default);
    --zds-step-card-bg: var(--surface-card);
    --zds-step-card-border: var(--border-default);
    /* Partial draws dashed. No token exists for a dash pattern (spec issue). */
    --zds-step-dash: solid;
    box-sizing: border-box;
    min-inline-size: 0;
  }
  :host([hidden]) { display: none; }
  /* The glyph has no colour in Figma; it draws white on the solid fill, which is the on-primary foreground. */
  :host([status="complete"]) {
    --zds-step-indicator-bg: var(--feedback-success-background-strong);
    --zds-step-indicator-border: var(--feedback-success-background-strong);
    --zds-step-indicator-fg: var(--interactive-primary-foreground-default);
    --zds-step-line: var(--border-success);
    --zds-step-card-bg: var(--feedback-success-background-subtle);
    --zds-step-card-border: var(--border-success);
  }
  :host([status="active"]) {
    --zds-step-indicator-bg: var(--interactive-primary-background-default);
    --zds-step-indicator-border: var(--interactive-primary-background-default);
    --zds-step-indicator-fg: var(--interactive-primary-foreground-default);
    --zds-step-label: var(--foreground-primary);
    --zds-step-card-bg: var(--surface-brand);
    --zds-step-card-border: var(--interactive-primary-border-default);
  }
  :host([status="partial"]) {
    --zds-step-indicator-bg: var(--feedback-success-background-subtle);
    --zds-step-indicator-border: var(--border-success);
    --zds-step-line: var(--border-success);
    --zds-step-dash: dashed;
  }
  :host([status="error"]) {
    --zds-step-indicator-bg: var(--feedback-error-background-strong);
    --zds-step-indicator-border: var(--feedback-error-background-strong);
    --zds-step-indicator-fg: var(--interactive-primary-foreground-default);
    --zds-step-label: var(--foreground-error);
    --zds-step-card-border: var(--border-error);
  }
  :host([status="disabled"]) {
    --zds-step-indicator-bg: var(--border-subtle);
    --zds-step-indicator-border: var(--border-subtle);
    --zds-step-indicator-fg: var(--foreground-disabled);
    --zds-step-label: var(--foreground-disabled);
    --zds-step-subtitle: var(--foreground-disabled);
    --zds-step-card-border: var(--border-subtle);
  }

  /* ---- indicator --------------------------------------------------------- */
  .indicator {
    display: grid;
    flex: none;
    place-items: center;
    box-sizing: border-box;
    inline-size: var(--control-icon-lg);
    block-size: var(--control-icon-lg);
    border: var(--stroke-thick) var(--zds-step-dash) var(--zds-step-indicator-border);
    border-radius: var(--radius-pill);
    background: var(--zds-step-indicator-bg);
    color: var(--zds-step-indicator-fg);
    font: var(--text-label-small);
    letter-spacing: var(--label-small-letter-spacing);
  }

  /* ---- text: label, subtitle, and the status in words -------------------- */
  .text {
    display: flex;
    flex-direction: column;
    min-inline-size: 0;
    padding: var(--space-3xs) 0 0;
    text-align: start;
  }
  .label {
    color: var(--zds-step-label);
    font: var(--text-label-large);
    letter-spacing: var(--label-large-letter-spacing);
  }
  .subtitle {
    color: var(--zds-step-subtitle);
    font: var(--text-body-small);
    letter-spacing: var(--body-small-letter-spacing);
  }
  .sr {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  /* With selectable the text is a button. No hover is designed; focus gets the ring. */
  button.text {
    margin: 0;
    border: 0;
    border-radius: var(--radius-xs);
    background: none;
    font: inherit;
    cursor: pointer;
  }
  button.text:focus-visible {
    outline: var(--stroke-thick) solid var(--border-focus);
    outline-offset: var(--space-3xs);
  }

  .line { display: block; box-sizing: border-box; }
`,D=c`
  :host {
    display: flex;
    flex: 1 1 0;
    padding-block: var(--space-2xs);
  }
  /* A step with no line, the last by default, takes only its head. */
  :host(:not([has-line])) { flex: none; }
  .head {
    display: flex;
    flex: none;
    flex-direction: column;
    align-items: center;
    gap: var(--space-sm);
    inline-size: var(--control-icon-lg);
  }
  /* The text is centred on a head as wide as the indicator, and overflows it on both sides by design. */
  .text {
    align-items: center;
    text-align: center;
    white-space: nowrap;
  }
  .track {
    display: flex;
    flex: 1 1 0;
    align-items: center;
    min-inline-size: 0;
    block-size: var(--control-icon-lg);
  }
  .line {
    inline-size: 100%;
    border-block-start: var(--stroke-thick) var(--zds-step-dash) var(--zds-step-line);
  }
`,F=c`
  :host {
    display: flex;
    gap: var(--space-xl);
  }
  .rail {
    display: flex;
    flex: none;
    flex-direction: column;
    align-items: center;
  }
  /* The line carries the height of the step. Its shortest length is space/xl:
     Figma draws it at a raw 22px with no token (spec issue). */
  .line {
    flex: 1 0 auto;
    min-block-size: var(--space-xl);
    border-inline-start: var(--stroke-thick) var(--zds-step-dash) var(--zds-step-line);
  }
  .text { flex: 1 1 0; }
`,H=c`
  /* Cards take a stronger label than the rail steps; active, error and disabled override it in base. */
  :host(:is([status="default"], [status="complete"], [status="partial"])) { --zds-step-label: var(--foreground-secondary); }
  :host {
    display: flex;
    gap: var(--space-md);
    padding: var(--space-sm) var(--space-md);
    border: var(--stroke-thin) solid var(--zds-step-card-border);
    border-radius: var(--radius-none);
    background: var(--zds-step-card-bg);
  }
  :host([shape="rounded"]) { border-radius: var(--radius-sm); }
  .text { flex: 1 1 0; }
`,M=c`
  :host {
    --zds-step-segment-start: var(--border-subtle);
    --zds-step-segment-end: var(--border-subtle);
    display: block;
    flex: 1 1 0;
    min-inline-size: 0;
    block-size: var(--space-2xs);
    border-radius: var(--radius-pill);
    background: linear-gradient(to right, var(--zds-step-segment-start) 50%, var(--zds-step-segment-end) 50%);
  }
  :host([hidden]) { display: none; }
  :host(:dir(rtl)) { background: linear-gradient(to left, var(--zds-step-segment-start) 50%, var(--zds-step-segment-end) 50%); }
  :host(:is([status="complete"], [status="active"])) {
    --zds-step-segment-start: var(--interactive-primary-background-default);
    --zds-step-segment-end: var(--interactive-primary-background-default);
  }
  :host([status="partial"]) { --zds-step-segment-start: var(--interactive-primary-background-default); }
  :host([status="error"]) {
    --zds-step-segment-start: var(--foreground-error);
    --zds-step-segment-end: var(--foreground-error);
  }
`;var V=Object.defineProperty,G=Object.getOwnPropertyDescriptor,i=(t,e,s,a)=>{for(var o=a>1?void 0:a?G(e,s):e,u=t.length-1,b;u>=0;u--)(b=t[u])&&(o=(a?b(e,s,o):b(o))||o);return a&&o&&V(e,s,o),o};const I={default:"not started",complete:"complete",active:"current step",partial:"in progress",error:"failed",disabled:"unavailable"},Z={fromAttribute:t=>t===null?void 0:t!=="false"};var f;class p extends k{constructor(){super(...arguments);T(this,f);this.status="default",this.label="",this.subtitle=null,this.showSubtitle=void 0,this.stepNumber=null,this.selectable=!1,this.position=0,this.parentShowSubtitle=!0,O(this,f,()=>{this.dispatchEvent(new CustomEvent("zds-step-select",{bubbles:!0,composed:!0,detail:{position:this.position}}))})}connectedCallback(){super.connectedCallback(),this.setAttribute("role","listitem")}updated(s){s.has("status")&&(this.status==="active"?this.setAttribute("aria-current","step"):this.removeAttribute("aria-current"))}indicator(){const s=this.status==="complete"?"check-mark":this.status==="error"?"priority":null;return l`<span class="indicator" part="indicator" aria-hidden="true">
      ${s?l`<zds-icon name=${s} size="small"></zds-icon>`:this.stepNumber??(this.position||h)}
    </span>`}text(){const s=this.parentShowSubtitle&&(this.showSubtitle??this.subtitle!=null)&&this.subtitle!=null,a=l`<span class="label" part="label">${this.label}</span>${s?l`<span class="subtitle" part="subtitle">${this.subtitle}</span>`:h}<span class="sr">, ${I[this.status]}</span>`;return this.selectable&&this.status!=="disabled"?l`<button type="button" class="text" @click=${C(this,f)}>${a}</button>`:l`<span class="text">${a}</span>`}}f=new WeakMap;i([r({type:String,reflect:!0})],p.prototype,"status",2);i([r({type:String})],p.prototype,"label",2);i([r({type:String})],p.prototype,"subtitle",2);i([r({attribute:"show-subtitle",converter:Z})],p.prototype,"showSubtitle",2);i([r({type:String,attribute:"step-number"})],p.prototype,"stepNumber",2);i([r({type:Boolean,reflect:!0})],p.prototype,"selectable",2);i([r({attribute:!1})],p.prototype,"position",2);i([r({attribute:!1})],p.prototype,"parentShowSubtitle",2);class w extends p{constructor(){super(...arguments),this.showLine=void 0,this.last=!1}get hasLine(){return this.showLine??!this.last}updated(e){super.updated(e),this.toggleAttribute("has-line",this.hasLine)}}i([r({attribute:"show-line",converter:Z})],w.prototype,"showLine",2);i([r({type:Boolean,reflect:!0})],w.prototype,"last",2);let $=class extends w{render(){return l`<span class="head">${this.indicator()}${this.text()}</span>${this.hasLine?l`<span class="track" aria-hidden="true"><span class="line"></span></span>`:h}`}};$.styles=[L,D];$=i([g("zds-step-horizontal")],$);let _=class extends w{render(){return l`<span class="rail">${this.indicator()}${this.hasLine?l`<span class="line" aria-hidden="true"></span>`:h}</span>${this.text()}`}};_.styles=[L,F];_=i([g("zds-step-vertical")],_);let z=class extends p{constructor(){super(...arguments),this.shape="sharp"}render(){return l`${this.indicator()}${this.text()}`}};z.styles=[L,H];i([r({type:String,reflect:!0})],z.prototype,"shape",2);z=i([g("zds-step-card")],z);let x=class extends k{constructor(){super(...arguments),this.status="default"}render(){return h}};x.styles=M;i([r({type:String,reflect:!0})],x.prototype,"status",2);x=i([g("zds-step-segment")],x);const E=c`
  :host { display: block; color: var(--foreground-primary); }
  :host([hidden]) { display: none; }
  nav { display: flex; box-sizing: border-box; }
  p { margin: 0; }
  .steps { display: flex; flex: 1 1 auto; min-inline-size: 0; }
`,U=[E,c`
  /* ---- size: default --------------------------------------------------- */
  /* Steps share the width. The last one, with no line, takes only its head. */
  :host(:not([size="compact"])) nav { padding-inline: var(--space-md); }
  .steps { align-items: flex-start; }

  /* ---- size: compact --------------------------------------------------- */
  :host([size="compact"]) nav {
    flex-direction: column;
    gap: var(--space-md);
  }
  .summary,
  .heading {
    display: flex;
    flex-direction: column;
    gap: var(--space-2xs);
    min-inline-size: 0;
  }
  .step-info {
    display: flex;
    gap: var(--space-2xs);
    color: var(--foreground-tertiary);
    font: var(--text-label-medium);
    letter-spacing: var(--label-medium-letter-spacing);
    white-space: nowrap;
  }
  .title {
    color: var(--foreground-primary);
    font: var(--text-title-medium);
    letter-spacing: var(--title-medium-letter-spacing);
  }
  .subtitle {
    color: var(--foreground-secondary);
    font: var(--text-body-small);
    letter-spacing: var(--body-small-letter-spacing);
  }
  .segments {
    display: flex;
    gap: var(--space-xs);
  }
`],X=[E,c`
  /* ---- a rail, or a column of cards ------------------------------------ */
  .steps { flex-direction: column; }
  :host([card]) .steps { gap: var(--space-sm); }
`];var j=Object.defineProperty,q=Object.getOwnPropertyDescriptor,N=t=>{throw TypeError(t)},n=(t,e,s,a)=>{for(var o=a>1?void 0:a?q(e,s):e,u=t.length-1,b;u>=0;u--)(b=t[u])&&(o=(a?b(e,s,o):b(o))||o);return a&&o&&j(e,s,o),o},J=(t,e,s)=>e.has(t)||N("Cannot "+s),S=(t,e,s)=>(J(t,e,"read from private field"),s?s.call(t):e.get(t)),B=(t,e,s)=>e.has(t)?N("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,s),m,y;const K=t=>/^zds-step-(horizontal|vertical|card)$/.test(t.localName);function W(t){const e=[...t.children].filter(K);return e.forEach((s,a)=>{s.position=a+1,"last"in s&&(s.last=a===e.length-1)}),e}let d=class extends k{constructor(){super(...arguments),this.size="default",this.accessibleLabel="Progress",this.currentStep="",this.totalSteps="",this.label="",this.subtitle=null,this.showSubtitle=!0,B(this,m,()=>{for(const t of W(this))t.parentShowSubtitle=this.showSubtitle})}updated(t){t.has("showSubtitle")&&S(this,m).call(this)}render(){return this.size==="compact"?l`<nav aria-label=${this.accessibleLabel}>
        <div class="summary">
          <p class="step-info"><span>STEP</span> <span>${this.currentStep}</span> <span>OF</span> <span>${this.totalSteps}</span></p>
          <div class="heading">
            <p class="title">${this.label}</p>
            ${this.showSubtitle&&this.subtitle!=null?l`<p class="subtitle">${this.subtitle}</p>`:h}
          </div>
        </div>
        <div class="segments" aria-hidden="true"><slot></slot></div>
      </nav>`:l`<nav aria-label=${this.accessibleLabel}><div class="steps" role="list"><slot @slotchange=${S(this,m)}></slot></div></nav>`}};m=new WeakMap;d.styles=U;n([r({type:String,reflect:!0})],d.prototype,"size",2);n([r({type:String,attribute:"accessible-label"})],d.prototype,"accessibleLabel",2);n([r({type:String,attribute:"current-step"})],d.prototype,"currentStep",2);n([r({type:String,attribute:"total-steps"})],d.prototype,"totalSteps",2);n([r({type:String})],d.prototype,"label",2);n([r({type:String})],d.prototype,"subtitle",2);n([r({attribute:"show-subtitle",converter:{fromAttribute:t=>t!=="false"}})],d.prototype,"showSubtitle",2);d=n([g("zds-horizontal-stepper")],d);let v=class extends k{constructor(){super(...arguments),this.card=!1,this.rounded=!1,this.accessibleLabel="Progress",B(this,y,()=>{for(const t of W(this))t.localName==="zds-step-card"&&t.setAttribute("shape",this.rounded?"rounded":"sharp")})}updated(t){t.has("rounded")&&S(this,y).call(this)}render(){return l`<nav aria-label=${this.accessibleLabel}><div class="steps" role="list"><slot @slotchange=${S(this,y)}></slot></div></nav>`}};y=new WeakMap;v.styles=X;n([r({type:Boolean,reflect:!0})],v.prototype,"card",2);n([r({type:Boolean,reflect:!0})],v.prototype,"rounded",2);n([r({type:String,attribute:"accessible-label"})],v.prototype,"accessibleLabel",2);v=n([g("zds-vertical-stepper")],v);
