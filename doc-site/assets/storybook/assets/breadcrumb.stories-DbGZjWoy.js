import{b as i}from"./lit-element-D_R2mqmO.js";import"./breadcrumb-2aJhUGi6.js";import"./property-Dm4jgkQH.js";import"./state-Dil1y_mb.js";import"./query-BApjzB0v.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./dropdown-DzDWKDKf.js";import"./dropdown-menu-nKUJTqTN.js";import"./icon-button-DyM33cAH.js";import"./button.styles-B-KEXxd9.js";import"./menu-item-eGzeO7sI.js";import"./checkbox-CFevqZmK.js";import"./radio-C7yQAq6P.js";const P=["Sites","North America","Chicago","Warehouse 12","Receiving"],r=(e,F=P)=>i`<zds-breadcrumb
  flavour=${e.flavour}
  shape=${e.shape}
  .maxItems=${e.maxItems}
>
  ${F.map(c=>i`<zds-breadcrumb-item href="#${c.toLowerCase().replace(/\s+/g,"-")}">${c}</zds-breadcrumb-item>`)}
  <zds-breadcrumb-item icon="location">Dock 4</zds-breadcrumb-item>
</zds-breadcrumb>`,Q={title:"Components/Breadcrumb",component:"zds-breadcrumb",tags:["autodocs"],argTypes:{flavour:{control:"inline-radio",options:["default","accent"]},shape:{control:"inline-radio",options:["rounded","sharp"]},maxItems:{control:{type:"number",min:2}}},args:{flavour:"default",shape:"rounded",maxItems:null},render:e=>r(e)},B=(...e)=>i`<div style="display:grid;gap:24px;justify-items:start">${e}</div>`,n={},s={args:{maxItems:4}},a={render:e=>B(r({...e,flavour:"default"},["Sites","Receiving"]),r({...e,flavour:"accent"},["Sites","Receiving"]))},o={render:e=>B(r({...e,shape:"rounded",maxItems:4}),r({...e,shape:"sharp",maxItems:4}))},t={render:e=>i`<div style="inline-size:360px">${r(e)}</div>`};var d,m,p;n.parameters={...n.parameters,docs:{...(d=n.parameters)==null?void 0:d.docs,source:{originalSource:"{}",...(p=(m=n.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var l,u,h,g,v;s.parameters={...s.parameters,docs:{...(l=s.parameters)==null?void 0:l.docs,source:{originalSource:`{
  args: {
    maxItems: 4
  }
}`,...(h=(u=s.parameters)==null?void 0:u.docs)==null?void 0:h.source},description:{story:"The first crumb stays, then the rest from the end. The hidden middle opens from the overflow control.",...(v=(g=s.parameters)==null?void 0:g.docs)==null?void 0:v.description}}};var f,b,x,y,S;a.parameters={...a.parameters,docs:{...(f=a.parameters)==null?void 0:f.docs,source:{originalSource:`{
  render: a => stack(trail({
    ...a,
    flavour: "default"
  }, ["Sites", "Receiving"]), trail({
    ...a,
    flavour: "accent"
  }, ["Sites", "Receiving"]))
}`,...(x=(b=a.parameters)==null?void 0:b.docs)==null?void 0:x.source},description:{story:"How the current page stands out.",...(S=(y=a.parameters)==null?void 0:y.docs)==null?void 0:S.description}}};var I,z,$,C,w;o.parameters={...o.parameters,docs:{...(I=o.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: a => stack(trail({
    ...a,
    shape: "rounded",
    maxItems: 4
  }), trail({
    ...a,
    shape: "sharp",
    maxItems: 4
  }))
}`,...($=(z=o.parameters)==null?void 0:z.docs)==null?void 0:$.source},description:{story:"Corners of the overflow control and its menu.",...(w=(C=o.parameters)==null?void 0:C.docs)==null?void 0:w.description}}};var R,k,T,W,A;t.parameters={...t.parameters,docs:{...(R=t.parameters)==null?void 0:R.docs,source:{originalSource:'{\n  render: a => html`<div style="inline-size:360px">${trail(a)}</div>`\n}',...(T=(k=t.parameters)==null?void 0:k.docs)==null?void 0:T.source},description:{story:"A long trail wraps, and each new line starts on a crumb.",...(A=(W=t.parameters)==null?void 0:W.docs)==null?void 0:A.description}}};const V=["Playground","Collapsed","Flavours","Shapes","Wrapping"];export{s as Collapsed,a as Flavours,n as Playground,o as Shapes,t as Wrapping,V as __namedExportsOrder,Q as default};
