import{a as m,i as g,b as o,A as n}from"./lit-element-D_R2mqmO.js";import{n as r,t as y}from"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";import"./notification-indicator-CqpNgrCm.js";import"./caret-indicator-BgwIDTtf.js";import"./tooltip-DXybOHas.js";const $=m`
  .row {
    /* reset the <a> / <button> UA styles so both render identically */
    appearance: none;
    margin: 0;
    border: none;
    font: inherit;
    font-weight: inherit;
    text-decoration: none;
    text-align: start;
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;

    /* --- geometry ----------------------------------------------------- */
    box-sizing: border-box;
    position: relative;
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    width: 100%; /* fills its slot (Figma draws it fixed at 184px) */
    /* Figma's min width is a raw 48px; control/lg is the same intent. */
    min-width: var(--control-lg);
    /* Height hugs, with no minimum (spec, updated 2026-11-29). */
    padding: var(--space-md);
    /* Shape=rounded (the default); sharp is below. */
    border-radius: var(--radius-sm);

    /* --- colour: state axis ------------------------------------------ */
    background: var(--zds-sub-menu-item-bg);
    color: var(--zds-sub-menu-item-fg);
    --zds-sub-menu-item-bg: transparent; /* Figma: no fill */
    --zds-sub-menu-item-fg: var(--foreground-primary);
  }

  /* ---- shape: the rail's, code-only (owner decision) -------------------- */
  .row[data-shape="sharp"] {
    border-radius: var(--radius-none);
  }

  /* ---- nested ----------------------------------------------------------- */
  .row[data-nested] {
    padding-inline-start: var(--space-xl);
    --zds-sub-menu-item-fg: var(--foreground-secondary);
  }

  /* ---- icon and title --------------------------------------------------- */
  .lead {
    display: flex;
    flex: 1 1 auto;
    align-items: center;
    gap: var(--space-md);
    min-width: 0;
    padding-block: var(--space-3xs);
  }
  .icon {
    flex: none;
  }
  .label {
    /* One line, end-truncated. The metadata says the row "neither truncates
       nor wraps"; following Figma's single line, truncation is what keeps a
       long name inside the fixed-width panel. */
    flex: 1 1 auto;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: var(--label-medium-font-family), system-ui, sans-serif;
    font-size: var(--label-medium-font-size);
    font-weight: var(--label-medium-font-weight);
    line-height: var(--label-medium-line-height);
    letter-spacing: var(--label-medium-letter-spacing);
  }
  .row[data-nested] .label {
    font-family: var(--indicator-medium-font-family), system-ui, sans-serif;
    font-size: var(--indicator-medium-font-size);
    font-weight: var(--indicator-medium-font-weight);
    line-height: var(--indicator-medium-line-height);
    letter-spacing: var(--indicator-medium-letter-spacing);
  }

  /* ---- badge + caret ---------------------------------------------------- */
  .badge,
  .caret {
    flex: none;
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

  /* ---- state: hover / active (pressed) — CSS, never props --------------- */
  /* Ghost tokens alone (spec warn "Double alpha"). */
  .row:hover:not([data-disabled]) {
    --zds-sub-menu-item-bg: var(--interactive-ghost-background-hover);
  }
  .row:active:not([data-disabled]) {
    --zds-sub-menu-item-bg: var(--interactive-ghost-background-pressed);
    --zds-sub-menu-item-fg: var(--interactive-neutral-foreground-default);
  }

  /* ---- state: selected -------------------------------------------------- */
  .row[data-selected] {
    --zds-sub-menu-item-bg: var(--interactive-ghost-background-selected);
    --zds-sub-menu-item-fg: var(--interactive-ghost-foreground-default);
  }

  /* ---- disabled --------------------------------------------------------- */
  .row[data-disabled] {
    --zds-sub-menu-item-bg: transparent;
    --zds-sub-menu-item-fg: var(--foreground-disabled);
    cursor: default;
  }

  /* ---- focus: not modelled in Figma (spec) ------------------------------ */
  .row:focus-visible {
    outline: var(--stroke-thick) solid var(--border-focus);
    outline-offset: calc(-1 * var(--stroke-thick));
  }
`,z=[m`
    :host {
      display: flex;
      width: 100%;
      /* As a grid/flex item the host must be allowed below its label's
         nowrap width, or the label never truncates. */
      min-width: 0;
    }
    :host([hidden]) {
      display: none;
    }
  `,$];var x=Object.defineProperty,_=Object.getOwnPropertyDescriptor,f=e=>{throw TypeError(e)},s=(e,t,a,d)=>{for(var l=d>1?void 0:d?_(t,a):t,p=e.length-1,c;p>=0;p--)(c=e[p])&&(l=(d?c(t,a,l):c(l))||l);return d&&l&&x(t,a,l),l},v=(e,t,a)=>t.has(e)||f("Cannot "+a),S=(e,t,a)=>(v(e,t,"read from private field"),a?a.call(e):t.get(e)),b=(e,t,a)=>t.has(e)?f("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,a),k=(e,t,a)=>(v(e,t,"access private method"),a),h,w,u;function L(e){if(e==null||e===""||e===0||e==="0")return null;const t=typeof e=="number"&&e>99?"99+":String(e);return{size:t.length>1?"large":"medium",value:t}}function I(e){const t=L(e.badge),a=t?e.badgeLabel??t.value:null;return o`
    <span class="lead">
      ${e.showLeadingIcon?o`<zds-icon class="icon" name=${e.icon} size="small"></zds-icon>`:n}
      <span part="label" class="label">${e.label}</span>
    </span>
    ${t?o`<zds-notification-indicator class="badge" size=${t.size} .value=${t.value} aria-hidden="true"></zds-notification-indicator>`:n}
    ${a?o`<span class="sr">, ${a}</span>`:n}
    ${e.caret?o`<zds-caret-indicator class="caret" direction=${e.caret} ?open=${e.open} size="small"></zds-caret-indicator>`:n}
  `}function O(e){return!!e&&e.scrollWidth>e.clientWidth}function M(e){const t=()=>{var a;return O((a=e.root)==null?void 0:a.querySelector(`#${e.anchorId} .label`))};return o`<zds-tooltip for=${e.anchorId} delay="3000" point="left" shape=${e.shape} no-describe .canOpen=${t}>${e.label}</zds-tooltip>`}let i=class extends g{constructor(){super(...arguments),b(this,h),this.label="Label",this.icon="verified",this.showLeadingIcon=!0,this.selected=!1,this.disabled=!1,this.nested=!1,this.shape="rounded",this.badge=null,this.badgeLabel=null,this.subMenu=!1,this.open=!1,this.href=null,this.target=null,this.rel=null,b(this,u,e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation())})}render(){const e=M({anchorId:"row",label:this.label,shape:this.shape,root:this.renderRoot});return o`${k(this,h,w).call(this)}${e}`}};h=new WeakSet;w=function(){const e=this.selected&&!this.disabled,t=d=>d?"":n,a=I({label:this.label,icon:this.icon,showLeadingIcon:this.showLeadingIcon,badge:this.badge,badgeLabel:this.badgeLabel,caret:this.subMenu?"horizontal":null,open:this.open});return this.href!==null?o`<a
        part="item"
        id="row"
        class="row"
        href=${this.disabled?n:this.href}
        target=${this.target??n}
        rel=${this.rel??n}
        aria-disabled=${this.disabled?"true":n}
        aria-current=${e?"page":n}
        data-nested=${t(this.nested)}
        data-shape=${this.shape}
        data-selected=${t(e)}
        data-disabled=${t(this.disabled)}
        @click=${S(this,u)}
      >${a}</a>`:o`<button
      part="item"
      id="row"
      class="row"
      type="button"
      ?disabled=${this.disabled}
      aria-current=${e?"page":n}
      data-nested=${t(this.nested)}
      data-shape=${this.shape}
      data-selected=${t(e)}
      data-disabled=${t(this.disabled)}
    >${a}</button>`};u=new WeakMap;i.styles=z;i.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0};s([r({type:String})],i.prototype,"label",2);s([r({type:String})],i.prototype,"icon",2);s([r({type:Boolean,reflect:!0,attribute:"show-leading-icon"})],i.prototype,"showLeadingIcon",2);s([r({type:Boolean,reflect:!0})],i.prototype,"selected",2);s([r({type:Boolean,reflect:!0})],i.prototype,"disabled",2);s([r({type:Boolean,reflect:!0})],i.prototype,"nested",2);s([r({type:String,reflect:!0})],i.prototype,"shape",2);s([r({converter:{fromAttribute:e=>e===null||e===""?null:e}})],i.prototype,"badge",2);s([r({type:String,attribute:"badge-label"})],i.prototype,"badgeLabel",2);s([r({type:Boolean,reflect:!0,attribute:"sub-menu"})],i.prototype,"subMenu",2);s([r({type:Boolean,reflect:!0})],i.prototype,"open",2);s([r({type:String})],i.prototype,"href",2);s([r({type:String})],i.prototype,"target",2);s([r({type:String})],i.prototype,"rel",2);i=s([y("zds-sub-menu-item")],i);export{$ as r,I as s,M as t};
