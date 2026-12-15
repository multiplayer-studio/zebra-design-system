import{a as x,i as z,A as c,b as n}from"./lit-element-D_R2mqmO.js";import{n as a,t as k}from"./property-Dm4jgkQH.js";import{r as g}from"./state-Dil1y_mb.js";import{e as $}from"./query-BApjzB0v.js";import"./icon-D1eK0fjK.js";import"./icon-button-DyM33cAH.js";import"./prompt-wave-BKKKufYp.js";const w=x`
  :host {
    box-sizing: border-box;
    display: block;
    inline-size: 100%;
  }
  :host([hidden]) { display: none; }

  /* ---- dock: locked to the foot of the screen, edge to edge ----------- */
  /* The prompt is the screen's footer: full inline size, no border, radius
     or margin, clearing the device's bottom safe area. z-index is not
     tokenised: 1 only lifts it above the content it covers. */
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
    --zds-companion-safe: env(safe-area-inset-bottom, 0px);
  }

  /* ---- root ----------------------------------------------------------- */
  .root {
    box-sizing: border-box;
    position: relative;
    display: flex;
    flex-direction: column;
    padding: var(--space-lg);
    padding-block-end: calc(var(--space-lg) + var(--zds-companion-safe, 0px));
    /* One height for every state: the field row, the gap, the controls row
       and the padding. Only a growing field or the helper line makes it
       taller. The spec's raw 140 minimum (issue "gaps") is this sum. */
    min-block-size: calc(var(--control-lg) * 2 + var(--space-md) + var(--space-lg) * 2 + var(--zds-companion-safe, 0px));
    background: var(--surface-subtle);
    color: var(--foreground-primary);
    font: var(--text-body-medium);
    letter-spacing: var(--body-medium-letter-spacing);
    transition: padding 0.2s ease-out;
  }
  /* Keyboard up: vertical padding and gaps close. */
  :host([compact]) .root {
    padding-block: var(--space-none) var(--zds-companion-safe, 0px);
    min-block-size: 0;
  }

  /* ---- anatomy: core, field, controls --------------------------------- */
  .core {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    transition: gap 0.2s ease-out;
  }
  :host([compact]) .core { gap: var(--space-none); }

  .field {
    box-sizing: border-box;
    display: flex;
    align-items: flex-start;
    gap: var(--space-3xs);
    min-block-size: var(--control-lg);
    padding: var(--space-md);
    border-radius: var(--radius-md);
    cursor: text;
  }
  /* The Companion mark: the glyph drawn in the brand gradient. */
  .mark {
    --zds-icon-size: var(--control-icon-md);
    flex: none;
    block-size: 1lh;
    display: inline-flex;
    align-items: center;
    color: var(--foreground-gradient-start);
  }
  textarea {
    flex: 1;
    min-inline-size: 0;
    max-block-size: 8lh;
    margin: 0;
    padding: var(--space-none) var(--space-3xs);
    border: 0;
    outline: 0;
    background: transparent;
    color: inherit;
    font: inherit;
    letter-spacing: inherit;
    caret-color: var(--foreground-gradient-start);
    resize: none;
    field-sizing: content;
    overflow-y: auto;
  }
  textarea::placeholder {
    color: var(--foreground-disabled);
    opacity: 1;
  }

  .controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: var(--space-sm);
  }
  /* Add and close are neutral, not brand-coloured. */
  zds-icon-button.leading {
    --zds-button-fg: var(--foreground-primary);
  }
  .trailing {
    display: flex;
    align-items: center;
    gap: var(--space-2xs);
  }
  .helper {
    margin: 0;
    padding-block: var(--space-2xs);
    font: var(--text-body-xsmall);
    font-style: italic;
    text-align: center;
    color: var(--foreground-disabled);
  }
  /* Keyboard up: there is no room for it. */
  :host([compact]) .helper { display: none; }

  .sr {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  /* ---- state: listening, active-listening, transcribing --------------- */
  /* The field leaves and the controls row stays at the bottom, at the
     height the resting prompt had, so nothing above it moves. Figma draws
     these variants shorter (spec issue "Behavior metadata vs variants"); the
     metadata's one height is what is built. */
  .root[data-voice] .core {
    justify-content: flex-end;
    min-block-size: calc(var(--control-lg) * 2 + var(--space-md));
  }
  :host([compact]) .root[data-voice] .core { min-block-size: 0; }

  .status {
    display: inline-flex;
    align-items: center;
    gap: var(--space-2xs);
    color: var(--foreground-secondary);
    font-style: italic;
  }
`;var S=Object.defineProperty,V=Object.getOwnPropertyDescriptor,s=(e,t,o,d)=>{for(var r=d>1?void 0:d?V(t,o):t,h=e.length-1,u;h>=0;h--)(u=e[h])&&(r=(d?u(t,o,r):u(r))||r);return d&&r&&S(t,o,r),r};const T={prompt:"Enter your prompt",placeholder:"Okay Zebra...",add:"Add to prompt",startVoice:"Start voice input",cancelVoice:"Cancel voice input",confirmVoice:"Use voice input",send:"Send",stop:"Stop generation",listening:"Listening...",transcribing:"Transcribing..."},C=["listening","active-listening","transcribing"];let i=class extends z{constructor(){super(...arguments),this.dock="screen",this.state=null,this.value="",this.placeholder=null,this.generating=!1,this.helperText="",this.showHelperText=!0,this.voice="idle",this.voiceLevels=null,this.showAdd=!1,this.compact=!1,this.disabled=!1,this.strings={},this.focused=!1,this.multiline=!1}emit(e,t,o=!1){return this.dispatchEvent(new CustomEvent(e,{detail:t,bubbles:!0,composed:!0,cancelable:o}))}get current(){return this.state?this.state:this.voice!=="idle"?this.voice:this.generating?"stop":this.value?this.multiline?"multiline":"typing":this.focused?"active":"default"}updated(e){if(!e.has("value"))return;const t=this.field;if(!t)return;CSS.supports("field-sizing","content")||(t.style.blockSize="auto",t.style.blockSize=`${t.scrollHeight}px`);const o=parseFloat(getComputedStyle(t).lineHeight)||24;this.multiline=t.scrollHeight>o*1.5}setValue(e){this.value=e,this.emit("zds-input",{value:e})}send(){const e=this.value.trim();!e||this.disabled||(this.emit("zds-send",{text:e}),this.setValue(""))}setVoice(e){this.voice=e,this.emit("zds-voice-change",{voice:e})}confirmVoice(){this.emit("zds-voice-confirm",void 0,!0)&&(this.voice="idle")}render(){const e={...T,...this.strings},t=this.current,o=C.includes(t),d=this.value.trim().length>0&&!this.disabled,r=t==="transcribing"?e.transcribing:o?e.listening:"",h=t==="default"||t==="stop",u=this.showHelperText&&this.helperText,p=(l,m,v,f,b=!1,y="")=>n`<zds-icon-button class=${y||c} flavour=${l} size="large" shape="full" icon=${m} label=${v}
        ?disabled=${b} @click=${f}></zds-icon-button>`;return n`<div class="root" role="group" aria-label=${e.prompt} data-state=${t} ?data-voice=${o}>
      <div class="core">
        ${o?c:n`<label class="field">
          ${h&&!this.value?n`<zds-icon class="mark" name="companion" size="custom"></zds-icon>`:c}
          <textarea rows="1" aria-label=${e.prompt} placeholder=${this.placeholder??e.placeholder}
            .value=${this.value} ?disabled=${this.disabled}
            @input=${l=>this.setValue(l.target.value)}
            @focus=${()=>{this.focused=!0}} @blur=${()=>{this.focused=!1}}
            @keydown=${l=>{l.key==="Enter"&&!l.shiftKey&&!l.isComposing&&(l.preventDefault(),this.send())}}></textarea>
        </label>`}
        <div class="controls">
          ${o?p("text","close",e.cancelVoice,()=>this.setVoice("idle"),!1,"leading"):this.showAdd?p("text","add",e.add,()=>this.emit("zds-add"),this.disabled,"leading"):n`<span></span>`}
          ${o?n`<span class="status" aria-hidden="true">
            <span>${r}</span>
            ${t==="active-listening"?n`<zds-prompt-wave .levels=${this.voiceLevels}></zds-prompt-wave>`:c}
          </span>`:c}
          <div class="trailing">
            ${o?p("gradient","check-mark",e.confirmVoice,()=>this.confirmVoice()):n`<slot name="controls"></slot>
                ${p("text-gradient","microphone",e.startVoice,()=>this.setVoice("listening"),this.disabled)}
                ${t==="stop"?p("gradient","stop-circle",e.stop,()=>this.emit("zds-stop")):t==="active"||t==="typing"||t==="multiline"?p(d?"gradient":"text-gradient","arrow-up",e.send,()=>this.send()):c}`}
          </div>
        </div>
      </div>
      ${u?n`<p class="helper">${this.helperText}</p>`:c}
      <span class="sr" aria-live="polite">${r}</span>
    </div>`}};i.styles=w;s([a({type:String,reflect:!0})],i.prototype,"dock",2);s([a({type:String,reflect:!0})],i.prototype,"state",2);s([a({type:String})],i.prototype,"value",2);s([a({type:String})],i.prototype,"placeholder",2);s([a({type:Boolean})],i.prototype,"generating",2);s([a({type:String,attribute:"helper-text"})],i.prototype,"helperText",2);s([a({type:Boolean,attribute:"show-helper-text",converter:{fromAttribute:e=>e!=="false"}})],i.prototype,"showHelperText",2);s([a({type:String})],i.prototype,"voice",2);s([a({attribute:!1})],i.prototype,"voiceLevels",2);s([a({type:Boolean,attribute:"show-add"})],i.prototype,"showAdd",2);s([a({type:Boolean,reflect:!0})],i.prototype,"compact",2);s([a({type:Boolean,reflect:!0})],i.prototype,"disabled",2);s([a({attribute:!1})],i.prototype,"strings",2);s([g()],i.prototype,"focused",2);s([g()],i.prototype,"multiline",2);s([$("textarea")],i.prototype,"field",2);i=s([k("zds-companion-prompt")],i);
