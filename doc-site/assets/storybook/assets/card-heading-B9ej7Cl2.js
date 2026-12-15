import{a as f,i as m,b as g}from"./lit-element-D_R2mqmO.js";import{n as o,t as p}from"./property-Dm4jgkQH.js";import{r as h}from"./state-Dil1y_mb.js";const v=f`
  :host {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    gap: var(--space-lg);
    padding: var(--space-lg);
  }

  :host([hidden]) {
    display: none;
  }

  .leading,
  .trailing {
    flex: none;
    display: flex;
    align-items: center;
  }

  .leading[hidden],
  .trailing[hidden] {
    display: none;
  }

  .text {
    flex: 1 1 auto;
    min-width: 0;
  }

  .heading {
    font-family: var(--title-medium-font-family), system-ui, sans-serif;
    font-size: var(--title-medium-font-size);
    font-weight: var(--title-medium-font-weight);
    line-height: var(--title-medium-line-height);
    letter-spacing: var(--title-medium-letter-spacing);
    color: var(--foreground-primary);
  }

  .subheading {
    font-family: var(--body-small-font-family), system-ui, sans-serif;
    font-size: var(--body-small-font-size);
    font-weight: var(--body-small-font-weight);
    line-height: var(--body-small-line-height);
    letter-spacing: var(--body-small-letter-spacing);
    color: var(--foreground-secondary);
  }
`;var u=Object.defineProperty,c=Object.getOwnPropertyDescriptor,a=(t,n,l,s)=>{for(var e=s>1?void 0:s?c(n,l):n,r=t.length-1,d;r>=0;r--)(d=t[r])&&(e=(s?d(n,l,e):d(e))||e);return s&&e&&u(n,l,e),e};let i=class extends m{constructor(){super(...arguments),this.heading=null,this.subheading=null,this.hasLeading=!1,this.hasTrailing=!1}onLeadingSlotChange(t){this.hasLeading=t.target.assignedNodes({flatten:!0}).length>0}onTrailingSlotChange(t){this.hasTrailing=t.target.assignedNodes({flatten:!0}).length>0}render(){return g`
      <div class="leading" ?hidden=${!this.hasLeading}>
        <slot name="leading" @slotchange=${this.onLeadingSlotChange}></slot>
      </div>
      <div class="text">
        <div part="heading" class="heading">${this.heading}</div>
        ${this.subheading?g`<div part="subheading" class="subheading">${this.subheading}</div>`:""}
      </div>
      <div class="trailing" ?hidden=${!this.hasTrailing}>
        <slot name="trailing" @slotchange=${this.onTrailingSlotChange}></slot>
      </div>
    `}};i.styles=v;a([o({type:String})],i.prototype,"heading",2);a([o({type:String})],i.prototype,"subheading",2);a([h()],i.prototype,"hasLeading",2);a([h()],i.prototype,"hasTrailing",2);i=a([p("zds-card-heading")],i);
