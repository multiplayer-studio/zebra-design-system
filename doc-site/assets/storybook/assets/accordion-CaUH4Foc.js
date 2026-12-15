import{a as m,i as v,A as b,b as p}from"./lit-element-D_R2mqmO.js";import{n,t as f}from"./property-Dm4jgkQH.js";import{d as _}from"./chip-C5ZXw1wG.js";import{e as z}from"./query-BApjzB0v.js";import"./icon-D1eK0fjK.js";import"./divider-1SkGxRxf.js";const y=m`
  :host {
    display: block;
    /* Fills its parent: the metadata says "Fill/Flexible width"; Figma's
       fixed 381px is an authoring size (spec warn "Width is fixed, not fill"). */
    width: 100%;
  }
  :host([hidden]) {
    display: none;
  }

  /* ---- 1. container (root) --------------------------------------------- */
  .zds-accordion {
    display: flex;
    flex-direction: column;
    gap: var(--space-none);
    box-sizing: border-box;
    width: 100%;
    padding: var(--space-none);
    border-radius: var(--radius-none);
    /* Clip the rows' hover fill to the rounded corners. */
    overflow: hidden;
    /* No fill of its own: every surface comes from the rows. */
    background: none;
    color: var(--foreground-primary);
  }

  /* ---- inCard ----------------------------------------------------------- */
  /* The root stroke is a raw 1px in Figma with only its colour bound (spec
     warn "Untokenised border width"); stroke/thin is the nearest token and
     is what the row divider already uses. Inside stroke, as drawn. */
  .zds-accordion[data-in-card] {
    border: var(--stroke-thin) solid var(--border-default);
  }

  /* ---- rounded ---------------------------------------------------------- */
  .zds-accordion[data-rounded] {
    border-radius: var(--radius-lg);
  }
`,w=m`
  :host {
    display: block;
    width: 100%;
  }
  :host([hidden]) {
    display: none;
  }

  /* ---- 2. item (row) ---------------------------------------------------- */
  .zds-accordion__item {
    display: flex;
    flex-direction: column;
    gap: var(--space-none);
    width: 100%;
  }
  /* The last row never shows its divider (spec: "in code the last element
     will always have the divider turned off"). */
  :host(:last-child) .zds-accordion__divider {
    display: none;
  }

  /* ---- 3. header -------------------------------------------------------- */
  .zds-accordion__header {
    --zds-accordion-header-bg: var(--interactive-ghost-background-default);
    --zds-accordion-fg: var(--foreground-primary);

    display: flex;
    align-items: center;
    margin: 0;
    padding: var(--space-none);
    border: none;
    border-radius: var(--radius-none);
    background: var(--zds-accordion-header-bg);
    color: var(--zds-accordion-fg);
    /* A heading element: normalise the UA's bold/size so only title/medium
       speaks (the font-weight token currently resolves to a word, a
       pipeline bug — both packages inherit the same weight). */
    font: inherit;
  }

  /* The plain row: the whole header is one button. */
  .zds-accordion__trigger,
  .zds-accordion__select {
    display: flex;
    flex: 1 1 auto;
    align-items: center;
    min-width: 0;
    margin: 0;
    border: none;
    border-radius: var(--radius-none);
    background: none;
    color: inherit;
    font: inherit;
    text-align: start;
    cursor: pointer;
    outline: none;
    -webkit-tap-highlight-color: transparent;
  }
  .zds-accordion__trigger {
    gap: var(--space-sm);
    box-sizing: border-box;
    /* 56 tall, like the selectable header (space/sm + control/md + space/sm).
       With title/medium the plain header would hug to 52; Figma pins it to an
       untokenised 56 inside the row (spec warn "Plain header height is now a
       pinned, untokenised 56"), so the two row kinds stay level. */
    min-height: calc(var(--control-md) + 2 * var(--space-sm));
    padding: var(--space-lg);
  }

  /* The selectable row: leading control, then the selection target. */
  .zds-accordion__header[data-selectable] {
    gap: var(--space-2xs);
    padding: var(--space-sm);
  }
  .zds-accordion__control {
    flex: none;
  }
  .zds-accordion__select {
    gap: var(--space-2xs);
    align-self: stretch;
    padding: var(--space-none);
  }

  /* Heading column (gap space/3xs, fill) holding the title. */
  .zds-accordion__heading {
    display: flex;
    flex: 1 1 auto;
    flex-direction: column;
    gap: var(--space-3xs);
    min-width: 0;
  }
  .zds-accordion__title {
    /* title/medium (Figma moved it from title/large on 2026-10-21). Hugs and
       wraps: no truncation is specified (spec note). */
    overflow-wrap: anywhere;
    font-family: var(--title-medium-font-family), system-ui, sans-serif;
    font-size: var(--title-medium-font-size);
    font-weight: var(--title-medium-font-weight);
    line-height: var(--title-medium-line-height);
    letter-spacing: var(--title-medium-letter-spacing);
  }

  /* Caret and leading-control glyph: one glyph, rotated with the open state
     (owner decision, in place of Figma's glyph swaps), on the animations/spring
     token, the motion Switch uses (owner decision; Figma models no motion). */
  .zds-accordion__caret,
  .zds-accordion__control-icon {
    flex: none;
    transition: transform var(--animations-spring);
  }
  .zds-accordion__item[data-open] .zds-accordion__caret {
    transform: rotate(180deg);
  }
  .zds-accordion__item[data-open] .zds-accordion__control-icon {
    transform: rotate(90deg);
  }
  .zds-accordion__mark {
    flex: none;
  }

  /* ---- leading control: Icon Button, subtle / medium -------------------- */
  /* Button's own tokens for that flavour and size, restated because the
     control must be a button in this shadow root (see the element). */
  .zds-accordion__control {
    --zds-button-bg: var(--interactive-ghost-background-default);
    --zds-button-border: var(--interactive-neutral-border-default);
    --zds-button-fg: var(--interactive-neutral-foreground-default);

    display: inline-flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    width: var(--control-md);
    height: var(--control-md);
    margin: 0;
    padding: var(--space-2xs);
    border-style: solid;
    border-width: var(--stroke-base);
    border-radius: var(--radius-none);
    background: var(--zds-button-bg);
    border-color: var(--zds-button-border);
    color: var(--zds-button-fg);
    font: inherit;
    cursor: pointer;
    transition: background-color 120ms ease, border-color 120ms ease, color 120ms ease;
  }
  .zds-accordion__header[data-rounded] .zds-accordion__control {
    border-radius: var(--radius-element-sm);
  }
  .zds-accordion__control:hover:not([data-disabled]) {
    --zds-button-bg: var(--interactive-ghost-background-hover);
  }
  .zds-accordion__control:active:not([data-disabled]) {
    --zds-button-bg: var(--interactive-ghost-background-pressed);
  }
  .zds-accordion__control:focus-visible {
    outline: var(--stroke-thick) solid var(--border-focus);
    outline-offset: 0;
    border-color: transparent;
  }
  .zds-accordion__control[data-disabled] {
    cursor: not-allowed;
    --zds-button-bg: var(--interactive-ghost-background-disabled);
    --zds-button-border: var(--interactive-neutral-border-disabled);
    --zds-button-fg: var(--interactive-neutral-foreground-disabled);
  }

  /* ---- header state ----------------------------------------------------- */
  /* hover: only the background answers (spec). */
  .zds-accordion__header:hover:not([data-disabled]) {
    --zds-accordion-header-bg: var(--interactive-ghost-background-hover);
  }
  /* pressed (not designed — spec warn "Only hover is modelled"): the ghost
     family's own pressed step, while the row's target is held. */
  .zds-accordion__header:not([data-disabled]):has(.zds-accordion__trigger:active, .zds-accordion__select:active) {
    --zds-accordion-header-bg: var(--interactive-ghost-background-pressed);
  }
  /* focus (not designed — same warn): the library's ring, stroke/thick
     border/focus as on Button, drawn inset so the container's clip and the
     neighbouring rows never cut it. The leading control keeps Icon Button's. */
  .zds-accordion__trigger:focus-visible,
  .zds-accordion__select:focus-visible {
    outline: var(--stroke-thick) solid var(--border-focus);
    outline-offset: calc(-1 * var(--stroke-thick));
  }
  .zds-accordion__select:focus-visible {
    /* the target sits inside the header's space/sm padding; ring its edge */
    outline-offset: 0;
  }
  /* disabled (not designed — same warn): the ghost disabled background and
     the neutral disabled foreground, as on Chip and Segmented Control. */
  .zds-accordion__header[data-disabled] {
    --zds-accordion-header-bg: var(--interactive-ghost-background-disabled);
    --zds-accordion-fg: var(--interactive-neutral-foreground-disabled);
  }
  .zds-accordion__trigger[data-disabled],
  .zds-accordion__select[data-disabled] {
    cursor: not-allowed;
  }

  /* ---- 4. content panel ------------------------------------------------- */
  /* Height animates with the same spring as the caret, from the measured
     --zds-accordion-panel-height the element sets (as Base UI does for the
     React package; none is authored in Figma, the owner asked for it). */
  .zds-accordion__panel {
    box-sizing: border-box;
    width: 100%;
    height: var(--zds-accordion-panel-height, auto);
    overflow: hidden;
    transition: height var(--animations-spring);
  }
  .zds-accordion__panel[hidden] {
    display: none;
  }
  .zds-accordion__panel[data-starting-style],
  .zds-accordion__panel[data-ending-style] {
    height: 0;
  }
  /* Fills the row's width (spec warn "Content Slot hugs width"). */
  .zds-accordion__content {
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
    box-sizing: border-box;
    width: 100%;
    padding: var(--space-lg);
    /* Content typography is not specced: body/medium as a default the
       content's own styles override. */
    font-family: var(--body-medium-font-family), system-ui, sans-serif;
    font-size: var(--body-medium-font-size);
    font-weight: var(--body-medium-font-weight);
    line-height: var(--body-medium-line-height);
    letter-spacing: var(--body-medium-letter-spacing);
    color: var(--foreground-primary);
  }

  /* ---- 5. divider ------------------------------------------------------- */
  .zds-accordion__divider {
    flex: none;
  }

  @media (prefers-reduced-motion: reduce) {
    .zds-accordion__caret,
    .zds-accordion__control-icon,
    .zds-accordion__panel {
      transition: none;
    }
  }
`;var x=Object.defineProperty,k=Object.getOwnPropertyDescriptor,c=(t,e,i,a)=>{for(var o=a>1?void 0:a?k(e,i):e,s=t.length-1,d;s>=0;s--)(d=t[s])&&(o=(a?d(e,i,o):d(o))||o);return a&&o&&x(e,i,o),o};let $=0,r=class extends v{constructor(){super(...arguments),this.value="",this.heading="",this.selected=!1,this.disabled=!1,this.open=!1,this.selectable=!1,this.rounded=!1,this.inCard=!0,this.groupDisabled=!1,this.ids=`zds-acc-${++$}`,this.animation=0,this.settled=!1}get isDisabled(){return this.disabled||this.groupDisabled}connectedCallback(){super.connectedCallback(),this.value||(this.value=this.ids)}focusTrigger(){var t;(t=this.renderRoot.querySelector(".zds-accordion__trigger, .zds-accordion__control"))==null||t.focus()}toggle(){this.isDisabled||this.dispatchEvent(new CustomEvent("zds-accordion-toggle",{detail:{value:this.value},bubbles:!0,composed:!1}))}toggleSelected(){this.isDisabled||(this.selected=!this.selected,this.dispatchEvent(new CustomEvent("zds-selected-change",{detail:{value:this.value,selected:this.selected},bubbles:!0,composed:!0})))}firstUpdated(){this.panel.hidden=!this.open,requestAnimationFrame(()=>this.settled=!0)}updated(t){!t.has("open")||t.get("open")===void 0||(this.settled?this.animatePanel(this.open):this.panel.hidden=!this.open)}animatePanel(t){const e=this.panel,i=++this.animation,a=parseFloat(getComputedStyle(e).transitionDuration)>0,o=d=>e.style.setProperty("--zds-accordion-panel-height",d),s=d=>{if(!a)return d();const u=g=>{g.target!==e||g.propertyName!=="height"||(e.removeEventListener("transitionend",u),i===this.animation&&d())};e.addEventListener("transitionend",u)};e.removeAttribute("data-starting-style"),e.removeAttribute("data-ending-style"),t?(e.hidden=!1,o(`${e.scrollHeight}px`),e.setAttribute("data-starting-style",""),e.getBoundingClientRect(),e.removeAttribute("data-starting-style"),s(()=>o("auto"))):(o(`${e.scrollHeight}px`),e.getBoundingClientRect(),e.setAttribute("data-ending-style",""),s(()=>{e.hidden=!0,e.removeAttribute("data-ending-style"),o("auto")}))}render(){const t=this.isDisabled,e=this.selectable?p`
          <button
            id="${this.ids}-trigger"
            class="zds-accordion__control"
            type="button"
            aria-expanded=${this.open?"true":"false"}
            aria-controls="${this.ids}-panel"
            aria-label="${this.heading} details"
            aria-disabled=${t?"true":b}
            ?data-disabled=${t}
            @click=${this.toggle}
          >
            <!-- One chevron-right glyph rotated 90° when open, in place of
                 Figma's chevron-right -> expand-more swap (owner decision; spec
                 warn "The caret swaps glyphs"). The family follows the
                 control's shape, as on Icon Button. -->
            <zds-icon
              class="zds-accordion__control-icon"
              name="chevron-right"
              size="medium"
              .iconStyle=${this.rounded?"rounded":"sharp"}
            ></zds-icon>
          </button>
          <button
            class="zds-accordion__select"
            type="button"
            aria-pressed=${this.selected?"true":"false"}
            ?disabled=${t}
            ?data-disabled=${t}
            ?data-pressed=${this.selected}
            @click=${this.toggleSelected}
          >
            <span class="zds-accordion__heading"><span class="zds-accordion__title">${this.heading}</span></span>
            ${this.selected?p`<zds-icon class="zds-accordion__mark" name="check-mark" size="medium" framed></zds-icon>`:b}
          </button>
        `:p`<button
          id="${this.ids}-trigger"
          class="zds-accordion__trigger"
          type="button"
          aria-expanded=${this.open?"true":"false"}
          aria-controls="${this.ids}-panel"
          aria-disabled=${t?"true":b}
          ?data-disabled=${t}
          @click=${this.toggle}
        >
          <span class="zds-accordion__heading"><span class="zds-accordion__title">${this.heading}</span></span>
          <!-- One expand-more glyph rotated 180° when open, in place of the
               expand-more -> expand-less swap (owner decision). -->
          <zds-icon class="zds-accordion__caret" name="expand-more" size="medium"></zds-icon>
        </button>`;return p`<div class="zds-accordion__item" ?data-open=${this.open} ?data-disabled=${t}>
      <h3
        part="header"
        class="zds-accordion__header"
        ?data-selectable=${this.selectable}
        ?data-rounded=${this.rounded}
        ?data-disabled=${t}
      >
        ${e}
      </h3>
      <div
        part="panel"
        id="${this.ids}-panel"
        class="zds-accordion__panel"
        role="region"
        aria-labelledby="${this.ids}-trigger"
      >
        <div class="zds-accordion__content"><slot></slot></div>
      </div>
      ${this.inCard?p`<zds-divider class="zds-accordion__divider"></zds-divider>`:b}
    </div>`}};r.styles=w;c([n({type:String,reflect:!0})],r.prototype,"value",2);c([n({type:String})],r.prototype,"heading",2);c([n({type:Boolean,reflect:!0})],r.prototype,"selected",2);c([n({type:Boolean,reflect:!0})],r.prototype,"disabled",2);c([n({type:Boolean,reflect:!0})],r.prototype,"open",2);c([n({attribute:!1})],r.prototype,"selectable",2);c([n({attribute:!1})],r.prototype,"rounded",2);c([n({attribute:!1})],r.prototype,"inCard",2);c([n({attribute:!1})],r.prototype,"groupDisabled",2);c([z(".zds-accordion__panel")],r.prototype,"panel",2);r=c([f("zds-accordion-item")],r);var C=Object.defineProperty,D=Object.getOwnPropertyDescriptor,h=(t,e,i,a)=>{for(var o=a>1?void 0:a?D(e,i):e,s=t.length-1,d;s>=0;s--)(d=t[s])&&(o=(a?d(e,i,o):d(o))||o);return a&&o&&C(e,i,o),o};const A=new Set(["ArrowDown","ArrowUp","Home","End"]);let l=class extends v{constructor(){super(),this.selectable=!0,this.rounded=!1,this.inCard=!0,this.multiple=!1,this.disabled=!1,this.value=[],this.onToggle=t=>{if(t.target.parentElement!==this)return;t.stopPropagation();const i=t.detail.value,o=this.value.includes(i)?this.value.filter(s=>s!==i):this.multiple?[...this.value,i]:[i];this.value=o,this.dispatchEvent(new CustomEvent("zds-value-change",{detail:{value:o},bubbles:!0,composed:!0}))},this.onKeyDown=t=>{var u;if(!A.has(t.key))return;const e=t.target;if(!(e instanceof r)||e.parentElement!==this)return;const i=t.composedPath()[0];if(!(i instanceof HTMLElement)||!i.matches(".zds-accordion__trigger, .zds-accordion__control"))return;const a=this.items.filter(g=>!g.isDisabled),o=a.indexOf(e),s=a.length-1,d=t.key==="Home"?0:t.key==="End"?s:t.key==="ArrowDown"?o+1>s?0:o+1:o-1<0?s:o-1;t.preventDefault(),(u=a[d])==null||u.focusTrigger()},this.addEventListener("zds-accordion-toggle",this.onToggle),this.addEventListener("keydown",this.onKeyDown)}get items(){return[...this.children].filter(t=>t instanceof r)}sync(){const t=new Set(this.value);for(const e of this.items)e.selectable=this.selectable,e.rounded=this.rounded,e.inCard=this.inCard,e.groupDisabled=this.disabled,e.open=t.has(e.value)}updated(){this.sync()}render(){return p`<div
      part="container"
      class="zds-accordion"
      ?data-selectable=${this.selectable}
      ?data-rounded=${this.rounded}
      ?data-in-card=${this.inCard}
    >
      <slot @slotchange=${()=>this.sync()}></slot>
    </div>`}};l.styles=y;h([n({type:Boolean,reflect:!0,converter:_})],l.prototype,"selectable",2);h([n({type:Boolean,reflect:!0})],l.prototype,"rounded",2);h([n({type:Boolean,reflect:!0,attribute:"in-card",converter:_})],l.prototype,"inCard",2);h([n({type:Boolean,reflect:!0})],l.prototype,"multiple",2);h([n({type:Boolean,reflect:!0})],l.prototype,"disabled",2);h([n({type:Array})],l.prototype,"value",2);l=h([f("zds-accordion")],l);
