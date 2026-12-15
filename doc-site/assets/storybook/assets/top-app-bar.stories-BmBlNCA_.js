import{b as s}from"./lit-element-D_R2mqmO.js";import"./icon-button-DyM33cAH.js";import"./top-app-bar-BMZQJO-I.js";import"./property-Dm4jgkQH.js";import"./button.styles-B-KEXxd9.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./static-9g0S1E1o.js";import"./avatar-8oBMecke.js";import"./button-yPeZfqHV.js";import"./search-BkrEbNAR.js";import"./state-Dil1y_mb.js";import"./query-BApjzB0v.js";import"./class-map-DfUhhTl4.js";import"./directive-CvdRHFdJ.js";import"./live-oCp-_riX.js";import"./directive-helpers-CS0XJxlb.js";import"./divider-1SkGxRxf.js";const $=["default","centered","contextual","contextual alt","search","extended"],t=(e,b,S)=>s`<zds-icon-button slot=${S} flavour="subtle" size="small" shape="rounded" icon=${e} label=${b}></zds-icon-button>`,T=e=>s`<zds-top-app-bar type=${e.type} shape=${e.shape} page-title=${e.pageTitle} avatar-initials=${e.avatarInitials}>
  ${t("world","Language","trailing")} ${t("love","Favourite","trailing")} ${t("more-vertical","More","trailing")}
  ${t("edit","Edit","contextual-controls")} ${t("share","Share","contextual-controls")} ${t("delete","Delete","contextual-controls")} ${t("more-vertical","More","contextual-controls")}
</zds-top-app-bar>`,j={title:"Components/Top App Bar",component:"zds-top-app-bar",tags:["autodocs"],argTypes:{type:{control:"select",options:$},shape:{control:"inline-radio",options:["sharp","rounded"]}},args:{type:"default",shape:"sharp",pageTitle:"Title",avatarInitials:"RK"},render:e=>s`<div style="max-width:390px">${T(e)}</div>`},o={},r={render:()=>s`<div style="display:grid;gap:16px;max-width:390px">${$.map(e=>T({type:e,shape:"sharp",pageTitle:"Title",avatarInitials:"RK"}))}</div>`},a={args:{shape:"rounded"}};var p,i,n;o.parameters={...o.parameters,docs:{...(p=o.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(n=(i=o.parameters)==null?void 0:i.docs)==null?void 0:n.source}}};var l,d,c,m,u;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:16px;max-width:390px">\${TYPES.map(type => bar({
    type,
    shape: "sharp",
    pageTitle: "Title",
    avatarInitials: "RK"
  }))}</div>\`
}`,...(c=(d=r.parameters)==null?void 0:d.docs)==null?void 0:c.source},description:{story:"Each value brings its own content.",...(u=(m=r.parameters)==null?void 0:m.docs)==null?void 0:u.description}}};var g,h,y,v,x;a.parameters={...a.parameters,docs:{...(g=a.parameters)==null?void 0:g.docs,source:{originalSource:`{
  args: {
    shape: "rounded"
  }
}`,...(y=(h=a.parameters)==null?void 0:h.docs)==null?void 0:y.source},description:{story:"Shape sets the bar's own corner only.",...(x=(v=a.parameters)==null?void 0:v.docs)==null?void 0:x.description}}};const k=["Playground","Types","Shape"];export{o as Playground,a as Shape,r as Types,k as __namedExportsOrder,j as default};
