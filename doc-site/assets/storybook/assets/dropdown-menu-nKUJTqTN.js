import{a as h,i as l,b as c}from"./lit-element-D_R2mqmO.js";import{n as u,t as m}from"./property-Dm4jgkQH.js";const p=h`
  :host {
    display: inline-block;
  }

  :host([hidden]) {
    display: none;
  }

  .menu {
    /* --- geometry: hug on both axes ------------------------------------- */
    display: flex;
    flex-direction: column;
    box-sizing: border-box;
    gap: var(--space-2xs);
    padding: var(--space-card);
    border-radius: var(--radius-none);

    /* --- colour: theming only, everything else lives on the rows -------- */
    background: var(--surface-overlay);

    /* "Shadow/medium" style: two stacked drop shadows on one colour token.
       No component in this package has needed box-shadow before this one, so
       there is no shared shadow-token pattern to match yet — this composes
       the shadow/medium and shadow/small dimension tokens directly. */
    box-shadow:
      var(--shadow-medium-x) var(--shadow-medium-y) var(--shadow-medium-blur) var(--shadow-soft),
      var(--shadow-small-x) var(--shadow-small-y) var(--shadow-small-blur) var(--shadow-soft);
  }

  /* ---- rounded --------------------------------------------------------- */
  :host([rounded]) .menu {
    border-radius: var(--radius-element-md);
  }

  /* ---- compact --------------------------------------------------------- */
  /* space/xs inset and no gap between rows; radii are unchanged (spec). */
  :host([compact]) .menu {
    padding: var(--space-xs);
    gap: var(--space-none);
  }
`;var w=Object.defineProperty,v=Object.getOwnPropertyDescriptor,i=(o,s,t,e)=>{for(var a=e>1?void 0:e?v(s,t):s,n=o.length-1,r;n>=0;n--)(r=o[n])&&(a=(e?r(s,t,a):r(a))||a);return e&&a&&w(s,t,a),a};let d=class extends l{constructor(){super(...arguments),this.rounded=!1,this.compact=!1,this._autoRounded=new WeakSet,this._handleSlotChange=()=>this._syncRoundedToRows()}_syncRoundedToRows(){var s;const o=(s=this.renderRoot)==null?void 0:s.querySelector("slot");if(o)for(const t of o.assignedElements()){if(t.tagName!=="ZDS-MENU-ITEM")continue;const e=t;!this._autoRounded.has(e)&&!e.hasAttribute("rounded")&&this._autoRounded.add(e),this._autoRounded.has(e)&&(e.rounded=this.rounded)}}updated(o){o.has("rounded")&&this._syncRoundedToRows()}render(){return c`
      <div part="menu" role="menu" class="menu">
        <slot @slotchange=${this._handleSlotChange}></slot>
      </div>
    `}};d.styles=p;i([u({type:Boolean,reflect:!0})],d.prototype,"rounded",2);i([u({type:Boolean,reflect:!0})],d.prototype,"compact",2);d=i([m("zds-dropdown-menu")],d);
