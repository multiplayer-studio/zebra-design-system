import{a as n,i as l,b as p}from"./lit-element-D_R2mqmO.js";import{t as c}from"./property-Dm4jgkQH.js";const g=n`
  :host {
    display: flex;
    align-items: center;
    box-sizing: border-box;
    gap: var(--space-sm);
    /* Overridable per side: Card's own shell has zero padding of its own
       (spec), so this is the sole source of inset there. zds-collapsible-card's
       body wrapper already carries its own spec-stated left/right/bottom
       inset (custom properties cross the shadow boundary), so it zeroes
       --zds-card-footer-padding-inline and --zds-card-footer-padding-block-end
       on itself — the top padding here still applies, since the wrapper's
       own top inset is none. */
    padding: var(--zds-card-footer-padding-block-start, var(--space-lg)) var(--zds-card-footer-padding-inline, var(--space-lg)) var(--zds-card-footer-padding-block-end, var(--space-lg));
  }

  :host([hidden]) {
    display: none;
  }

  ::slotted(*) {
    flex: 1 1 0;
  }
`;var f=Object.getOwnPropertyDescriptor,h=(o,t,i,a)=>{for(var e=a>1?void 0:a?f(t,i):t,s=o.length-1,d;s>=0;s--)(d=o[s])&&(e=d(e)||e);return e};let r=class extends l{render(){return p`<slot></slot>`}};r.styles=g;r=h([c("zds-card-footer")],r);
