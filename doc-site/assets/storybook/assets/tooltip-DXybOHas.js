import{a as C,i as F,A as P,b as D}from"./lit-element-D_R2mqmO.js";import{n as l,t as S}from"./property-Dm4jgkQH.js";import{e as L}from"./query-BApjzB0v.js";const B=C`
  :host {
    display: inline-flex; /* not inline-block: no baseline strut under the bubble */
    vertical-align: middle;
  }
  :host([hidden]) {
    display: none;
  }
  /* Anchored: the bubble lives in the top layer, so the host takes no space. */
  :host([data-anchored]) {
    display: contents;
  }
  /* Closed: hidden outright, so the host — the trigger's aria-describedby
     target — is itself the hidden node a description may read through. */
  :host([data-anchored]:not([open]):not([data-closing])) {
    display: none;
  }

  /* ---- anatomy: bubble ------------------------------------------------- */
  .bubble {
    /* Pointer geometry. spec issue "Pointer isn't token sized": Figma draws a
       fixed 8x4 vector; here its depth is --space-2xs (4px, the bubble's own
       block padding) and its base twice that, so a theme that shrinks the
       bubble's padding shrinks the pointer with it. Drawn as a square of side
       depth*sqrt(2) rotated 45deg and half-buried in the bubble edge. */
    --zds-tooltip-pointer-depth: var(--space-2xs);
    --zds-tooltip-pointer-box: calc(var(--zds-tooltip-pointer-depth) * 1.41421);
    --zds-tooltip-pointer-tip: var(--radius-none);

    position: relative;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: var(--space-2xs) var(--space-sm);
    border-radius: var(--radius-sm);
    background: var(--surface-inverse);
    color: var(--foreground-inverse);

    /* spec issue "No max width or wrapping": Figma hugs a single line with no
       limit. Decision: wrap at 32ch of the label's own font (~230px at
       label/small 12px; it follows the type tokens, so it shrinks with them),
       never wider than the viewport less --space-sm each side. No token covers
       a max width, hence ch. */
    max-inline-size: min(32ch, 100vw - 2 * var(--space-sm));

    /* Shadow/medium: two drop shadows on shadow/soft. A filter rather than
       box-shadow so the pointer and the bubble cast one shadow as one shape. */
    filter:
      drop-shadow(var(--shadow-medium-x) var(--shadow-medium-y) var(--shadow-medium-blur) var(--shadow-soft))
      drop-shadow(var(--shadow-small-x) var(--shadow-small-y) var(--shadow-small-blur) var(--shadow-soft));
  }

  /* Anchored: a manual popover in the top layer, placed in viewport
     coordinates by the element. Resets the UA popover box. */
  .bubble[popover] {
    position: fixed;
    inset: auto;
    margin: 0;
    border: 0;
    overflow: visible;
    width: max-content;
  }
  .bubble[popover]:not(:popover-open) {
    display: none;
  }

  /* ---- anatomy: label -------------------------------------------------- */
  .label {
    position: relative; /* paints above the half of the pointer inside the bubble */
    font-family: var(--label-small-font-family), system-ui, sans-serif;
    font-size: var(--label-small-font-size);
    font-weight: var(--label-small-font-weight);
    line-height: var(--label-small-line-height);
    letter-spacing: var(--label-small-letter-spacing);
    white-space: normal;
    overflow-wrap: break-word;
    /* Centred per the spec on a single line, where it makes no difference;
       a wrapped label reads better ranged to the start edge. */
    text-align: start;
  }

  /* ---- anatomy: pointer ------------------------------------------------ */
  .pointer {
    position: absolute;
    box-sizing: border-box;
    width: var(--zds-tooltip-pointer-box);
    height: var(--zds-tooltip-pointer-box);
    background: var(--surface-inverse);
    transform: rotate(45deg);
    /* Centred on the edge by default; the positioner writes an inline
       left/top for the cross axis (aiming at the trigger after a shift). */
    left: calc(50% - var(--zds-tooltip-pointer-box) / 2);
    top: calc(50% - var(--zds-tooltip-pointer-box) / 2);
  }
  .pointer[data-side="top"] {          /* bubble above: tip down */
    top: calc(100% - var(--zds-tooltip-pointer-box) / 2);
    border-bottom-right-radius: var(--zds-tooltip-pointer-tip);
  }
  .pointer[data-side="bottom"] {       /* bubble below: tip up */
    top: calc(var(--zds-tooltip-pointer-box) / -2);
    border-top-left-radius: var(--zds-tooltip-pointer-tip);
  }
  .pointer[data-side="right"] {        /* bubble right: tip left */
    left: calc(var(--zds-tooltip-pointer-box) / -2);
    border-bottom-left-radius: var(--zds-tooltip-pointer-tip);
  }
  .pointer[data-side="left"] {         /* bubble left: tip right */
    left: calc(100% - var(--zds-tooltip-pointer-box) / 2);
    border-top-right-radius: var(--zds-tooltip-pointer-tip);
  }

  /* ---- shape ----------------------------------------------------------- */
  :host([shape="rounded"]) .bubble {
    border-radius: var(--radius-sm);
    /* Figma's rounded tip stops 3.586 short of the sharp 4 — exactly what a
       1px corner radius on the rotated square gives (r * (sqrt2 - 1)).
       No 1px radius token: half of --radius-xs (2px), so it scales with it. */
    --zds-tooltip-pointer-tip: calc(var(--radius-xs) / 2);
  }
  :host([shape="sharp"]) .bubble {
    border-radius: var(--radius-none);
    --zds-tooltip-pointer-tip: var(--radius-none);
  }

  /* Motion (owner decision; none in Figma): fades in while sliding toward
     the trigger, from the side away from the tip, and fades out, on
     animations/smooth. The slide is the pointer's depth (--space-2xs), read
     off the side the positioner placed the bubble on ([data-side]). display
     and overlay transition discretely, so the popover stays in the top layer
     until the fade-out ends; the host holds [data-closing] for that long. */
  .bubble[popover] {
    transition:
      opacity var(--animations-smooth),
      translate var(--animations-smooth),
      display var(--animations-smooth) allow-discrete,
      overlay var(--animations-smooth) allow-discrete;
  }
  .bubble[popover]:not(:popover-open) {
    opacity: 0;
  }
  @starting-style {
    .bubble[popover]:popover-open {
      opacity: 0;
    }
    .bubble[popover]:popover-open[data-side="top"] { translate: 0 calc(-1 * var(--space-2xs)); }
    .bubble[popover]:popover-open[data-side="bottom"] { translate: 0 var(--space-2xs); }
    .bubble[popover]:popover-open[data-side="left"] { translate: calc(-1 * var(--space-2xs)) 0; }
    .bubble[popover]:popover-open[data-side="right"] { translate: var(--space-2xs) 0; }
  }
  @media (prefers-reduced-motion: reduce) {
    .bubble[popover] {
      transition: none;
    }
  }
`;var N=Object.defineProperty,_=Object.getOwnPropertyDescriptor,n=(e,t,i,o)=>{for(var s=o>1?void 0:o?_(t,i):t,a=e.length-1,d;a>=0;a--)(d=e[a])&&(s=(o?d(t,i,s):d(s))||s);return o&&s&&N(t,i,s),s};function $(e){var o;const t=((o=getComputedStyle(e).transitionDuration.split(",")[0])==null?void 0:o.trim())??"0s",i=parseFloat(t);return Number.isFinite(i)?t.endsWith("ms")?i:i*1e3:0}const k={bottom:"top",top:"bottom",left:"right",right:"left"},O={top:"bottom",bottom:"top",left:"right",right:"left"},I=5,R=100,q="button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])";let M=0,r=class extends F{constructor(){super(...arguments),this.point="bottom",this.shape="rounded",this.open=!1,this.htmlFor=null,this.anchor=null,this.delay=600,this.closeDelay=0,this.noDescribe=!1,this.canOpen=null,this.anchorEl=null,this.describedEl=null,this.onAnchorEnter=e=>{e.pointerType!=="touch"&&(this.open?clearTimeout(this.timer):(!this.canOpen||this.canOpen())&&this.schedule(!0,this.delay))},this.onBubbleEnter=()=>{this.open&&clearTimeout(this.timer)},this.onLeave=()=>{this.schedule(!1,Math.max(this.closeDelay,R))},this.onFocusIn=()=>{var t;let e=document.activeElement;for(;(t=e==null?void 0:e.shadowRoot)!=null&&t.activeElement;)e=e.shadowRoot.activeElement;e!=null&&e.matches(":focus-visible")&&this.setOpen(!0)},this.onFocusOut=()=>this.setOpen(!1),this.onPress=()=>this.setOpen(!1),this.onKeydown=e=>{e.key==="Escape"&&this.open&&(e.stopPropagation(),this.setOpen(!1))},this.tracking=!1,this.place=()=>{const e=this.anchorEl,t=this.bubbleEl,i=this.pointerEl;if(!e||!t||!i)return;const o=e.getBoundingClientRect(),s=t.offsetWidth,a=t.offsetHeight,d=getComputedStyle(t),w=parseFloat(d.getPropertyValue("--space-2xs")),p=2*(Number.isFinite(w)?w:4),E=document.documentElement.clientWidth,x=document.documentElement.clientHeight,h=I,A=b=>b==="top"?o.top-p-a>=h:b==="bottom"?o.bottom+p+a<=x-h:b==="left"?o.left-p-s>=h:o.right+p+s<=E-h,u=k[this.point]??"top",c=A(u)||!A(O[u])?u:O[u],m=(b,z,T)=>Math.min(Math.max(b,z),Math.max(z,T)),v=i.offsetWidth,f=parseFloat(d.borderTopLeftRadius)||0;let g,y;c==="top"||c==="bottom"?(g=m(o.left+o.width/2-s/2,h,E-s-h),y=c==="top"?o.top-p-a:o.bottom+p,i.style.left=`${m(o.left+o.width/2-g-v/2,f,s-v-f)}px`,i.style.top=""):(y=m(o.top+o.height/2-a/2,h,x-a-h),g=c==="left"?o.left-p-s:o.right+p,i.style.top=`${m(o.top+o.height/2-y-v/2,f,a-v-f)}px`,i.style.left=""),t.style.left=`${g}px`,t.style.top=`${y}px`,t.dataset.side=c,i.dataset.side=c}}connectedCallback(){super.connectedCallback(),this.id||(this.id=`zds-tooltip-${++M}`),queueMicrotask(()=>this.bindAnchor())}disconnectedCallback(){super.disconnectedCallback(),this.unbindAnchor(),this.stopTracking(),clearTimeout(this.timer),this.endClosing()}willUpdate(e){e.has("anchor")||e.has("htmlFor")?this.bindAnchor():e.has("noDescribe")&&this.anchorEl&&(this.unbindAnchor(),this.bindAnchor())}updated(){this.sync()}resolveAnchor(){var t;if(this.anchor)return this.anchor;if(!this.htmlFor||!this.isConnected)return null;const e=this.getRootNode();return((t=e.getElementById)==null?void 0:t.call(e,this.htmlFor))??null}bindAnchor(){var o;const e=this.resolveAnchor();if(e===this.anchorEl||(this.unbindAnchor(),this.anchorEl=e,this.toggleAttribute("data-anchored",!!e),!e))return;if(e.addEventListener("pointerenter",this.onAnchorEnter),e.addEventListener("pointerleave",this.onLeave),e.addEventListener("focusin",this.onFocusIn),e.addEventListener("focusout",this.onFocusOut),e.addEventListener("pointerdown",this.onPress),this.noDescribe){this.requestUpdate();return}const t=(e.getAttribute("aria-describedby")??"").split(/\s+/).filter(Boolean);t.includes(this.id)||e.setAttribute("aria-describedby",[...t,this.id].join(" "));const i=(o=e.shadowRoot)==null?void 0:o.querySelector(q);i&&"ariaDescribedByElements"in i&&(i.ariaDescribedByElements=[this],this.describedEl=i),this.requestUpdate()}unbindAnchor(){var i;const e=this.anchorEl;if(!e)return;e.removeEventListener("pointerenter",this.onAnchorEnter),e.removeEventListener("pointerleave",this.onLeave),e.removeEventListener("focusin",this.onFocusIn),e.removeEventListener("focusout",this.onFocusOut),e.removeEventListener("pointerdown",this.onPress);const t=(e.getAttribute("aria-describedby")??"").split(/\s+/).filter(o=>o&&o!==this.id);t.length?e.setAttribute("aria-describedby",t.join(" ")):e.removeAttribute("aria-describedby"),this.describedEl&&(this.describedEl.ariaDescribedByElements=null),this.describedEl=null,this.anchorEl=null,this.removeAttribute("data-anchored");for(const o of[this.bubbleEl,this.pointerEl])o&&(o.style.left=o.style.top="",delete o.dataset.side);(i=this.bubbleEl)!=null&&i.matches(":popover-open")&&this.bubbleEl.hidePopover(),this.stopTracking()}setOpen(e){clearTimeout(this.timer),!(e&&this.canOpen&&!this.canOpen())&&e!==this.open&&(this.open=e,this.dispatchEvent(new CustomEvent("zds-open-change",{detail:{open:e},bubbles:!0,composed:!0})))}schedule(e,t){clearTimeout(this.timer),t<=0?this.setOpen(e):this.timer=setTimeout(()=>this.setOpen(e),t)}sync(){const e=this.bubbleEl;if(!e||!this.anchorEl||!e.showPopover)return;const t=e.matches(":popover-open");if(this.open&&!t)this.endClosing(),e.showPopover(),this.startTracking();else if(!this.open&&t){this.toggleAttribute("data-closing",!0),e.hidePopover(),this.stopTracking();const i=$(e);i?this.closingTimer=setTimeout(()=>this.endClosing(),i):this.endClosing()}this.open&&this.place()}endClosing(){clearTimeout(this.closingTimer),this.closingTimer=void 0,this.removeAttribute("data-closing")}startTracking(){this.tracking||(this.tracking=!0,window.addEventListener("scroll",this.place,{capture:!0,passive:!0}),window.addEventListener("resize",this.place,{passive:!0}),document.addEventListener("keydown",this.onKeydown,!0))}stopTracking(){this.tracking&&(this.tracking=!1,window.removeEventListener("scroll",this.place,{capture:!0}),window.removeEventListener("resize",this.place),document.removeEventListener("keydown",this.onKeydown,!0))}render(){const e=k[this.point]??"top",t=!!this.anchorEl;return D`<div
      class="bubble"
      part="bubble"
      role="tooltip"
      popover=${t?"manual":P}
      data-side=${e}
      @pointerenter=${this.onBubbleEnter}
      @pointerleave=${this.onLeave}
    ><span class="pointer" part="pointer" data-side=${e} aria-hidden="true"></span><span class="label"><slot></slot></span></div>`}};r.styles=B;n([l({type:String,reflect:!0})],r.prototype,"point",2);n([l({type:String,reflect:!0})],r.prototype,"shape",2);n([l({type:Boolean,reflect:!0})],r.prototype,"open",2);n([l({type:String,attribute:"for"})],r.prototype,"htmlFor",2);n([l({attribute:!1})],r.prototype,"anchor",2);n([l({type:Number})],r.prototype,"delay",2);n([l({type:Number,attribute:"close-delay"})],r.prototype,"closeDelay",2);n([l({type:Boolean,attribute:"no-describe"})],r.prototype,"noDescribe",2);n([l({attribute:!1})],r.prototype,"canOpen",2);n([L(".bubble")],r.prototype,"bubbleEl",2);n([L(".pointer")],r.prototype,"pointerEl",2);r=n([S("zds-tooltip")],r);
