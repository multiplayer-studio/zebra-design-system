import{a as b,i as y,b as v,A as x}from"./lit-element-D_R2mqmO.js";import{n as o,t as g}from"./property-Dm4jgkQH.js";import{r as c}from"./state-Dil1y_mb.js";import{e as w}from"./query-BApjzB0v.js";import{l as k}from"./live-oCp-_riX.js";import{i as $,o as u}from"./input-field.styles-SYI35Tml.js";import{i as z,r as P}from"./input-hint-DIWbuqdv.js";import"./icon-button-DyM33cAH.js";const B=b`
  /* ---- root: column, gap space/sm, start-aligned ------------------------ */
  /* Overrides input-field's :host (block, its start width and minimum). */
  :host {
    display: inline-flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-sm);
    inline-size: auto;
    max-inline-size: none;
    min-inline-size: 0;
    vertical-align: middle;
  }
  :host([hidden]) {
    display: none;
  }

  /* ---- control row: decrement · value · increment, gap space/sm ---------- */
  /* Fill or inline (spec, updated 2026-11-29): the row takes the host's
     width and the value takes what the buttons leave. With no width set the
     host hugs, so the value sits at its own width. */
  .row {
    display: flex;
    align-items: center;
    align-self: stretch;
    gap: var(--space-sm);
  }

  /* ---- value ------------------------------------------------------------- */
  /* Corners: the spec metadata says the value stays square while the buttons
     round; Figma rounds the value too (spec issue "The value rounds too"). We
     follow the metadata intent: the value is always radius/none, overriding
     input-field's :host([shape="rounded"]). Same in the React package. */
  .value {
    --zds-input-radius: var(--radius-none);
    flex: 1 0 auto;
    /* Figma's fixed 72px has no token (spec warn): the box fits the widest
       bound (--zds-stepper-input-chars, in ch of the value's own font, plus the
       field's padding and border), never narrower than 2 × control/sm (72px at
       desktop). Height follows size through input-field's :host([size]); the
       text stays body/medium at both sizes (spec). */
    font-family: var(--body-medium-font-family), system-ui, sans-serif;
    font-size: var(--body-medium-font-size);
    inline-size: max(
      calc(2 * var(--control-sm)),
      calc(var(--zds-stepper-input-chars, 3) * 1ch + 2 * var(--space-md) + 2 * var(--space-2xs) + 2 * var(--stroke-thin))
    );
  }
  .value input {
    inline-size: 100%;
    text-align: center;
    font-variant-numeric: tabular-nums;
  }

  /* No transitions: the spec defines no motion. */
`;var S=Object.defineProperty,D=Object.getOwnPropertyDescriptor,a=(t,e,i,r)=>{for(var n=r>1?void 0:r?D(e,i):e,l=t.length-1,h;l>=0;l--)(h=t[l])&&(n=(r?h(e,i,n):h(n))||n);return r&&n&&S(e,i,n),n};const F=400,T=60,p=(t,e,i)=>Math.min(i??1/0,Math.max(e??-1/0,t)),m=t=>(String(t).split(".")[1]??"").length;let s=class extends y{constructor(){super(),this.value=0,this.min=null,this.max=null,this.step=1,this.largeStep=10,this.size="medium",this.shape="sharp",this.disabled=!1,this.invalid=!1,this.hint="",this.label="",this.decrementLabel="Decrease",this.incrementLabel="Increase",this.name=null,this.text=null,this.focused=!1,this.keyboardFocus=!1,this.pointerPressed=!1,this.fromPointer=!1,this.defaultValue=0,this.fmt=new Intl.NumberFormat,this.internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),!this.hasAttribute("value")&&this.value===0&&(this.value=p(0,this.min,this.max)),this.defaultValue=this.value}disconnectedCallback(){super.disconnectedCallback(),this.stopHold()}updated(t){t.has("value")&&this.internals.setFormValue(this.value==null?"":String(this.value))}formResetCallback(){this.value=this.defaultValue,this.text=null}formDisabledCallback(t){this.disabled=t}focus(t){var e;(e=this.input)==null||e.focus(t)}parse(t){var h,f;const e=this.fmt.formatToParts(11111.1),i=((h=e.find(d=>d.type==="group"))==null?void 0:h.value)??",",r=((f=e.find(d=>d.type==="decimal"))==null?void 0:f.value)??".",n=t.trim().split(i).join("").replace(r,".").replace(/−/g,"-");if(n===""||n==="-"||n==="+")return null;const l=Number(n);return Number.isFinite(l)?l:null}setValue(t){t!==this.value&&(this.value=t,this.dispatchEvent(new CustomEvent("zds-value-change",{detail:{value:t},bubbles:!0,composed:!0})))}stepBy(t){const i=(this.text!=null?this.parse(this.text):null)??this.value??p(0,this.min,this.max),r=Number((i+t).toFixed(Math.max(m(this.step),m(Math.abs(t)),m(i))));this.text=null,this.setValue(p(r,this.min,this.max))}commitTyped(){if(this.text==null)return;const t=this.parse(this.text);this.text=null,this.setValue(t==null?null:p(t,this.min,this.max))}get atMin(){return this.value!=null&&this.min!=null&&this.value<=this.min}get atMax(){return this.value!=null&&this.max!=null&&this.value>=this.max}onInput(t){this.text=t.target.value;const e=this.parse(this.text);(e!=null||this.text.trim()==="")&&this.setValue(e)}onKeyDown(t){if(this.disabled)return;const e=this.largeStep,i=this.step;switch(t.key){case"ArrowUp":this.stepBy(t.shiftKey?e:i);break;case"ArrowDown":this.stepBy(-(t.shiftKey?e:i));break;case"PageUp":this.stepBy(e);break;case"PageDown":this.stepBy(-e);break;case"Home":if(this.min==null)return;this.text=null,this.setValue(this.min);break;case"End":if(this.max==null)return;this.text=null,this.setValue(this.max);break;case"Enter":this.commitTyped();return;default:t.key.length===1&&!t.ctrlKey&&!t.metaKey&&!t.altKey&&!/[0-9.,\-+−\s]/.test(t.key)&&t.preventDefault();return}t.preventDefault()}onFocus(){this.focused=!0,this.keyboardFocus=!this.pointerPressed,this.pointerPressed=!1}onBlur(){this.focused=!1,this.keyboardFocus=!1,this.pointerPressed=!1,this.commitTyped()}onButtonPointerDown(t,e){var n;if(this.disabled||t.button!==0||(e<0?this.atMin:this.atMax))return;t.preventDefault(),this.fromPointer=!0,t.pointerType!=="touch"&&(this.pointerPressed=!0,(n=this.input)==null||n.focus()),this.stepBy(e*this.step);const i=()=>{if(e<0?this.atMin:this.atMax)return this.stopHold();this.stepBy(e*this.step),this.holdTimer=setTimeout(i,T)};this.holdTimer=setTimeout(i,F);const r=()=>{this.stopHold(),setTimeout(()=>{this.fromPointer=!1}),window.removeEventListener("pointerup",r),window.removeEventListener("pointercancel",r)};window.addEventListener("pointerup",r),window.addEventListener("pointercancel",r)}stopHold(){clearTimeout(this.holdTimer),this.holdTimer=void 0}onButtonClick(t){if(this.fromPointer){this.fromPointer=!1;return}this.disabled||(t<0?this.atMin:this.atMax)||this.stepBy(t*this.step)}get fieldState(){if(this.disabled)return"disabled";const t=this.value!=null||!!this.text;return this.focused?t?"typing":this.keyboardFocus?"focus":"selected":this.invalid?"invalid":t?"filled":"enabled"}stepButton(t,e,i,r){return v`<zds-icon-button class=${i<0?"decrement":"increment"} tabindex="-1"
      flavour="outline-subtle" size=${this.size} shape=${this.shape} icon=${t} label=${e}
      ?disabled=${this.disabled||r}
      @pointerdown=${n=>this.onButtonPointerDown(n,i)}
      @click=${()=>this.onButtonClick(i)}></zds-icon-button>`}render(){const t=Math.max(this.fmt.format(this.max??999).length,this.fmt.format(this.min??0).length),e=this.text??(this.value==null?"":this.fmt.format(this.value)),i=this.disabled?"disabled":this.invalid?"error":"default";return v`
      <div class="row">
        ${this.stepButton("remove",this.decrementLabel,-1,this.atMin)}
        <div part="field" class="field value ${this.fieldState}" style="--zds-stepper-input-chars: ${t}"
          @pointerdown=${()=>{this.pointerPressed=!0}}>
          <input id="input" part="input" type="text" inputmode="decimal" role="spinbutton"
            autocomplete="off" autocorrect="off" spellcheck="false"
            .value=${k(e)}
            name=${u(this.name??void 0)}
            aria-label=${u(this.label||void 0)}
            aria-valuenow=${u(this.value??void 0)}
            aria-valuemin=${u(this.min??void 0)}
            aria-valuemax=${u(this.max??void 0)}
            aria-invalid=${this.invalid&&!this.disabled?"true":"false"}
            aria-describedby=${u(this.hint?"hint":void 0)}
            ?disabled=${this.disabled}
            @input=${this.onInput} @keydown=${this.onKeyDown} @focus=${this.onFocus} @blur=${this.onBlur} />
        </div>
        ${this.stepButton("add",this.incrementLabel,1,this.atMax)}
      </div>
      ${this.hint?P(i,this.hint,!0,"hint"):x}`}};s.styles=[$,z,B];s.formAssociated=!0;s.shadowRootOptions={...y.shadowRootOptions,delegatesFocus:!0};a([o({type:Number})],s.prototype,"value",2);a([o({type:Number})],s.prototype,"min",2);a([o({type:Number})],s.prototype,"max",2);a([o({type:Number})],s.prototype,"step",2);a([o({type:Number,attribute:"large-step"})],s.prototype,"largeStep",2);a([o({type:String,reflect:!0})],s.prototype,"size",2);a([o({type:String,reflect:!0})],s.prototype,"shape",2);a([o({type:Boolean,reflect:!0})],s.prototype,"disabled",2);a([o({type:Boolean,reflect:!0})],s.prototype,"invalid",2);a([o({type:String})],s.prototype,"hint",2);a([o({type:String})],s.prototype,"label",2);a([o({type:String,attribute:"decrement-label"})],s.prototype,"decrementLabel",2);a([o({type:String,attribute:"increment-label"})],s.prototype,"incrementLabel",2);a([o({type:String})],s.prototype,"name",2);a([c()],s.prototype,"text",2);a([c()],s.prototype,"focused",2);a([c()],s.prototype,"keyboardFocus",2);a([w("input")],s.prototype,"input",2);s=a([g("zds-stepper-input")],s);
