import{b as o}from"./lit-element-D_R2mqmO.js";import"./navigation-drawer-EfQUl_xI.js";import"./collapsible-menu-item-CvjjOGfe.js";import"./sub-menu-item-CFr2HQHl.js";import"./divider-1SkGxRxf.js";import"./top-app-bar-BMZQJO-I.js";import"./icon-button-DyM33cAH.js";import"./property-Dm4jgkQH.js";import"./state-Dil1y_mb.js";import"./query-BApjzB0v.js";import"./button-yPeZfqHV.js";import"./button.styles-B-KEXxd9.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./scrim-BNg1VOTC.js";import"./dialog-Bz1l-zyx.js";import"./chip-C5ZXw1wG.js";import"./avatar-8oBMecke.js";import"./notification-indicator-CqpNgrCm.js";import"./caret-indicator-BgwIDTtf.js";import"./tooltip-DXybOHas.js";import"./static-9g0S1E1o.js";import"./search-BkrEbNAR.js";import"./class-map-DfUhhTl4.js";import"./directive-CvdRHFdJ.js";import"./live-oCp-_riX.js";import"./directive-helpers-CS0XJxlb.js";const c=(e,a,r)=>o`
  <zds-collapsible-menu-item label=${e} icon=${a}>
    ${r.map(p=>o`<zds-sub-menu-item label=${p} href="#${p.toLowerCase()}"></zds-sub-menu-item>`)}
  </zds-collapsible-menu-item>`,L=o`
  <zds-navigation-header slot="header" type="logo" heading="Workcloud"></zds-navigation-header>
  <zds-sub-menu-item label="Home" icon="home" href="#home" selected></zds-sub-menu-item>
  <zds-sub-menu-item label="Inbox" icon="inbox" href="#inbox" badge="3" badge-label="3 unread"></zds-sub-menu-item>
  <zds-sub-menu-item label="Schedule" icon="calendar" href="#schedule"></zds-sub-menu-item>
  ${c("Documents","folder",["Recent","Shared with me"])}
  <zds-divider></zds-divider>
  ${c("Reports","chart-bar",["Daily","Weekly","Monthly"])}
  ${c("Team","group",["Members","Roles"])}
  <zds-sub-menu-item slot="footer" label="Settings" icon="settings" href="#settings"></zds-sub-menu-item>
  <zds-sub-menu-item slot="footer" label="Help" icon="help" href="#help"></zds-sub-menu-item>`,W=e=>{var r;const a=(r=e.currentTarget.parentElement)==null?void 0:r.querySelector("zds-navigation-drawer");a&&(a.open=!0)},s=e=>o`
  <div style="max-inline-size:400px;block-size:560px;border:var(--stroke-thin) solid var(--border-default);background:var(--surface-page);color:var(--foreground-primary)">
    <zds-top-app-bar type="default" page-title="Home" @zds-leading-click=${W}></zds-top-app-bar>
    <p style="padding:var(--space-md);margin:0;font:var(--text-body-medium)">Press the menu button to open the drawer. Choosing a destination closes it.</p>
    <zds-navigation-drawer side=${e.side} shape=${e.shape} .showClose=${e.showClose} .dismissible=${e.dismissible}
      .closeOnNavigate=${e.closeOnNavigate} action-label=${e.actionLabel||""}>${L}</zds-navigation-drawer>
  </div>`,te={title:"Components/Navigation Drawer",component:"zds-navigation-drawer",argTypes:{side:{control:"inline-radio",options:["start","end"]},shape:{control:"inline-radio",options:["rounded","sharp"]}},args:{side:"start",shape:"rounded",showClose:!0,dismissible:!0,closeOnNavigate:!0,actionLabel:""}},n={render:e=>s(e)},t={name:"With action",args:{actionLabel:"New task"},render:e=>s(e)},i={name:"From the end edge",args:{side:"end"},render:e=>s(e)},d={args:{shape:"sharp"},render:e=>s(e)},m={name:"Standard (in the layout)",render:e=>o`
    <div style="display:flex;min-block-size:560px;border:var(--stroke-thin) solid var(--border-default);background:var(--surface-page);color:var(--foreground-primary)">
      <zds-navigation-drawer id="std" .modal=${!1} shape=${e.shape} .showClose=${!1}>${L}</zds-navigation-drawer>
      <div style="flex:1;min-inline-size:0;padding:var(--space-md)">
        <zds-icon-button flavour="subtle" size="medium" icon="hamburger-menu" label="Toggle navigation"
          @click=${a=>{const r=a.currentTarget.closest("div").parentElement.querySelector("#std");r.open=!r.open}}></zds-icon-button>
      </div>
    </div>`},l={render:e=>o`<div class="mode-dark" style="padding:var(--space-md);background:var(--surface-page)">${s(e)}</div>`};var u,g,b;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: a => modal(a)
}`,...(b=(g=n.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var h,v,z;t.parameters={...t.parameters,docs:{...(h=t.parameters)==null?void 0:h.docs,source:{originalSource:`{
  name: "With action",
  args: {
    actionLabel: "New task"
  },
  render: a => modal(a)
}`,...(z=(v=t.parameters)==null?void 0:v.docs)==null?void 0:z.source}}};var f,$,y;i.parameters={...i.parameters,docs:{...(f=i.parameters)==null?void 0:f.docs,source:{originalSource:`{
  name: "From the end edge",
  args: {
    side: "end"
  },
  render: a => modal(a)
}`,...(y=($=i.parameters)==null?void 0:$.docs)==null?void 0:y.source}}};var k,w,S;d.parameters={...d.parameters,docs:{...(k=d.parameters)==null?void 0:k.docs,source:{originalSource:`{
  args: {
    shape: "sharp"
  },
  render: a => modal(a)
}`,...(S=(w=d.parameters)==null?void 0:w.docs)==null?void 0:S.source}}};var x,C,E;m.parameters={...m.parameters,docs:{...(x=m.parameters)==null?void 0:x.docs,source:{originalSource:`{
  name: "Standard (in the layout)",
  render: a => html\`
    <div style="display:flex;min-block-size:560px;border:var(--stroke-thin) solid var(--border-default);background:var(--surface-page);color:var(--foreground-primary)">
      <zds-navigation-drawer id="std" .modal=\${false} shape=\${a.shape} .showClose=\${false}>\${content}</zds-navigation-drawer>
      <div style="flex:1;min-inline-size:0;padding:var(--space-md)">
        <zds-icon-button flavour="subtle" size="medium" icon="hamburger-menu" label="Toggle navigation"
          @click=\${(e: Event) => {
    const d = (e.currentTarget as HTMLElement).closest("div")!.parentElement!.querySelector<ZdsNavigationDrawer>("#std")!;
    d.open = !d.open;
  }}></zds-icon-button>
      </div>
    </div>\`
}`,...(E=(C=m.parameters)==null?void 0:C.docs)==null?void 0:E.source}}};var T,D,N;l.parameters={...l.parameters,docs:{...(T=l.parameters)==null?void 0:T.docs,source:{originalSource:'{\n  render: a => html`<div class="mode-dark" style="padding:var(--space-md);background:var(--surface-page)">${modal(a)}</div>`\n}',...(N=(D=l.parameters)==null?void 0:D.docs)==null?void 0:N.source}}};const ie=["Modal","WithAction","EndSide","Sharp","Standard","Dark"];export{l as Dark,i as EndSide,n as Modal,d as Sharp,m as Standard,t as WithAction,ie as __namedExportsOrder,te as default};
