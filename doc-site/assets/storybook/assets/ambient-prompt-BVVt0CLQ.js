import{a as k,i as $,A as c,b as p}from"./lit-element-D_R2mqmO.js";import{n as o,t as w}from"./property-Dm4jgkQH.js";import{r as S}from"./state-Dil1y_mb.js";import{e as T}from"./query-BApjzB0v.js";import"./icon-D1eK0fjK.js";import"./icon-button-DyM33cAH.js";import"./prompt-wave-BKKKufYp.js";const V=k`
  :host {
    box-sizing: border-box;
    display: block;
    inline-size: 100%;
  }
  :host([hidden]) { display: none; }

  /* ---- dock: locked to the foot of the screen, edge to edge ----------- */
  /* z-index is not tokenised: 1 only lifts it above the content it covers. */
  :host([dock="screen"]) {
    position: fixed;
    inset-inline: 0;
    inset-block-end: 0;
    inline-size: auto;
    z-index: 1;
  }
  :host([dock="container"]) {
    position: sticky;
    inset-block-end: 0;
    /* In a column layout this pushes it to the foot when the content is short. */
    margin-block-start: auto;
    z-index: 1;
  }
  :host([dock="screen"]),
  :host([dock="container"]) {
    --zds-ambient-safe: env(safe-area-inset-bottom, 0px);
  }

  .root {
    position: relative;
    display: flex;
    flex-direction: column;
    /* The root paints nothing: only the bar has a surface, the field floats. */
    background: transparent;
    color: var(--foreground-primary);
    font: var(--text-body-medium);
    letter-spacing: var(--body-medium-letter-spacing);
  }

  /* ---- field: transparent, above the bar ------------------------------ */
  /* No surface, border or focus outline of its own: the text sits straight
     on the content behind, aligned to the end, where the send button is. */
  .field {
    box-sizing: border-box;
    display: flex;
    padding: var(--space-sm) var(--space-md);
    background: transparent;
    cursor: text;
  }
  textarea {
    flex: 1;
    min-inline-size: 0;
    max-block-size: 4lh;
    margin: 0;
    padding: var(--space-none);
    border: 0;
    outline: 0;
    background: transparent;
    color: inherit;
    font: var(--text-body-xsmall);
    letter-spacing: var(--body-xsmall-letter-spacing);
    text-align: end;
    caret-color: var(--interactive-primary-background-default);
    resize: none;
    field-sizing: content;
    overflow-y: auto;
  }
  textarea::placeholder {
    color: var(--foreground-tertiary);
    opacity: 1;
  }

  /* ---- bar ------------------------------------------------------------ */
  .bar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: var(--space-md);
    padding-block-end: calc(var(--space-md) + var(--zds-ambient-safe, 0px));
    background: var(--surface-subtle);
  }
  .leading {
    display: flex;
    align-items: center;
    min-inline-size: 0;
  }
  .trailing {
    display: flex;
    align-items: center;
    gap: var(--space-xs);
    margin-inline-start: auto;
  }
  .status {
    flex: 1;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }
  .sr {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* ---- round buttons -------------------------------------------------- */
  /* Icon Buttons (full shape) at their own medium and small sizes; Gloved
     size mode makes them 64 and 56. Only colour is the prompt's own: close
     is the light button that stands out on the dark bar, the leading ones
     are bare glyphs. primary is the primary flavour untouched. */
  zds-icon-button[data-tone="neutral"] {
    --zds-button-bg: var(--surface-inverse);
    --zds-button-fg: var(--foreground-inverse);
    --zds-button-border: var(--border-default);
  }
  zds-icon-button[data-tone="ghost"] {
    --zds-button-bg: transparent;
    --zds-button-fg: var(--foreground-primary);
    --zds-button-border: transparent;
  }
  zds-icon-button[data-tone="neutral"]:not([disabled])::part(button):hover,
  zds-icon-button[data-tone="ghost"]:not([disabled])::part(button):hover {
    box-shadow: inset 0 0 0 999px color-mix(in srgb, currentColor 10%, transparent);
  }
  zds-icon-button[data-tone="neutral"]:not([disabled])::part(button):active,
  zds-icon-button[data-tone="ghost"]:not([disabled])::part(button):active {
    box-shadow: inset 0 0 0 999px color-mix(in srgb, currentColor 18%, transparent);
  }
  zds-icon-button[data-tone="ghost"][disabled] {
    --zds-button-fg: var(--foreground-disabled);
  }

  /* ---- state: reasoning ----------------------------------------------- */
  .reasoning {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    min-inline-size: 0;
  }
  /* The Companion mark in the primary colour. The spec's raw 32 (issue
     "gaps") is built as control/xs, the nearest size token. */
  .mark {
    --zds-icon-size: var(--control-xs);
    flex: none;
    display: inline-flex;
    align-items: center;
    color: var(--interactive-primary-background-default);
  }
  .reasoning-text {
    display: flex;
    flex-direction: column;
    gap: var(--space-none);
    min-inline-size: 0;
  }
  .reasoning-title { font: var(--text-label-medium); }
  .reasoning-detail {
    font: var(--text-body-xsmall);
    color: var(--foreground-tertiary);
  }
`;var C=Object.defineProperty,E=Object.getOwnPropertyDescriptor,s=(e,t,a,r)=>{for(var n=r>1?void 0:r?E(t,a):t,h=e.length-1,u;h>=0;h--)(u=e[h])&&(n=(r?u(t,a,n):u(n))||n);return r&&n&&C(t,a,n),n};const A={prompt:"Enter your prompt",placeholder:"Okay Zebra...",add:"Add to prompt",startVoice:"Start voice input",cancelVoice:"Cancel voice input",send:"Send",stop:"Stop generation",close:"Close",keyboard:"Type instead",audio:"Send a voice message",video:"Turn on video",listening:"Listening...",transcribing:"Transcribing...",reasoningTitle:"Analysing request...",reasoningDetail:"Organising the response"},O=["listening","active-listening","transcribing"],g={neutral:["outline-subtle","medium"],primary:["primary","medium"],ghost:["text","small"]};let i=class extends ${constructor(){super(...arguments),this.dock="screen",this.state=null,this.value="",this.placeholder=null,this.generating=!1,this.voice="idle",this.voiceLevels=null,this.mediaActions=!0,this.reasoningTitle=null,this.reasoningDetail=null,this.themeExt="companion",this.themeMode="dark",this.sizeMode="gloved",this.disabled=!1,this.strings={},this.keyboard=!1,this.themeClasses=[]}emit(e,t){this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0}))}get current(){return this.state?this.state:this.voice!=="idle"?this.voice:this.generating?"reasoning":this.value.trim()?"review":this.keyboard?"typing":"default"}willUpdate(e){if(!this.hasUpdated||e.has("themeExt")||e.has("themeMode")||e.has("sizeMode")){const t=(r,n)=>n&&n!=="inherit"?[`${r}-${n}`]:[],a=[...t("ext",this.themeExt),...t("mode",this.themeMode),...t("bp",this.sizeMode)];this.classList.remove(...this.themeClasses),this.classList.add(...a),this.themeClasses=a}}updated(e){const t=this.field;t&&(CSS.supports("field-sizing","content")||(t.style.blockSize="auto",t.style.blockSize=`${t.scrollHeight}px`),e.has("keyboard")&&this.keyboard&&t.focus())}setValue(e){this.value=e,this.emit("zds-input",{value:e})}send(){const e=this.value.trim();!e||this.disabled||(this.emit("zds-send",{text:e}),this.setValue(""))}setVoice(e){this.voice=e,this.emit("zds-voice-change",{voice:e})}setTyping(e){this.keyboard=e,this.emit("zds-keyboard-change",{typing:e})}startVoice(){this.setTyping(!1),this.setVoice("listening")}render(){const e={...A,...this.strings},t=this.current,a=O.includes(t),r=t==="typing"||t==="review",n=this.value.trim().length>0&&!this.disabled,h=this.reasoningTitle??e.reasoningTitle,u=this.reasoningDetail??e.reasoningDetail,b=t==="transcribing"?e.transcribing:a?e.listening:"",m=a?e.cancelVoice:t==="reasoning"?e.stop:e.close,v=()=>a?this.setVoice("idle"):this.emit(t==="reasoning"?"zds-stop":"zds-close"),d=(l,f,y,z,x=this.disabled)=>p`<zds-icon-button data-tone=${l} flavour=${g[l][0]} size=${g[l][1]} shape="full" icon=${f} label=${y}
        ?disabled=${x} @click=${z}></zds-icon-button>`;return p`<div class="root" role="group" aria-label=${e.prompt} data-state=${t}>
      ${r?p`<label class="field">
        <textarea rows="1" aria-label=${e.prompt} placeholder=${this.placeholder??e.placeholder}
          .value=${this.value} ?disabled=${this.disabled}
          @input=${l=>this.setValue(l.target.value)}
          @keydown=${l=>{l.key==="Enter"&&!l.shiftKey&&!l.isComposing&&(l.preventDefault(),this.send())}}></textarea>
      </label>`:c}
      <div class="bar">
        <div class="leading">
          ${t==="default"?p`
            ${d("ghost","keyboard",e.keyboard,()=>this.setTyping(!0))}
            ${this.mediaActions?d("ghost","audio",e.audio,()=>this.emit("zds-audio")):c}
            ${this.mediaActions?d("ghost","add",e.add,()=>this.emit("zds-add")):c}`:c}
          ${t==="live"?p`
            ${d("ghost","add",e.add,()=>this.emit("zds-add"))}
            ${d("ghost","video",e.video,()=>this.emit("zds-video"))}
            ${d("ghost","microphone",e.startVoice,()=>this.startVoice())}`:c}
          ${t==="reasoning"?p`<div class="reasoning" aria-hidden="true">
            <zds-icon class="mark" name="companion" size="custom"></zds-icon>
            <span class="reasoning-text">
              <span class="reasoning-title">${h}</span>
              <span class="reasoning-detail">${u}</span>
            </span>
          </div>`:c}
        </div>
        ${a?p`<div class="status">
          <zds-prompt-wave ?still=${t==="transcribing"} .levels=${this.voiceLevels}></zds-prompt-wave>
        </div>`:c}
        <div class="trailing">
          ${d("neutral","close",m,v,!1)}
          ${t==="default"||r?d("primary","microphone",e.startVoice,()=>this.startVoice()):c}
          ${r?d("primary","arrow-up",e.send,()=>this.send(),!n):c}
        </div>
      </div>
      <span class="sr" aria-live="polite">${t==="reasoning"?`${h} ${u}`:b}</span>
    </div>`}};i.styles=V;s([o({type:String,reflect:!0})],i.prototype,"dock",2);s([o({type:String,reflect:!0})],i.prototype,"state",2);s([o({type:String})],i.prototype,"value",2);s([o({type:String})],i.prototype,"placeholder",2);s([o({type:Boolean})],i.prototype,"generating",2);s([o({type:String})],i.prototype,"voice",2);s([o({attribute:!1})],i.prototype,"voiceLevels",2);s([o({type:Boolean,attribute:"media-actions",converter:{fromAttribute:e=>e!=="false"}})],i.prototype,"mediaActions",2);s([o({type:String,attribute:"reasoning-title"})],i.prototype,"reasoningTitle",2);s([o({type:String,attribute:"reasoning-detail"})],i.prototype,"reasoningDetail",2);s([o({type:String,attribute:"theme-ext"})],i.prototype,"themeExt",2);s([o({type:String,attribute:"theme-mode"})],i.prototype,"themeMode",2);s([o({type:String,attribute:"size-mode"})],i.prototype,"sizeMode",2);s([o({type:Boolean,reflect:!0})],i.prototype,"disabled",2);s([o({attribute:!1})],i.prototype,"strings",2);s([S()],i.prototype,"keyboard",2);s([T("textarea")],i.prototype,"field",2);i=s([w("zds-ambient-prompt")],i);
