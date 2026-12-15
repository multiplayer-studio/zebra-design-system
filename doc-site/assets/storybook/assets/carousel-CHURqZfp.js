import{a as b,i as f,A as p,b as u}from"./lit-element-D_R2mqmO.js";import{n,t as v}from"./property-Dm4jgkQH.js";import{e as g}from"./query-BApjzB0v.js";import{d as m}from"./chip-C5ZXw1wG.js";import"./icon-button-DyM33cAH.js";const x=b`

/* ---- host: a container, so slides size to it ---------------------------- */
:host {
  /* The widest a slide gets. Seven control/lg unless the caller sets it. */
  --zds-carousel-slide: calc(var(--control-lg) * 7);
  /* The width in use: never wider than the container less a peek of the next slide on each side. */
  --zds-carousel-slide-used: min(var(--zds-carousel-slide), calc(100cqi - var(--space-2xl) * 2));
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  box-sizing: border-box;
  inline-size: 100%;
  min-inline-size: 0;
}
:host([hidden]) {
  display: none;
}

/* ---- viewport: holds the track and floats the chevron buttons over it --- */
.viewport {
  position: relative;
  min-inline-size: 0;
}
/* The chevron buttons (showArrows): Icon Buttons at the middle of each side, lifted off the cards by a shadow. */
.arrow {
  position: absolute;
  inset-block-start: 50%;
  translate: 0 -50%;
  z-index: 1;
}
.arrow::part(button) {
  box-shadow: var(--shadow-medium-x) var(--shadow-medium-y) var(--shadow-medium-blur) var(--shadow-soft);
}
.arrow--previous {
  inset-inline-start: var(--space-xs);
}
.arrow--next {
  inset-inline-end: var(--space-xs);
}
/* Nowhere to go: the button steps aside, so it never covers the first or last card for nothing. */
.arrow[disabled] {
  visibility: hidden;
}
/* Previous points back and next points on, whichever way the page reads. */
:host(:dir(rtl)) .arrow {
  scale: -1 1;
}

/* ---- track: a native scroller that snaps a slide to the centre ---------- */
.track {
  display: flex;
  align-items: stretch;
  gap: var(--space-md);
  box-sizing: border-box;
  /* Room either side so the first and last slides can reach the centre. */
  padding-inline: calc((100cqi - var(--zds-carousel-slide-used)) / 2);
  /* Clear of the focus ring and the cards' own edges. */
  padding-block: var(--space-2xs);
  overflow-x: auto;
  overflow-y: hidden;
  overscroll-behavior-x: contain;
  scroll-snap-type: x mandatory;
  scrollbar-width: none;
  -webkit-overflow-scrolling: touch;
  /* Side slides bring themselves to the centre when pressed. */
  cursor: pointer;
  outline: none;
}
.track::-webkit-scrollbar {
  display: none;
}

/* ---- slide: one slotted child, stretched to the tallest in the row ------ */
/* 100% is the track less its side padding, which is the slide width in use. */
::slotted(*) {
  flex: none;
  box-sizing: border-box;
  inline-size: 100%;
  min-inline-size: 0;
  scroll-snap-align: center;
  scroll-snap-stop: always;
  /* Side slides step back. */
  opacity: 0.6;
  transform: scale(0.94);
  transition: opacity var(--animations-smooth), transform var(--animations-smooth);
  user-select: none;
}
::slotted([data-current]) {
  opacity: 1;
  transform: none;
  cursor: auto;
  user-select: auto;
}

/* ---- state -------------------------------------------------------------- */
.track:focus-visible {
  outline: var(--stroke-thick) solid var(--focus-outline);
  outline-offset: calc(var(--stroke-thick) * -1);
  border-radius: var(--radius-sm);
}
/* Mouse drag, and a move to another slide: snapping waits until the track is at rest. */
.track:is([data-dragging], [data-moving]) {
  scroll-snap-type: none;
}
.track[data-dragging] {
  cursor: grabbing;
  user-select: none;
}
.track[data-dragging] ::slotted(*) {
  pointer-events: none;
}
@media (prefers-reduced-motion: reduce) {
  ::slotted(*) {
    transition: none;
  }
}
`,w=b`
:host {
  display: flex;
  justify-content: center;
  max-inline-size: 100%;
}
:host([hidden]) {
  display: none;
}

/* Every dot keeps its size and place. The pill is one element moved by
   --zds-carousel-progress, so it follows a swipe and never pushes the dots around. */
.indicators {
  --zds-carousel-direction: 1;
  position: relative;
  display: flex;
  max-inline-size: 100%;
  gap: var(--space-none);
}
:host(:dir(rtl)) .indicators {
  --zds-carousel-direction: -1;
}

/* The button is the target (control/xs); the dot is drawn inside it. Dots share the row and narrow together when there are many. */
.dot {
  display: inline-grid;
  place-items: center;
  flex: 1 1 var(--control-xs);
  box-sizing: border-box;
  block-size: var(--control-xs);
  inline-size: var(--control-xs);
  min-inline-size: var(--space-sm);
  margin: 0;
  padding: var(--space-none);
  border: 0;
  border-radius: var(--radius-pill);
  background: none;
  cursor: pointer;
  outline: none;
  -webkit-tap-highlight-color: transparent;
}
.dot::before {
  content: "";
  inline-size: var(--space-sm);
  max-inline-size: 100%;
  block-size: var(--space-sm);
  border-radius: var(--radius-pill);
  background: var(--interactive-neutral-foreground-disabled);
  transition: background-color var(--animations-smooth);
}

/* One dot's worth of the row, moved a whole dot per slide. The pill is drawn inside it. */
.thumb {
  position: absolute;
  inset-block: 0;
  inset-inline-start: 0;
  display: grid;
  place-items: center;
  inline-size: calc(100% / var(--zds-carousel-count, 1));
  transform: translateX(calc(var(--zds-carousel-progress, 0) * var(--zds-carousel-direction) * 100%));
  pointer-events: none;
  will-change: transform;
}
.thumb::before {
  content: "";
  inline-size: var(--space-xl);
  max-inline-size: 100%;
  block-size: var(--space-sm);
  border-radius: var(--radius-pill);
  background: var(--interactive-neutral-foreground-default);
}

@media (hover: hover) {
  .dot:not([aria-current="true"]):hover::before {
    background: var(--interactive-inverse-background-hover);
  }
}
.dot:focus-visible {
  outline: var(--stroke-thick) solid var(--focus-outline);
}
@media (prefers-reduced-motion: reduce) {
  .dot::before {
    transition: none;
  }
}
`;var k=Object.defineProperty,y=Object.getOwnPropertyDescriptor,h=(t,e,s,i)=>{for(var r=i>1?void 0:i?y(e,s):e,l=t.length-1,c;l>=0;l--)(c=t[l])&&(r=(i?c(e,s,r):c(r))||r);return i&&r&&k(e,s,r),r};let d=class extends f{constructor(){super(...arguments),this.count=0,this.index=0,this.label="Slides",this.indicatorLabel=t=>`Go to slide ${t+1}`,this.linked=null,this.at=null,this.onState=t=>{const e=t.detail;this.count=e.count,this.index=e.index,this.setProgress(e.progress)}}setProgress(t){var e;this.at=t,(e=this.renderRoot.querySelector(".indicators"))==null||e.style.setProperty("--zds-carousel-progress",String(t))}link(){var s;if(this.unlink(),!this.htmlFor)return;const t=this.getRootNode(),e=(s=t.getElementById)==null?void 0:s.call(t,this.htmlFor);e&&(this.linked=e,e.addEventListener("zds-carousel-state",this.onState),customElements.whenDefined(e.localName).then(()=>{this.linked===e&&(this.count=e.count,this.index=e.index,this.setProgress(e.progress))}))}unlink(){var t;(t=this.linked)==null||t.removeEventListener("zds-carousel-state",this.onState),this.linked=null}connectedCallback(){super.connectedCallback(),this.link()}disconnectedCallback(){this.unlink(),super.disconnectedCallback()}updated(t){t.has("htmlFor")&&this.isConnected&&this.link(),t.has("index")&&this.at===null?(this.setProgress(this.index),this.at=null):this.at!==null&&this.setProgress(this.at)}select(t){var e;this.dispatchEvent(new CustomEvent("zds-select",{detail:{index:t},bubbles:!0,composed:!0})),(e=this.linked)==null||e.goTo(t)}render(){return this.count<2?p:u`<div part="indicators" class="indicators" role="group" aria-label=${this.label} style="--zds-carousel-count:${this.count}">
      ${Array.from({length:this.count},(t,e)=>u`<button
          type="button"
          class="dot"
          aria-label=${this.indicatorLabel(e,this.count)}
          aria-current=${e===this.index?"true":p}
          @click=${()=>this.select(e)}
        ></button>`)}
      <!-- The pill that marks the current slide. It slides with the track, so it is not a dot's own state. -->
      <span class="thumb" aria-hidden="true"></span>
    </div>`}};d.styles=w;h([n({type:Number})],d.prototype,"count",2);h([n({type:Number})],d.prototype,"index",2);h([n({type:String,attribute:"for"})],d.prototype,"htmlFor",2);h([n({type:String})],d.prototype,"label",2);h([n({attribute:!1})],d.prototype,"indicatorLabel",2);d=h([v("zds-carousel-indicators")],d);var z=Object.defineProperty,T=Object.getOwnPropertyDescriptor,a=(t,e,s,i)=>{for(var r=i>1?void 0:i?T(e,s):e,l=t.length-1,c;l>=0;l--)(c=t[l])&&(r=(i?c(e,s,r):c(r))||r);return i&&r&&z(e,s,r),r};const C=4,S=40,$=140;let o=class extends f{constructor(){super(...arguments),this.label="",this.index=0,this.showIndicators=!0,this.showArrows=!1,this.previousLabel="Previous slide",this.nextLabel="Next slide",this.slideLabel=(t,e)=>`${t+1} of ${e}`,this.slides=[],this.progress=0,this.target=null,this.frame=0,this.drag=null,this.suppressClick=!1,this.started=!1,this.settle=()=>{this.target=null,this.track.removeAttribute("data-moving"),!this.drag&&(this.track.removeAttribute("data-dragging"),this.setCurrent(this.nearest()))},this.onScroll=()=>{clearTimeout(this.settleTimer),this.settleTimer=setTimeout(this.settle,$),!this.frame&&(this.frame=requestAnimationFrame(()=>{this.frame=0,this.paintProgress(),this.target===null&&this.setCurrent(this.nearest())}))},this.onPointerDown=t=>{t.pointerType!=="mouse"||t.button!==0||(this.drag={x:t.clientX,scroll:this.track.scrollLeft,from:this.index,moved:!1,id:t.pointerId})},this.onPointerMove=t=>{const e=this.drag;if(!e||t.pointerId!==e.id)return;const s=t.clientX-e.x;if(!e.moved){if(Math.abs(s)<C)return;e.moved=!0,this.track.setAttribute("data-dragging",""),this.track.setPointerCapture(t.pointerId)}this.track.scrollLeft=e.scroll-s},this.endDrag=t=>{const e=this.drag;if(!e||t.pointerId!==e.id||(this.drag=null,!e.moved))return;this.suppressClick=!0,setTimeout(()=>this.suppressClick=!1,0);const s=t.clientX-e.x;let i=this.nearest();if(i===e.from&&Math.abs(s)>S){const r=this.track.scrollLeft>e.scroll,l=getComputedStyle(this.track).direction==="rtl";i=e.from+(r!==l?1:-1)}this.goTo(i),this.target===null&&this.track.removeAttribute("data-dragging")},this.onClickCapture=t=>{if(this.suppressClick){t.preventDefault(),t.stopPropagation();return}const e=this.slides.findIndex(s=>{const i=s.getBoundingClientRect();return t.clientX>=i.left&&t.clientX<=i.right&&t.clientY>=i.top&&t.clientY<=i.bottom});e>=0&&e!==this.index&&(t.preventDefault(),t.stopPropagation(),this.goTo(e))},this.onKeyDown=t=>{if(t.composedPath()[0]!==this.track)return;const e=getComputedStyle(this.track).direction==="rtl",s=t.key==="ArrowRight"?1:t.key==="ArrowLeft"?-1:0;if(s)this.goTo(this.index+(e?-s:s));else if(t.key==="Home")this.goTo(0);else if(t.key==="End")this.goTo(this.count-1);else return;t.preventDefault()},this.onSlotChange=t=>{this.slides=t.target.assignedElements({flatten:!0}),this.index=this.clamp(this.index),this.markSlides(),this.requestUpdate(),this.updateComplete.then(()=>{this.scrollToSlide(this.index,!1),this.target=null,this.paintProgress(),this.started=!0})}}get count(){return this.slides.length}goTo(t,e=!0){const s=this.clamp(t);s!==this.index&&(this.index=s,this.announce()),this.scrollToSlide(s,e)}previous(){this.goTo(this.index-1)}next(){this.goTo(this.index+1)}clamp(t){return Math.min(Math.max(t,0),Math.max(this.count-1,0))}announce(){this.dispatchEvent(new CustomEvent("zds-index-change",{detail:{index:this.index},bubbles:!0,composed:!0}))}tell(){const t={index:this.index,count:this.count,progress:this.progress};this.dispatchEvent(new CustomEvent("zds-carousel-state",{detail:t}))}offsetTo(t){const e=this.track.getBoundingClientRect(),s=t.getBoundingClientRect();return s.left+s.width/2-(e.left+e.width/2)}nearest(){let t=0,e=1/0;return this.slides.forEach((s,i)=>{const r=Math.abs(this.offsetTo(s));r<e&&(e=r,t=i)}),t}paintProgress(){var i;const t=this.slides;if(!t.length||!this.track)return;const e=t.length>1?this.offsetTo(t[1])-this.offsetTo(t[0]):0,s=e?-this.offsetTo(t[0])/e:0;this.progress=Math.min(Math.max(s,0),t.length-1),(i=this.indicators)==null||i.setProgress(this.progress),this.tell()}scrollToSlide(t,e){const s=this.slides[t];if(!this.track||!s)return;const i=this.offsetTo(s);if(Math.abs(i)<1){this.target=null;return}this.target=t;const r=e&&!(typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion: reduce)").matches);this.track.setAttribute("data-moving",""),this.track.scrollBy({left:i,behavior:r?"smooth":"instant"})}setCurrent(t){t!==this.index&&(this.index=t,this.announce())}markSlides(){this.slides.forEach((t,e)=>{t.toggleAttribute("data-current",e===this.index),t.inert=e!==this.index,t.setAttribute("role","group"),t.setAttribute("aria-roledescription","slide"),t.setAttribute("aria-label",this.slideLabel(e,this.count))})}connectedCallback(){super.connectedCallback(),this.setAttribute("role","group"),this.setAttribute("aria-roledescription","carousel")}disconnectedCallback(){var t;(t=this.ro)==null||t.disconnect(),cancelAnimationFrame(this.frame),clearTimeout(this.settleTimer),super.disconnectedCallback()}firstUpdated(){this.track.addEventListener("scroll",this.onScroll,{passive:!0}),typeof ResizeObserver=="function"&&(this.ro=new ResizeObserver(()=>{this.scrollToSlide(this.index,!1),this.paintProgress()}),this.ro.observe(this.track))}willUpdate(t){t.has("index")&&(this.index=this.count?this.clamp(Number(this.index)||0):Math.max(Number(this.index)||0,0))}updated(t){t.has("label")&&(this.label?this.setAttribute("aria-label",this.label):this.removeAttribute("aria-label")),t.has("slideSize")&&(this.slideSize?this.style.setProperty("--zds-carousel-slide",this.slideSize):this.style.removeProperty("--zds-carousel-slide")),(t.has("index")||t.has("slideLabel"))&&(this.markSlides(),this.started&&this.target===null&&this.slides[this.index]&&Math.abs(this.offsetTo(this.slides[this.index]))>=1&&this.nearest()!==this.index&&this.scrollToSlide(this.index,!0),this.tell())}render(){const t=this.showArrows&&this.count>1;return u`<div class="viewport">
        <div
          part="track"
          class="track"
          tabindex="0"
          @pointerdown=${this.onPointerDown}
          @pointermove=${this.onPointerMove}
          @pointerup=${this.endDrag}
          @pointercancel=${this.endDrag}
          @click=${{handleEvent:this.onClickCapture,capture:!0}}
          @dragstart=${e=>e.preventDefault()}
          @keydown=${this.onKeyDown}
        >
          <slot @slotchange=${this.onSlotChange}></slot>
        </div>
        ${t?u`<zds-icon-button class="arrow arrow--previous" flavour="contrast" shape="full" icon="chevron-left" label=${this.previousLabel} ?disabled=${this.index<=0} @click=${()=>this.previous()}></zds-icon-button>
              <zds-icon-button class="arrow arrow--next" flavour="contrast" shape="full" icon="chevron-right" label=${this.nextLabel} ?disabled=${this.index>=this.count-1} @click=${()=>this.next()}></zds-icon-button>`:p}
      </div>
      ${this.showIndicators?u`<zds-carousel-indicators
            .count=${this.count}
            .index=${this.index}
            .indicatorLabel=${this.indicatorLabel??(e=>`Go to slide ${e+1}`)}
            @zds-select=${e=>this.goTo(e.detail.index)}
          ></zds-carousel-indicators>`:p}`}};o.styles=x;a([n({type:String})],o.prototype,"label",2);a([n({type:Number})],o.prototype,"index",2);a([n({type:Boolean,attribute:"show-indicators",reflect:!0,converter:m})],o.prototype,"showIndicators",2);a([n({type:Boolean,attribute:"show-arrows",reflect:!0})],o.prototype,"showArrows",2);a([n({type:String,attribute:"slide-size"})],o.prototype,"slideSize",2);a([n({type:String,attribute:"previous-label"})],o.prototype,"previousLabel",2);a([n({type:String,attribute:"next-label"})],o.prototype,"nextLabel",2);a([n({attribute:!1})],o.prototype,"slideLabel",2);a([n({attribute:!1})],o.prototype,"indicatorLabel",2);a([g(".track")],o.prototype,"track",2);a([g("zds-carousel-indicators")],o.prototype,"indicators",2);o=a([v("zds-carousel")],o);
