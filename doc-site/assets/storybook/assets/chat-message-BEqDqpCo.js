import{a as y,i as g,b as i,A as p}from"./lit-element-D_R2mqmO.js";import{n as a,t as f}from"./property-Dm4jgkQH.js";import"./divider-1SkGxRxf.js";import"./caret-indicator-BgwIDTtf.js";import"./icon-D1eK0fjK.js";import{r as z}from"./state-Dil1y_mb.js";import{e as B}from"./query-BApjzB0v.js";import{o as T}from"./style-map-D2SEVPGE.js";import"./icon-button-DyM33cAH.js";import"./avatar-8oBMecke.js";import"./dropdown-DzDWKDKf.js";import"./dropdown-menu-nKUJTqTN.js";import"./scrim-BNg1VOTC.js";const j=y`
  /* Paragraphs in the message sit one body/small line apart, a blank line; line breaks inside a paragraph stay tight. */
  ::slotted(p) { margin: 0; }
  ::slotted(p:not(:first-of-type)) { margin-block-start: var(--body-small-line-height); }
  :host {
    box-sizing: border-box;
    display: block;
    max-inline-size: 100%;
    font: var(--text-body-small);
    letter-spacing: var(--body-small-letter-spacing);
    color: var(--foreground-primary);
    overflow-wrap: anywhere;
  }
  :host([hidden]) { display: none; }
  :host([bubble-style="fill"]) { max-inline-size: 80%; padding: var(--space-sm) var(--space-md); border-radius: var(--radius-none); }
  :host([bubble-style="fill"][role-name="sender"]) { background: var(--interactive-primary-background-default); color: var(--foreground-on-strong); }
  :host([bubble-style="fill"][role-name="receiver"]) { background: var(--surface-brand); }
  :host([bubble-style="fill"][rounded]) { border-radius: var(--radius-lg); }
  :host([rounded][role-name="sender"][status="first"]) { border-end-end-radius: var(--radius-xs); }
  :host([rounded][role-name="sender"][status="middle"]) { border-start-end-radius: var(--radius-xs); border-end-end-radius: var(--radius-xs); }
  :host([rounded][role-name="sender"][status="last"]) { border-start-end-radius: var(--radius-xs); }
  :host([rounded][role-name="receiver"][status="first"]) { border-end-start-radius: var(--radius-xs); }
  :host([rounded][role-name="receiver"][status="middle"]) { border-start-start-radius: var(--radius-xs); border-end-start-radius: var(--radius-xs); }
  :host([rounded][role-name="receiver"][status="last"]) { border-start-start-radius: var(--radius-xs); }
`;var D=Object.defineProperty,N=Object.getOwnPropertyDescriptor,S=(e,s,r,o)=>{for(var t=o>1?void 0:o?N(s,r):s,n=e.length-1,l;n>=0;n--)(l=e[n])&&(t=(o?l(s,r,t):l(t))||t);return o&&t&&D(s,r,t),t};let x=class extends g{constructor(){super(...arguments),this.bubbleStyle="fill",this.status="single",this.roleName="sender",this.rounded=!0}render(){return i`<slot></slot>`}};x.styles=j;S([a({type:String,reflect:!0,attribute:"bubble-style"})],x.prototype,"bubbleStyle",2);S([a({type:String,reflect:!0})],x.prototype,"status",2);S([a({type:String,reflect:!0,attribute:"role-name"})],x.prototype,"roleName",2);S([a({type:Boolean,reflect:!0})],x.prototype,"rounded",2);x=S([f("zds-chat-bubble")],x);const A=y`
  :host { display: inline; font: var(--text-body-xsmall); letter-spacing: var(--body-xsmall-letter-spacing); color: var(--foreground-secondary); white-space: nowrap; }
  :host([hidden]) { display: none; }
`;var I=Object.getOwnPropertyDescriptor,R=(e,s,r,o)=>{for(var t=o>1?void 0:o?I(s,r):s,n=e.length-1,l;n>=0;n--)(l=e[n])&&(t=l(t)||t);return t};let P=class extends g{render(){return i`<slot></slot>`}};P.styles=A;P=R([f("zds-chat-timestamp")],P);const H=y`
  :host { display: inline-flex; align-items: center; gap: var(--space-xs); }
  :host([hidden]) { display: none; }
  .dots { display: inline-flex; gap: var(--space-3xs); }
  .dots > span { inline-size: var(--space-2xs); block-size: var(--space-2xs); border-radius: var(--radius-none); background: var(--foreground-tertiary); }
  :host([rounded]) .dots > span { border-radius: var(--radius-pill); }
  .dots > span:nth-child(2) { opacity: 0.6; }
  .dots > span:nth-child(3) { opacity: 0.3; }
  .label { font: var(--text-label-small); letter-spacing: var(--label-small-letter-spacing); color: var(--foreground-tertiary); }
  @media (prefers-reduced-motion: no-preference) {
    .dots > span { animation: ripple 1.2s ease-in-out infinite; }
    .dots > span:nth-child(2) { animation-delay: 0.2s; }
    .dots > span:nth-child(3) { animation-delay: 0.4s; }
    .label {
      background: linear-gradient(90deg, var(--foreground-tertiary) 40%, var(--foreground-primary) 50%, var(--foreground-tertiary) 60%) 0 0 / 300% 100%;
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      animation: sweep 2s linear infinite;
    }
  }
  @keyframes ripple { 0%, 100% { opacity: 0.3; } 50% { opacity: 1; } }
  @keyframes sweep { from { background-position: 100% 0; } to { background-position: 0 0; } }
`;var F=Object.defineProperty,Z=Object.getOwnPropertyDescriptor,O=(e,s,r,o)=>{for(var t=o>1?void 0:o?Z(s,r):s,n=e.length-1,l;n>=0;n--)(l=e[n])&&(t=(o?l(s,r,t):l(t))||t);return o&&t&&F(s,r,t),t};let k=class extends g{constructor(){super(...arguments),this.label="Thinking",this.rounded=!0}connectedCallback(){super.connectedCallback(),this.setAttribute("role","status")}render(){return i`<span class="dots" aria-hidden="true"><span></span><span></span><span></span></span><span class="label">${this.label}</span>`}};k.styles=H;O([a({type:String})],k.prototype,"label",2);O([a({type:Boolean,reflect:!0})],k.prototype,"rounded",2);k=O([f("zds-chat-loading-indicator")],k);const q=y`
  :host { display: inline-flex; align-items: center; gap: var(--space-3xs); padding: var(--space-3xs); border-radius: var(--radius-none); }
  :host([hidden]) { display: none; }
  :host([rounded]) { border-radius: var(--radius-md); }
  :host([controls-style="fill"]) {
    background: var(--surface-overlay);
    box-shadow: var(--shadow-small-x) var(--shadow-small-y) var(--shadow-small-blur) var(--shadow-soft);
  }
  /* Neutral glyphs; an open toggle keeps the pressed ghost surface. */
  zds-icon-button[flavour="text"]:not([disabled]), ::slotted(zds-icon-button[flavour="text"]) { --zds-button-fg: var(--interactive-neutral-foreground-default); }
  zds-icon-button[data-pressed]::part(button) { background: var(--interactive-ghost-background-pressed); }
`;var K=Object.defineProperty,U=Object.getOwnPropertyDescriptor,m=(e,s,r,o)=>{for(var t=o>1?void 0:o?U(s,r):s,n=e.length-1,l;n>=0;n--)(l=e[n])&&(t=(o?l(s,r,t):l(t))||t);return o&&t&&K(s,r,t),t};let u=class extends g{constructor(){super(...arguments),this.controlsStyle="fill",this.rounded=!0,this.showReact=!0,this.showMore=!0,this.reactOpen=!1,this.moreOpen=!1,this.reactLabel="Add reaction",this.replyLabel="Reply",this.moreLabel="More actions",this.filled=!1}connectedCallback(){super.connectedCallback(),this.setAttribute("role","toolbar")}fire(e){this.dispatchEvent(new CustomEvent(e,{bubbles:!0,composed:!0}))}render(){const e=this.rounded?"rounded":"sharp";return i`
      ${this.showReact?i`<zds-icon-button flavour="text" size="small" shape=${e} icon="happy" label=${this.reactLabel}
        ?data-pressed=${this.reactOpen} @click=${()=>this.fire("zds-react")}></zds-icon-button>`:p}
      <slot @slotchange=${s=>this.filled=s.target.assignedElements().length>0}></slot>
      ${this.filled?p:i`<zds-icon-button flavour="text" size="small" shape=${e} icon="reply" label=${this.replyLabel}></zds-icon-button>`}
      ${this.showMore?i`<slot name="more"><zds-icon-button flavour="text" size="small" shape=${e} icon="more-horizontal"
        label=${this.moreLabel} ?data-pressed=${this.moreOpen} @click=${()=>this.fire("zds-more")}></zds-icon-button></slot>`:p}`}};u.styles=q;m([a({type:String,reflect:!0,attribute:"controls-style"})],u.prototype,"controlsStyle",2);m([a({type:Boolean,reflect:!0})],u.prototype,"rounded",2);m([a({type:Boolean,attribute:"show-react"})],u.prototype,"showReact",2);m([a({type:Boolean,attribute:"show-more"})],u.prototype,"showMore",2);m([a({type:Boolean,attribute:"react-open"})],u.prototype,"reactOpen",2);m([a({type:Boolean,attribute:"more-open"})],u.prototype,"moreOpen",2);m([a({type:String,attribute:"react-label"})],u.prototype,"reactLabel",2);m([a({type:String,attribute:"reply-label"})],u.prototype,"replyLabel",2);m([a({type:String,attribute:"more-label"})],u.prototype,"moreLabel",2);m([z()],u.prototype,"filled",2);u=m([f("zds-chat-controls")],u);const V=y`
  :host { display: flex; flex-direction: column; align-self: stretch; }
  :host([hidden]) { display: none; }
  button {
    display: flex; align-items: center; gap: var(--space-xs);
    min-block-size: calc(var(--control-icon-md) + 2 * var(--space-2xs)); padding: var(--space-2xs) 0; border: 0; background: none; cursor: pointer; text-align: start;
    /* Thread's count binds no colour in Figma (spec gap); foreground/secondary as its meta text. */
    color: var(--foreground-secondary); font: var(--text-body-xsmall); letter-spacing: var(--body-xsmall-letter-spacing);
  }
  button:focus-visible { outline: var(--stroke-thick) solid var(--border-focus); outline-offset: var(--space-3xs); }
  .count { flex: none; }
  /* Divider stretches by default; here it centres with the count and caret (spec). */
  zds-divider { flex: 1 1 auto; align-self: center; }
  .replies { display: flex; flex-direction: column; padding-block-end: var(--space-sm); }
  .replies[hidden] { display: none; }
`;var G=Object.defineProperty,J=Object.getOwnPropertyDescriptor,C=(e,s,r,o)=>{for(var t=o>1?void 0:o?J(s,r):s,n=e.length-1,l;n>=0;n--)(l=e[n])&&(t=(o?l(s,r,t):l(t))||t);return o&&t&&G(s,r,t),t};let $=class extends g{constructor(){super(...arguments),this.replyCount=0,this.open=!1,this.repliesLabel="replies",this.replyLabel="reply"}get noun(){return this.replyCount===1?this.replyLabel:this.repliesLabel}toggle(){this.open=!this.open,this.dispatchEvent(new CustomEvent("zds-toggle",{detail:{open:this.open},bubbles:!0,composed:!0}))}render(){return i`<button type="button" aria-expanded=${String(this.open)} aria-controls="replies"
        aria-label=${`${this.replyCount} ${this.noun}`} @click=${()=>this.toggle()}>
        <span class="count" aria-hidden="true">${this.replyCount} ${this.noun}</span>
        <zds-divider></zds-divider>
        <zds-caret-indicator ?open=${this.open} direction="vertical" size="medium"></zds-caret-indicator>
      </button>
      <div id="replies" class="replies" ?hidden=${!this.open}><slot></slot></div>`}};$.styles=V;C([a({type:Number,attribute:"reply-count"})],$.prototype,"replyCount",2);C([a({type:Boolean,reflect:!0})],$.prototype,"open",2);C([a({type:String,attribute:"replies-label"})],$.prototype,"repliesLabel",2);C([a({type:String,attribute:"reply-label"})],$.prototype,"replyLabel",2);$=C([f("zds-chat-thread")],$);const Q=y`
  :host { position: relative; display: grid; grid-template-columns: 1fr; gap: var(--space-3xs); inline-size: min(100%, calc(6 * var(--control-lg))); aspect-ratio: 3 / 2; }
  :host([hidden]) { display: none; }
  :host([count="2"]) { grid-template-columns: 1fr 1fr; aspect-ratio: 2 / 1; }
  :host([count="3"]), :host([count="more"]) { grid-template-columns: 2fr 1fr; }
  .stack { display: grid; grid-template-rows: 1fr 1fr; gap: var(--space-3xs); min-block-size: 0; }
  .photo {
    display: grid; place-items: center; min-block-size: 0; overflow: hidden; padding: 0;
    border: var(--stroke-thin) solid var(--border-subtle); border-radius: var(--radius-none);
    background: var(--surface-card); color: var(--foreground-tertiary);
  }
  :host([rounded]) .photo { border-radius: var(--radius-lg); }
  button.photo { cursor: zoom-in; }
  .photo img { inline-size: 100%; block-size: 100%; object-fit: cover; }
  .extra {
    position: absolute; inset-block-end: var(--space-xs); inset-inline-end: var(--space-xs);
    padding: var(--space-3xs) var(--space-xs); border-radius: var(--radius-pill);
    background: var(--surface-inverse); color: var(--foreground-inverse); font: var(--text-body-xsmall);
  }
`;var W=Object.defineProperty,X=Object.getOwnPropertyDescriptor,w=(e,s,r,o)=>{for(var t=o>1?void 0:o?X(s,r):s,n=e.length-1,l;n>=0;n--)(l=e[n])&&(t=(o?l(s,r,t):l(t))||t);return o&&t&&W(s,r,t),t};let b=class extends g{constructor(){super(...arguments),this.photos=[],this.showIcon=!0,this.rounded=!0,this.clickable=!1,this.count="1"}willUpdate(e){e.has("photos")&&(this.count=this.photos.length>=4?"more":String(Math.max(1,this.photos.length)))}tile(e,s){const r=e?i`<img src=${e} alt=${`Photo ${s+1}`} />`:this.showIcon?i`<zds-icon name="image"></zds-icon>`:p;return this.clickable?i`<button type="button" class="photo" @click=${()=>this.dispatchEvent(new CustomEvent("zds-open",{detail:{index:s},bubbles:!0,composed:!0}))}>${r}</button>`:i`<span class="photo">${r}</span>`}render(){const e=this.photos,s=e.length-3;return i`${this.tile(e[0],0)}
      ${e.length===2?this.tile(e[1],1):p}
      ${e.length>=3?i`<span class="stack">${this.tile(e[1],1)}${this.tile(e[2],2)}</span>`:p}
      ${s>0?i`<span class="extra">+${s}</span>`:p}`}};b.styles=Q;w([a({attribute:!1})],b.prototype,"photos",2);w([a({type:Boolean,attribute:"show-icon"})],b.prototype,"showIcon",2);w([a({type:Boolean,reflect:!0})],b.prototype,"rounded",2);w([a({type:Boolean})],b.prototype,"clickable",2);w([a({type:String,reflect:!0})],b.prototype,"count",2);b=w([f("zds-chat-photos")],b);const Y=y`
  :host {
    position: relative; box-sizing: border-box; display: flex; align-items: center; gap: var(--space-sm);
    max-inline-size: 100%; padding: var(--space-sm) var(--space-xs);
    background: var(--surface-card); border: var(--stroke-thin) solid var(--border-subtle); border-radius: var(--radius-none);
  }
  :host([hidden]) { display: none; }
  :host([rounded]) { border-radius: var(--radius-lg); }
  .tile { flex: none; display: grid; place-items: center; inline-size: var(--control-sm); block-size: var(--control-sm); color: var(--interactive-primary-background-default); }
  .text { flex: 1 1 auto; min-inline-size: 0; display: flex; flex-direction: column; gap: var(--space-2xs); padding-inline-end: var(--space-lg); }
  .name { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font: var(--text-label-medium); color: var(--foreground-primary); }
  .meta, .duration { font: var(--text-body-xsmall); color: var(--foreground-tertiary); font-variant-numeric: tabular-nums; }
  :host([type="video"]) {
    display: grid; place-items: center; inline-size: min(100%, calc(6 * var(--control-lg))); aspect-ratio: 16 / 9;
    padding: 0; border: 0; overflow: hidden; background: var(--surface-subtle); color: var(--foreground-tertiary);
  }
  :host([type="video"]) > * { grid-area: 1 / 1; }
  /* The placeholder glyph sits in the top-start corner, clear of the centred play control (Figma). */
  :host([type="video"]) > .poster { place-self: start; margin: var(--space-sm); }
  :host([type="video"]) :is(video, img) { inline-size: 100%; block-size: 100%; object-fit: cover; }
  :host([type="video"][playing]) .play { opacity: 0; }
  :host([type="video"][playing]:is(:hover, :focus-within)) .play { opacity: 1; }
  .chip {
    align-self: end; justify-self: end; margin: var(--space-xs); padding: var(--space-3xs) var(--space-xs);
    border-radius: var(--radius-pill); background: var(--surface-inverse); color: var(--foreground-inverse); font: var(--text-body-xsmall);
  }
  /* Audio hugs its content by default, capped at its container (spec layout: Hug, capped). */
  :host([type="audio"]) { inline-size: fit-content; padding-inline-end: var(--space-md); }
  /* Audio's play is Icon Button Size=small at control/xs (spec). */
  .audio-play::part(button) { inline-size: var(--control-xs); block-size: var(--control-xs); min-inline-size: var(--control-xs); padding: 0; }
  .wave { display: inline-flex; align-items: center; gap: var(--space-3xs); block-size: var(--control-icon-md); padding-inline-end: var(--space-lg); }
  .wave > span { inline-size: var(--stroke-thick); block-size: calc(var(--zds-level) * 100%); border-radius: var(--radius-pill); background: var(--interactive-primary-background-disabled); }
  .wave > span[data-played] { background: var(--interactive-primary-background-default); }
  /* Download is a text Icon Button whose glyph Figma overrides to foreground/secondary, in every state. */
  .download { color: var(--foreground-secondary); }
  .download::part(button), .download::part(button):is(:hover, :active) { --zds-button-fg: var(--foreground-secondary); }
  /* Play and pause are primary Icon Buttons that Figma overrides to a surface/card fill with an
     interactive/primary/background/default glyph (border at stroke/base, so none shows). Hover and pressed have no
     Figma state; they take the neutral interactive tints. */
  :is(.play, .audio-play)::part(button) {
    --zds-button-bg: var(--surface-card);
    --zds-button-border: var(--surface-card);
    --zds-button-fg: var(--interactive-primary-background-default);
  }
  :is(.play, .audio-play)::part(button):hover { --zds-button-bg: var(--interactive-neutral-background-hover); --zds-button-border: var(--surface-card); --zds-button-fg: var(--interactive-primary-background-default); }
  :is(.play, .audio-play)::part(button):active { --zds-button-bg: var(--interactive-neutral-background-pressed); --zds-button-border: var(--surface-card); --zds-button-fg: var(--interactive-primary-background-default); }
`;var ee=Object.defineProperty,te=Object.getOwnPropertyDescriptor,v=(e,s,r,o)=>{for(var t=o>1?void 0:o?te(s,r):s,n=e.length-1,l;n>=0;n--)(l=e[n])&&(t=(o?l(s,r,t):l(t))||t);return o&&t&&ee(s,r,t),t};const se=e=>`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,"0")}`,M=[.3,.55,.42,.85,.6,1,.5,.72,.38,.9,.62,.42,.78,.5,.3,.62,.45,.26];let h=class extends g{constructor(){super(...arguments),this.type="file",this.fileName="",this.fileMeta="",this.duration="",this.src="",this.poster="",this.showIcon=!0,this.rounded=!0,this.playing=!1,this.progress=0,this.elapsed=0}toggle(){const e=this.media;if(!e){this.playing=!this.playing;return}e.paused?e.play():e.pause()}get events(){return{play:()=>this.playing=!0,pause:()=>this.playing=!1,ended:()=>{this.playing=!1,this.progress=0},time:e=>{const s=e.target;this.elapsed=s.currentTime,this.progress=s.duration?s.currentTime/s.duration:0}}}render(){const e=this.rounded,s=this.events;if(this.type==="file")return i`<span class="tile"><zds-icon name="document" size="large"></zds-icon></span>
        <span class="text"><span class="name" title=${this.fileName}>${this.fileName}</span>${this.fileMeta?i`<span class="meta">${this.fileMeta}</span>`:p}</span>
        <zds-icon-button class="download" flavour="text" size="medium" shape=${e?"rounded":"sharp"} icon="download" label=${`Download ${this.fileName}`}
          @click=${()=>{if(this.src){const t=document.createElement("a");t.href=this.src,t.download=this.fileName,t.click()}else this.dispatchEvent(new CustomEvent("zds-download",{bubbles:!0,composed:!0}))}}></zds-icon-button>`;const r=(t,n)=>i`<zds-icon-button class=${t} flavour="primary" size=${n} shape=${e?"full":"sharp"}
      icon=${this.playing?"pause":"play"} label=${this.playing?"Pause":"Play"} @click=${()=>this.toggle()}></zds-icon-button>`;if(this.type==="video")return i`${this.src?i`<video src=${this.src} poster=${this.poster||p} playsinline @play=${s.play} @pause=${s.pause} @ended=${s.ended} @timeupdate=${s.time}></video>`:this.poster?i`<img src=${this.poster} alt="" />`:this.showIcon?i`<zds-icon class="poster" name="image"></zds-icon>`:p}
        ${r("play","large")}
        ${this.duration&&!this.playing?i`<span class="chip">${this.duration}</span>`:p}`;const o=Math.round(this.progress*M.length);return i`${this.src?i`<audio src=${this.src} preload="metadata" @play=${s.play} @pause=${s.pause} @ended=${s.ended} @timeupdate=${s.time}></audio>`:p}
      ${r("audio-play","small")}
      <span class="wave" aria-hidden="true">${M.map((t,n)=>i`<span ?data-played=${this.playing&&n<o} style=${T({"--zds-level":String(t)})}></span>`)}</span>
      <span class="duration">${this.playing?se(this.elapsed):this.duration}</span>`}};h.styles=Y;v([a({type:String,reflect:!0})],h.prototype,"type",2);v([a({type:String,attribute:"file-name"})],h.prototype,"fileName",2);v([a({type:String,attribute:"file-meta"})],h.prototype,"fileMeta",2);v([a({type:String})],h.prototype,"duration",2);v([a({type:String})],h.prototype,"src",2);v([a({type:String})],h.prototype,"poster",2);v([a({type:Boolean,attribute:"show-icon"})],h.prototype,"showIcon",2);v([a({type:Boolean,reflect:!0})],h.prototype,"rounded",2);v([a({type:Boolean,reflect:!0})],h.prototype,"playing",2);v([z()],h.prototype,"progress",2);v([z()],h.prototype,"elapsed",2);v([B("audio, video")],h.prototype,"media",2);h=v([f("zds-chat-attachment")],h);const ae=y`
  :host { display: block; }
  :host([hidden]) { display: none; }
  /* Message actions are neutral glyphs; send-like primaries stay the only coloured controls. */
  zds-icon-button[flavour="text"]:not([disabled]) { --zds-button-fg: var(--interactive-neutral-foreground-default); }
  /* Message text is slotted here and forwarded into the bubble. Paragraphs in the message sit one body/small line apart, a blank line; line breaks inside a paragraph stay tight. */
  ::slotted(p) { margin: 0; }
  ::slotted(p:not(:first-of-type)) { margin-block-start: var(--body-small-line-height); }
  .root {
    position: relative; box-sizing: border-box; display: flex; gap: var(--space-sm); padding: var(--space-sm);
    border-radius: var(--radius-none); color: var(--foreground-primary); -webkit-tap-highlight-color: transparent;
  }
  :host([rounded]) .root { border-radius: var(--radius-md); }
  .root[data-header] { padding-block-start: var(--space-card); }
  :host([chat-style="conversation"][role-name="sender"]) .root { justify-content: flex-end; }

  /* ---- active: desktop hover or focus, pinned, or a panel open ---------- */
  :host([platform="desktop"]:not([state="loading"])) .root:is(:hover, :focus-within),
  :host([platform="desktop"][state="active"]) .root { background: var(--interactive-ghost-background-hover); }

  /* ---- lead column ------------------------------------------------------ */
  zds-avatar { flex: none; }
  /* One body/small line tall with the time centred, so it sits on the message's first line (Figma: an 18 slot
     holding the 16 time). In a conversation it drops by the bubble's space/sm padding. */
  .time-column {
    flex: none; box-sizing: content-box; display: flex; align-items: center; justify-content: center;
    inline-size: var(--control-sm); block-size: var(--body-small-line-height);
  }
  :host([chat-style="conversation"]) .time-column { padding-block-start: var(--space-sm); }
  :host([hide-time]) .time-column zds-chat-timestamp { visibility: hidden; }
  .root:is(:hover, :focus-within) .time-column zds-chat-timestamp, :host([state="active"]) .time-column zds-chat-timestamp { visibility: visible; }
  :host([chat-style="conversation"][role-name="sender"]) .time-column { order: -1; }

  /* ---- main column ------------------------------------------------------ */
  .main { flex: 1 1 auto; min-inline-size: 0; display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-sm); }
  :host([chat-style="conversation"][role-name="sender"]) .main { align-items: flex-end; }
  .header { display: flex; align-items: baseline; gap: var(--space-xs); }
  .name { font: var(--text-label-medium); letter-spacing: var(--label-medium-letter-spacing); color: var(--foreground-primary); }
  .reply { display: flex; align-items: center; gap: var(--space-2xs); max-inline-size: 100%; min-inline-size: 0; --zds-icon-size: var(--control-icon-xs); }
  .reply-to { flex: none; font: var(--text-label-small); letter-spacing: var(--label-small-letter-spacing); color: var(--foreground-primary); }
  .reply-text { min-inline-size: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; font: var(--text-body-xsmall); letter-spacing: var(--body-xsmall-letter-spacing); color: var(--foreground-secondary); }
  .content { display: flex; flex-direction: column; align-items: flex-start; gap: var(--space-sm); align-self: stretch; }
  :host([chat-style="conversation"][role-name="sender"]) .content { align-items: flex-end; }
  .attachments { display: flex; flex-direction: column; gap: var(--space-sm); align-self: stretch; align-items: inherit; }
  .attachments[hidden], .reactions[hidden], .footer[hidden] { display: none; }
  .reactions { display: flex; flex-wrap: wrap; gap: var(--space-2xs); }
  .footer { display: inline-flex; align-items: center; gap: var(--space-2xs); font: var(--text-body-xsmall); letter-spacing: var(--body-xsmall-letter-spacing); color: var(--foreground-secondary); }

  /* ---- desktop controls: over the top edge, overlapping by space/lg ------ */
  .float {
    position: absolute; inset-block-start: var(--space-lg); inset-inline-end: var(--space-sm); z-index: 1;
    display: none; flex-direction: column; align-items: flex-end; gap: var(--space-2xs); translate: 0 -100%;
  }
  .root:is(:hover, :focus-within) > .float, :host([state="active"]) .float { display: flex; }
  .assistant-controls { margin-inline-start: calc(-1 * var(--space-2xs)); }
  .assistant-controls[data-hidden] { visibility: hidden; }
  :host([platform="desktop"]) .root:is(:hover, :focus-within) .assistant-controls[data-hidden] { visibility: visible; }

  /* ---- the thread's own container: outside the surface, indented to the text --
     The message's space/sm padding, the lead column (control/sm) and its gap. */
  .thread { padding-inline: calc(2 * var(--space-sm) + var(--control-sm)) var(--space-sm); }
  .thread[hidden] { display: none; }
  :host([chat-style="conversation"][role-name="sender"]) .thread { padding-inline: var(--space-sm); }

  /* ---- reactions row ---------------------------------------------------- */
  .reactions-row {
    display: flex; align-items: center; gap: var(--space-3xs); padding: var(--space-3xs); border-radius: var(--radius-none);
    background: var(--surface-overlay); box-shadow: var(--shadow-small-x) var(--shadow-small-y) var(--shadow-small-blur) var(--shadow-soft);
  }
  :host([rounded]) .reactions-row { border-radius: var(--radius-md); }
  .reaction {
    display: inline-grid; place-items: center; inline-size: var(--control-sm); block-size: var(--control-sm); padding: 0; border: 0;
    border-radius: var(--radius-pill); background: var(--interactive-ghost-background-default); font-size: var(--body-large-font-size); cursor: pointer;
  }
  .reaction:hover { background: var(--interactive-ghost-background-hover); }
  .reaction:active { background: var(--interactive-ghost-background-pressed); }
  .reaction:focus-visible { outline: var(--stroke-thick) solid var(--border-focus); }
  .reactions-row zds-icon-button::part(button) { color: var(--interactive-neutral-foreground-default); }

  /* ---- mobile long press: lifted over the scrim ------------------------- */
  :host([platform="mobile"]) .root { user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
  .scrim { position: fixed; inset: 0; z-index: 1000; }
  .root[data-held] { z-index: 1001; background: var(--surface-card); translate: 0 var(--zds-chat-lift, 0); }
  .held-reactions { position: absolute; inset-block-end: calc(100% + var(--space-sm)); inset-inline-start: var(--space-sm); }
  .held-menu { position: absolute; inset-block-start: calc(100% + var(--space-sm)); inset-inline-start: var(--space-sm); z-index: 1002; }
  :host([chat-style="conversation"][role-name="sender"]) :is(.held-reactions, .held-menu) { inset-inline-start: auto; inset-inline-end: var(--space-sm); }
`;var re=Object.defineProperty,oe=Object.getOwnPropertyDescriptor,c=(e,s,r,o)=>{for(var t=o>1?void 0:o?oe(s,r):s,n=e.length-1,l;n>=0;n--)(l=e[n])&&(t=(o?l(s,r,t):l(t))||t);return o&&t&&re(s,r,t),t};const ie=["👍","❤️","😂","😮","🙏"];let d=class extends g{constructor(){super(...arguments),this.platform="desktop",this.chatStyle="channel",this.roleName="receiver",this.state=null,this.sequence="first",this.rounded=!0,this.showAvatar=!0,this.showHeader=!0,this.replyTo="",this.replyText="",this.hideTime=!0,this.showControls=!0,this.reactionControls=!1,this.expandMenu=!1,this.name="",this.initials="",this.avatarSrc="",this.avatarIcon="",this.avatarColor="",this.time="",this.bubbleStatus="single",this.loadingLabel="",this.reactionOptions=ie,this.held=!1,this.lift=0,this.has={attachments:!1,reactions:!1,footer:!1,controls:!1,thread:!1},this.pinned=null,this.moveThreads=e=>{for(const s of e.target.assignedElements())s.localName==="zds-chat-thread"&&s.setAttribute("slot","thread");this.onSlot("attachments")(e)},this.startPress=e=>{this.platform!=="mobile"||this.roleName==="assistant"||this.loading||e.button!==0||(clearTimeout(this.press),this.press=window.setTimeout(()=>this.setHeld(!0),450))},this.cancelPress=()=>clearTimeout(this.press),this.onKey=e=>{e.key==="Escape"&&(this.held?this.setHeld(!1):this.reactionControls&&(this.reactionControls=!1))},this.onAway=e=>{this.reactionControls&&!this.held&&!e.composedPath().includes(this)&&(this.reactionControls=!1)}}willUpdate(e){e.has("state")&&this.state!==this.derived()&&(this.pinned=this.state),this.state=this.pinned??this.derived()}derived(){return this.reactionControls||this.expandMenu||this.held?"active":"default"}get loading(){return this.state==="loading"}get hasMenu(){return!!this.querySelector(':scope > [slot="menu"]')}onSlot(e){return s=>{this.has={...this.has,[e]:s.target.assignedNodes({flatten:!0}).some(r=>r.nodeType===1||(r.textContent??"").trim())}}}setHeld(e){this.held=e,this.reactionControls=e,this.expandMenu=e&&this.hasMenu,e||(this.lift=0),this.dispatchEvent(new CustomEvent("zds-held-change",{detail:{held:e},bubbles:!0,composed:!0})),e&&requestAnimationFrame(()=>{const s=this.root,r=this.renderRoot.querySelector(".held-menu");if(!s)return;const o=parseFloat(getComputedStyle(s).getPropertyValue("--space-sm"))||8,t=s.getBoundingClientRect().bottom+((r==null?void 0:r.offsetHeight)??0)+o*2-window.innerHeight;this.lift=t>0?Math.min(t,s.getBoundingClientRect().top-o*8):0})}connectedCallback(){super.connectedCallback(),document.addEventListener("keydown",this.onKey),document.addEventListener("pointerdown",this.onAway)}disconnectedCallback(){super.disconnectedCallback(),document.removeEventListener("keydown",this.onKey),document.removeEventListener("pointerdown",this.onAway)}react(e){this.dispatchEvent(new CustomEvent("zds-react",{detail:{reaction:e},bubbles:!0,composed:!0})),this.held?this.setHeld(!1):this.reactionControls=!1}reactionRow(){return i`<div class="reactions-row" role="toolbar" aria-label="Add reaction">
      ${this.reactionOptions.map(e=>i`<button type="button" class="reaction" @click=${()=>this.react(e)}>${e}</button>`)}
      <zds-icon-button flavour="text" size="small" shape=${this.rounded?"rounded":"sharp"} icon="add" label="More reactions"
        @click=${()=>this.react("more")}></zds-icon-button>
    </div>`}render(){const e=this.roleName==="assistant",s=this.platform==="mobile",r=this.chatStyle==="conversation"&&this.roleName==="sender",o=this.sequence==="first",t=o&&this.showHeader&&!r,n=this.rounded?"rounded":"sharp",l=o?this.showAvatar&&!r?i`<zds-avatar size="xsmall" type=${this.avatarSrc?"photo":this.avatarIcon?"icon":"initials"} initials=${this.initials}
          src=${this.avatarSrc||p} icon=${this.avatarIcon||p} swatch-color=${this.avatarColor||p} .showStatus=${!1} .showClose=${!1} .showRing=${!1}></zds-avatar>`:p:i`<span class="time-column">${this.time?i`<zds-chat-timestamp>${this.time}</zds-chat-timestamp>`:p}</span>`,L=!s&&!e&&!this.loading?i`<div class="float">
          ${this.reactionControls?this.reactionRow():p}
          <zds-chat-controls ?rounded=${this.rounded} .reactOpen=${this.reactionControls} .moreOpen=${this.expandMenu} .showMore=${this.hasMenu}
            @zds-react=${()=>{this.expandMenu=!1,this.reactionControls=!this.reactionControls}}>
            <slot name="controls" @slotchange=${this.onSlot("controls")}>
              <zds-icon-button flavour="text" size="small" shape=${n} icon="reply" label="Reply"></zds-icon-button>
            </slot>
            <zds-dropdown slot="more" position="bottom" align="right" compact ?rounded=${this.rounded} .open=${this.expandMenu}
              @open-change=${_=>{this.expandMenu=_.detail.open,_.detail.open&&(this.reactionControls=!1)}}>
              <zds-icon-button slot="trigger" flavour="text" size="small" shape=${n} icon="more-horizontal" label="More actions" ?data-pressed=${this.expandMenu}></zds-icon-button>
              ${this.held?p:i`<slot name="menu" @slotchange=${()=>this.requestUpdate()}></slot>`}
            </zds-dropdown>
          </zds-chat-controls>
        </div>`:p,E=e&&!this.loading?i`<div class="assistant-controls" ?data-hidden=${!this.showControls}>
          <zds-chat-controls controls-style="none" ?rounded=${this.rounded} .showReact=${!1} .showMore=${!1}>
            <slot name="controls" @slotchange=${this.onSlot("controls")}>
              <zds-icon-button flavour="text" size="small" shape=${n} icon="copy-file" label="Copy"></zds-icon-button>
              <zds-icon-button flavour="text" size="small" shape=${n} icon="reply" label="Reply"></zds-icon-button>
              <zds-icon-button flavour="text" size="small" shape=${n} icon="refresh" label="Regenerate"></zds-icon-button>
            </slot>
          </zds-chat-controls>
        </div>`:p;return i`<div class="root" ?data-header=${t} ?data-held=${this.held}
        style=${T(this.held&&this.lift?{"--zds-chat-lift":`${-this.lift}px`}:{})}
        @pointerdown=${this.startPress} @pointerup=${this.cancelPress} @pointerleave=${this.cancelPress} @pointercancel=${this.cancelPress}
        @contextmenu=${_=>{s&&_.preventDefault()}}>
        ${l}
        <div class="main">
          ${t?i`<div class="header"><span class="name">${this.name}</span>${this.time?i`<zds-chat-timestamp>${this.time}</zds-chat-timestamp>`:p}</div>`:p}
          ${this.replyTo?i`<div class="reply"><zds-icon name="reply" size="xsmall"></zds-icon><span class="reply-to">${this.replyTo}</span><span class="reply-text">${this.replyText}</span></div>`:p}
          ${this.loading?i`<zds-chat-loading-indicator label=${this.loadingLabel||(e?"Thinking":"Typing")} ?rounded=${this.rounded}></zds-chat-loading-indicator>`:i`<div class="content">
                <zds-chat-bubble bubble-style=${this.chatStyle==="conversation"&&!e?"fill":"none"} status=${this.bubbleStatus}
                  role-name=${this.roleName==="sender"?"sender":"receiver"} ?rounded=${this.rounded}><slot></slot></zds-chat-bubble>
                <div class="attachments" ?hidden=${!this.has.attachments}><slot name="attachments" @slotchange=${this.moveThreads}></slot></div>
              </div>`}
          <div class="reactions" ?hidden=${!this.has.reactions||e||this.loading}><slot name="reactions" @slotchange=${this.onSlot("reactions")}></slot></div>
          <div class="footer" ?hidden=${!this.has.footer||e||this.loading}><zds-icon name="check-mark" size="small"></zds-icon><slot name="footer" @slotchange=${this.onSlot("footer")}></slot></div>
          ${E}
        </div>
        ${L}
        ${this.held?i`<div class="held-reactions">${this.reactionRow()}</div>`:p}
        ${this.held&&this.hasMenu?i`<zds-dropdown-menu class="held-menu" compact ?rounded=${this.rounded}><slot name="menu"></slot></zds-dropdown-menu>`:p}
      </div>
      <div class="thread" ?hidden=${!this.has.thread}><slot name="thread" @slotchange=${this.onSlot("thread")}></slot></div>
      ${this.held?i`<div class="scrim" @pointerdown=${()=>this.setHeld(!1)}><zds-scrim></zds-scrim></div>`:p}`}};d.styles=ae;c([a({type:String,reflect:!0})],d.prototype,"platform",2);c([a({type:String,reflect:!0,attribute:"chat-style"})],d.prototype,"chatStyle",2);c([a({type:String,reflect:!0,attribute:"role-name"})],d.prototype,"roleName",2);c([a({type:String,reflect:!0})],d.prototype,"state",2);c([a({type:String,reflect:!0})],d.prototype,"sequence",2);c([a({type:Boolean,reflect:!0})],d.prototype,"rounded",2);c([a({type:Boolean,attribute:"show-avatar"})],d.prototype,"showAvatar",2);c([a({type:Boolean,attribute:"show-header"})],d.prototype,"showHeader",2);c([a({type:String,attribute:"reply-to"})],d.prototype,"replyTo",2);c([a({type:String,attribute:"reply-text"})],d.prototype,"replyText",2);c([a({type:Boolean,reflect:!0,attribute:"hide-time"})],d.prototype,"hideTime",2);c([a({type:Boolean,attribute:"show-controls"})],d.prototype,"showControls",2);c([a({type:Boolean,attribute:"reaction-controls"})],d.prototype,"reactionControls",2);c([a({type:Boolean,attribute:"expand-menu"})],d.prototype,"expandMenu",2);c([a({type:String})],d.prototype,"name",2);c([a({type:String})],d.prototype,"initials",2);c([a({type:String,attribute:"avatar-src"})],d.prototype,"avatarSrc",2);c([a({type:String,attribute:"avatar-icon"})],d.prototype,"avatarIcon",2);c([a({type:String,attribute:"avatar-color"})],d.prototype,"avatarColor",2);c([a({type:String})],d.prototype,"time",2);c([a({type:String,attribute:"bubble-status"})],d.prototype,"bubbleStatus",2);c([a({type:String,attribute:"loading-label"})],d.prototype,"loadingLabel",2);c([a({attribute:!1})],d.prototype,"reactionOptions",2);c([z()],d.prototype,"held",2);c([z()],d.prototype,"lift",2);c([z()],d.prototype,"has",2);c([B(".root")],d.prototype,"root",2);d=c([f("zds-chat-message")],d);
