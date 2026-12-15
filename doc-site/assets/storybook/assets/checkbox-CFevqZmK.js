import{a as h,i as b,b as d,A as k}from"./lit-element-D_R2mqmO.js";import{n as r,t as u}from"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";const f=h`
  :host {
    /* --- geometry: size axis (large default) --------------------------- */
    /* Same box sizes as the radio ring. The mark fills what is left inside
       the stroke. */
    --zds-checkbox-box: var(--control-xs);
    --zds-checkbox-radius: var(--radius-element-sm);
    --zds-checkbox-mark: calc(var(--zds-checkbox-box) - 2 * var(--stroke-thick));

    /* --- colour: checked x state --------------------------------------- */
    --zds-checkbox-stroke: var(--interactive-selection-border-default);
    --zds-checkbox-fill: transparent;
    /* foreground/on-strong (white in every mode), as Figma binds it. Spec
       warn: on checked hover in dark mode the fill turns light and the mark
       measures 1.51:1; fixing it belongs in the tokens, not here. */
    --zds-checkbox-mark-color: var(--foreground-on-strong);
    --zds-checkbox-mark-display: none;

    display: inline-flex;
    align-items: center;
    gap: var(--space-none);
    cursor: pointer;
    outline: none;
  }

  :host([hidden]) {
    display: none;
  }

  /* The 40 by 40 touch target the box sits centred in. */
  .target {
    display: inline-flex;
    flex: none;
    align-items: center;
    justify-content: center;
    inline-size: var(--control-target-min);
    block-size: var(--control-target-min);
  }

  /* 1. Box. */
  .box {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    inline-size: var(--zds-checkbox-box);
    block-size: var(--zds-checkbox-box);
    border: var(--stroke-thick) solid var(--zds-checkbox-stroke);
    border-radius: var(--zds-checkbox-radius);
    background: var(--zds-checkbox-fill);
    color: var(--zds-checkbox-mark-color);
  }

  /* 2. Mark — a glyph, so it takes currentColor. The outer scope's
     --zds-icon-box wins over the icon's own :host default. */
  .mark {
    display: var(--zds-checkbox-mark-display);
    --zds-icon-box: var(--zds-checkbox-mark);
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
    --zds-checkbox-box: var(--control-icon-sm);
    --zds-checkbox-radius: var(--radius-xs);
  }

  /* ---- checked / indeterminate: a filled box with a mark ------------- */
  :host([checked]),
  :host([indeterminate]) {
    --zds-checkbox-stroke: var(--interactive-selection-border-pressed);
    --zds-checkbox-fill: var(--interactive-selection-background-pressed);
    --zds-checkbox-mark-display: inline-flex;
  }

  /* ---- state: hover (pointer over the control, label included) ------ */
  :host(:hover:not([disabled])) {
    --zds-checkbox-stroke: var(--interactive-selection-border-hover);
  }
  :host(:hover:not([disabled])[checked]),
  :host(:hover:not([disabled])[indeterminate]) {
    --zds-checkbox-fill: var(--interactive-selection-background-hover);
  }

  /* ---- state: focus ------------------------------------------------- */
  /* One border/focus ring at stroke/thick directly outside the box (offset 0). */
  :host(:focus-visible) .box {
    outline: var(--stroke-thick) solid var(--border-focus);
    outline-offset: 0;
  }

  /* ---- state: disabled ---------------------------------------------- */
  /* The mark stays visible, so a disabled checkbox still reports its value. */
  :host([disabled]) {
    --zds-checkbox-stroke: var(--interactive-selection-border-disabled);
    --zds-checkbox-mark-color: var(--foreground-disabled);
    cursor: not-allowed;
  }
  :host([disabled][checked]),
  :host([disabled][indeterminate]) {
    --zds-checkbox-fill: var(--interactive-selection-background-disabled);
  }
  :host([disabled]) .label {
    color: var(--foreground-disabled);
  }

  /* No transitions: the spec defines no motion. */
`;var v=Object.defineProperty,m=Object.getOwnPropertyDescriptor,s=(e,o,n,a)=>{for(var i=a>1?void 0:a?m(o,n):o,l=e.length-1,c;l>=0;l--)(c=e[l])&&(i=(a?c(o,n,i):c(i))||i);return a&&i&&v(o,n,i),i};let t=class extends b{constructor(){super(),this.checked=!1,this.indeterminate=!1,this.disabled=!1,this.required=!1,this.size="large",this.name=null,this.value="on",this.defaultChecked=!1,this.internals=this.attachInternals(),this.internals.role="checkbox",this.addEventListener("click",()=>this.toggle()),this.addEventListener("keydown",e=>{e.key===" "&&e.preventDefault()}),this.addEventListener("keyup",e=>{e.key===" "&&this.toggle()})}connectedCallback(){super.connectedCallback(),this.defaultChecked=this.checked}updated(e){(e.has("checked")||e.has("indeterminate"))&&(this.internals.ariaChecked=this.indeterminate?"mixed":String(this.checked)),e.has("disabled")&&(this.internals.ariaDisabled=this.disabled?"true":null,this.tabIndex=this.disabled?-1:0),e.has("required")&&(this.internals.ariaRequired=this.required?"true":null),this.internals.setFormValue(this.checked?this.value:null),this.internals.setValidity(this.required&&!this.checked?{valueMissing:!0}:{},this.required&&!this.checked?"Check this box to continue.":"")}toggle(){this.disabled||(this.checked=!this.checked,this.indeterminate=!1,this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0})),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0})))}formResetCallback(){this.checked=this.defaultChecked,this.indeterminate=!1}formDisabledCallback(e){this.disabled=e}render(){const e=this.indeterminate?"remove":this.checked?"check-mark":null,o=e?d`<zds-icon class="mark" name=${e} .iconStyle=${"rounded"}></zds-icon>`:k;return d`<span class="target"><span part="box" class="box">${o}</span></span><span class="label"><slot></slot></span>`}};t.styles=f;t.formAssociated=!0;s([r({type:Boolean,reflect:!0})],t.prototype,"checked",2);s([r({type:Boolean,reflect:!0})],t.prototype,"indeterminate",2);s([r({type:Boolean,reflect:!0})],t.prototype,"disabled",2);s([r({type:Boolean,reflect:!0})],t.prototype,"required",2);s([r({type:String,reflect:!0})],t.prototype,"size",2);s([r({type:String})],t.prototype,"name",2);s([r({type:String})],t.prototype,"value",2);t=s([u("zds-checkbox")],t);
