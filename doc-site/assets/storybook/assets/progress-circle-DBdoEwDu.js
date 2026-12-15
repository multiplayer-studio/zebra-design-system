import{a as h,i as u,A as l,w as m,b as c}from"./lit-element-D_R2mqmO.js";import{n as s,t as v}from"./property-Dm4jgkQH.js";import"./icon-button-DyM33cAH.js";const g=h`
  /* ---- anatomy: ring (root) ---------------------------------------------- */
  :host {
    /* spec issue "Sizes aren't tokens": ring diameters are unbound in Figma.
       Mapped to the control heights of the same value (24/36/40/48); 64 has no
       single token and is --control-lg + --space-lg (48 + 16). */
    --zds-progress-circle-size: var(--control-xs);

    position: relative;
    box-sizing: border-box;
    display: inline-block;
    vertical-align: middle;
    flex: none;
    inline-size: var(--zds-progress-circle-size);
    block-size: var(--zds-progress-circle-size);
  }
  :host([hidden]) { display: none; }

  .ring {
    position: absolute;
    inset: 0;
  }

  /* ---- anatomy: track and arc -------------------------------------------- */
  /* One stroked circle each, centred, radius inset by half the stroke so the
     stroke/heavy weight stays inside the box at every size (it does not
     scale, as specced). The svg is turned so the arc starts at twelve o'clock
     and runs clockwise; pathLength=100 makes the dash length the percentage. */
  .svg {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    overflow: visible;
    transform: rotate(-90deg);
  }

  .track,
  .arc {
    cx: 50%;
    cy: 50%;
    r: calc(50% - var(--stroke-heavy) / 2);
    fill: none;
    stroke-width: var(--stroke-heavy);
  }

  .track {
    stroke: var(--border-subtle);
    stroke-linecap: butt;
  }

  .arc {
    stroke: var(--border-info);
    /* rounded=false is Figma's "none" cap, i.e. butt — never square, which
       would overshoot the endpoint (spec note). */
    stroke-linecap: butt;
    stroke-dasharray: var(--zds-progress-circle-value, 0) 100;
    /* tokens/ has no motion collection; Switch's duration with a standard ease. */
    transition: stroke-dasharray 250ms cubic-bezier(0.4, 0, 0.2, 1);
  }
  :host([rounded]) .arc {
    stroke-linecap: round;
  }
  /* A round cap would draw a dot at 0%. */
  .arc[data-empty] {
    visibility: hidden;
  }

  /* ---- progress: indeterminate ------------------------------------------- */
  /* The three-quarter arc Figma draws in every variant, spinning. */
  .ring[data-indeterminate] .arc {
    stroke-dasharray: 75 100;
  }
  .ring[data-indeterminate] .svg {
    animation: zds-progress-circle-spin 1s linear infinite;
  }
  @keyframes zds-progress-circle-spin {
    from { transform: rotate(-90deg); }
    to { transform: rotate(270deg); }
  }

  /* Reduced motion: no spin and no sweep transition; the arc rests at twelve
     o'clock and fades slowly so it still reads as live. Pair with text. */
  @keyframes zds-progress-circle-pulse {
    from { opacity: 1; }
    to { opacity: 0.4; }
  }
  @media (prefers-reduced-motion: reduce) {
    .arc { transition: none; }
    .ring[data-indeterminate] .svg {
      animation: zds-progress-circle-pulse 1.6s ease-in-out infinite alternate;
    }
  }

  /* ---- size --------------------------------------------------------------- */
  :host([size="xsmall"]) { --zds-progress-circle-size: var(--control-sm); }
  :host([size="small"]) { --zds-progress-circle-size: var(--control-md); }
  :host([size="medium"]) { --zds-progress-circle-size: var(--control-lg); }
  :host([size="large"]) {
    --zds-progress-circle-size: calc(var(--control-lg) + var(--space-lg));
  }

  /* ---- upload control (private _Upload) ---------------------------------- */
  /* Centred, 36px at every ring size (--control-sm, the cancel icon button's
     own small height). Present only at small, medium and large: at xsmall the
     control is as wide as the ring itself and would cover the stroke, so the
     component leaves it out there and at xxsmall (as Figma does). */
  .upload {
    position: absolute;
    inset-block-start: 50%;
    inset-inline-start: 50%;
    transform: translate(-50%, -50%);
    inline-size: var(--control-sm);
    block-size: var(--control-sm);
    display: grid;
    place-items: center;
  }

  /* spec issue "Readout colour is raw": Figma's raw black would not flip in
     dark; foreground/primary is the intent. */
  .readout {
    color: var(--foreground-primary);
    font-family: var(--indicator-medium-font-family);
    font-size: var(--indicator-medium-font-size);
    font-weight: var(--indicator-medium-font-weight);
    line-height: var(--indicator-medium-line-height);
    letter-spacing: var(--indicator-medium-letter-spacing);
    white-space: nowrap;
    text-align: center;
  }
`;var y=Object.defineProperty,b=Object.getOwnPropertyDescriptor,t=(i,o,a,n)=>{for(var r=n>1?void 0:n?b(o,a):o,d=i.length-1,p;d>=0;d--)(p=i[d])&&(r=(n?p(o,a,r):p(r))||r);return n&&r&&y(o,a,r),r};const f=new Set(["small","medium","large"]);let e=class extends u{constructor(){super(...arguments),this.value=0,this.min=0,this.max=100,this.size="xxsmall",this.rounded=!0,this.showTrack=!0,this.upload=!1,this.showCancel=!1,this.cancelLabel="Cancel upload",this.label="",this.valueText=""}onCancel(){this.dispatchEvent(new CustomEvent("zds-cancel",{bubbles:!0,composed:!0}))}render(){const i=this.value!=null&&Number.isFinite(this.value),o=this.value,a=i?this.max>this.min?Math.min(100,Math.max(0,(o-this.min)/(this.max-this.min)*100)):0:null,n=a!=null?new Intl.NumberFormat(void 0,{style:"percent"}).format(a/100):"",r=this.upload&&f.has(this.size);return c`
      <div
        class="ring"
        part="ring"
        role="progressbar"
        ?data-indeterminate=${!i}
        aria-label=${this.label||l}
        aria-valuemin=${this.min}
        aria-valuemax=${this.max}
        aria-valuenow=${i?Math.min(this.max,Math.max(this.min,o)):l}
        aria-valuetext=${this.valueText||(i?n:"indeterminate progress")}
        aria-busy=${i?l:"true"}
      >
        <svg class="svg" aria-hidden="true" focusable="false">
          ${this.showTrack?m`<circle class="track"></circle>`:l}
          <circle
            class="arc"
            pathLength="100"
            ?data-empty=${a===0}
            style=${a!=null?`--zds-progress-circle-value:${a}`:l}
          ></circle>
        </svg>
      </div>
      ${r?c`<div class="upload">
            ${this.showCancel?c`<zds-icon-button
                  part="cancel"
                  flavour="subtle"
                  shape="full"
                  size="small"
                  icon="close"
                  .label=${this.cancelLabel}
                  @click=${this.onCancel}
                ></zds-icon-button>`:c`<span class="readout" aria-hidden="true">${n}</span>`}
          </div>`:l}
    `}};e.styles=g;t([s({type:Number})],e.prototype,"value",2);t([s({type:Number})],e.prototype,"min",2);t([s({type:Number})],e.prototype,"max",2);t([s({type:String,reflect:!0})],e.prototype,"size",2);t([s({type:Boolean,reflect:!0})],e.prototype,"rounded",2);t([s({type:Boolean,attribute:"show-track"})],e.prototype,"showTrack",2);t([s({type:Boolean,reflect:!0})],e.prototype,"upload",2);t([s({type:Boolean,attribute:"show-cancel"})],e.prototype,"showCancel",2);t([s({type:String,attribute:"cancel-label"})],e.prototype,"cancelLabel",2);t([s({type:String})],e.prototype,"label",2);t([s({type:String,attribute:"value-text"})],e.prototype,"valueText",2);e=t([v("zds-progress-circle")],e);
