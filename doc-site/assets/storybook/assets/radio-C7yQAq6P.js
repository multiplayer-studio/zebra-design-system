import{a as h,i as u,b as p}from"./lit-element-D_R2mqmO.js";import{n,t as b}from"./property-Dm4jgkQH.js";const v=h`
  :host {
    /* --- geometry: size axis (large default) --------------------------- */
    /* Figma leaves the ring and dot unbound (spec warn "no size tokens").
       The ring binds the tokens it matches exactly (control/xs,
       control/icon-sm); the dot is what is left inside the ring's padding
       and stroke, which is exactly the drawn 12 / 8 with no new token. */
    --zds-radio-ring: var(--control-xs);
    --zds-radio-pad: var(--space-2xs);
    --zds-radio-dot: calc(var(--zds-radio-ring) - 2 * (var(--zds-radio-pad) + var(--stroke-thick)));

    /* --- colour: checked x state --------------------------------------- */
    --zds-radio-stroke: var(--interactive-selection-border-default);
    --zds-radio-fill: var(--interactive-selection-background-pressed);
    --zds-radio-dot-display: none;

    display: inline-flex;
    align-items: center;
    gap: var(--space-none);
    cursor: pointer;
    outline: none;
  }

  :host([hidden]) {
    display: none;
  }

  /* The 40 by 40 touch target the ring sits centred in. */
  .target {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    inline-size: var(--control-target-min);
    block-size: var(--control-target-min);
  }

  /* 1. Ring. Transparent: Figma paints a ghost token at opacity 0 (spec warn
     "the ring's fill is a ghost token at 0% opacity"). */
  .ring {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    inline-size: var(--zds-radio-ring);
    block-size: var(--zds-radio-ring);
    border: var(--stroke-thick) solid var(--zds-radio-stroke);
    border-radius: var(--radius-pill);
    background: transparent;
  }

  /* 2. Inner fill. */
  .dot {
    display: var(--zds-radio-dot-display);
    inline-size: var(--zds-radio-dot);
    block-size: var(--zds-radio-dot);
    border-radius: var(--radius-pill);
    background: var(--zds-radio-fill);
  }

  /* 3. Label. */
  .label {
    color: var(--foreground-primary);
    font-family: var(--label-medium-font-family), system-ui, sans-serif;
    font-size: var(--label-medium-font-size);
    font-weight: var(--label-medium-font-weight);
    line-height: var(--label-medium-line-height);
    letter-spacing: var(--label-medium-letter-spacing);
  }

  /* ---- size --------------------------------------------------------- */
  :host([size="small"]) {
    --zds-radio-ring: var(--control-icon-sm);
    --zds-radio-pad: var(--space-3xs);
  }

  /* ---- checked ------------------------------------------------------ */
  :host([checked]) {
    --zds-radio-stroke: var(--interactive-selection-border-pressed);
    --zds-radio-fill: var(--interactive-selection-background-pressed);
    --zds-radio-dot-display: block;
  }

  /* ---- state: hover (pointer over the control, label included) ------ */
  :host(:hover:not([disabled])) {
    --zds-radio-stroke: var(--interactive-selection-border-hover);
    --zds-radio-fill: var(--interactive-selection-background-hover);
  }

  /* ---- state: focus ------------------------------------------------- */
  /* One border/focus outline at stroke/thick, directly around the ring
     (offset 0), checked and unchecked alike (spec warn "the focus ring is
     built two ways"); the ring keeps its own colour. */
  :host(:focus-visible) .ring {
    outline: var(--stroke-thick) solid var(--border-focus);
    outline-offset: 0;
  }

  /* ---- state: disabled ---------------------------------------------- */
  /* Unchecked hides the dot; checked keeps it in the disabled tone. */
  :host([disabled]) {
    --zds-radio-stroke: var(--interactive-selection-border-disabled);
    --zds-radio-fill: var(--interactive-selection-background-disabled);
    cursor: not-allowed;
  }
  :host([disabled]) .label {
    color: var(--foreground-disabled);
  }

  /* No transitions: the spec defines no motion. */
`;var g=Object.defineProperty,k=Object.getOwnPropertyDescriptor,i=(e,s,t,l)=>{for(var r=l>1?void 0:l?k(s,t):s,c=e.length-1,d;c>=0;c--)(d=e[c])&&(r=(l?d(s,t,r):d(r))||r);return l&&r&&g(s,t,r),r};let a=class extends u{constructor(){super(),this.value="",this.checked=!1,this.disabled=!1,this.size="large",this.internals=this.attachInternals(),this.internals.role="radio",this.addEventListener("click",()=>this.choose()),this.addEventListener("keydown",e=>{e.key===" "&&(e.preventDefault(),this.choose())})}connectedCallback(){super.connectedCallback(),!this.closest("zds-radio-group")&&!this.hasAttribute("tabindex")&&(this.tabIndex=this.disabled?-1:0)}updated(e){e.has("checked")&&(this.internals.ariaChecked=String(this.checked)),e.has("disabled")&&(this.internals.ariaDisabled=this.disabled?"true":null)}choose(){this.disabled||this.checked||(this.checked=!0,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}render(){return p`<span class="target"><span part="ring" class="ring"><span class="dot"></span></span></span><span class="label"><slot></slot></span>`}};a.styles=v;i([n({type:String})],a.prototype,"value",2);i([n({type:Boolean,reflect:!0})],a.prototype,"checked",2);i([n({type:Boolean,reflect:!0})],a.prototype,"disabled",2);i([n({type:String,reflect:!0})],a.prototype,"size",2);a=i([b("zds-radio")],a);let o=class extends u{constructor(){super(),this.value="",this.name=null,this.disabled=!1,this.label=null,this.defaultValue="",this.internals=this.attachInternals(),this.internals.role="radiogroup",this.addEventListener("change",e=>{const s=e.target;s===this||!(s instanceof a)||(e.stopPropagation(),this.value=s.value,this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}),this.addEventListener("keydown",e=>this.onKeyDown(e))}connectedCallback(){var e;super.connectedCallback(),this.defaultValue=this.value||((e=this.radios.find(s=>s.checked))==null?void 0:e.value)||"",this.value||(this.value=this.defaultValue)}get radios(){return[...this.querySelectorAll("zds-radio")]}sync(){const e=this.radios;for(const t of e)t.checked=t.value===this.value&&this.value!=="",this.disabled&&(t.disabled=!0);const s=e.find(t=>t.checked&&!t.disabled)??e.find(t=>!t.disabled);for(const t of e)t.tabIndex=t===s?0:-1;this.internals.setFormValue(this.value||null)}updated(e){e.has("label")&&(this.internals.ariaLabel=this.label),e.has("disabled")&&(this.internals.ariaDisabled=this.disabled?"true":null),this.sync()}onKeyDown(e){const s={ArrowDown:1,ArrowRight:1,ArrowUp:-1,ArrowLeft:-1};if(!(e.key in s))return;const t=this.radios.filter(f=>!f.disabled);if(!t.length)return;e.preventDefault();const l=getComputedStyle(this).direction==="rtl"&&(e.key==="ArrowLeft"||e.key==="ArrowRight"),r=s[e.key]*(l?-1:1),c=t.indexOf(e.target),d=t[(c+r+t.length)%t.length];d.focus(),d.choose()}formResetCallback(){this.value=this.defaultValue}formDisabledCallback(e){this.disabled=e}render(){return p`<slot @slotchange=${()=>this.sync()}></slot>`}};o.formAssociated=!0;o.styles=h`
    :host { display: flex; flex-direction: column; align-items: flex-start; }
    :host([hidden]) { display: none; }
  `;i([n({type:String})],o.prototype,"value",2);i([n({type:String})],o.prototype,"name",2);i([n({type:Boolean,reflect:!0})],o.prototype,"disabled",2);i([n({type:String})],o.prototype,"label",2);o=i([b("zds-radio-group")],o);
