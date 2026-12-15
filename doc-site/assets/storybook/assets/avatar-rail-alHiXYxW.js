import{a as c,i as p,A as u,b as v}from"./lit-element-D_R2mqmO.js";import{n as o,t as f}from"./property-Dm4jgkQH.js";import{r as z}from"./state-Dil1y_mb.js";const g=c`
  :host {
    display: inline-flex;
    vertical-align: middle;
    --zds-avatar-rail-gap: calc(var(--zds-avatar-rail-size) / -4);
    --zds-avatar-rail-stroke: calc(var(--zds-avatar-rail-size) / 24);
  }

  :host([hidden]) {
    display: none;
  }

  .rail {
    display: inline-flex;
    align-items: center;
  }

  ::slotted(zds-avatar),
  .overflow {
    position: relative;
    flex: none;
  }

  /* The overlap: each position after the first pulls back a quarter
     diameter, the counter included. */
  ::slotted(zds-avatar:not(:first-child)),
  .overflow {
    margin-inline-start: var(--zds-avatar-rail-gap);
  }

  /* The cutout: a border/inverse ring outside each avatar, so overlapped
     circles read as separate. The avatar's own ring is off (parent owned). */
  ::slotted(zds-avatar) {
    border-radius: var(--radius-pill);
    box-shadow: 0 0 0 var(--zds-avatar-rail-stroke) var(--border-inverse);
  }

  /* The counter: drawn by the rail, not an Avatar. It keeps a border/default
     ring inside and takes no cutout, as built in Figma; under end stacking it
     paints over the last avatar with nothing between them (spec warn
     "overflow vs avatars", open). */
  .overflow {
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: var(--zds-avatar-rail-size);
    height: var(--zds-avatar-rail-size);
    border-radius: var(--radius-pill);
    background: var(--feedback-neutral-background-subtle);
    border: var(--zds-avatar-rail-stroke) solid var(--border-default);
    color: var(--foreground-primary);
    overflow: hidden;
  }

  .count {
    font-family: var(--label-large-font-family), system-ui, sans-serif;
    font-weight: var(--label-large-font-weight);
    letter-spacing: var(--label-large-letter-spacing);
    font-size: calc(var(--zds-avatar-rail-size) / 3);
    line-height: calc(var(--zds-avatar-rail-size) / 2);
    white-space: nowrap;
  }

  /* ---- size --------------------------------------------------------- */
  :host,
  :host([size="xxxsmall"]) { --zds-avatar-rail-size: 24px; }
  :host([size="xxsmall"]) { --zds-avatar-rail-size: 32px; }
  :host([size="xsmall"]) { --zds-avatar-rail-size: 36px; }
  :host([size="small"]) { --zds-avatar-rail-size: 40px; }
  :host([size="medium"]) {
    --zds-avatar-rail-size: var(--control-lg);
    --zds-avatar-rail-gap: var(--space-neg-xl);
    --zds-avatar-rail-stroke: var(--stroke-thick);
  }
  :host([size="medium"]) .count {
    font-size: var(--label-large-font-size);
    line-height: var(--label-large-line-height);
  }
  :host([size="large"]) { --zds-avatar-rail-size: 60px; }
  :host([size="xlarge"]) { --zds-avatar-rail-size: 80px; }
  :host([size="xxlarge"]) { --zds-avatar-rail-size: 120px; }
  :host([size="xxxlarge"]) { --zds-avatar-rail-size: 200px; }
`;var x=Object.defineProperty,b=Object.getOwnPropertyDescriptor,l=(a,t,e,r)=>{for(var s=r>1?void 0:r?b(t,e):t,d=a.length-1,h;d>=0;d--)(h=a[d])&&(s=(r?h(t,e,s):h(s))||s);return r&&s&&x(t,e,s),s};const m=2,n=4;let i=class extends p{constructor(){super(),this.size="xxxsmall",this.stacking="start",this.max=n,this.showOverflow=!0,this.label=null,this.overflowLabel="{count} more",this.hiddenCount=0,this.avatars=[],this.internals=this.attachInternals(),this.internals.role="group"}updated(){this.internals.ariaLabel=this.label,this.arrange()}onSlotChange(a){const t=a.target.assignedElements().filter(e=>e.localName==="zds-avatar");for(const e of this.avatars)t.includes(e)||(e.hidden=!1);this.avatars=t,this.arrange()}arrange(){const a=this.avatars.length,t=this.visibleMax;this.avatars.forEach((r,s)=>{r.size=this.size,r.showRing=!1,r.showClose=!1,r.showStatus=!1,r.hidden=s>=t,r.style.zIndex=String(this.stacking==="start"?a-s:s+1)});const e=Math.max(0,a-t);e!==this.hiddenCount&&(this.hiddenCount=e)}get visibleMax(){const a=Math.floor(Number(this.max));return Number.isFinite(a)?Math.min(n,Math.max(m,a)):n}get overflowCount(){return this.hiddenCount?`+${this.hiddenCount}`:""}render(){const a=this.overflowCount,t=String(this.hiddenCount);return v`<span class="rail"
      ><slot @slotchange=${this.onSlotChange}></slot
      >${this.showOverflow&&a?v`<span
            part="overflow"
            class="overflow"
            style="z-index:${this.stacking==="end"?n+1:0}"
            role="img"
            aria-label=${this.overflowLabel.replace("{count}",t)}
            ><span class="count" aria-hidden="true">${a}</span></span
          >`:u}</span
    >`}};i.styles=g;l([o({type:String,reflect:!0})],i.prototype,"size",2);l([o({type:String,reflect:!0})],i.prototype,"stacking",2);l([o({type:Number,reflect:!0})],i.prototype,"max",2);l([o({type:Boolean,attribute:"show-overflow",reflect:!0})],i.prototype,"showOverflow",2);l([o({type:String})],i.prototype,"label",2);l([o({type:String,attribute:"overflow-label"})],i.prototype,"overflowLabel",2);l([z()],i.prototype,"hiddenCount",2);i=l([f("zds-avatar-rail")],i);
