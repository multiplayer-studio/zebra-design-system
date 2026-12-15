import{E as L,a as B,i as E,b as u,A as y,w as F}from"./lit-element-D_R2mqmO.js";import{n as p,t as U}from"./property-Dm4jgkQH.js";import{r as x}from"./state-Dil1y_mb.js";import{e as R}from"./query-BApjzB0v.js";import{e as V,i as I,t as P}from"./directive-CvdRHFdJ.js";import{M as _,u as $,v as S,h as T,p as j}from"./directive-helpers-CS0XJxlb.js";import{o as D}from"./style-map-D2SEVPGE.js";import"./icon-D1eK0fjK.js";import"./icon-button-DyM33cAH.js";import"./assist-chip-y88LYW3q.js";import"./progress-circle-DBdoEwDu.js";/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const N=(e,t,i)=>{const r=new Map;for(let s=t;s<=i;s++)r.set(e[s],s);return r},H=V(class extends I{constructor(e){if(super(e),e.type!==P.CHILD)throw Error("repeat() can only be used in text expressions")}dt(e,t,i){let r;i===void 0?i=t:t!==void 0&&(r=t);const s=[],c=[];let l=0;for(const h of e)s[l]=r?r(h,l):l,c[l]=i(h,l),l++;return{values:c,keys:s}}render(e,t,i){return this.dt(e,t,i).values}update(e,[t,i,r]){const s=_(e),{values:c,keys:l}=this.dt(t,i,r);if(!Array.isArray(s))return this.ut=l,c;const h=this.ut??(this.ut=[]),g=[];let v,z,m=0,a=s.length-1,d=0,f=c.length-1;for(;m<=a&&d<=f;)if(s[m]===null)m++;else if(s[a]===null)a--;else if(h[m]===l[d])g[d]=$(s[m],c[d]),m++,d++;else if(h[a]===l[f])g[f]=$(s[a],c[f]),a--,f--;else if(h[m]===l[f])g[f]=$(s[m],c[f]),S(e,g[f+1],s[m]),m++,f--;else if(h[a]===l[d])g[d]=$(s[a],c[d]),S(e,s[m],s[a]),a--,d++;else if(v===void 0&&(v=N(l,d,f),z=N(h,m,a)),v.has(h[m]))if(v.has(h[a])){const b=z.get(l[d]),A=b!==void 0?s[b]:null;if(A===null){const M=S(e,s[m]);$(M,c[d]),g[d]=M}else g[d]=$(A,c[d]),S(e,s[m],A),s[b]=null;d++}else T(s[a]),a--;else T(s[m]),m++;for(;d<=f;){const b=S(e,g[f+1]);$(b,c[d]),g[d++]=b}for(;m<=a;){const b=s[m++];b!==null&&T(b)}return this.ut=l,j(e,g),L}}),W=B`
  :host {
    display: block;
    --zds-message-input-duration: 250ms;
    --zds-message-input-ease-spring: cubic-bezier(0.34, 1.36, 0.64, 1);
    --zds-message-input-stagger: 30ms;
  }
  :host([hidden]) { display: none; }

  /* ---- root: surface, padding and gap (spec Layout) ------------------- */
  .root {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: var(--space-sm);
    padding: var(--space-md);
    background: var(--surface-card);
    border: var(--stroke-thin) solid var(--border-default);
    border-radius: var(--radius-container);
    color: var(--foreground-primary);
  }
  .root:focus-within { border-color: var(--border-focus); }
  :host([state="disabled"]) .root {
    background: var(--interactive-neutral-background-disabled);
    border-color: var(--border-disabled);
  }
  .root[data-dragging] {
    border-style: dashed;
    border-color: var(--border-focus);
    background: var(--interactive-ghost-background-selected);
  }

  /* ---- body: text ------------------------------------------------------ */
  textarea {
    box-sizing: border-box;
    inline-size: 100%;
    /* Spec: the Text region is at least 56 tall, two body/medium lines plus
       its space/2xs padding (the 56 itself has no token, spec issue). */
    min-block-size: calc(2 * var(--body-medium-line-height) + 2 * var(--space-2xs));
    max-block-size: calc(8 * var(--body-medium-line-height));
    field-sizing: content;
    margin: 0;
    padding: var(--space-2xs) var(--space-md);
    border: 0;
    outline: none;
    resize: none;
    background: transparent;
    color: var(--foreground-primary);
    caret-color: var(--foreground-cursor);
    font-family: var(--body-medium-font-family), system-ui, sans-serif;
    font-size: var(--body-medium-font-size);
    font-weight: var(--body-medium-font-weight);
    line-height: var(--body-medium-line-height);
    letter-spacing: var(--body-medium-letter-spacing);
  }
  textarea::placeholder { color: var(--foreground-disabled); opacity: 1; }
  textarea:disabled { color: var(--foreground-disabled); cursor: not-allowed; }

  /* ---- Attachment File Slot: chips above the text ---------------------- */
  .chips {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-2xs);
    margin: 0;
    padding: 0;
    list-style: none;
  }
  .chips[hidden] { display: none; }
  .chips > li { display: flex; max-inline-size: 100%; }
  ::slotted([slot="attachments"]) { max-inline-size: 100%; }

  /* ---- body: voice ----------------------------------------------------- */
  .voice { display: flex; flex-direction: column; gap: var(--space-sm); }
  .bar {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    min-block-size: var(--control-lg);
    padding: var(--space-2xs) var(--space-2xs) var(--space-2xs) var(--space-md);
    border-radius: var(--radius-element-md);
    /* Figma binds surface/subtle; the metadata's surface/track is a spec issue. */
    background: var(--surface-subtle);
    color: var(--foreground-primary);
  }
  :host([state="playback"]) .bar { padding-inline-start: var(--space-2xs); }
  .bar-label {
    flex: 1 1 auto;
    min-inline-size: 0;
    font-family: var(--body-medium-font-family), system-ui, sans-serif;
    font-size: var(--body-medium-font-size);
    font-weight: var(--body-medium-font-weight);
    line-height: var(--body-medium-line-height);
    letter-spacing: var(--body-medium-letter-spacing);
  }
  .bar-label[data-heard] { white-space: nowrap; overflow: hidden; }
  .time {
    color: var(--foreground-secondary);
    font-family: var(--body-medium-font-family), system-ui, sans-serif;
    font-size: var(--body-medium-font-size);
    line-height: var(--body-medium-line-height);
    font-variant-numeric: tabular-nums;
  }
  :host([state="playback"]) .time { margin-inline-start: auto; }
  .hint, .error, .count {
    margin: 0;
    font-family: var(--body-xsmall-font-family), system-ui, sans-serif;
    font-size: var(--body-xsmall-font-size);
    font-weight: var(--body-xsmall-font-weight);
    line-height: var(--body-xsmall-line-height);
    letter-spacing: var(--body-xsmall-letter-spacing);
  }
  /* The Reply Bar (spec Show Reply): one button that cancels the reply. */
  .reply {
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    inline-size: 100%;
    min-block-size: var(--control-lg);
    padding: var(--space-2xs) var(--space-md);
    border: 0;
    border-radius: var(--radius-element-md);
    background: var(--surface-success);
    color: var(--foreground-primary);
    font: inherit;
    text-align: start;
    cursor: pointer;
  }
  .reply:focus-visible { outline: var(--stroke-thick) solid var(--border-focus); outline-offset: var(--stroke-thick); }
  .reply-text { display: flex; align-items: center; gap: var(--space-3xs); flex: 1 1 0; min-inline-size: 0; }
  .reply-label, .reply-quote { font: var(--text-body-xsmall); letter-spacing: var(--body-xsmall-letter-spacing); color: var(--foreground-secondary); }
  .reply-label, .reply-name { flex: none; white-space: nowrap; }
  .reply-name { font: var(--text-label-small); letter-spacing: var(--label-small-letter-spacing); }
  .reply-quote { flex: 1 1 0; min-inline-size: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
  .hint { color: var(--foreground-secondary); }
  .error { color: var(--foreground-error); }
  .count { align-self: flex-end; color: var(--foreground-secondary); font-variant-numeric: tabular-nums; }
  .count[data-full] { color: var(--foreground-error); }

  /* Waveform: bars in currentColor, height from --zds-bar-level (0–1). */
  .wave {
    flex: none;
    display: inline-flex;
    align-items: center;
    gap: var(--space-3xs);
    block-size: var(--control-icon-md);
  }
  .level {
    display: block;
    inline-size: var(--stroke-thick);
    block-size: calc(var(--zds-bar-level) * 100%);
    min-block-size: var(--stroke-thick);
    border-radius: var(--radius-pill);
    background: currentColor;
    opacity: 0.35;
  }
  .level[data-played] { opacity: 1; }
  .wave.long .level[data-played] { color: var(--interactive-primary-background-default); }
  .rec-dot {
    flex: none;
    inline-size: var(--space-sm);
    block-size: var(--space-sm);
    border-radius: var(--radius-pill);
    background: var(--foreground-error);
  }

  /* ---- body: speaking -------------------------------------------------- */
  .speaking {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--space-md);
    padding-block: var(--space-md) var(--space-2xs);
  }
  .orb {
    --zds-orb-level: 0;
    position: relative;
    display: block;
    inline-size: calc(1.75 * var(--control-lg));
    aspect-ratio: 1;
  }
  .orb::before {
    content: "";
    position: absolute;
    inset: -6%;
    border-radius: 50%;
    background: radial-gradient(closest-side, transparent 62%, var(--surface-gradient-start) 82%, transparent);
    opacity: calc(0.2 + var(--zds-orb-level) * 0.6);
    scale: calc(0.94 + var(--zds-orb-level) * 0.12);
  }
  .stop-start { stop-color: var(--surface-gradient-start); }
  .stop-end { stop-color: var(--surface-gradient-end); }
  .ring {
    position: absolute;
    inset: 0;
    inline-size: 100%;
    block-size: 100%;
    overflow: visible;
    scale: calc(1 + var(--zds-orb-level) * (0.12 + var(--ring) * 0.04) / (0.7 + var(--ring) * 0.05));
    opacity: calc(0.45 + var(--zds-orb-level) * 0.55);
  }
  .ring ellipse { fill: none; stroke-width: 1.5; vector-effect: non-scaling-stroke; }
  .caption {
    box-sizing: border-box;
    inline-size: 100%;
    max-block-size: calc(4 * var(--body-medium-line-height));
    margin: 0;
    padding-inline: var(--space-md);
    overflow: hidden;
    text-align: center;
    color: var(--foreground-primary);
    font-family: var(--body-medium-font-family), system-ui, sans-serif;
    font-size: var(--body-medium-font-size);
    font-weight: var(--body-medium-font-weight);
    line-height: var(--body-medium-line-height);
    letter-spacing: var(--body-medium-letter-spacing);
  }
  .caption .past { color: var(--foreground-secondary); }
  .caption .next { opacity: 0; }

  .sr-only {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* ---- toolbar: Tools left, Actions right ------------------------------ */
  .toolbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-sm);
  }
  .tools, .actions, .more-tools {
    display: flex;
    align-items: center;
    gap: var(--space-2xs);
  }
  .tools { flex-wrap: wrap; }
  .more-tools[hidden] { display: none; }
  /* Attachment open: the toggle holds the pressed ghost surface (spec). */
  .tray-toggle[data-open]::part(button) { background: var(--interactive-ghost-background-pressed); }
  .speak[data-pressed]:not([disabled])::part(button) {
    background: var(--interactive-ghost-background-selected);
    color: var(--foreground-info);
  }

  /* ---- Attachment: the tray, growing out of the toggle ----------------- */
  .tray { display: grid; grid-template-columns: 0fr; }
  .tray[data-open] { grid-template-columns: 1fr; }
  .tray-items {
    display: flex;
    align-items: center;
    gap: var(--space-2xs);
    min-inline-size: 0;
    overflow: clip;
    overflow-clip-margin: var(--space-2xs);
  }
  .tray-items > *, .tray-items ::slotted(*) {
    opacity: 0;
    transform: translateX(calc(-1 * var(--space-sm))) scale(0.8);
  }
  .tray[data-open] .tray-items > *, .tray[data-open] .tray-items ::slotted(*) { opacity: 1; transform: none; }

  /* ---- motion ---------------------------------------------------------- */
  /* As React: Switch's timing and curve, literals because tokens/ has no
     motion collection. Reduced motion opens and closes instantly. */
  @media (prefers-reduced-motion: no-preference) {
    .tray { transition: grid-template-columns var(--zds-message-input-duration) var(--zds-message-input-ease-spring); }
    .tray-items > *, .tray-items ::slotted(*) {
      transition:
        opacity var(--zds-message-input-duration) var(--zds-message-input-ease-spring),
        transform var(--zds-message-input-duration) var(--zds-message-input-ease-spring);
    }
    .tray[data-open] .tray-items > :nth-child(2) { transition-delay: calc(1 * var(--zds-message-input-stagger)); }
    .tray[data-open] .tray-items > :nth-child(3) { transition-delay: calc(2 * var(--zds-message-input-stagger)); }
    .tray[data-open] .tray-items > :nth-child(n + 4) { transition-delay: calc(3 * var(--zds-message-input-stagger)); }
    :host([state="recording"]) .rec-dot { animation: zds-message-input-fade 1.2s ease-in-out infinite; }
    .orb::before, .orb[data-reactive] .ring { transition: scale 90ms linear, opacity 90ms linear; }
    .ring { animation: zds-message-input-turn calc(9s + var(--ring) * 2.3s) linear infinite; }
    .ring:nth-of-type(odd) { animation-direction: reverse; }
    .orb:not([data-reactive]) { --zds-orb-level: 0.1; }
    .orb:not([data-reactive]) .ring {
      animation:
        zds-message-input-turn calc(9s + var(--ring) * 2.3s) linear infinite,
        zds-message-input-breathe calc(2.4s + var(--ring) * 0.35s) ease-in-out infinite;
    }
    .orb:not([data-reactive]) .ring:nth-of-type(odd) { animation-direction: reverse, normal; }
  }
  @media (prefers-reduced-motion: reduce) {
    .orb:not([data-reactive]) { --zds-orb-level: 0.4; }
  }
  @keyframes zds-message-input-turn { from { rotate: 0turn; } to { rotate: 1turn; } }
  @keyframes zds-message-input-breathe { 50% { scale: 1.12; opacity: 0.8; } }
  @keyframes zds-message-input-fade { 50% { opacity: 0; } }
`;var K=Object.defineProperty,q=Object.getOwnPropertyDescriptor,o=(e,t,i,r)=>{for(var s=r>1?void 0:r?q(t,i):t,c=e.length-1,l;c>=0;c--)(l=e[c])&&(s=(r?l(t,i,s):l(s))||s);return r&&s&&K(t,i,s),s};const G={addAttachments:"Add attachments",closeAttachments:"Close attachments",attachFile:"Attach a file",takePhoto:"Take a photo",recordVoiceMessage:"Record a voice message",dictate:"Dictate",stopAndTranscribe:"Stop and transcribe",stopRecording:"Stop recording",send:"Send",readAloud:"Read replies aloud",stopSpeaking:"Stop speaking",listening:"Listening…",transcribing:"Transcribing…",recording:"Recording",playbackReady:"Voice message ready to play",listeningHint:"Speak naturally. Tap Stop when you're done.",transcribingHint:"Usually takes a second or two.",recordingHint:"Up to {time}. You can listen back before sending.",play:"Play voice message",pause:"Pause",recordAgain:"Record again",deleteVoiceMessage:"Delete voice message",cancelDictation:"Cancel dictation",cancelTranscription:"Cancel transcription",discardRecording:"Discard recording",replyingTo:"Replying to",cancelReply:"Cancel reply to {name}",dictated:"Dictated",undoDictation:"Undo dictation",attached:"Attached",speaking:"Speaking the reply",speakingText:"Speaking: {text}",micBlocked:"Microphone access was blocked. Allow it in the browser to use voice.",recognitionError:"Speech recognition stopped. Try again.",transcribeError:"Couldn't transcribe that. Try again.",tooManyAttachments:"You can attach up to {count} files.",fileTooLarge:"{name} is over the {size} limit.",fileNotAccepted:"{name} isn't a supported file type.",characterCount:"{count} of {max} characters"},k=(e,t)=>e.replace(/\{(\w+)\}/g,(i,r)=>String(t[r]??"")),w=e=>{const t=Math.max(0,Math.floor(e/1e3));return`${Math.floor(t/60)}:${String(t%60).padStart(2,"0")}`},Y=e=>e>=1048576?`${Math.round(e/1048576*10)/10} MB`:`${Math.round(e/1024)} KB`,X=e=>e.type.startsWith("image/")?"image":e.type.startsWith("video/")?"video":e.type.startsWith("audio/")?"audio":"document",Z={document:"document",image:"camera",video:"video",audio:"audio"},J=(e,t)=>{if(!t)return!0;const i=e.type.toLowerCase(),r=e.name.toLowerCase();return t.split(",").map(s=>s.trim().toLowerCase()).filter(Boolean).some(s=>s.startsWith(".")?r.endsWith(s):s.endsWith("/*")?i.startsWith(s.slice(0,-1)):i===s)},Q=e=>{var i;const t=((i=e.file.name.split(".").pop())==null?void 0:i.toLowerCase())??"";return t==="pdf"?"red":["xls","xlsx","csv","numbers","ods"].includes(t)?"green":["doc","docx","txt","rtf","pages","odt","md"].includes(t)?"blue":e.kind==="video"?"orange":"neutral"},O=()=>{const e=globalThis;return e.SpeechRecognition??e.webkitSpeechRecognition??null},ee=(e,t)=>e.length===0?Array(t).fill(.2):Array.from({length:t},(i,r)=>{const s=Math.floor(r*e.length/t),c=Math.max(Math.floor((r+1)*e.length/t),s+1);return Math.max(...e.slice(s,c))}),C=9,te=[.35,.7,.5,.9,.6,.8,.4,.65,.3],se={blob:new Blob([],{type:"audio/webm"}),durationMs:4e3,peaks:[.3,.8,.35,.45,.55,.85,.7,.5,.35,.45,.95,.4,.7,.3,.65,.5,.9,.55,.4,.5,.6,.95,.45,.5]},ie=[{rx:44,ry:44},{rx:46,ry:30},{rx:30,ry:46},{rx:42,ry:36},{rx:38,ry:44},{rx:46,ry:40}];let ae=0;const re=()=>`att-${Date.now().toString(36)}-${ae++}`;let n=class extends E{constructor(){super(...arguments),this.state=null,this.placeholder="Message",this.value="",this.disabled=!1,this.accept=null,this.maxLength=null,this.maxAttachments=null,this.maxFileBytes=null,this.maxRecordingSeconds=120,this.maxDictationSeconds=60,this.sendOnEnter=!0,this.lang="",this.showReadAloud=!1,this.speakResponse=!1,this.speaking=!1,this.speakingText="",this.speakingCharIndex=null,this.speakingLevel=null,this.actions=[],this.transcribe=null,this.strings={},this.attachmentColor=Q,this.attachments=[],this.voiceNote=null,this.dictated=!1,this.trayOpen=!1,this.label="Message",this.replyTo="",this.replyText="",this.mode="compose",this.elapsed=0,this.levels=te,this.error=null,this.heard="",this.playing=!1,this.position=0,this.dragging=!1,this.hasMoreTools=!1,this.derived="empty",this.dictatedBefore="",this.dragDepth=0,this.noteUrl=null,this.media={chunks:[],peaks:[],started:0,transcript:"",cancelled:!1,finishing:!1},this.onDragEnter=e=>{!this.canAttach||!this.draggingFiles(e)||(e.preventDefault(),this.dragDepth+=1,this.dragging=!0)},this.onDragOver=e=>{this.canAttach&&this.draggingFiles(e)&&e.preventDefault()},this.onDragLeave=()=>{this.dragDepth>0&&--this.dragDepth===0&&(this.dragging=!1)},this.onDrop=e=>{this.draggingFiles(e)&&(e.preventDefault(),this.dragDepth=0,this.dragging=!1,this.canAttach&&this.addFiles(e.dataTransfer.files))},this.onPaste=e=>{var t;!this.canAttach||!((t=e.clipboardData)!=null&&t.files.length)||(e.preventDefault(),this.addFiles(e.clipboardData.files))},this.onKeyDown=e=>{var t;e.key==="Escape"&&(this.busy?(e.stopPropagation(),this.cancelVoice()):this.trayOpen&&(e.stopPropagation(),this.trayOpen=!1,(t=this.trayToggle)==null||t.focus()))}}get S(){return{...G,...this.strings}}disconnectedCallback(){super.disconnectedCallback(),this.teardown(),this.noteUrl&&URL.revokeObjectURL(this.noteUrl)}willUpdate(e){if(e.has("state")&&this.state&&this.state!==this.derived){const t=this.state;t==="listening"||t==="transcribing"||t==="recording"?(this.mode=t,this.elapsed=7e3):t==="playback"?(this.voiceNote??(this.voiceNote=se),this.mode="playback"):this.mode="compose",this.trayOpen=t==="attachment-open",t==="dictated"&&(this.dictated=!0),t==="speaking"&&(this.speaking=!0),t==="disabled"&&(this.disabled=!0)}e.has("voiceNote")&&(this.noteUrl&&URL.revokeObjectURL(this.noteUrl),this.noteUrl=this.voiceNote&&this.voiceNote.blob.size?URL.createObjectURL(this.voiceNote.blob):null,this.voiceNote&&this.mode==="compose"&&(this.mode="playback")),this.derived=this.mode==="compose"?this.speaking?"speaking":this.disabled?"disabled":this.trayOpen?"attachment-open":this.dictated?"dictated":this.hasContent?"filled":"empty":this.mode,this.state=this.derived}get busy(){return this.mode==="listening"||this.mode==="transcribing"||this.mode==="recording"}get hasContent(){return!!this.value.trim()||this.attachments.length>0||!!this.voiceNote}get canSend(){return!this.disabled&&!this.busy&&this.hasContent}get canAttach(){return!this.disabled&&!this.busy&&this.mode!=="playback"&&!this.speaking}get canDictate(){return!!this.transcribe||!!O()}get canRecord(){var e;return typeof MediaRecorder<"u"&&!!((e=navigator.mediaDevices)!=null&&e.getUserMedia)}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}setText(e){this.value=e,this.emit("zds-input",{value:e})}teardown(){var t,i,r;const e=this.media;e.raf&&cancelAnimationFrame(e.raf),e.timer&&clearInterval(e.timer),(t=e.stream)==null||t.getTracks().forEach(s=>s.stop()),(i=e.ctx)==null||i.close().catch(()=>{}),(r=e.recognition)==null||r.abort(),Object.assign(e,{stream:void 0,recorder:void 0,ctx:void 0,raf:void 0,timer:void 0,recognition:void 0})}meter(e){const t=this.media,i=new AudioContext,r=i.createAnalyser();r.fftSize=256,i.createMediaStreamSource(e).connect(r);const s=new Uint8Array(r.fftSize),c=[],l=()=>{r.getByteTimeDomainData(s);let h=0;for(const v of s)h=Math.max(h,Math.abs(v-128)/128);const g=Math.min(1,h*2.5);t.peaks.push(g),c.push(g),c.length>C&&c.shift(),this.levels=[...Array(C-c.length).fill(.15),...c],t.raf=requestAnimationFrame(l)};t.ctx=i,l()}startClock(e,t){const i=this.media;i.started=Date.now(),this.elapsed=0,i.timer=window.setInterval(()=>{this.elapsed=Date.now()-i.started,this.elapsed>=e&&t()},200)}async record(){const e=this.media;this.error=null;try{e.stream=await navigator.mediaDevices.getUserMedia({audio:!0})}catch{return this.error=this.S.micBlocked,!1}return e.chunks=[],e.peaks=[],e.cancelled=!1,e.finishing=!1,e.recorder=new MediaRecorder(e.stream),e.recorder.ondataavailable=t=>{t.data.size&&e.chunks.push(t.data)},e.recorder.start(),this.meter(e.stream),!0}stopRecorder(){return new Promise(e=>{const t=this.media,i=t.recorder;if(!i||i.state==="inactive")return e(new Blob(t.chunks));i.onstop=()=>e(new Blob(t.chunks,{type:i.mimeType})),i.stop()})}async startVoiceNote(){this.trayOpen=!1,await this.record()&&(this.mode="recording",this.startClock(this.maxRecordingSeconds*1e3,()=>void this.finishVoiceNote()))}async finishVoiceNote(){const e=this.media;if(e.finishing)return;e.finishing=!0;const t=Date.now()-e.started,i=await this.stopRecorder(),r=e.peaks.slice();this.teardown(),!e.cancelled&&(this.voiceNote={blob:i,durationMs:t,peaks:r},this.position=0,this.mode="playback")}async startDictation(){this.trayOpen=!1,this.error=null,this.heard="";const e=this.media;if(e.transcript="",e.cancelled=!1,e.finishing=!1,this.transcribe){if(!await this.record())return}else{const t=O();if(!t)return;const i=new t;i.lang=this.lang||document.documentElement.lang||"en-US",i.continuous=!0,i.interimResults=!0,i.onresult=r=>{let s="",c="";for(let l=0;l<r.results.length;l++){const h=r.results[l];h.isFinal?s+=h[0].transcript:c+=h[0].transcript}e.transcript=s,this.heard=(s+c).trim()},i.onerror=()=>{!e.cancelled&&!e.finishing&&(this.error=this.S.recognitionError,this.cancelVoice())},i.onend=()=>{e.finishing&&this.landTranscript(e.transcript)},e.recognition=i;try{i.start()}catch{this.error=this.S.recognitionError;return}try{e.stream=await navigator.mediaDevices.getUserMedia({audio:!0}),this.meter(e.stream)}catch{}}this.mode="listening",this.startClock(this.maxDictationSeconds*1e3,()=>void this.finishDictation())}async finishDictation(){const e=this.media;if(e.finishing)return;if(e.finishing=!0,e.timer&&clearInterval(e.timer),this.mode="transcribing",e.recognition){e.recognition.stop();return}const t=await this.stopRecorder();this.teardown();try{const i=await this.transcribe(t);e.cancelled||this.landTranscript(i)}catch{e.cancelled||(this.error=this.S.transcribeError,this.mode="compose")}}landTranscript(e){if(this.teardown(),this.media.cancelled)return;const t=e.trim();this.mode="compose",t&&(this.dictatedBefore=this.value,this.setText(this.value?`${this.value.trimEnd()} ${t}`:t),this.dictated=!0)}cancelVoice(){this.media.cancelled=!0,this.stopRecorder(),this.teardown(),this.mode=this.voiceNote?"playback":"compose"}togglePlay(){const e=this.audio;e&&(e.paused?e.play():e.pause())}discardNote(){var e;(e=this.audio)==null||e.pause(),this.voiceNote=null,this.playing=!1,this.position=0,this.mode="compose"}reRecord(){this.discardNote(),this.startVoiceNote()}addFiles(e){if(!e)return;const t=this.S,i=[],r=[];for(const s of Array.from(e)){if(!J(s,this.accept??void 0)){r.push(k(t.fileNotAccepted,{name:s.name}));continue}if(this.maxFileBytes!==null&&s.size>this.maxFileBytes){r.push(k(t.fileTooLarge,{name:s.name,size:Y(this.maxFileBytes)}));continue}i.push({id:re(),file:s,kind:X(s)})}this.maxAttachments!==null&&this.attachments.length+i.length>this.maxAttachments&&(i.length=Math.max(0,this.maxAttachments-this.attachments.length),r.push(k(t.tooManyAttachments,{count:this.maxAttachments}))),i.length&&(this.attachments=[...this.attachments,...i]),this.error=r[0]??null}draggingFiles(e){return!!e.dataTransfer&&Array.from(e.dataTransfer.types).includes("Files")}send(){var t;if(!this.canSend)return;(t=this.audio)==null||t.pause();const e={text:this.value.trim(),attachments:this.attachments,voiceNote:this.voiceNote,dictated:this.dictated,speakResponse:this.speakResponse};this.emit("zds-send",e),this.setText(""),this.attachments=[],this.voiceNote=null,this.dictated=!1,this.trayOpen=!1,this.mode="compose",this.position=0}wave(e,t,i=!1){return u`<span class="wave ${i?"long":""}" aria-hidden="true">
      ${e.map((r,s)=>u`<span class="level" style=${D({"--zds-bar-level":String(Math.max(.15,r))})}
        ?data-played=${t===void 0||s/e.length<t}></span>`)}
    </span>`}renderSpeaking(){const e=this.S,t=this.speakingLevel!==null,i=t?Math.max(0,Math.min(1,this.speakingLevel)):null,r=this.speakingText,s=this.speakingCharIndex;return u`<div class="root" role="group" aria-label=${this.label}>
      <div class="speaking">
        <span class="orb" ?data-reactive=${t} aria-hidden="true"
          style=${D(i===null?{}:{"--zds-orb-level":i.toFixed(3)})}>
          ${ie.map((c,l)=>u`<svg class="ring" viewBox="0 0 100 100" style=${D({"--ring":String(l)})}>
            ${F`<defs><linearGradient id="g${l}" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" class="stop-start"></stop><stop offset="1" class="stop-end"></stop>
            </linearGradient></defs>
            <ellipse cx="50" cy="50" rx=${c.rx*(.7+l*.05)} ry=${c.ry*(.7+l*.05)}
              transform=${`rotate(${l*30} 50 50)`} stroke=${`url(#g${l})`}></ellipse>`}
          </svg>`)}
        </span>
        ${r?u`<p class="caption" aria-hidden="true">${s===null?r:u`<span class="past">${r.slice(0,s)}</span>${r.slice(s)}`}</p>`:y}
        <span class="sr-only" role="status">${r?k(e.speakingText,{text:r}):e.speaking}</span>
        <zds-icon-button class="stop-speaking" flavour="subtle" shape="full" size="small" icon="stop"
          label=${e.stopSpeaking} @click=${()=>this.emit("zds-stop-speaking")}></zds-icon-button>
      </div>
    </div>`}render(){if(this.derived==="speaking")return this.renderSpeaking();const e=this.S,t=this.mode,i=this.maxRecordingSeconds*1e3,r=this.heard.length>60?`…${this.heard.slice(-60)}`:this.heard;let s=null,c=null,l=null;const h=(a,d,f,b="")=>u`<zds-icon-button class=${b} flavour="subtle" shape="full" size="small" icon=${a} label=${d} @click=${f}></zds-icon-button>`;if(t==="listening")c=e.listeningHint,l=e.listening,s=u`${this.wave(this.levels)}
        <span class="bar-label" ?data-heard=${!!this.heard} aria-hidden=${this.heard?"true":y}>${r||e.listening}</span>
        <span class="time" aria-hidden="true">${w(this.elapsed)}</span>
        ${h("close",e.cancelDictation,()=>this.cancelVoice())}`;else if(t==="transcribing")c=e.transcribingHint,l=e.transcribing,s=u`<zds-progress-circle .value=${null} size="xxsmall" label=${e.transcribing}></zds-progress-circle>
        <span class="bar-label">${e.transcribing}</span>
        ${h("close",e.cancelTranscription,()=>this.cancelVoice())}`;else if(t==="recording")c=k(e.recordingHint,{time:w(i)}),l=e.recording,s=u`<span class="rec-dot" aria-hidden="true"></span>${this.wave(this.levels)}
        <span class="bar-label">${e.recording}</span>
        <span class="time" aria-hidden="true">${w(this.elapsed)}</span>
        ${h("close",e.discardRecording,()=>this.cancelVoice())}`;else if(t==="playback"&&this.voiceNote){const a=this.voiceNote;c=k(e.recordingHint,{time:w(i)}),l=e.playbackReady,s=u`<zds-icon-button flavour="primary" shape="full" size="small" icon=${this.playing?"pause":"play"}
          label=${this.playing?e.pause:e.play} @click=${()=>this.togglePlay()}></zds-icon-button>
        ${this.wave(ee(a.peaks,24),this.position/Math.max(1,a.durationMs),!0)}
        <span class="time">${w(this.position)}/${w(a.durationMs)}</span>
        ${h("replay",e.recordAgain,()=>this.reRecord())}
        ${h("delete",e.deleteVoiceMessage,()=>this.discardNote())}
        ${this.noteUrl?u`<audio src=${this.noteUrl} preload="metadata"
          @play=${()=>this.playing=!0} @pause=${()=>this.playing=!1}
          @ended=${()=>{this.playing=!1,this.position=0}}
          @timeupdate=${d=>this.position=d.target.currentTime*1e3}></audio>`:y}`}const g=t==="compose"&&(this.attachments.length>0||this.dictated),v=this.disabled||this.busy||this.speaking,z=this.value.length,m=!this.trayOpen&&t!=="listening";return u`<div class="root" role="group" aria-label=${this.label} ?data-dragging=${this.dragging}
      @dragenter=${this.onDragEnter} @dragover=${this.onDragOver} @dragleave=${this.onDragLeave} @drop=${this.onDrop}
      @keydown=${this.onKeyDown}>
      ${this.replyTo&&!this.disabled&&this.derived!=="disabled"?u`<button class="reply" type="button"
        aria-label=${k(e.cancelReply,{name:this.replyTo})} @click=${()=>this.emit("zds-cancel-reply")}>
        <zds-icon name="reply" size="small"></zds-icon>
        <span class="reply-text"><span class="reply-label">${e.replyingTo}</span><span class="reply-name">${this.replyTo}</span>${this.replyText?u`<span class="reply-quote">${this.replyText}</span>`:y}</span>
        <zds-icon name="close" size="small"></zds-icon>
      </button>`:y}
      <ul class="chips" aria-label=${e.attached} ?hidden=${t!=="compose"}>
        ${g&&this.dictated?u`<li><zds-assist-chip icon="microphone" color="blue" discardable discard-label=${e.undoDictation}
          @zds-discard=${()=>{this.setText(this.dictatedBefore),this.dictated=!1}}>${e.dictated}</zds-assist-chip></li>`:y}
        ${g?H(this.attachments,a=>a.id,a=>u`<li><zds-assist-chip icon=${Z[a.kind]}
          color=${this.attachmentColor(a)} discardable ?clickable=${a.kind==="image"}
          @click=${()=>{a.kind==="image"&&this.emit("zds-preview-attachment",{attachment:a})}}
          @zds-discard=${()=>this.attachments=this.attachments.filter(d=>d.id!==a.id)}>${a.file.name}</zds-assist-chip></li>`):y}
        <li><slot name="attachments"></slot></li>
      </ul>

      ${s?u`<div class="voice"><div class="bar">${s}</div>${c?u`<p class="hint">${c}</p>`:y}</div>`:u`<textarea aria-label=${this.label} placeholder=${this.placeholder} rows="2" .value=${this.value}
          ?disabled=${this.disabled} maxlength=${this.maxLength??y} @paste=${this.onPaste}
          @input=${a=>{const d=a.target.value;this.setText(d),d||(this.dictated=!1)}}
          @keydown=${a=>{this.sendOnEnter&&a.key==="Enter"&&!a.shiftKey&&!a.isComposing&&(a.preventDefault(),this.send())}}></textarea>`}

      <span class="sr-only" role="status">${l??""}</span>
      ${this.error?u`<p class="error" role="alert">${this.error}</p>`:y}
      ${this.maxLength!==null&&z>=Math.ceil(this.maxLength*.8)&&!s?u`<p class="count" ?data-full=${z>=this.maxLength}>${k(e.characterCount,{count:z,max:this.maxLength})}</p>`:y}

      <div class="toolbar">
        <div class="tools">
          <zds-icon-button class="tray-toggle" flavour="subtle" shape="full" size="small" icon=${this.trayOpen?"close":"add"}
            label=${this.trayOpen?e.closeAttachments:e.addAttachments} .expanded=${this.trayOpen}
            ?data-open=${this.trayOpen} ?disabled=${!this.canAttach}
            @click=${()=>this.trayOpen=!this.trayOpen}></zds-icon-button>
          <div class="tray" ?data-open=${this.trayOpen} ?inert=${!this.trayOpen}>
            <div class="tray-items">
              ${h("attachment",e.attachFile,()=>{var a;return(a=this.fileInput)==null?void 0:a.click()})}
              ${h("camera",e.takePhoto,()=>{var a;return(a=this.cameraInput)==null?void 0:a.click()})}
              <slot name="attachment-controls"></slot>
              ${this.actions.map(a=>h(a.icon,a.label,a.onSelect))}
              ${this.canRecord?h("audio",e.recordVoiceMessage,()=>void this.startVoiceNote()):y}
            </div>
          </div>
          <div class="more-tools" ?hidden=${!m||!this.hasMoreTools}>
            <slot name="more-tools" @slotchange=${a=>this.hasMoreTools=a.target.assignedElements().length>0}></slot>
          </div>
        </div>
        <div class="actions">
          ${this.showReadAloud?u`<zds-icon-button class="speak" flavour="subtle" shape="full" size="small"
            icon=${this.speakResponse?"volume-up":"volume-off"} label=${e.readAloud} aria-pressed=${String(this.speakResponse)}
            ?data-pressed=${this.speakResponse} ?disabled=${this.disabled}
            @click=${()=>{this.speakResponse=!this.speakResponse,this.emit("zds-speak-response-change",{value:this.speakResponse})}}></zds-icon-button>`:y}
          ${t==="listening"||t==="recording"?u`<zds-icon-button flavour="primary" shape="full" size="small" icon="stop"
                label=${t==="listening"?e.stopAndTranscribe:e.stopRecording}
                @click=${()=>void(t==="listening"?this.finishDictation():this.finishVoiceNote())}></zds-icon-button>`:t!=="playback"&&this.canDictate?u`<zds-icon-button flavour=${v?"text":"subtle"} shape="full" size="small" icon="microphone"
                  label=${e.dictate} ?disabled=${v} @click=${()=>void this.startDictation()}></zds-icon-button>`:y}
          <zds-icon-button class="send" flavour="primary" shape="full" size="small" icon="send" label=${e.send}
            ?disabled=${!this.canSend} @click=${()=>this.send()}></zds-icon-button>
        </div>
      </div>

      <input class="file" type="file" multiple accept=${this.accept??y} hidden
        @change=${a=>{const d=a.target;this.addFiles(d.files),d.value="",this.trayOpen=!1}} />
      <input class="camera" type="file" accept="image/*" capture="environment" hidden
        @change=${a=>{const d=a.target;this.addFiles(d.files),d.value="",this.trayOpen=!1}} />
    </div>`}};n.styles=W;o([p({type:String,reflect:!0})],n.prototype,"state",2);o([p({type:String})],n.prototype,"placeholder",2);o([p({type:String})],n.prototype,"value",2);o([p({type:Boolean,reflect:!0})],n.prototype,"disabled",2);o([p({type:String})],n.prototype,"accept",2);o([p({type:Number,attribute:"max-length"})],n.prototype,"maxLength",2);o([p({type:Number,attribute:"max-attachments"})],n.prototype,"maxAttachments",2);o([p({type:Number,attribute:"max-file-bytes"})],n.prototype,"maxFileBytes",2);o([p({type:Number,attribute:"max-recording-seconds"})],n.prototype,"maxRecordingSeconds",2);o([p({type:Number,attribute:"max-dictation-seconds"})],n.prototype,"maxDictationSeconds",2);o([p({type:Boolean,attribute:"send-on-enter"})],n.prototype,"sendOnEnter",2);o([p({type:String})],n.prototype,"lang",2);o([p({type:Boolean,attribute:"show-read-aloud"})],n.prototype,"showReadAloud",2);o([p({type:Boolean,attribute:"speak-response"})],n.prototype,"speakResponse",2);o([p({type:Boolean})],n.prototype,"speaking",2);o([p({type:String,attribute:"speaking-text"})],n.prototype,"speakingText",2);o([p({type:Number,attribute:"speaking-char-index"})],n.prototype,"speakingCharIndex",2);o([p({type:Number,attribute:"speaking-level"})],n.prototype,"speakingLevel",2);o([p({attribute:!1})],n.prototype,"actions",2);o([p({attribute:!1})],n.prototype,"transcribe",2);o([p({attribute:!1})],n.prototype,"strings",2);o([p({attribute:!1})],n.prototype,"attachmentColor",2);o([p({attribute:!1})],n.prototype,"attachments",2);o([p({attribute:!1})],n.prototype,"voiceNote",2);o([p({type:Boolean})],n.prototype,"dictated",2);o([p({type:Boolean,attribute:"tray-open"})],n.prototype,"trayOpen",2);o([p({type:String})],n.prototype,"label",2);o([p({type:String,attribute:"reply-to"})],n.prototype,"replyTo",2);o([p({type:String,attribute:"reply-text"})],n.prototype,"replyText",2);o([x()],n.prototype,"mode",2);o([x()],n.prototype,"elapsed",2);o([x()],n.prototype,"levels",2);o([x()],n.prototype,"error",2);o([x()],n.prototype,"heard",2);o([x()],n.prototype,"playing",2);o([x()],n.prototype,"position",2);o([x()],n.prototype,"dragging",2);o([x()],n.prototype,"hasMoreTools",2);o([R(".file")],n.prototype,"fileInput",2);o([R(".camera")],n.prototype,"cameraInput",2);o([R("audio")],n.prototype,"audio",2);o([R(".tray-toggle")],n.prototype,"trayToggle",2);n=o([U("zds-message-input")],n);
