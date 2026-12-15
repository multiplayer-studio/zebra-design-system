import{a as R,i as O,A as m,b}from"./lit-element-D_R2mqmO.js";import{n as d,t as q}from"./property-Dm4jgkQH.js";import{r as D}from"./state-Dil1y_mb.js";import{e as I}from"./query-BApjzB0v.js";import{i as N}from"./input.styles-nazep46r.js";import{i as U,r as M}from"./input-hint-DIWbuqdv.js";import"./dropdown-DzDWKDKf.js";import"./icon-D1eK0fjK.js";import"./input-field-uFmgmMoY.js";import"./menu-item-eGzeO7sI.js";const B=R`
  :host {
    --zds-phone-height: var(--control-md);
    --zds-phone-radius: var(--radius-sm);
  }

  /* ---- size and shape ----------------------------------------------------- */
  :host([size="small"]) { --zds-phone-height: var(--control-sm); }
  :host([size="large"]) { --zds-phone-height: var(--control-lg); }
  :host([shape="sharp"]) { --zds-phone-radius: var(--radius-none); }
  :host([shape="full"]) { --zds-phone-radius: var(--radius-pill); }

  .control {
    display: flex;
    min-inline-size: 0;
  }

  /* ---- country ------------------------------------------------------------ */
  zds-dropdown {
    flex: none;
  }

  .country {
    appearance: none;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    gap: var(--space-2xs);
    block-size: var(--zds-phone-height);
    margin: 0;
    padding: 0 var(--space-sm);
    border: var(--stroke-thin) solid var(--interactive-neutral-border-default);
    border-inline-end: none;
    border-start-start-radius: var(--zds-phone-radius);
    border-end-start-radius: var(--zds-phone-radius);
    background: var(--interactive-neutral-background-default);
    color: var(--foreground-primary);
    cursor: pointer;
    -webkit-tap-highlight-color: transparent;
  }

  .country:hover:not(:disabled) {
    background: var(--interactive-neutral-background-hover);
  }

  .country[aria-expanded="true"] {
    background: var(--interactive-neutral-background-selected);
  }

  .country:active:not(:disabled) {
    background: var(--interactive-neutral-background-pressed);
  }

  .country:focus-visible {
    position: relative;
    outline: var(--stroke-thick) solid var(--border-focus);
    outline-offset: 0;
  }

  .country:disabled {
    border-color: var(--interactive-neutral-border-disabled);
    background: var(--interactive-neutral-background-disabled);
    color: var(--foreground-disabled);
    cursor: not-allowed;
  }

  .flag {
    display: inline-flex;
    font-size: var(--control-icon-md);
    line-height: 1;
  }

  /* Real flag artwork takes the same box and keeps its own ratio. */
  .flag img,
  .flag svg {
    display: block;
    inline-size: var(--control-icon-md);
    block-size: auto;
  }

  /* ---- flavour ------------------------------------------------------------ */
  /* gradient: the number's border starts on this colour, so the two read as
     one line. An invalid number takes the neutral control, as default does. */
  :host([flavour="gradient"][state="default"]) .country {
    border-color: var(--foreground-gradient-start);
  }

  /* ghost: no surface and stroke/base, like the number. */
  :host([flavour="ghost"]) .country {
    border-width: var(--stroke-base);
    border-color: var(--interactive-ghost-border-default);
    background: transparent;
  }

  :host([flavour="ghost"]) .country:hover:not(:disabled) {
    background: var(--interactive-ghost-background-hover);
  }

  :host([flavour="ghost"]) .country[aria-expanded="true"] {
    background: var(--interactive-ghost-background-selected);
  }

  :host([flavour="ghost"]) .country:active:not(:disabled) {
    background: var(--interactive-ghost-background-pressed);
  }

  /* ---- number ------------------------------------------------------------- */
  .number {
    flex: 1 1 auto;
    min-inline-size: 0;
  }

  .number::part(field) {
    padding-inline-start: var(--space-sm);
    border-start-start-radius: 0;
    border-end-start-radius: 0;
  }

  /* The dial code reads as the start of the number, so it sits one gap from the digits. */
  .number::part(input) {
    padding-inline-start: 0;
  }

  /* The error stays on the number while it is being corrected (spec issue). */
  :host([state="invalid"]) .number::part(field) {
    border: var(--stroke-thick) solid var(--border-error);
    background: var(--feedback-error-background-subtle);
    outline: none;
  }

  /* ---- menu --------------------------------------------------------------- */
  zds-dropdown::part(panel) {
    overflow-y: auto;
    max-block-size: calc(8 * var(--control-md));
  }

  .dial {
    color: var(--foreground-secondary);
  }
`;var F=Object.defineProperty,V=Object.getOwnPropertyDescriptor,A=e=>{throw TypeError(e)},l=(e,t,a,i)=>{for(var s=i>1?void 0:i?V(t,a):t,u=e.length-1,f;u>=0;u--)(f=e[u])&&(s=(i?f(t,a,s):f(s))||s);return i&&s&&F(t,a,s),s},P=(e,t,a)=>t.has(e)||A("Cannot "+a),o=(e,t,a)=>(P(e,t,"read from private field"),a?a.call(e):t.get(e)),g=(e,t,a)=>t.has(e)?A("Cannot add the same private member more than once"):t instanceof WeakSet?t.add(e):t.set(e,a),c=(e,t,a)=>(P(e,t,"access private method"),a),r,h,p,v,C,x,z,T,$,w,S,_;const W=[{code:"US",name:"United States",dialCode:"1",format:"(###)###-####"},{code:"CA",name:"Canada",dialCode:"1",format:"(###)###-####"},{code:"GB",name:"United Kingdom",dialCode:"44",format:"#### ######"},{code:"IE",name:"Ireland",dialCode:"353",format:"## ### ####"},{code:"DE",name:"Germany",dialCode:"49"},{code:"FR",name:"France",dialCode:"33",format:"# ## ## ## ##"},{code:"ES",name:"Spain",dialCode:"34",format:"### ### ###"},{code:"NL",name:"Netherlands",dialCode:"31",format:"# ########"},{code:"IN",name:"India",dialCode:"91",format:"##### #####"},{code:"NG",name:"Nigeria",dialCode:"234",format:"### ### ####"},{code:"ZA",name:"South Africa",dialCode:"27",format:"## ### ####"},{code:"AU",name:"Australia",dialCode:"61",format:"### ### ###"},{code:"BR",name:"Brazil",dialCode:"55"},{code:"JP",name:"Japan",dialCode:"81"}],y=e=>e.replace(/\D/g,""),G=e=>String.fromCodePoint(...[...e.toUpperCase()].map(t=>127462+t.charCodeAt(0)-65)),E=e=>e.format?e.format.split("#").length-1:15-e.dialCode.length;function k(e,t){if(!t.format)return e;let a=0,i="";for(const s of t.format){if(a===e.length)break;i+=s==="#"?e[a++]:s}return i}let n=class extends O{constructor(){super(),g(this,r),this.label="",this.labelType="default",this.hint="",this.hintIcon=!0,this.state="default",this.size="medium",this.shape="rounded",this.flavour="default",this.block=!1,this.value="",this.country="US",this.countries=W,this.countryLabel="Country code",this.placeholder="",this.name=null,this.open=!1,this.defaultValue="",this.pendingCaret=null,g(this,z,e=>{var f;e.stopPropagation();const t=this.field.value,a=k(o(this,r,p),o(this,r,h)),i=((f=o(this,r,C))==null?void 0:f.selectionStart)??t.length;let s=y(t.slice(0,i)).length,u=y(t);u===o(this,r,p)&&t.length<a.length&&s>0&&(u=u.slice(0,s-1)+u.slice(s),s-=1),this.pendingCaret=s,this.value=u.slice(0,E(o(this,r,h))),this.field.value=k(this.value,o(this,r,h)),c(this,r,x).call(this),this.dispatchEvent(new Event("input",{bubbles:!0,composed:!0}))}),g(this,w,e=>{if(!this.open)return;const t=o(this,r,v).indexOf(this.renderRoot.activeElement),a={ArrowDown:t+1,ArrowUp:t-1,Home:0,End:-1};e.key in a&&(e.preventDefault(),c(this,r,$).call(this,a[e.key]))}),g(this,S,async e=>{if(this.open=e.detail.open,!this.open)return;await Promise.all(o(this,r,v).map(a=>a.updateComplete));const t=o(this,r,v).findIndex(a=>a.selected);c(this,r,$).call(this,Math.max(t,0))}),this.internals=this.attachInternals()}connectedCallback(){super.connectedCallback(),this.defaultValue=this.value}get e164(){return o(this,r,p)?`+${o(this,r,h).dialCode}${o(this,r,p)}`:""}formResetCallback(){this.value=this.defaultValue}formDisabledCallback(e){this.state=e?"disabled":"default"}focus(e){var t;(t=this.field)==null||t.focus(e)}updated(e){if((e.has("value")||e.has("country")||e.has("name"))&&this.internals.setFormValue(this.name?this.e164:null),e.has("value")||e.has("labelType")||e.has("state")){const a=this.labelType==="required"&&!this.value&&this.state!=="disabled";this.internals.setValidity(a?{valueMissing:!0}:{},a?"Fill in this field.":"",this.field)}if(this.pendingCaret===null)return;const t=this.pendingCaret;this.pendingCaret=null,this.field.updateComplete.then(()=>{const a=o(this,r,C);if(!a)return;let i=0,s=0;for(;s<a.value.length&&i<t;)/\d/.test(a.value[s++])&&i++;a.setSelectionRange(s,s)})}render(){const e=this.state==="disabled",t=this.state==="invalid",a=o(this,r,h);return b`
      ${this.label?b`<div part="label" class="label ${e?"disabled":""}">
        <span class="name" aria-hidden="true">${this.label}</span>
        ${this.labelType==="required"?b`<span class="required" aria-hidden="true">*</span>`:m}
        ${this.labelType==="optional"?b`<span class="optional">(optional)</span>`:m}
      </div>`:m}
      <div class="control">
        <zds-dropdown .rounded=${this.shape!=="sharp"} @open-change=${o(this,S)} @keydown=${o(this,w)}>
          <button slot="trigger" part="country" class="country" type="button" ?disabled=${e}
            aria-label="${this.countryLabel}: ${a.name}, +${a.dialCode}" aria-haspopup="menu" aria-expanded=${String(this.open)}>
            ${c(this,r,_).call(this,a)}
            <zds-icon name="expand-more" size="small" .iconStyle=${"rounded"}></zds-icon>
          </button>
          ${this.countries.map(i=>b`<zds-menu-item type="custom" ?selected=${i.code===a.code} ?rounded=${this.shape!=="sharp"} @click=${()=>c(this,r,T).call(this,i)}>
            <span slot="leading">${c(this,r,_).call(this,i)}</span><span>${i.name} <span class="dial">+${i.dialCode}</span></span>
          </zds-menu-item>`)}
        </zds-dropdown>
        <zds-input-field block class="number" keyboard="tel" autocomplete="tel-national"
          .type=${"text"} .size=${this.size} .shape=${this.shape} .flavour=${this.flavour}
          .value=${k(o(this,r,p),a)} .placeholder=${this.placeholder}
          .leadingText=${`+ ${a.dialCode}`}
          .disabled=${e} .invalid=${t} .required=${this.labelType==="required"}
          .label=${this.label||null} .description=${this.hint||null}
          @input=${o(this,z)}
          @change=${i=>{i.stopPropagation(),this.dispatchEvent(new Event("change",{bubbles:!0,composed:!0}))}}
        ></zds-input-field>
      </div>
      ${this.hint?M(e?"disabled":t?"error":"default",this.hint,this.hintIcon):m}`}};r=new WeakSet;h=function(){return this.countries.find(e=>e.code===this.country)??this.countries[0]};p=function(){return y(this.value).slice(0,E(o(this,r,h)))};v=function(){return[...this.renderRoot.querySelectorAll("zds-menu-item")]};C=function(){var e;return((e=this.field)==null?void 0:e.renderRoot.querySelector("input"))??null};x=function(){this.dispatchEvent(new CustomEvent("zds-value-change",{detail:{value:o(this,r,p),country:o(this,r,h),e164:this.e164},bubbles:!0,composed:!0}))};z=new WeakMap;T=function(e){this.dropdown.open=!1,e.code!==this.country&&(this.country=e.code,this.value=y(this.value).slice(0,E(e)),this.dispatchEvent(new CustomEvent("zds-country-change",{detail:{country:e},bubbles:!0,composed:!0})),this.updateComplete.then(()=>c(this,r,x).call(this)))};$=function(e){var a,i;const t=o(this,r,v);(i=(a=t[(e+t.length)%t.length])==null?void 0:a.renderRoot.querySelector("[tabindex]"))==null||i.focus()};w=new WeakMap;S=new WeakMap;_=function(e){return b`<span class="flag" aria-hidden="true">${e.flag??G(e.code)}</span>`};n.formAssociated=!0;n.styles=[N,U,B];l([d({type:String})],n.prototype,"label",2);l([d({type:String,reflect:!0,attribute:"label-type"})],n.prototype,"labelType",2);l([d({type:String})],n.prototype,"hint",2);l([d({type:Boolean,reflect:!0,attribute:"hint-icon"})],n.prototype,"hintIcon",2);l([d({type:String,reflect:!0})],n.prototype,"state",2);l([d({type:String,reflect:!0})],n.prototype,"size",2);l([d({type:String,reflect:!0})],n.prototype,"shape",2);l([d({type:String,reflect:!0})],n.prototype,"flavour",2);l([d({type:Boolean,reflect:!0})],n.prototype,"block",2);l([d({type:String})],n.prototype,"value",2);l([d({type:String})],n.prototype,"country",2);l([d({attribute:!1})],n.prototype,"countries",2);l([d({type:String,attribute:"country-label"})],n.prototype,"countryLabel",2);l([d({type:String})],n.prototype,"placeholder",2);l([d({type:String})],n.prototype,"name",2);l([D()],n.prototype,"open",2);l([I("zds-input-field")],n.prototype,"field",2);l([I("zds-dropdown")],n.prototype,"dropdown",2);n=l([q("zds-phone-input")],n);export{W as P};
