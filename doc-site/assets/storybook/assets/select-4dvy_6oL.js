import{a as k,i as g,A as p,b as h}from"./lit-element-D_R2mqmO.js";import{n,t as x}from"./property-Dm4jgkQH.js";import{r as w}from"./state-Dil1y_mb.js";import{e as $}from"./query-BApjzB0v.js";import{e as v}from"./class-map-DfUhhTl4.js";import{i as I,o as f}from"./input-field.styles-SYI35Tml.js";import{i as S}from"./input.styles-nazep46r.js";import{i as D,r as T}from"./input-hint-DIWbuqdv.js";import"./icon-D1eK0fjK.js";import"./caret-indicator-BgwIDTtf.js";const B=k`
  /* The assembly is Input's column stack; the field, not the host, carries
     Input Field's minimum width (as on the React field). */
  :host {
    min-inline-size: 0;
  }

  /* ---- field: a <button>, not a text box ------------------------------- */
  /* Reset the UA button styles Input Field's styles do not expect. "font:
     inherit" also normalises the button's UA weight so both packages match. */
  .field {
    inline-size: 100%;
    /* --zds-select-field-min-inline-size lowers it where a short value needs
       little room, such as a table's rows per page. */
    min-inline-size: var(--zds-select-field-min-inline-size, calc(6 * var(--control-sm)));
    margin: 0;
    font: inherit;
    text-align: start;
    cursor: pointer;
  }
  .field.read-only {
    cursor: default;
  }
  .field.disabled {
    cursor: not-allowed;
  }

  /* Keyboard focus: Input / Select's focus row (border/focus at
     stroke/thick, outside), drawn from :focus-visible because a button,
     unlike a text box, can tell keyboard from pointer. */
  .field:focus-visible:not(.disabled):not(.open) {
    --zds-input-border: transparent;
    --zds-input-outline: var(--stroke-thick) solid var(--border-focus);
  }

  /* ---- display text: placeholder, then the value ------------------------ */
  /* Input Field's text rules (padding 0 space/xs, body/medium, body/small at
     small) on a span instead of an <input>. */
  .value {
    flex: 1 1 auto;
    min-inline-size: 0;
    padding: 0 var(--space-2xs);
    color: var(--zds-input-fg);
    font-family: var(--body-medium-font-family), system-ui, sans-serif;
    font-size: var(--body-medium-font-size);
    font-weight: var(--body-medium-font-weight);
    line-height: var(--body-medium-line-height);
    letter-spacing: var(--body-medium-letter-spacing);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  :host([size="small"]) .value {
    font-family: var(--body-small-font-family), system-ui, sans-serif;
    font-size: var(--body-small-font-size);
    font-weight: var(--body-small-font-weight);
    line-height: var(--body-small-line-height);
    letter-spacing: var(--body-small-letter-spacing);
  }
  /* The placeholder shows at enabled, focus and open (spec issue 5: open
     keeps the placeholder), in foreground/disabled. */
  .value.placeholder {
    color: var(--foreground-disabled);
  }

  .chevron {
    flex: none;
  }

  /* ---- state: open (spec issue 11 — Input / Select's own name) ----------- */
  /* Same tokens as Input Field's selected: border/focus at stroke/thin. */
  .field.open {
    --zds-input-border: var(--border-focus);
  }
  :host([flavour="gradient"]) .field.open {
    --zds-input-border: var(--border-gradient-start);
  }
  /* Ghost: Figma draws open at stroke/base (zero), so only the chevron says
     the list is open (spec issue 10). Following the intent — "the border
     stays at focus weight" — ghost open draws border/focus at stroke/thin,
     the same exception ghost already makes for invalid. */
  :host([flavour="ghost"]) .field.open {
    --zds-input-border-width: var(--stroke-thin);
  }

  /* ---- list: Dropdown Menu, Rounded=true -------------------------------- */
  /* A manual popover in the top layer, placed in viewport coordinates by the
     element: as wide as the field, --space-2xs below it (spec issue 13).
     Height is capped at the room left in the viewport and scrolls — Figma
     has no cap, but an uncapped list runs off screen. Resets the UA popover
     box. */
  .list {
    position: fixed;
    inset: auto;
    margin: 0;
    border: 0;
    box-sizing: border-box;
    flex-direction: column;
    gap: var(--space-3xs);
    padding: var(--space-card);
    overflow-y: auto;
    outline: none;
    color: inherit;
    background: var(--surface-overlay);
    border-radius: var(--radius-element-md);
    box-shadow: var(--shadow-medium-x) var(--shadow-medium-y) var(--shadow-medium-blur) var(--shadow-soft);
  }
  .list:popover-open {
    display: flex;
  }
  /* The list is as wide as the field; --zds-select-list-min-inline-size lets
     it grow to fit its rows when the field is narrow. */
  .list {
    min-inline-size: var(--zds-select-list-min-inline-size, auto);
  }
  /* compact: Dropdown Menu's compact, a space/xs inset and no gap between rows. */
  :host([compact]) .list {
    gap: var(--space-none);
    padding: var(--space-xs);
  }
  .list:not(:popover-open) {
    display: none;
  }

  /* ---- rows: Menu Item, Type=Icon, Rounded=true ------------------------- */
  .item {
    flex: none;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    inline-size: 100%;
    block-size: var(--control-md);
    padding: var(--space-2xs) var(--space-md);
    gap: var(--space-sm);
    border: var(--stroke-thin) solid transparent;
    border-radius: var(--radius-sm);
    background: var(--zds-menu-item-bg);
    color: var(--interactive-neutral-foreground-default);
    cursor: pointer;
    /* Menu Item's colour-only transitions. */
    transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
    --zds-menu-item-bg: var(--interactive-ghost-background-default);
  }
  .item-leading,
  .item-check {
    flex: none;
  }
  /* The label's own inset separates it from the leading icon and reserves
     room on the trailing side. The list's width is the field's, so a long
     label truncates rather than widening the menu as a free-standing
     Dropdown Menu does. */
  .item-label {
    flex: 1 1 auto;
    min-inline-size: 0;
    padding-inline: var(--space-2xs) var(--space-xl);
    font-family: var(--label-medium-font-family), system-ui, sans-serif;
    font-size: var(--label-medium-font-size);
    font-weight: var(--label-medium-font-weight);
    line-height: var(--label-medium-line-height);
    letter-spacing: var(--label-medium-letter-spacing);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
  /* The check sits where Menu Item's trailing icon does. */
  .item-check {
    margin-inline-start: auto;
  }

  /* hover: the pointer's highlighted row. */
  .item.highlighted:not(.disabled) {
    --zds-menu-item-bg: var(--interactive-ghost-background-hover);
  }
  /* selected (spec issue 6: Menu Item State=selected plus the check-mark). */
  .item.selected:not(.disabled) {
    --zds-menu-item-bg: var(--interactive-ghost-background-selected);
  }
  /* focus: the keyboard's active row — the only bordered state. */
  .item.focus-visible:not(.disabled) {
    --zds-menu-item-bg: var(--interactive-ghost-background-focused);
    border-color: var(--border-focus);
  }
  .item.selected.focus-visible:not(.disabled) {
    --zds-menu-item-bg: var(--interactive-ghost-background-selected);
  }
  /* disabled: only the label's contrast changes. */
  .item.disabled {
    --zds-menu-item-bg: var(--interactive-ghost-background-disabled);
    color: var(--interactive-neutral-foreground-disabled);
    cursor: not-allowed;
  }
`;var E=Object.defineProperty,L=Object.getOwnPropertyDescriptor,a=(e,t,i,r)=>{for(var o=r>1?void 0:r?L(t,i):t,l=e.length-1,d;l>=0;l--)(d=e[l])&&(o=(r?d(t,i,o):d(o))||o);return r&&o&&E(t,i,o),o};const O=5,P=500;let K=0,s=class extends g{constructor(){super(),this.options=[],this.value=null,this.open=!1,this.placeholder="Select an option",this.label="",this.labelType="default",this.information=!1,this.informationLabel="More information",this.subLabel="",this.hint="",this.hintIcon=!0,this.state="default",this.readonly=!1,this.name=null,this.size="medium",this.shape="rounded",this.flavour="default",this.compact=!1,this.block=!1,this.leadingIcon=null,this.accessibleLabel=null,this.active=-1,this.activeByKeyboard=!1,this.idBase=`zds-select-${++K}`,this.defaultValue=null,this.typed="",this.onFocusOut=e=>{this.renderRoot.contains(e.relatedTarget)||this.setOpen(!1)},this.onDocumentPointerDown=e=>{e.composedPath().includes(this)||this.setOpen(!1)},this.tracking=!1,this.place=()=>{const e=this.fieldEl,t=this.listEl;if(!e||!t)return;const i=e.getBoundingClientRect(),r=parseFloat(getComputedStyle(t).getPropertyValue("--space-2xs")),o=Number.isFinite(r)?r:4,l=document.documentElement.clientHeight,d=O;t.style.width=`${i.width}px`,t.style.maxHeight="";const c=t.scrollHeight,u=l-i.bottom-o-d,b=i.top-o-d,m=c<=u||u>=b?"bottom":"top",y=Math.max(0,m==="bottom"?u:b);t.style.maxHeight=`${y}px`;const z=Math.min(c,y);t.style.left=`${i.left}px`,t.style.top=`${m==="bottom"?i.bottom+o:i.top-o-z}px`,t.dataset.side=m},this.internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.defaultValue=this.value}disconnectedCallback(){super.disconnectedCallback(),this.stopTracking(),clearTimeout(this.typedTimer)}willUpdate(e){e.has("open")&&this.open&&this.active<0&&(this.active=this.selectedIndex>=0?this.selectedIndex:this.activeByKeyboard?this.first():-1),e.has("open")&&!this.open&&(this.active=-1)}updated(e){if(e.has("value")&&this.internals.setFormValue(this.value),e.has("value")||e.has("labelType")||e.has("state")){const t=this.labelType==="required"&&!this.value&&this.state!=="disabled";this.internals.setValidity(t?{valueMissing:!0}:{},t?"Select an option.":"",this.fieldEl)}this.syncPopover(),this.open&&(e.has("active")||e.has("open"))&&this.scrollActiveIntoView()}formResetCallback(){this.value=this.defaultValue}formDisabledCallback(e){this.state=e?"disabled":"default"}formStateRestoreCallback(e){this.value=e}get disabled(){return this.state==="disabled"}get selectedIndex(){return this.options.findIndex(e=>e.value===this.value)}get chosen(){return this.options[this.selectedIndex]??null}get fieldState(){return this.disabled?"disabled":this.open?"open":this.state==="invalid"?"invalid":this.readonly?"read-only":this.chosen?"filled":"enabled"}optionId(e){return`${this.idBase}-option-${e}`}step(e,t,i=1){let r=e,o=e;for(;i>0&&(o+=t,!(o<0||o>=this.options.length));)this.options[o].disabled||(r=o,i--);return r}first(){return this.step(-1,1)}last(){return this.step(this.options.length,-1)}setOpen(e){e&&(this.disabled||this.readonly)||e!==this.open&&(this.open=e,this.dispatchEvent(new CustomEvent("zds-open-change",{detail:{open:e},bubbles:!0,composed:!0})))}choose(e){const t=this.options[e];!t||t.disabled||(t.value!==this.value&&(this.value=t.value,this.dispatchEvent(new CustomEvent("zds-value-change",{detail:{value:t.value},bubbles:!0,composed:!0}))),this.setOpen(!1))}highlight(e,t){this.active=e,this.activeByKeyboard=t}typeahead(e){clearTimeout(this.typedTimer),this.typedTimer=setTimeout(()=>{this.typed=""},P),this.typed+=e.toLowerCase();const t=[...this.typed].every(l=>l===this.typed[0])?this.typed[0]:this.typed,i=this.open?this.active:this.selectedIndex,r=this.options.length,o=t.length===1?i+1:Math.max(i,0);for(let l=0;l<r;l++){const d=(o+l)%r,c=this.options[d];if(!c.disabled&&(c.label??c.value).toLowerCase().startsWith(t))return d}return-1}onFieldClick(){this.activeByKeyboard=!1,this.setOpen(!this.open)}onKeydown(e){if(this.disabled)return;const{key:t}=e;if(!this.open){if(this.readonly)return;if(t==="Enter"||t===" "||t==="ArrowDown"||t==="ArrowUp"||t==="Home"||t==="End"){e.preventDefault();const i=t==="Home"?this.first():t==="End"?this.last():-1;this.activeByKeyboard=!0,i>=0&&this.highlight(i,!0),this.setOpen(!0);return}if(t.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&t!==" "){const i=this.typeahead(t);this.setOpen(!0),i>=0&&this.highlight(i,!0)}return}switch(t){case"ArrowDown":e.preventDefault(),this.highlight(this.active<0?this.first():this.step(this.active,1),!0);return;case"ArrowUp":if(e.preventDefault(),e.altKey){this.choose(this.active);return}this.highlight(this.active<0?this.last():this.step(this.active,-1),!0);return;case"Home":e.preventDefault(),this.highlight(this.first(),!0);return;case"End":e.preventDefault(),this.highlight(this.last(),!0);return;case"PageDown":e.preventDefault(),this.highlight(this.step(this.active,1,10),!0);return;case"PageUp":e.preventDefault(),this.highlight(this.step(this.active,-1,10),!0);return;case"Enter":case" ":if(e.preventDefault(),t===" "&&this.typed){this.typeahead(" ");return}this.active<0?this.setOpen(!1):this.choose(this.active);return;case"Escape":e.preventDefault(),e.stopPropagation(),this.setOpen(!1);return;case"Tab":this.setOpen(!1);return}if(t.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey){const i=this.typeahead(t);i>=0&&this.highlight(i,!0)}}syncPopover(){const e=this.listEl;if(!(e!=null&&e.showPopover))return;const t=e.matches(":popover-open");this.open&&!t?(e.showPopover(),this.startTracking()):!this.open&&t&&(e.hidePopover(),this.stopTracking()),this.open&&this.place()}startTracking(){this.tracking||(this.tracking=!0,window.addEventListener("scroll",this.place,{capture:!0,passive:!0}),window.addEventListener("resize",this.place,{passive:!0}),document.addEventListener("pointerdown",this.onDocumentPointerDown,!0))}stopTracking(){this.tracking&&(this.tracking=!1,window.removeEventListener("scroll",this.place,{capture:!0}),window.removeEventListener("resize",this.place),document.removeEventListener("pointerdown",this.onDocumentPointerDown,!0))}scrollActiveIntoView(){const e=this.renderRoot.querySelector(`#${this.optionId(this.active)}`);e==null||e.scrollIntoView({block:"nearest"})}renderLabel(){if(!this.label)return p;const e=h`<div part="label" class="label ${this.disabled?"disabled":""}">
      <span class="name" id="${this.idBase}-name">${this.label}</span>
      ${this.labelType==="required"?h`<span class="required" aria-hidden="true">*</span>`:p}
      ${this.labelType==="optional"?h`<span class="optional">(optional)</span>`:p}
      ${this.information?h`<zds-icon class="information" name="info" size="medium" .iconStyle=${"rounded"} label=${this.informationLabel}></zds-icon>`:p}
    </div>`;return this.subLabel?h`<div class="label-group">${e}<span part="sub-label" id="${this.idBase}-sub" class="sub-label ${this.disabled?"disabled":""}">${this.subLabel}</span></div>`:e}renderOption(e,t){const i=e.value===this.value,r=t===this.active;return h`<div role="option" id=${this.optionId(t)}
      class=${v({item:!0,selected:i,highlighted:r&&!this.activeByKeyboard,"focus-visible":r&&this.activeByKeyboard,disabled:!!e.disabled})}
      aria-selected=${i?"true":"false"} aria-disabled=${e.disabled?"true":p}
      @pointermove=${()=>{!e.disabled&&(this.active!==t||this.activeByKeyboard)&&this.highlight(t,!1)}}
      @click=${()=>this.choose(t)}
    >
      ${e.icon?h`<zds-icon class="item-leading" name=${e.icon} size="small" aria-hidden="true"></zds-icon>`:p}
      <span class="item-label">${e.label??e.value}</span>
      ${i?h`<zds-icon class="item-check" name="check-mark" size="small" .iconStyle=${"rounded"} aria-hidden="true"></zds-icon>`:p}
    </div>`}render(){const e=this.fieldState,t=this.chosen,i=this.size==="small"?"small":"medium",r=(t==null?void 0:t.icon)??this.leadingIcon,o=this.disabled?"disabled":this.state==="invalid"?"error":"default",l=`${this.idBase}-name`,d=`${this.idBase}-value`,c=`${this.idBase}-hint`,u=`${this.idBase}-list`;return h`
      ${this.renderLabel()}
      <button part="field" type="button" role="combobox"
        class=${v({field:!0,[e]:!0})}
        aria-haspopup="listbox" aria-expanded=${this.open?"true":"false"} aria-controls=${u}
        aria-activedescendant=${f(this.open&&this.active>=0?this.optionId(this.active):void 0)}
        aria-labelledby=${f(this.label?`${l} ${d}`:void 0)}
        aria-label=${f(this.label?void 0:this.accessibleLabel??void 0)}
        aria-describedby=${f([this.label&&this.subLabel?`${this.idBase}-sub`:"",this.hint?c:""].filter(Boolean).join(" ")||void 0)}
        aria-invalid=${this.state==="invalid"?"true":"false"}
        aria-required=${this.labelType==="required"?"true":"false"}
        aria-readonly=${this.readonly?"true":"false"}
        ?disabled=${this.disabled}
        @click=${this.onFieldClick} @keydown=${this.onKeydown} @focusout=${this.onFocusOut}
      >
        ${r?h`<zds-icon class="icon" name=${r} size=${i} .iconStyle=${"rounded"} aria-hidden="true"></zds-icon>`:p}
        <span id=${d} class=${v({value:!0,placeholder:!t})}>${t?t.label??t.value:this.placeholder}</span>
        <!-- One glyph turned, in place of Figma's expand-more / expand-less
             swap (spec issue 12, owner decision): the shared Caret Indicator
             at the field's icon size, on the field's text colour. -->
        <zds-caret-indicator class="chevron" direction="vertical" ?open=${this.open} size=${i}></zds-caret-indicator>
      </button>
      ${this.hint?T(o,this.hint,this.hintIcon,c):p}
      <!-- Spec issue 14: the Dropdown Menu is always Rounded=true. Pressing
           a row must not take focus off the field. -->
      <div part="list" class="list" id=${u} role="listbox" popover="manual" tabindex="-1"
        aria-labelledby=${f(this.label?l:void 0)} aria-label=${f(this.label?void 0:this.accessibleLabel??void 0)}
        @pointerdown=${b=>b.preventDefault()}
      >${this.options.map((b,m)=>this.renderOption(b,m))}</div>`}};s.styles=[I,S,D,B];s.formAssociated=!0;s.shadowRootOptions={...g.shadowRootOptions,delegatesFocus:!0};a([n({type:Array})],s.prototype,"options",2);a([n({type:String})],s.prototype,"value",2);a([n({type:Boolean,reflect:!0})],s.prototype,"open",2);a([n({type:String})],s.prototype,"placeholder",2);a([n({type:String})],s.prototype,"label",2);a([n({type:String,reflect:!0,attribute:"label-type"})],s.prototype,"labelType",2);a([n({type:Boolean,reflect:!0})],s.prototype,"information",2);a([n({type:String,attribute:"information-label"})],s.prototype,"informationLabel",2);a([n({type:String,attribute:"sub-label"})],s.prototype,"subLabel",2);a([n({type:String})],s.prototype,"hint",2);a([n({type:Boolean,reflect:!0,attribute:"hint-icon"})],s.prototype,"hintIcon",2);a([n({type:String,reflect:!0})],s.prototype,"state",2);a([n({type:Boolean,reflect:!0})],s.prototype,"readonly",2);a([n({type:String})],s.prototype,"name",2);a([n({type:String,reflect:!0})],s.prototype,"size",2);a([n({type:String,reflect:!0})],s.prototype,"shape",2);a([n({type:String,reflect:!0})],s.prototype,"flavour",2);a([n({type:Boolean,reflect:!0})],s.prototype,"compact",2);a([n({type:Boolean,reflect:!0})],s.prototype,"block",2);a([n({type:String,attribute:"leading-icon"})],s.prototype,"leadingIcon",2);a([n({type:String,attribute:"accessible-label"})],s.prototype,"accessibleLabel",2);a([w()],s.prototype,"active",2);a([w()],s.prototype,"activeByKeyboard",2);a([$(".field")],s.prototype,"fieldEl",2);a([$(".list")],s.prototype,"listEl",2);s=a([x("zds-select")],s);
