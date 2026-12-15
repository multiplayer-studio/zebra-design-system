import{a as S,i as w,A as g,b as h}from"./lit-element-D_R2mqmO.js";import{n as m,t as k}from"./property-Dm4jgkQH.js";import{r as T}from"./state-Dil1y_mb.js";import"./divider-1SkGxRxf.js";const E=S`
  :host {
    display: inline-flex;
    vertical-align: middle;
    /* Reset per group so a sharp group nested in a rounded one stays sharp. */
    --zds-button-group-inner-radius: var(--radius-none);
  }

  :host([hidden]) {
    display: none;
  }

  /* ---- root ------------------------------------------------------------ */
  .group {
    display: inline-flex;
    flex-direction: row;
    align-items: stretch;
    box-sizing: content-box;
    /* Spec issue "slot differs by size": medium overlaps items by
       space/neg/xs, small and large use an untokened 0. No negative gap
       anywhere here — items butt together at space/none, as the metadata says. */
    gap: var(--space-none);
    padding: var(--space-none);
    background: var(--surface-section);
    /* Spec issue "root border width is untokened" (raw 1): bound to
       stroke/thin, the nearest stroke token. A real border, so it takes
       layout space the way Figma's outside stroke takes visual space. */
    border: var(--stroke-thin) solid var(--border-default);
    /* Spec issue "sharp radius is a literal 0": bound to radius/none. */
    border-radius: var(--radius-none);
    /* Never clip: an item's focus ring is drawn outside its bounds and has
       to reach over the group's outline. */
    overflow: visible;
  }

  /* ---- size ------------------------------------------------------------ */
  /* size reaches every item as a property and the items set the height
     (Button's control/sm, -md, -lg). The row also holds that height itself
     (spec: size "controls row height"), so it can't collapse around other
     content. */
  :host([size="small"]) .group { min-height: var(--control-sm); }
  :host([size="medium"]) .group { min-height: var(--control-md); }
  :host([size="large"]) .group { min-height: var(--control-lg); }

  /* ---- shape ----------------------------------------------------------- */
  /* Rounded uses radius/element-sm, Button's own rounded token, so a rounded
     group matches a rounded Button beside it. The spec binds radius/sm on the
     root and the rounded wrappers (spec note: "rounded wrappers use radius/sm
     where Button's own rounded shape uses radius/element-sm"); the two
     resolve to the same value today, element-sm is the component-level intent. */
  :host([shape="rounded"]) .group {
    border-radius: var(--radius-element-sm);
  }
  /* The items sit inside the border: their outer corners take the inner
     radius so the curves stay concentric. Inherited into each item. */
  :host([shape="rounded"]) {
    --zds-button-group-inner-radius: max(var(--radius-none), calc(var(--radius-element-sm) - var(--stroke-thin)));
  }

  /* ---- items ----------------------------------------------------------- */
  ::slotted(*) {
    flex: none;
  }
  /* Divider's vertical height:100% resolves to 0 when the row has no
     definite height; auto lets its own align-self: stretch fill the row.
     (Outer-scope rules win over the divider's :host rule.) */
  zds-divider {
    height: auto;
  }
  /* A focused item's ring sits above its neighbours and the dividers. */
  ::slotted(:focus-within) {
    position: relative;
    z-index: 1;
  }
`,N=`
  :host([data-zds-group-start]) button {
    border-start-start-radius: var(--zds-button-group-inner-radius, var(--radius-none));
    border-end-start-radius: var(--zds-button-group-inner-radius, var(--radius-none));
  }
  :host([data-zds-group-end]) button {
    border-start-end-radius: var(--zds-button-group-inner-radius, var(--radius-none));
    border-end-end-radius: var(--zds-button-group-inner-radius, var(--radius-none));
  }
`;var O=Object.defineProperty,x=Object.getOwnPropertyDescriptor,y=t=>{throw TypeError(t)},n=(t,e,s,r)=>{for(var o=r>1?void 0:r?x(e,s):e,u=t.length-1,l;u>=0;u--)(l=t[u])&&(o=(r?l(e,s,o):l(o))||o);return r&&o&&O(e,s,o),o},_=(t,e,s)=>e.has(t)||y("Cannot "+s),f=(t,e,s)=>(_(t,e,"read from private field"),s?s.call(t):e.get(t)),b=(t,e,s)=>e.has(t)?y("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(t):e.set(t,s),p=(t,e,s)=>(_(t,e,"access private method"),s),d,i,v,z;const C=new Set(["ZDS-BUTTON","ZDS-ICON-BUTTON"]);let c=null,a=class extends w{constructor(){super(...arguments),b(this,i),this.size="medium",this.shape="sharp",this.label="",this._items=[],b(this,d,new MutationObserver(()=>p(this,i,v).call(this)))}connectedCallback(){super.connectedCallback(),f(this,d).observe(this,{childList:!0,characterData:!0,subtree:!1}),p(this,i,v).call(this)}disconnectedCallback(){super.disconnectedCallback(),f(this,d).disconnect()}updated(){const t=this.renderRoot.querySelectorAll("slot");this._items.forEach((e,s)=>{var o;if((o=t[s])==null||o.assign(e),!(e instanceof Element)||!C.has(e.tagName))return;const r=e;r.size!==this.size&&(r.size=this.size),r.flavour!=="subtle"&&(r.flavour="subtle"),r.shape!=="sharp"&&(r.shape="sharp"),e.toggleAttribute("data-zds-group-start",s===0),e.toggleAttribute("data-zds-group-end",s===this._items.length-1),p(this,i,z).call(this,e)})}render(){return h`
      <div part="group" class="group" role="group" aria-label=${this.label||g}>
        ${this._items.map((t,e)=>h`${e>0?h`<zds-divider part="divider" orientation="vertical"></zds-divider>`:g}<slot></slot>`)}
      </div>
    `}};d=new WeakMap;i=new WeakSet;v=function(){const t=[...this.childNodes].filter(e=>{var s;return e.nodeType===Node.ELEMENT_NODE||e.nodeType===Node.TEXT_NODE&&!!((s=e.textContent)!=null&&s.trim())});for(const e of this._items)e instanceof Element&&!t.includes(e)&&(e.removeAttribute("data-zds-group-start"),e.removeAttribute("data-zds-group-end"));this._items=t};z=async function(t){await customElements.whenDefined(t.localName),await t.updateComplete;const e=t.shadowRoot;e&&(c??(c=(()=>{const s=new CSSStyleSheet;return s.replaceSync(N),s})()),e.adoptedStyleSheets.includes(c)||(e.adoptedStyleSheets=[...e.adoptedStyleSheets,c]))};a.styles=E;a.shadowRootOptions={...w.shadowRootOptions,slotAssignment:"manual"};n([m({type:String,reflect:!0})],a.prototype,"size",2);n([m({type:String,reflect:!0})],a.prototype,"shape",2);n([m({type:String})],a.prototype,"label",2);n([T()],a.prototype,"_items",2);a=n([k("zds-button-group")],a);
