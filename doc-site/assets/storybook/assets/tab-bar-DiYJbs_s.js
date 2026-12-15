import{a as C,i as $,A as z,b as h}from"./lit-element-D_R2mqmO.js";import{n as l,t as S}from"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";import"./notification-indicator-CqpNgrCm.js";const E=C`
  :host {
    /* --- geometry ----------------------------------------------------- */
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: var(--space-sm);
    padding: var(--space-md) var(--space-gutter);
    min-height: var(--control-lg);
    border-radius: var(--radius-none);
    /* The underline is always there, transparent until selected, so
       selecting shifts nothing (spec). */
    border-bottom: var(--stroke-thick) solid var(--zds-tab-item-underline);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
    outline: none;

    /* --- colour: state axis ------------------------------------------- */
    background: var(--zds-tab-item-bg);
    color: var(--zds-tab-item-fg);
    --zds-tab-item-bg: var(--interactive-ghost-background-default);
    --zds-tab-item-fg: var(--foreground-secondary);
    --zds-tab-item-underline: var(--border-transparent);
  }

  :host([hidden]) {
    display: none;
  }

  .icon,
  .badge {
    flex: none;
  }

  /* ---- label ------------------------------------------------------------ */
  .label {
    font-family: var(--label-medium-font-family), system-ui, sans-serif;
    font-size: var(--label-medium-font-size);
    font-weight: var(--label-medium-font-weight);
    line-height: var(--label-medium-line-height);
    letter-spacing: var(--label-medium-letter-spacing);
    white-space: nowrap;
  }

  .sr {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
    border: 0;
  }

  /* ---- selected --------------------------------------------------------- */
  :host([selected]) {
    /* Figma's selected fill is the ghost focused token at opacity 0 (spec
       note), so the surface stays at rest; only the underline and label move. */
    --zds-tab-item-underline: var(--interactive-primary-border-default);
    --zds-tab-item-fg: var(--interactive-neutral-foreground-default);
  }

  /* ---- disabled --------------------------------------------------------- */
  :host([disabled]) {
    /* The surface does not move; the label carries it alone (spec). */
    --zds-tab-item-fg: var(--interactive-neutral-foreground-disabled);
    cursor: default;
  }

  /* ---- interaction states ----------------------------------------------- */
  :host(:hover:not([disabled])) {
    --zds-tab-item-bg: var(--interactive-ghost-background-hover);
  }
  /* Pressed and focus are not drawn in Figma (spec issue: no focus state);
     taken from the same ghost family, like Navigation Item. */
  :host(:active:not([disabled])) {
    --zds-tab-item-bg: var(--interactive-ghost-background-pressed);
  }
  :host(:focus-visible) {
    /* Inset, so a neighbouring tab never paints over the ring. */
    outline: var(--stroke-thick) solid var(--border-focus);
    outline-offset: calc(-1 * var(--stroke-thick));
  }
`;var O=Object.defineProperty,I=Object.getOwnPropertyDescriptor,d=(e,t,s,a)=>{for(var i=a>1?void 0:a?I(t,s):t,o=e.length-1,r;o>=0;o--)(r=e[o])&&(i=(a?r(t,s,i):r(i))||i);return a&&i&&O(t,s,i),i};function L(e){if(e===!0)return{size:"small"};if(e===!1||e===null||e===void 0||e===""||e===0)return null;const t=typeof e=="number"&&e>99?"99+":String(e);return{size:t.length>1?"large":"medium",value:t}}let n=class extends ${constructor(){super(...arguments),this.value="",this.label="Tab Item",this.icon=null,this.selected=!1,this.disabled=!1,this.badge=null,this.badgeLabel=null}connectedCallback(){super.connectedCallback(),this.setAttribute("role","tab"),this.hasAttribute("tabindex")||(this.tabIndex=-1)}updated(e){e.has("selected")&&this.setAttribute("aria-selected",String(this.selected)),e.has("disabled")&&this.toggleAttribute("aria-disabled",this.disabled)}render(){const e=L(this.badge),t=e?this.badgeLabel??e.value:void 0;return h`
      ${this.icon?h`<!-- Icon pinned to Size=medium, Framed off (spec); colour is currentColor. -->
            <zds-icon class="icon" name=${this.icon} size="medium"></zds-icon>`:z}
      <span part="label" class="label">${this.label}</span>
      ${e?h`<zds-notification-indicator class="badge" aria-hidden="true" size=${e.size} .value=${e.value??""}></zds-notification-indicator>`:z}
      ${t?h`<span class="sr">, ${t}</span>`:z}
    `}};n.styles=E;d([l({type:String})],n.prototype,"value",2);d([l({type:String})],n.prototype,"label",2);d([l({type:String})],n.prototype,"icon",2);d([l({type:Boolean,reflect:!0})],n.prototype,"selected",2);d([l({type:Boolean,reflect:!0})],n.prototype,"disabled",2);d([l({converter:{fromAttribute:e=>e===null?null:e===""?!0:e}})],n.prototype,"badge",2);d([l({type:String,attribute:"badge-label"})],n.prototype,"badgeLabel",2);n=d([S("zds-tab-item")],n);const T=C`
  :host {
    /* No padding, gap or radius of its own (spec). */
    display: flex;
    align-items: center;
    background: var(--surface-section);
  }

  :host([hidden]) {
    display: none;
  }

  /* ---- flavour ---------------------------------------------------------- */
  /* full width: the tabs divide the row evenly. */
  :host([flavour="full-width"]) ::slotted(zds-tab-item) {
    flex: 1 1 0;
  }

  /* condensed: the bar and every tab hug their content. */
  :host([flavour="condensed"]) {
    display: inline-flex;
  }
`;var D=Object.defineProperty,W=Object.getOwnPropertyDescriptor,A=e=>{throw TypeError(e)},y=(e,t,s,a)=>{for(var i=a>1?void 0:a?W(t,s):t,o=e.length-1,r;o>=0;o--)(r=e[o])&&(i=(a?r(t,s,i):r(i))||i);return a&&i&&D(t,s,i),i},P=(e,t,s)=>t.has(e)||A("Cannot "+s),c=(e,t,s)=>(P(e,t,"read from private field"),s?s.call(e):t.get(e)),p=(e,t,s)=>t.has(e)?A("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,s),k=(e,t,s)=>(P(e,t,"access private method"),s),f,b,v,g,m;const x={ArrowRight:1,ArrowLeft:-1};let u=class extends ${constructor(){super(...arguments),p(this,b),this.flavour="full-width",this.value="",this.label=null,p(this,f,()=>{const e=this.tabs,t=e.filter(a=>!a.disabled),s=t.find(a=>a.value===this.value)??t[0];s&&s.value!==this.value&&(this.value=s.value);for(const a of e)a.selected=a===s,a.tabIndex=a===s?0:-1}),p(this,g,e=>{const t=this.tabs.find(s=>e.composedPath().includes(s));t&&k(this,b,v).call(this,t)}),p(this,m,e=>{const t=this.tabs,s=t.findIndex(i=>e.composedPath().includes(i));if(s<0)return;let a;if(e.key==="Home")a=t.find(i=>!i.disabled);else if(e.key==="End")a=[...t].reverse().find(i=>!i.disabled);else if(e.key in x){const i=getComputedStyle(this).direction==="rtl",o=x[e.key]*(i?-1:1),r=t.length;for(let w=1;w<=r&&!a;w++){const _=t[(s+o*w+r*r)%r];_.disabled||(a=_)}}else if(e.key==="Enter"||e.key===" "){e.preventDefault(),k(this,b,v).call(this,t[s]);return}else return;e.preventDefault(),a&&(a.focus(),k(this,b,v).call(this,a))})}connectedCallback(){super.connectedCallback(),this.setAttribute("role","tablist"),this.addEventListener("click",c(this,g)),this.addEventListener("keydown",c(this,m))}disconnectedCallback(){super.disconnectedCallback(),this.removeEventListener("click",c(this,g)),this.removeEventListener("keydown",c(this,m))}updated(e){e.has("label")&&(this.label?this.setAttribute("aria-label",this.label):this.removeAttribute("aria-label")),e.has("value")&&c(this,f).call(this)}render(){return h`<slot @slotchange=${c(this,f)}></slot>`}get tabs(){return[...this.children].filter(e=>e.localName==="zds-tab-item")}};f=new WeakMap;b=new WeakSet;v=function(e){e.disabled||e.value===this.value||(this.value=e.value,this.dispatchEvent(new CustomEvent("zds-value-change",{detail:{value:e.value},bubbles:!0,composed:!0})))};g=new WeakMap;m=new WeakMap;u.styles=T;y([l({type:String,reflect:!0})],u.prototype,"flavour",2);y([l({type:String})],u.prototype,"value",2);y([l({type:String})],u.prototype,"label",2);u=y([S("zds-tab-bar")],u);
