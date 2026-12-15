import{a as d,i as l}from"./lit-element-D_R2mqmO.js";import{n as c,t as h}from"./property-Dm4jgkQH.js";const v=d`
  :host {
    position: absolute;
    inset: 0;
    display: block;
    box-sizing: border-box;
    border-radius: var(--radius-none);
    background: var(--overlay-scrim);
  }

  :host([hidden]) {
    display: none;
  }

  /* As a popover, the scrim joins the top layer and covers the viewport. The
     owner shows it just before its own modal, so it sits directly beneath.
     These undo the browser's popover box (border, padding, fit-content). */
  :host([popover]) {
    position: fixed;
    inset: 0;
    width: auto;
    height: auto;
    margin: 0;
    padding: 0;
    border: 0;
    overflow: visible;
  }
  :host([popover]:not(:popover-open)) {
    display: none;
  }

  /* ---- tone -------------------------------------------------------------- */
  /* Spec issue: Figma adds a 0.6 paint opacity over overlay/scrim. The token
     already carries its alpha, so the token is used alone. */
  :host([tone="scrim"]) {
    background: var(--overlay-scrim);
  }

  :host([tone="modal"]) {
    background: var(--overlay-modal);
  }
`;var u=Object.defineProperty,b=Object.getOwnPropertyDescriptor,p=(e,r,n,t)=>{for(var o=t>1?void 0:t?b(r,n):r,a=e.length-1,i;a>=0;a--)(i=e[a])&&(o=(t?i(r,n,o):i(o))||o);return t&&o&&u(r,n,o),o};let s=class extends l{constructor(){super(...arguments),this.tone="scrim"}connectedCallback(){super.connectedCallback(),this.setAttribute("aria-hidden","true")}render(){return null}};s.styles=v;p([c({type:String,reflect:!0})],s.prototype,"tone",2);s=p([h("zds-scrim")],s);function y(e){e&&!e.matches(":popover-open")&&e.showPopover()}function g(e){e!=null&&e.matches(":popover-open")&&e.hidePopover()}export{g as l,y as r};
