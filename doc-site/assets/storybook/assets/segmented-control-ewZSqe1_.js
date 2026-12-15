import{a as p,i as m,A as d,b as u}from"./lit-element-D_R2mqmO.js";import{n as c,t as b}from"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";const f=p`

/* ---- 1. track ----------------------------------------------------------- */
.zds-segmented-control {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: var(--space-2xs);
  box-sizing: border-box;
  padding: var(--space-2xs);
  vertical-align: middle;
  border-radius: var(--radius-sm);
  background: var(--interactive-neutral-background-pressed);
  /* containing block for the indicator */
  position: relative;

  /* The chosen segment's fill and foreground, re-pointed by [data-inverse]. */
  --zds-seg-active-bg: var(--interactive-neutral-background-focused);
  --zds-seg-active-fg: var(--foreground-primary);

  /* --- motion (the active indicator) ------------------------------------ */
  /* The animations/spring token (size collection): 250ms on
     cubic-bezier(0.34, 1.36, 0.64, 1), shared with Switch. The owner's
     choice, overriding the spec's "0.15s ease-in" (spec issue "Motion values
     have no token" is resolved by the token). Used in the indicator's
     transition below. */
}
:host {
  display: inline-flex;
  vertical-align: middle;
}
:host([hidden]) {
  display: none;
}

/* ---- shape -------------------------------------------------------------- */
.zds-segmented-control[data-shape="sharp"],
.zds-segmented-control[data-shape="sharp"] .zds-segmented-control__segment,
.zds-segmented-control[data-shape="sharp"] .zds-segmented-control__indicator {
  border-radius: var(--radius-none);
}
.zds-segmented-control[data-shape="full"],
.zds-segmented-control[data-shape="full"] .zds-segmented-control__segment,
.zds-segmented-control[data-shape="full"] .zds-segmented-control__indicator {
  border-radius: var(--radius-pill);
}

/* ---- inverse (the spec's control Flavour=inverse) ------------------------ */
/* A lighter track with a border/default border, and a dark chosen segment
   with a foreground/inverse label. The border is counted in the size, as in
   Figma. Its weight is a raw 1 there (spec issue "Inverse border weight has
   no token"); stroke/thin carries the same value. */
.zds-segmented-control[data-inverse] {
  border: var(--stroke-thin) solid var(--border-default);
  background: var(--interactive-neutral-background-default);
  --zds-seg-active-bg: var(--interactive-inverse-background-focused);
  --zds-seg-active-fg: var(--foreground-inverse);
}

/* ---- 2. segment (the private _Segmented item) --------------------------- */
.zds-segmented-control__segment {
  --zds-seg-bg: transparent;
  --zds-seg-fg: var(--foreground-secondary);

  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  gap: var(--space-2xs);
  box-sizing: border-box;
  min-height: var(--control-sm);
  /* spec issue "Padding misstated": the metadata says space/md on both sides
     of the default flavour, but Figma binds space/md at the start and
     space/lg at the end, and the measured 80px width only adds up with the
     bound values. The bound tokens are kept — the smaller start padding
     optically balances the glyph's side bearing against the label's end. */
  padding: var(--space-2xs) var(--space-lg) var(--space-2xs) var(--space-md);
  border-radius: var(--radius-sm);
  background: var(--zds-seg-bg);
  color: var(--zds-seg-fg);
  cursor: pointer;
  outline: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  /* positioned so it paints above the absolutely positioned indicator */
  position: relative;
}

/* ---- active indicator (intent only in Figma) ---------------------------- */
/* Spec Motion: "The active background moves in 0.15s ease-in transition
   between item in the control. Active background is not tied to the
   segmented item but bound to the control." (Timing and curve are
   overridden by the owner; see the track's motion block.) One element on the track, sized
   and placed over the chosen segment from --zds-seg-indicator-{x,y,w,h},
   which the component measures. Hidden until the first measurement
   ([data-indicator]); until then the chosen segment carries the fill itself.
   The (stale) _Segmented item metadata still says "no movement" — spec issue
   "Control and segment metadata disagree on motion"; the control wins. */
.zds-segmented-control__indicator {
  display: none;
  position: absolute;
  /* Physical offsets from the track's padding box, measured by the
     component, so RTL needs no mirroring here. */
  top: 0;
  left: 0;
  width: var(--zds-seg-indicator-w, 0);
  height: var(--zds-seg-indicator-h, 0);
  transform: translate(var(--zds-seg-indicator-x, 0), var(--zds-seg-indicator-y, 0));
  border-radius: var(--radius-sm);
  background: var(--zds-seg-active-bg);
  pointer-events: none;
}
.zds-segmented-control[data-indicator] .zds-segmented-control__indicator {
  display: block;
}
/* Only a change of chosen option slides ([data-sliding]); the first
   placement lands in place. Timing and curve: see the track's motion block. */
.zds-segmented-control[data-sliding] .zds-segmented-control__indicator {
  transition:
    transform var(--animations-spring),
    width var(--animations-spring),
    height var(--animations-spring);
}
@media (prefers-reduced-motion: reduce) {
  .zds-segmented-control[data-sliding] .zds-segmented-control__indicator {
    transition: none;
  }
}

/* ---- flavour ------------------------------------------------------------ */
/* Text only and icon only bind a space/sm gap that has a single child to
   separate (spec note), so it is not restated here. */
.zds-segmented-control__segment[data-flavour="text-only"],
.zds-segmented-control__segment[data-flavour="icon-only"] {
  padding-inline: var(--space-lg);
}

/* ---- 3. icon & 4. label ------------------------------------------------- */
.zds-segmented-control__icon {
  flex: none;
}
.zds-segmented-control__label {
  white-space: nowrap;
  font-family: var(--label-medium-font-family), system-ui, sans-serif;
  font-size: var(--label-medium-font-size);
  font-weight: var(--label-medium-font-weight);
  line-height: var(--label-medium-line-height);
  letter-spacing: var(--label-medium-letter-spacing);
}

/* ---- state -------------------------------------------------------------- */
/* hover: an unchosen label to foreground/primary, no fill (as drawn). */
.zds-segmented-control__segment:hover:not([data-disabled]):not([data-checked]) {
  --zds-seg-fg: var(--foreground-primary);
}
/* pressed (not designed — spec issue "No focus, pressed or disabled
   design"): an unchosen segment takes interactive/neutral/background/hover
   while held, a half-step from the track (…/pressed) toward the chosen fill
   (…/focused), so the press previews the selection it is about to make. */
.zds-segmented-control__segment:active:not([data-disabled]):not([data-checked]) {
  --zds-seg-bg: var(--interactive-neutral-background-hover);
  --zds-seg-fg: var(--foreground-primary);
}
/* active (the chosen segment): label colour; the fill is the track's
   indicator once measured, the segment's own fill before that. */
.zds-segmented-control__segment[data-checked] {
  --zds-seg-bg: var(--zds-seg-active-bg);
  --zds-seg-fg: var(--zds-seg-active-fg);
  cursor: default;
}
.zds-segmented-control[data-indicator] .zds-segmented-control__segment[data-checked] {
  --zds-seg-bg: transparent;
}
/* focus (not designed — same spec issue): the library's focus ring, a
   stroke/thick border/focus outline as on Button and Radio. It sits in the
   track's space/2xs gap and padding, so it never overlaps a neighbour. */
.zds-segmented-control__segment:focus-visible {
  outline: var(--stroke-thick) solid var(--border-focus);
  outline-offset: 0;
}
/* disabled (not designed — same spec issue): the neutral disabled
   foreground, as on Chip and Radio. A disabled chosen segment keeps its fill
   so the control still shows which option is in force; in inverse that fill
   is interactive/inverse/background/disabled, so the disabled label stays
   readable on it. */
.zds-segmented-control__segment[data-disabled] {
  --zds-seg-fg: var(--interactive-neutral-foreground-disabled);
  cursor: not-allowed;
}
.zds-segmented-control[data-inverse]:has(.zds-segmented-control__segment[data-disabled][data-checked]) {
  --zds-seg-active-bg: var(--interactive-inverse-background-disabled);
}

@media (forced-colors: active) {
  .zds-segmented-control {
    border: var(--stroke-thin) solid CanvasText;
  }
  /* No sliding indicator here: the chosen segment keeps its own fill. */
  .zds-segmented-control[data-indicator] .zds-segmented-control__indicator {
    display: none;
  }
  .zds-segmented-control .zds-segmented-control__segment[data-checked],
  .zds-segmented-control[data-indicator] .zds-segmented-control__segment[data-checked] {
    --zds-seg-bg: var(--zds-seg-active-bg);
    outline: var(--stroke-thin) solid Highlight;
  }
}
`;var z=Object.defineProperty,y=Object.getOwnPropertyDescriptor,l=(t,e,a,n)=>{for(var s=n>1?void 0:n?y(e,a):e,r=t.length-1,o;r>=0;r--)(o=t[r])&&(s=(n?o(e,a,s):o(s))||s);return n&&s&&z(e,a,s),s};function k(t,e){return e==="text-only"||!t.icon?"text-only":e}function _(t,e){var n;const a=t.filter(s=>!s.disabled);return a.some(s=>s.value===e)?e:a.length?a[0].value:t.some(s=>s.value===e)?e:(n=t[0])==null?void 0:n.value}const v={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};let i=class extends m{constructor(){super(),this.options=[],this.value="",this.shape="rounded",this.inverse=!1,this.flavour="default",this.disabled=!1,this.label=null,this.name=null,this.defaultValue="",this.resizeObserver=null,this.internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.defaultValue=this.value,this.hasUpdated&&this.observeSegments()}disconnectedCallback(){var t;super.disconnectedCallback(),(t=this.resizeObserver)==null||t.disconnect(),this.resizeObserver=null}willUpdate(t){if(t.has("value")||t.has("options")){const e=_(this.options,this.value);e!==void 0&&e!==this.value&&(this.value=e)}}updated(t){this.internals.setFormValue(this.value||null),(t.has("options")||t.has("flavour")||!this.resizeObserver)&&this.observeSegments(),this.placeIndicator(this.placed===void 0?!1:this.placed!==this.value||void 0)&&(this.placed=this.value)}get track(){return this.renderRoot.querySelector(".zds-segmented-control")}observeSegments(){var e;const t=this.track;!t||typeof ResizeObserver>"u"||((e=this.resizeObserver)==null||e.disconnect(),this.resizeObserver=new ResizeObserver(()=>this.placeIndicator()),this.resizeObserver.observe(t),this.segments.forEach(a=>this.resizeObserver.observe(a)))}placeIndicator(t){const e=this.track;if(!e)return!1;const a=this.segments[this.options.findIndex(g=>g.value===this.value)];if(!a)return e.removeAttribute("data-indicator"),!1;const n=e.getBoundingClientRect(),s=a.getBoundingClientRect(),r=s.left-n.left-e.clientLeft,o=s.top-n.top-e.clientTop;t!==void 0&&e.toggleAttribute("data-sliding",t);const h=e.style;return h.setProperty("--zds-seg-indicator-x",`${r}px`),h.setProperty("--zds-seg-indicator-y",`${o}px`),h.setProperty("--zds-seg-indicator-w",`${s.width}px`),h.setProperty("--zds-seg-indicator-h",`${s.height}px`),e.setAttribute("data-indicator",""),!0}get segments(){return[...this.renderRoot.querySelectorAll(".zds-segmented-control__segment")]}isDisabled(t){return this.disabled||!!t.disabled}choose(t){this.isDisabled(t)||t.value===this.value||(this.value=t.value,this.dispatchEvent(new CustomEvent("zds-value-change",{detail:{value:t.value},bubbles:!0,composed:!0})))}onKeyDown(t,e){var r;if(t.key===" "){t.preventDefault(),this.choose(this.options[e]);return}if(!(t.key in v))return;t.preventDefault();const a=getComputedStyle(this).direction==="rtl"&&(t.key==="ArrowLeft"||t.key==="ArrowRight"),n=v[t.key]*(a?-1:1),s=this.options.length;for(let o=1;o<=s;o++){const h=(e+n*o+s*s)%s,g=this.options[h];if(!this.isDisabled(g)){(r=this.segments[h])==null||r.focus(),this.choose(g);return}}}formResetCallback(){this.value=this.defaultValue}formDisabledCallback(t){this.disabled=t}render(){const t=this.options.find(e=>e.value===this.value)??this.options.find(e=>!this.isDisabled(e));return u`<div
      part="track"
      class="zds-segmented-control"
      role="radiogroup"
      aria-label=${this.label??d}
      aria-disabled=${this.disabled?"true":d}
      data-shape=${this.shape}
      data-inverse=${this.inverse?"":d}
      data-flavour=${this.flavour}
    >
      <span class="zds-segmented-control__indicator" aria-hidden="true"></span>
      ${this.options.map((e,a)=>{const n=k(e,this.flavour),s=e.value===this.value,r=this.isDisabled(e);return u`<span
          part="segment"
          class="zds-segmented-control__segment"
          role="radio"
          tabindex=${e===t?0:-1}
          aria-checked=${s?"true":"false"}
          aria-disabled=${r?"true":d}
          aria-label=${n==="icon-only"?e.label:d}
          title=${n==="icon-only"?e.label:d}
          data-flavour=${n}
          data-checked=${s?"":d}
          data-disabled=${r?"":d}
          @click=${()=>this.choose(e)}
          @keydown=${o=>this.onKeyDown(o,a)}
        >
          ${e.icon&&n!=="text-only"?u`<zds-icon class="zds-segmented-control__icon" name=${e.icon} size="small" .iconStyle=${"rounded"}></zds-icon>`:d}
          ${n!=="icon-only"?u`<span class="zds-segmented-control__label">${e.label}</span>`:d}
        </span>`})}
    </div>`}};i.styles=f;i.formAssociated=!0;l([c({type:Array})],i.prototype,"options",2);l([c({type:String})],i.prototype,"value",2);l([c({type:String,reflect:!0})],i.prototype,"shape",2);l([c({type:Boolean,reflect:!0})],i.prototype,"inverse",2);l([c({type:String,reflect:!0})],i.prototype,"flavour",2);l([c({type:Boolean,reflect:!0})],i.prototype,"disabled",2);l([c({type:String})],i.prototype,"label",2);l([c({type:String})],i.prototype,"name",2);i=l([b("zds-segmented-control")],i);
