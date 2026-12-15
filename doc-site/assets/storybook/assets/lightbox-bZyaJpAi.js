import{a as y,i as x,b as r,A as h}from"./lit-element-D_R2mqmO.js";import{n as d,t as k}from"./property-Dm4jgkQH.js";import{r as b}from"./state-Dil1y_mb.js";import{e as v}from"./query-BApjzB0v.js";import"./icon-D1eK0fjK.js";import"./icon-button-DyM33cAH.js";import{d as p}from"./chip-C5ZXw1wG.js";import{u as f,d as z,l as $}from"./dialog-Bz1l-zyx.js";import{l as C,r as F}from"./scrim-BNg1VOTC.js";const D=y`
  :host {
    display: inline-block;
    vertical-align: top;
  }
  :host([hidden]) {
    display: none;
  }

  /* ---- backdrop (as Dialog's: a <zds-scrim> at tone scrim) ---------------- */
  dialog::backdrop {
    background: transparent;
  }

  /* ---- panel --------------------------------------------------------------- */
  .panel {
    /* Wider than Dialog: media wants room. Override --zds-lightbox-width to
       taste; never wider than the viewport less --space-page each side. */
    --zds-lightbox-width: calc(var(--control-lg) * 16);

    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
    inline-size: min(var(--zds-lightbox-width), 100vw - 2 * var(--space-page));
    max-inline-size: none;
    max-block-size: calc(100dvh - 2 * var(--space-page));
    padding: var(--space-md);
    border: var(--stroke-thin) solid var(--border-default);
    border-radius: var(--radius-element-md);
    background: var(--surface-overlay);
    color: var(--foreground-primary);
    /* As Dialog: shadow/large on shadow/soft so the panel reads as raised. */
    box-shadow: var(--shadow-large-x) var(--shadow-large-y) var(--shadow-large-blur) var(--shadow-soft);
    outline: none;
  }
  dialog.panel {
    position: fixed;
    inset: 0;
    margin: auto;
    block-size: fit-content;
  }
  dialog.panel:not([open]) {
    display: none;
  }
  .panel.inline {
    position: relative;
  }
  :host([shape="sharp"]) .panel {
    border-radius: var(--radius-none);
  }

  /* ---- toolbar: name, counter, actions ------------------------------------- */
  .toolbar {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
  }
  .name {
    flex: 1 1 auto;
    min-inline-size: 0;
    margin: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-family: var(--title-medium-font-family), system-ui, sans-serif;
    font-size: var(--title-medium-font-size);
    font-weight: var(--title-medium-font-weight);
    line-height: var(--title-medium-line-height);
    letter-spacing: var(--title-medium-letter-spacing);
  }
  .counter {
    flex: none;
    color: var(--foreground-secondary);
    font-family: var(--body-medium-font-family), system-ui, sans-serif;
    font-size: var(--body-medium-font-size);
    line-height: var(--body-medium-line-height);
    font-variant-numeric: tabular-nums;
  }
  .actions {
    display: flex;
    flex: none;
    align-items: center;
    gap: var(--space-2xs);
  }

  /* ---- stage ---------------------------------------------------------------- */
  /* The media well: surface/subtle sets the content apart from the panel (the
     Figma binding, settled 2026-11-10); the nav floats at the sides over it. */
  .stage {
    position: relative;
    display: grid;
    place-items: center;
    min-block-size: calc(var(--control-lg) * 6);
    overflow: hidden;
    border-radius: var(--radius-element-sm);
    background: var(--surface-subtle);
  }
  :host([shape="sharp"]) .stage {
    border-radius: var(--radius-none);
  }
  /* The track holds one full-width slot per item and slides to the current
     one, so paging moves what is already mounted instead of swapping it —
     nothing reloads, nothing flickers. Each slot centres its content.
     Pinned to the stage, not sized by its content: a percentage height here
     would resolve against the grid row, which the tallest slot (the 70vh
     document) inflates past the stage — the track then overflows and every
     slot centres against the oversized box instead of the visible window. */
  .track {
    position: absolute;
    inset: 0;
    display: flex;
  }
  .slot {
    flex: 0 0 100%;
    display: grid;
    place-items: center;
    overflow: hidden;
  }

  .media {
    display: block;
    max-inline-size: 100%;
    max-block-size: 70vh;
    object-fit: contain;
    /* Elevation: the content floats over the stage, as the dropdown and
       snackbar are raised — shadow/medium on shadow/soft (the panel itself
       carries Dialog's shadow/large). */
    box-shadow: var(--shadow-medium-x) var(--shadow-medium-y) var(--shadow-medium-blur) var(--shadow-soft);
  }
  /* Video fills the stage's width where it can; the height cap contains it,
     and object-fit keeps the picture's own ratio inside the player box. */
  video.media {
    inline-size: 100%;
    block-size: auto;
  }
  .document {
    inline-size: 100%;
    block-size: 70vh;
    border: 0;
    box-shadow: var(--shadow-medium-x) var(--shadow-medium-y) var(--shadow-medium-blur) var(--shadow-soft);
  }

  /* Previous / next: floating at the sides, vertically centred. */
  .prev,
  .next {
    position: absolute;
    inset-block-start: 50%;
    translate: 0 -50%;
  }
  .prev {
    inset-inline-start: var(--space-sm);
  }
  .next {
    inset-inline-end: var(--space-sm);
  }

  /* ---- unpreviewable: a drawn file sheet ------------------------------------ */
  .unpreviewable {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-md);
    padding: var(--space-3xl) var(--space-xl);
  }
  /* The sheet: a portrait card with a folded corner, the file's glyph centred.
     Drawn, not an asset, so it themes with the tokens. */
  .sheet {
    position: relative;
    display: grid;
    place-items: center;
    inline-size: calc(var(--control-lg) * 2);
    aspect-ratio: 3 / 4;
    border: var(--stroke-thin) solid var(--border-default);
    border-start-end-radius: 0;
    border-radius: var(--radius-element-md);
    background: var(--surface-card);
    color: var(--foreground-secondary);
    box-shadow: var(--shadow-medium-x) var(--shadow-medium-y) var(--shadow-medium-blur) var(--shadow-soft);
  }
  .sheet::before {
    /* The fold: a sunken triangle over the clipped corner. spec issue
       "figma-only": surface/sunken has no variable, so surface/subtle. */
    content: "";
    position: absolute;
    inset-block-start: 0;
    inset-inline-end: 0;
    inline-size: var(--space-lg);
    aspect-ratio: 1;
    border-end-start-radius: var(--radius-element-sm);
    border-inline-start: var(--stroke-thin) solid var(--border-default);
    border-block-end: var(--stroke-thin) solid var(--border-default);
    background: var(--surface-subtle);
  }
  :host([shape="sharp"]) .sheet,
  :host([shape="sharp"]) .sheet::before {
    border-radius: var(--radius-none);
  }
  .no-preview {
    margin: 0;
    color: var(--foreground-secondary);
    font-family: var(--body-medium-font-family), system-ui, sans-serif;
    font-size: var(--body-medium-font-size);
    line-height: var(--body-medium-line-height);
    letter-spacing: var(--body-medium-letter-spacing);
  }

  /* ---- motion ---------------------------------------------------------------- */
  /* Paging is one transition on the track's translate (the old frame leaves as
     the new one arrives, in whichever direction the paging went), and one on
     the stage's height, which follows the current frame. Transitions, not
     keyed animations, so an interrupted page glides to the new target instead
     of restarting, and nothing remounts. Timing literals as Message Input and
     Switch, because tokens/ has no motion collection. data-animated carries
     the \`animated\` prop and is withheld for the first frame after opening, so
     only real paging slides; reduced motion turns the block off entirely. */
  @media (prefers-reduced-motion: no-preference) {
    .panel {
      /* Slower than the small controls' 250ms: the frames are large and travel
         far, and the slide reads as a scene change rather than a flick. */
      --zds-lightbox-duration: 400ms;
      --zds-lightbox-ease: cubic-bezier(0.33, 1, 0.68, 1);
      /* The whole panel springs in from the bottom on open (animations/spring),
         with the stage already at the first frame's height. */
      transition: translate var(--animations-spring);
    }
    @starting-style {
      dialog.panel[open] {
        translate: 0 calc(var(--control-lg) * 1.5);
      }
    }
    .stage[data-animated] {
      transition: block-size var(--zds-lightbox-duration) var(--zds-lightbox-ease);
    }
    .stage[data-animated] .track {
      transition: translate var(--zds-lightbox-duration) var(--zds-lightbox-ease);
    }
  }
`;var E=Object.defineProperty,S=Object.getOwnPropertyDescriptor,n=(e,t,s,i)=>{for(var o=i>1?void 0:i?S(t,s):t,l=e.length-1,c;l>=0;l--)(c=e[l])&&(o=(i?c(t,s,o):c(o))||o);return i&&o&&E(t,s,o),o};const N={close:"Close",openInNew:"Open in a new tab",download:"Download",previous:"Previous",next:"Next",counter:"{index} of {count}",noPreview:"No preview for this file",untitled:"File"},O=(e,t)=>e.replace(/\{(\w+)\}/g,(s,i)=>String(t[i]??"")),A=e=>{var i,o;const t=(e.type??((i=e.file)==null?void 0:i.type)??"").toLowerCase(),s=(e.name??((o=e.file)==null?void 0:o.name)??e.src??"").toLowerCase().split(/[?#]/)[0];return t.startsWith("image/")||/\.(png|jpe?g|gif|webp|avif|svg)$/.test(s)?"image":t.startsWith("video/")||/\.(mp4|webm|mov|m4v)$/.test(s)?"video":t==="application/pdf"||s.endsWith(".pdf")?"pdf":"other"},I=e=>{var s;return(e.type??((s=e.file)==null?void 0:s.type)??"").toLowerCase().startsWith("audio/")?"audio":"document"},g=(e,t)=>{var s,i;return e.name??((s=e.file)==null?void 0:s.name)??((i=e.src)==null?void 0:i.split(/[?#]/)[0].split("/").pop())??t};let a=class extends x{constructor(){super(...arguments),this.open=!1,this.items=[],this.index=0,this.showOpenInNew=!0,this.showDownload=!0,this.showNavigation=!0,this.shape="rounded",this.animated=!0,this.strings={},this.inline=!1,this.stageHeight=null,this.settled=!1,this.returnFocus=null,this.locked=!1,this.settleFrame=0,this.urls=new Map,this.prev=()=>{this.paging&&this.setIndex(this.index-1)},this.next=()=>{this.paging&&this.setIndex(this.index+1)},this.onKeydown=e=>{e.key==="ArrowRight"&&(e.preventDefault(),this.next()),e.key==="ArrowLeft"&&(e.preventDefault(),this.prev()),e.key==="Escape"&&(e.preventDefault(),e.stopPropagation(),this.setClosed("escape"))},this.onCancel=e=>{e.preventDefault(),this.setClosed("escape")},this.onDialogClick=e=>{const t=this.dialogEl;if(!t||e.target!==t)return;const s=t.getBoundingClientRect();e.clientX>=s.left&&e.clientX<=s.right&&e.clientY>=s.top&&e.clientY<=s.bottom||this.setClosed("backdrop")},this.onMediaSized=()=>{this.measure(),this.settled||(cancelAnimationFrame(this.settleFrame),this.settleFrame=requestAnimationFrame(()=>{this.settled=!0}))},this.openInNew=()=>{const e=this.items[this.index]?this.urlFor(this.items[this.index]):null;e&&window.open(e,"_blank","noopener")},this.download=()=>{const e=this.items[this.index],t=e?this.urlFor(e):null;if(!t)return;const s=document.createElement("a");s.href=t,s.download=g(e,this.s.untitled),s.rel="noopener",s.click()}}disconnectedCallback(){super.disconnectedCallback(),this.locked&&(f(),this.locked=!1),cancelAnimationFrame(this.settleFrame),this.revokeAll()}show(e){e!==void 0&&(this.index=e),this.open=!0}close(){this.open=!1}get s(){return{...N,...this.strings}}urlFor(e){if(e.file){let t=this.urls.get(e);return t||(t=URL.createObjectURL(e.file),this.urls.set(e,t)),t}return e.src??null}revokeAll(){for(const e of this.urls.values())URL.revokeObjectURL(e);this.urls.clear()}setClosed(e){this.open&&(this.open=!1,this.dispatchEvent(new CustomEvent("zds-open-change",{detail:{open:!1,reason:e},bubbles:!0,composed:!0})))}setIndex(e){const t=Math.max(0,Math.min(this.items.length-1,e));t!==this.index&&(this.settled=!0,this.index=t,this.dispatchEvent(new CustomEvent("zds-index-change",{detail:{index:t},bubbles:!0,composed:!0})))}get paging(){return this.showNavigation&&this.items.length>1}updated(e){if((e.has("open")||e.has("inline"))&&this.syncDialog(),e.has("items")&&(this.revokeAll(),this.stageHeight=null),(e.has("index")||e.has("open")||e.has("items"))&&this.measure(),e.has("index"))for(const t of this.renderRoot.querySelectorAll("video"))t.closest(`[data-slot="${this.index}"]`)||t.pause()}syncDialog(){var t;const e=this.dialogEl;if(cancelAnimationFrame(this.settleFrame),this.inline||!e){this.locked&&(f(),this.locked=!1),this.settled=!0;return}if(this.open||C(this.scrimEl),this.open&&!e.open)this.returnFocus=z(),F(this.scrimEl),e.showModal(),this.locked||($(),this.locked=!0),this.settled=!1,(t=this.renderRoot.querySelector(".actions zds-icon-button:last-of-type"))==null||t.focus();else if(!this.open&&e.open){e.close(),this.locked&&(f(),this.locked=!1),this.settled=!1;const s=this.returnFocus;this.returnFocus=null,s!=null&&s.isConnected&&s.focus()}}measure(){const e=this.stageEl;if(!e||!this.open&&!this.inline){this.stageHeight=null;return}const t=e.querySelector(`[data-slot="${this.index}"] > *`);if(!t)return;const s=parseFloat(getComputedStyle(e).minBlockSize)||0,i=Math.max(t.getBoundingClientRect().height,s);(this.stageHeight===null||Math.abs(this.stageHeight-i)>=1)&&(this.stageHeight=i)}renderMedia(e,t){const s=this.urlFor(e),i=A(e),o=g(e,this.s.untitled),l=t?this.onMediaSized:void 0;return i==="image"&&s?r`<img class="media" src=${s} alt=${o} @load=${l} />`:i==="video"&&s?r`<video class="media" src=${s} controls aria-label=${o} @loadedmetadata=${l}></video>`:i==="pdf"&&s?r`<iframe class="document" src=${s} title=${o} @load=${l}></iframe>`:r`
      <div class="unpreviewable">
        <span class="sheet" aria-hidden="true">
          <zds-icon name=${I(e)} size="large" .iconStyle=${this.shape==="sharp"?"sharp":"rounded"}></zds-icon>
        </span>
        <p class="no-preview">${this.s.noPreview}</p>
      </div>`}render(){const e=this.s,t=this.items[this.index],s=t?g(t,e.untitled):"",i=t?this.urlFor(t):null,o=this.animated&&this.settled,l=r`
      <div class="toolbar">
        <h2 class="name" id="name" title=${s}>${s}</h2>
        ${this.paging?r`<span class="counter">${O(e.counter,{index:this.index+1,count:this.items.length})}</span>`:h}
        <div class="actions">
          ${this.showOpenInNew?r`<zds-icon-button flavour="subtle" size="medium" shape=${this.shape} icon="open-in-new-window"
                label=${e.openInNew} ?disabled=${!i} @click=${this.openInNew}></zds-icon-button>`:h}
          ${this.showDownload?r`<zds-icon-button flavour="subtle" size="medium" shape=${this.shape} icon="download"
                label=${e.download} ?disabled=${!i} @click=${this.download}></zds-icon-button>`:h}
          <zds-icon-button flavour="subtle" size="medium" shape=${this.shape} icon="close"
            label=${e.close} @click=${()=>this.inline?void 0:this.setClosed("close")}></zds-icon-button>
        </div>
      </div>
      <div class="stage" part="stage" data-animated=${o||h}
        style=${this.stageHeight!==null?`block-size: ${this.stageHeight}px`:h}>
        <div class="track" style=${`translate: calc(${-this.index} * 100%) 0`}>
          ${this.items.map((c,u)=>{const w=Math.abs(u-this.index)<=1,m=u===this.index;return r`<div class="slot" data-slot=${u} aria-hidden=${m?h:"true"} ?inert=${!m}>
              ${w?this.renderMedia(c,m):h}
            </div>`})}
        </div>
        ${this.paging?r`
            <!-- Contrast: the strongest neutral, so the arrows read over any media. -->
            <zds-icon-button class="prev" flavour="contrast" size="medium" shape=${this.shape} icon="chevron-left"
              label=${e.previous} ?disabled=${this.index===0} @click=${this.prev}></zds-icon-button>
            <zds-icon-button class="next" flavour="contrast" size="medium" shape=${this.shape} icon="chevron-right"
              label=${e.next} ?disabled=${this.index===this.items.length-1} @click=${this.next}></zds-icon-button>`:h}
      </div>
    `;return this.inline?r`<div class="panel inline" part="lightbox" role="dialog" aria-labelledby="name" @keydown=${this.onKeydown}>${l}</div>`:r`<zds-scrim popover="manual" tone="scrim"></zds-scrim><dialog class="panel" part="lightbox" aria-labelledby="name"
          @keydown=${this.onKeydown} @cancel=${this.onCancel} @click=${this.onDialogClick}>${l}</dialog>`}};a.styles=D;n([d({type:Boolean,reflect:!0})],a.prototype,"open",2);n([d({attribute:!1})],a.prototype,"items",2);n([d({type:Number,reflect:!0})],a.prototype,"index",2);n([d({type:Boolean,attribute:"show-open-in-new",reflect:!0,converter:p})],a.prototype,"showOpenInNew",2);n([d({type:Boolean,attribute:"show-download",reflect:!0,converter:p})],a.prototype,"showDownload",2);n([d({type:Boolean,attribute:"show-navigation",reflect:!0,converter:p})],a.prototype,"showNavigation",2);n([d({type:String,reflect:!0})],a.prototype,"shape",2);n([d({type:Boolean,reflect:!0,converter:p})],a.prototype,"animated",2);n([d({attribute:!1})],a.prototype,"strings",2);n([d({type:Boolean,reflect:!0})],a.prototype,"inline",2);n([v("dialog")],a.prototype,"dialogEl",2);n([v("zds-scrim")],a.prototype,"scrimEl",2);n([v(".stage")],a.prototype,"stageEl",2);n([b()],a.prototype,"stageHeight",2);n([b()],a.prototype,"settled",2);a=n([k("zds-lightbox")],a);
