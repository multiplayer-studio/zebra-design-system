import{b as O}from"./lit-element-D_R2mqmO.js";import"./button-yPeZfqHV.js";import"./global-header-BkP32TNr.js";import"./icon-button-DyM33cAH.js";import"./menu-item-eGzeO7sI.js";import"./property-Dm4jgkQH.js";import"./button.styles-B-KEXxd9.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./state-Dil1y_mb.js";import"./divider-1SkGxRxf.js";import"./dropdown-DzDWKDKf.js";import"./query-BApjzB0v.js";import"./dropdown-menu-nKUJTqTN.js";import"./search-BkrEbNAR.js";import"./class-map-DfUhhTl4.js";import"./directive-CvdRHFdJ.js";import"./live-oCp-_riX.js";import"./directive-helpers-CS0XJxlb.js";import"./avatar-8oBMecke.js";import"./checkbox-CFevqZmK.js";import"./radio-C7yQAq6P.js";const T=e=>O`<zds-global-header
  mode=${e.mode}
  ?rounded=${e.rounded}
  .appSwitcher=${e.appSwitcher}
  .anchored=${e.anchored}
  .showProfile=${e.showProfile}
  .searchBar=${e.searchBar}
  .menuItems=${e.menuItems}
  .actionMenu=${e.actionMenu}
  ?dividers=${e.dividers}
  platform-name=${e.platformName}
  .showPlatformName=${e.showPlatformName}
  .showLogo=${e.showLogo}
  username=${e.username}
  initials="RK"
>
  <zds-icon-button slot="menu-items" flavour="subtle" size="medium" icon="home" label="Home"></zds-icon-button>
  <zds-button slot="menu-items" flavour="subtle" size="medium">Nav Item</zds-button>
  <zds-icon-button slot="actions" flavour="subtle" size="medium" icon="important-notification" label="Notifications"></zds-icon-button>
  <zds-icon-button slot="actions" flavour="subtle" size="medium" icon="settings" label="Settings"></zds-icon-button>
  <zds-menu-item slot="account-menu" leading-icon="settings">Settings</zds-menu-item>
  <zds-menu-item slot="account-menu" leading-icon="log-out">Sign out</zds-menu-item>
</zds-global-header>`,se={title:"Components/Global Header",component:"zds-global-header",tags:["autodocs"],argTypes:{mode:{control:"inline-radio",options:["dark","light"]}},args:{mode:"dark",rounded:!1,anchored:!0,showProfile:!0,appSwitcher:!0,searchBar:!0,menuItems:!1,actionMenu:!1,dividers:!1,platformName:"Platform Name",showPlatformName:!0,showLogo:!0,username:"Username"},render:e=>T(e)},n={},r={args:{menuItems:!0,actionMenu:!0,dividers:!0}},o={args:{rounded:!0,menuItems:!0,actionMenu:!0}},t={args:{mode:"light",menuItems:!0,actionMenu:!0}},a={args:{appSwitcher:!1,searchBar:!1}},s={render:()=>O`<zds-global-header username="firstname.lastname@zebra.com">
    <zds-avatar slot="avatar" type="icon" icon="verified" swatch-color="purple" .showStatus=${!1} .showClose=${!1} .showRing=${!1}></zds-avatar>
  </zds-global-header>`};var i,d,m;n.parameters={...n.parameters,docs:{...(i=n.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(m=(d=n.parameters)==null?void 0:d.docs)==null?void 0:m.source}}};var c,u,l,p,h;r.parameters={...r.parameters,docs:{...(c=r.parameters)==null?void 0:c.docs,source:{originalSource:`{
  args: {
    menuItems: true,
    actionMenu: true,
    dividers: true
  }
}`,...(l=(u=r.parameters)==null?void 0:u.docs)==null?void 0:l.source},description:{story:"Every region on, with dividers.",...(h=(p=r.parameters)==null?void 0:p.docs)==null?void 0:h.description}}};var g,f,z,b,v;o.parameters={...o.parameters,docs:{...(g=o.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    rounded: true,
    menuItems: true,
    actionMenu: true
  }
}`,...(z=(f=o.parameters)==null?void 0:f.docs)==null?void 0:z.source},description:{story:"Rounded carries into every control.",...(v=(b=o.parameters)==null?void 0:b.docs)==null?void 0:v.description}}};var w,$,y,S,I;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  args: {
    mode: "light",
    menuItems: true,
    actionMenu: true
  }
}`,...(y=($=t.parameters)==null?void 0:$.docs)==null?void 0:y.source},description:{story:"Frozen in dark by default. This is the override, set on the header itself.",...(I=(S=t.parameters)==null?void 0:S.docs)==null?void 0:I.description}}};var M,P,N,B,L;a.parameters={...a.parameters,docs:{...(M=a.parameters)==null?void 0:M.docs,source:{originalSource:`{
  args: {
    appSwitcher: false,
    searchBar: false
  }
}`,...(N=(P=a.parameters)==null?void 0:P.docs)==null?void 0:N.source},description:{story:"A bare branded bar.",...(L=(B=a.parameters)==null?void 0:B.docs)==null?void 0:L.description}}};var R,A,k,C,F;s.parameters={...s.parameters,docs:{...(R=s.parameters)==null?void 0:R.docs,source:{originalSource:'{\n  render: () => html`<zds-global-header username="firstname.lastname@zebra.com">\n    <zds-avatar slot="avatar" type="icon" icon="verified" swatch-color="purple" .showStatus=${false} .showClose=${false} .showRing=${false}></zds-avatar>\n  </zds-global-header>`\n}',...(k=(A=s.parameters)==null?void 0:A.docs)==null?void 0:k.source},description:{story:"The account avatar is a full zds-avatar: slot one in (an icon on a swatch here) with any avatar property.",...(F=(C=s.parameters)==null?void 0:C.docs)==null?void 0:F.description}}};const ne=["Playground","FullyLoaded","Rounded","LightOverride","Bare","AccountAvatar"];export{s as AccountAvatar,a as Bare,r as FullyLoaded,t as LightOverride,n as Playground,o as Rounded,ne as __namedExportsOrder,se as default};
