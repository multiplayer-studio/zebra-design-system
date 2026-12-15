import{a as m,i as b,A as d,b as p}from"./lit-element-D_R2mqmO.js";import{n as i,t as f}from"./property-Dm4jgkQH.js";import{r as g}from"./state-Dil1y_mb.js";const v=m`
  /* ---- anatomy: bar (root) ----------------------------------------------- */
  :host {
    /* spec issue "Thickness has no token": Figma's 8px / 16px bar heights are
       unbound. The nearest documented dimensions of the same value are
       --space-sm (8) and --space-lg (16); both scale with the bp-* modes. */
    --zds-progress-bar-thickness: var(--space-sm);
    --zds-progress-bar-radius: var(--radius-sm);

    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    gap: var(--space-lg);
    /* Figma fixes 408px; the metadata says whoever places the bar decides the
       width, so it fills its container. */
    inline-size: 100%;
    min-inline-size: 0;
  }
  :host([hidden]) { display: none; }
  [hidden] { display: none !important; }

  /* ---- anatomy: label row ------------------------------------------------- */
  .label-row {
    display: flex;
    align-items: center;
    /* spec issue "Raw gap": the row's 10px gap is unbound in Figma; --space-sm
       (8) is the nearest step. */
    gap: var(--space-sm);
    min-inline-size: 0;
  }

  .label {
    flex: 1 1 auto;
    min-inline-size: 0;
    overflow-wrap: anywhere;
    text-align: start;
    color: var(--foreground-secondary);
    font-family: var(--label-medium-font-family);
    font-size: var(--label-medium-font-size);
    font-weight: var(--label-medium-font-weight);
    line-height: var(--label-medium-line-height);
    letter-spacing: var(--label-medium-letter-spacing);
  }

  .trailing {
    /* Same type as the label: the two share the row. */
    font-family: var(--label-medium-font-family);
    font-size: var(--label-medium-font-size);
    font-weight: var(--label-medium-font-weight);
    line-height: var(--label-medium-line-height);
    letter-spacing: var(--label-medium-letter-spacing);
    flex: 0 0 auto;
    display: inline-flex;
    align-items: center;
    gap: var(--space-2xs);
    padding: var(--space-none);
    margin-inline-start: auto;
    color: var(--foreground-secondary);
  }

  /* ---- anatomy: indicator group (the progressbar element) --------------- */
  .bar {
    position: relative;
    block-size: var(--zds-progress-bar-thickness);
    /* Clips the indeterminate segment as it enters and leaves; the radius
       matches the parts so a full indicator is not cut. */
    overflow: hidden;
    border-radius: var(--zds-progress-bar-radius);
  }

  .track,
  .buffer,
  .indicator {
    position: absolute;
    inset-block: 0;
    inset-inline-start: 0;
    border-radius: var(--zds-progress-bar-radius);
  }

  /* Track: follows the bound token, surface/track (spec warn "Track colour":
     the metadata's border/subtle is not what any variant binds). */
  .track {
    inset-inline-end: 0;
    background: var(--surface-track);
  }

  /* Buffer band: surface/shade alone (spec warn "Band opacity doubled":
     Figma's extra 10% paint opacity is not applied). Without a track the band
     stays: hiding it would leave Buffering looking like a stuck bar (spec
     issue "Show Track hides Buffering too"). */
  .buffer {
    background: var(--surface-shade);
  }

  /* Indicator: width from the value. A zero value is a zero-width indicator
     (spec issue "0% is faked" — no padding hack). */
  .indicator {
    background: var(--foreground-link);
    /* tokens/ has no motion collection; Switch's duration with a standard ease. */
    transition: inline-size 250ms cubic-bezier(0.4, 0, 0.2, 1);
  }

  /* ---- progress: indeterminate ------------------------------------------- */
  /* A segment the length Figma draws (143 of 408px, ~35%) travelling the
     track. Figma draws it frozen; the spec says it must move. It travels by
     transform, not by its inset, so the compositor runs the loop without a
     layout per frame. Translate is a share of the segment's own width: -100%
     puts it just before the track, 100% / 35% just past its end. */
  .indicator[data-indeterminate] {
    --zds-progress-bar-dir: 1;
    inline-size: 35%;
    animation: zds-progress-bar-slide 1.6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
  }
  :host(:dir(rtl)) .indicator[data-indeterminate] { --zds-progress-bar-dir: -1; }

  @keyframes zds-progress-bar-slide {
    from { transform: translateX(calc(var(--zds-progress-bar-dir) * -100%)); }
    to { transform: translateX(calc(var(--zds-progress-bar-dir) * 100% / 0.35)); }
  }

  /* Reduced motion: no travel and no growth transition. The segment rests
     where Figma draws it (133 of 408px, ~33%) and fades slowly instead, so it
     still reads as live; the label must carry the meaning (spec: pair with
     text). */
  @keyframes zds-progress-bar-pulse {
    from { opacity: 1; }
    to { opacity: 0.4; }
  }
  @media (prefers-reduced-motion: reduce) {
    .indicator { transition: none; }
    .indicator[data-indeterminate] {
      inset-inline-start: 33%;
      animation: zds-progress-bar-pulse 1.6s ease-in-out infinite alternate;
    }
  }

  /* ---- shape x size ------------------------------------------------------- */
  :host([size="large"]) {
    --zds-progress-bar-thickness: var(--space-lg);
    --zds-progress-bar-radius: var(--radius-md);
  }
  :host([shape="sharp"]) {
    --zds-progress-bar-radius: var(--radius-none);
  }
`;var y=Object.defineProperty,w=Object.getOwnPropertyDescriptor,s=(a,e,n,o)=>{for(var r=o>1?void 0:o?w(e,n):e,h=a.length-1,l;h>=0;h--)(l=a[h])&&(r=(o?l(e,n,r):l(r))||r);return o&&r&&y(e,n,r),r};const u=(a,e,n)=>n>e?Math.min(100,Math.max(0,(a-e)/(n-e)*100)):0;let t=class extends b{constructor(){super(...arguments),this.value=0,this.min=0,this.max=100,this.buffering=!1,this.buffer=null,this.label="",this.valueText="",this.showLabel=!0,this.showTrack=!0,this.shape="rounded",this.size="small",this.hasTrailing=!1,this.onTrailing=a=>{this.hasTrailing=a.target.assignedNodes({flatten:!0}).some(e=>e.nodeType===Node.ELEMENT_NODE||(e.textContent??"").trim()!=="")}}render(){const a=this.value!=null&&Number.isFinite(this.value),e=this.buffering&&a&&this.buffer!=null&&Number.isFinite(this.buffer),n=a&&e?Math.min(this.value,this.buffer):this.value,o=a?u(n,this.min,this.max):null,r=o!=null?new Intl.NumberFormat(void 0,{style:"percent"}).format(o/100):"",h=this.label||r,l=this.showLabel&&h!=="",c=a?Math.min(this.max,Math.max(this.min,n)):null;return p`
      <div class="label-row" ?hidden=${!this.showLabel||!l&&!this.hasTrailing}>
        ${l?p`<span id="label" class="label" part="label">${h}</span>`:d}
        <span class="trailing" ?hidden=${!this.hasTrailing}><slot name="trailing" @slotchange=${this.onTrailing}></slot></span>
      </div>
      <div
        class="bar"
        part="bar"
        ?data-buffering=${e}
        role="progressbar"
        aria-labelledby=${l?"label":d}
        aria-label=${!l&&this.label?this.label:d}
        aria-valuemin=${this.min}
        aria-valuemax=${this.max}
        aria-valuenow=${c??d}
        aria-valuetext=${this.valueText||(a?r:"indeterminate progress")}
        aria-busy=${a?d:"true"}
      >
        ${this.showTrack?p`<div class="track"></div>`:d}
        ${e?p`<div class="buffer" style="inline-size:${u(this.buffer,this.min,this.max)}%"></div>`:d}
        <div
          class="indicator"
          part="indicator"
          ?data-indeterminate=${!a}
          style=${o!=null?`inline-size:${o}%`:d}
        ></div>
      </div>
    `}};t.styles=v;s([i({type:Number})],t.prototype,"value",2);s([i({type:Number})],t.prototype,"min",2);s([i({type:Number})],t.prototype,"max",2);s([i({type:Boolean,reflect:!0})],t.prototype,"buffering",2);s([i({type:Number})],t.prototype,"buffer",2);s([i({type:String})],t.prototype,"label",2);s([i({type:String,attribute:"value-text"})],t.prototype,"valueText",2);s([i({type:Boolean,attribute:"show-label"})],t.prototype,"showLabel",2);s([i({type:Boolean,attribute:"show-track",reflect:!0})],t.prototype,"showTrack",2);s([i({type:String,reflect:!0})],t.prototype,"shape",2);s([i({type:String,reflect:!0})],t.prototype,"size",2);s([g()],t.prototype,"hasTrailing",2);t=s([f("zds-progress-bar")],t);
