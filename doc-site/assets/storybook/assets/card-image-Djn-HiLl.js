import{a as p,i as c,b as h,A as b}from"./lit-element-D_R2mqmO.js";import{t as y,n as g}from"./property-Dm4jgkQH.js";const f=p`
  :host {
    display: block;
    box-sizing: border-box;
    /* Overridable per axis: Card's own shell has zero padding of its own
       (spec), so this is the sole source of inset there. zds-collapsible-card's
       body wrapper already carries its own spec-stated left/right/bottom
       inset (custom properties cross the shadow boundary), so it zeroes only
       --zds-card-body-padding-inline on itself — the top/bottom padding here
       still applies, since the wrapper's own top inset is none. */
    padding: var(--zds-card-body-padding-block, var(--space-lg)) var(--zds-card-body-padding-inline, var(--space-lg));
    font-family: var(--body-small-font-family), system-ui, sans-serif;
    font-size: var(--body-small-font-size);
    font-weight: var(--body-small-font-weight);
    line-height: var(--body-small-line-height);
    letter-spacing: var(--body-small-letter-spacing);
    color: var(--foreground-secondary);
  }

  :host([hidden]) {
    display: none;
  }
`;var v=Object.getOwnPropertyDescriptor,m=(a,e,i,t)=>{for(var s=t>1?void 0:t?v(e,i):e,r=a.length-1,o;r>=0;r--)(o=a[r])&&(s=o(s)||s);return s};let n=class extends c{render(){return h`<slot></slot>`}};n.styles=f;n=m([y("zds-card-body")],n);const u=p`
  :host {
    display: block;
  }

  :host([hidden]) {
    display: none;
  }

  img {
    display: block;
    width: 100%;
    height: auto;
    object-fit: cover;
  }
`;var w=Object.defineProperty,z=Object.getOwnPropertyDescriptor,d=(a,e,i,t)=>{for(var s=t>1?void 0:t?z(e,i):e,r=a.length-1,o;r>=0;r--)(o=a[r])&&(s=(t?o(e,i,s):o(s))||s);return t&&s&&w(e,i,s),s};let l=class extends c{constructor(){super(...arguments),this.src=null,this.alt=null}render(){return h`<img part="image" src=${this.src??b} alt=${this.alt??""} />`}};l.styles=u;d([g({type:String})],l.prototype,"src",2);d([g({type:String})],l.prototype,"alt",2);l=d([y("zds-card-image")],l);
