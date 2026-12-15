import{b as a}from"./lit-element-D_R2mqmO.js";import{i as I}from"./icon-names-CnQTetUX.js";import"./tab-bar-DiYJbs_s.js";import"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./notification-indicator-CqpNgrCm.js";const l=e=>a`<div style="font:500 12px/1.4 system-ui;color:var(--foreground-secondary)">${e}</div>`,r=a`
  <zds-tab-item value="one" label="Tab Item" icon="star"></zds-tab-item>
  <zds-tab-item value="two" label="Tab Item" icon="star"></zds-tab-item>
  <zds-tab-item value="three" label="Tab Item" icon="star"></zds-tab-item>
  <zds-tab-item value="four" label="Tab Item" icon="star"></zds-tab-item>`,O={title:"Components/Tab Bar",component:"zds-tab-bar",tags:["autodocs"],parameters:{docs:{description:{component:"A row of tabs for switching between views at the same level. `flavour` sets whether the tabs divide the row or hug. The host is the tablist and each `<zds-tab-item>` a tab: one tab stop on the selected tab, Left/Right and Home/End move and select, `zds-value-change` reports the new value. Spec: specs/tab-bar."}}},argTypes:{flavour:{control:"inline-radio",options:["full-width","condensed"]},icon:{control:"select",options:["",...I]},badge:{control:"text",description:"Badge on the second tab: empty for none, `dot`, or a count."},disableLast:{control:"boolean"}},args:{flavour:"full-width",icon:"star",badge:"",disableLast:!1},render:e=>a`<div style="inline-size:708px">
    <zds-tab-bar flavour=${e.flavour} label="Sections" value="one" @zds-value-change=${T=>console.log(T.detail)}>
      <zds-tab-item value="one" label="Overview" .icon=${e.icon||null}></zds-tab-item>
      <zds-tab-item value="two" label="Activity" .icon=${e.icon||null} .badge=${e.badge==="dot"?!0:e.badge||null}></zds-tab-item>
      <zds-tab-item value="three" label="Settings" .icon=${e.icon||null}></zds-tab-item>
      <zds-tab-item value="four" label="Billing" .icon=${e.icon||null} ?disabled=${e.disableLast}></zds-tab-item>
    </zds-tab-bar>
  </div>`},o={},t={render:()=>a`<div style="display:grid;gap:16px;inline-size:708px">
    ${l("full-width")}
    <zds-tab-bar flavour="full-width" label="Full width" value="one">${r}</zds-tab-bar>
    ${l("condensed")}
    <div><zds-tab-bar flavour="condensed" label="Condensed" value="one">${r}</zds-tab-bar></div>
  </div>`},s={render:()=>a`<div><zds-tab-bar flavour="condensed" label="States" value="selected">
    <zds-tab-item value="default" label="Default" icon="star"></zds-tab-item>
    <zds-tab-item value="selected" label="Selected" icon="star"></zds-tab-item>
    <zds-tab-item value="disabled" label="Disabled" icon="star" disabled></zds-tab-item>
  </zds-tab-bar></div>`},d={render:()=>a`<div><zds-tab-bar flavour="condensed" label="Content" value="a">
    <zds-tab-item value="a" label="Icon" icon="star"></zds-tab-item>
    <zds-tab-item value="b" label="No icon"></zds-tab-item>
    <zds-tab-item value="c" label="Dot" icon="star" badge badge-label="new activity"></zds-tab-item>
    <zds-tab-item value="d" label="Count" icon="star" badge="99+" badge-label="120 unread"></zds-tab-item>
  </zds-tab-bar></div>`};var i,n,b;o.parameters={...o.parameters,docs:{...(i=o.parameters)==null?void 0:i.docs,source:{originalSource:"{}",...(b=(n=o.parameters)==null?void 0:n.docs)==null?void 0:b.source}}};var c,u,m,v,z;t.parameters={...t.parameters,docs:{...(c=t.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:16px;inline-size:708px">
    \${cap("full-width")}
    <zds-tab-bar flavour="full-width" label="Full width" value="one">\${four}</zds-tab-bar>
    \${cap("condensed")}
    <div><zds-tab-bar flavour="condensed" label="Condensed" value="one">\${four}</zds-tab-bar></div>
  </div>\`
}`,...(m=(u=t.parameters)==null?void 0:u.docs)==null?void 0:m.source},description:{story:"Spec `flavour`: full width divides the row (177 each with four at 708); condensed hugs.",...(z=(v=t.parameters)==null?void 0:v.docs)==null?void 0:z.description}}};var p,f,g,h,w;s.parameters={...s.parameters,docs:{...(p=s.parameters)==null?void 0:p.docs,source:{originalSource:`{
  render: () => html\`<div><zds-tab-bar flavour="condensed" label="States" value="selected">
    <zds-tab-item value="default" label="Default" icon="star"></zds-tab-item>
    <zds-tab-item value="selected" label="Selected" icon="star"></zds-tab-item>
    <zds-tab-item value="disabled" label="Disabled" icon="star" disabled></zds-tab-item>
  </zds-tab-bar></div>\`
}`,...(g=(f=s.parameters)==null?void 0:f.docs)==null?void 0:g.source},description:{story:"Tab Item states: default, selected and disabled (hover, pressed and focus are CSS states).",...(w=(h=s.parameters)==null?void 0:h.docs)==null?void 0:w.description}}};var y,$,S,C,x;d.parameters={...d.parameters,docs:{...(y=d.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => html\`<div><zds-tab-bar flavour="condensed" label="Content" value="a">
    <zds-tab-item value="a" label="Icon" icon="star"></zds-tab-item>
    <zds-tab-item value="b" label="No icon"></zds-tab-item>
    <zds-tab-item value="c" label="Dot" icon="star" badge badge-label="new activity"></zds-tab-item>
    <zds-tab-item value="d" label="Count" icon="star" badge="99+" badge-label="120 unread"></zds-tab-item>
  </zds-tab-bar></div>\`
}`,...(S=($=d.parameters)==null?void 0:$.docs)==null?void 0:S.source},description:{story:"Tab Item content: icon on or off, and a dot or count badge.",...(x=(C=d.parameters)==null?void 0:C.docs)==null?void 0:x.description}}};const P=["Playground","Flavour","States","Content"];export{d as Content,t as Flavour,o as Playground,s as States,P as __namedExportsOrder,O as default};
