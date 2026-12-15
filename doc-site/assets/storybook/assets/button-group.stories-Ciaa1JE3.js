import{b as t}from"./lit-element-D_R2mqmO.js";import"./button-group-C6YwXHeh.js";import"./button-yPeZfqHV.js";import"./icon-button-DyM33cAH.js";import"./property-Dm4jgkQH.js";import"./state-Dil1y_mb.js";import"./divider-1SkGxRxf.js";import"./button.styles-B-KEXxd9.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";const p=o=>t`<div style="display:grid;gap:16px;justify-items:start">${o}</div>`,e=o=>t`<div style="font:500 12px/1.4 system-ui;opacity:.7">${o}</div>`,E=()=>["Approve","Review","Assign","Archive"].map(o=>t`<zds-button leading-icon="verified" trailing-icon="expand-more">${o}</zds-button>`),d=()=>t`
  <zds-button leading-icon="edit">Edit</zds-button>
  <zds-button leading-icon="share">Share</zds-button>
  <zds-button leading-icon="download">Download</zds-button>
`,Q={title:"Components/Buttons/Button Group",component:"zds-button-group",tags:["autodocs"],parameters:{docs:{description:{component:"A row of peer actions on one bordered surface. Items are slotted `<zds-button>` / `<zds-icon-button>`; the group sets their size, pins them to subtle and draws a divider between every pair. Spec: specs/button-group."}}},argTypes:{size:{control:"inline-radio",options:["small","medium","large"]},shape:{control:"inline-radio",options:["sharp","rounded"]}},args:{size:"medium",shape:"sharp",label:"File actions"},render:o=>t`<zds-button-group size=${o.size} shape=${o.shape} label=${o.label}>${d()}</zds-button-group>`},i={},n={render:()=>p(["small","medium","large"].map(o=>t`${e(o)}<zds-button-group label="Review actions" size=${o}>${E()}</zds-button-group>`))},s={render:()=>p(["sharp","rounded"].map(o=>t`${e(o)}<zds-button-group label="File actions" shape=${o}>${d()}</zds-button-group>`))},a={render:()=>p(["small","medium","large"].flatMap(o=>["sharp","rounded"].map(c=>t`${e(`${o} / ${c}`)}<zds-button-group label="File actions" size=${o} shape=${c}>${d()}</zds-button-group>`)))},r={render:()=>p(t`
    ${e("two")}
    <zds-button-group label="Confirm" shape="rounded"><zds-button>Cancel</zds-button><zds-button>Save draft</zds-button></zds-button-group>
    ${e("Figma sample (leading + trailing icon)")}
    <zds-button-group label="Review actions" shape="rounded">${E()}</zds-button-group>
    ${e("icon buttons")}
    <zds-button-group label="History and zoom" shape="rounded">
      <zds-icon-button icon="undo" label="Undo"></zds-icon-button>
      <zds-icon-button icon="redo" label="Redo"></zds-icon-button>
      <zds-icon-button icon="zoom-in" label="Zoom in"></zds-icon-button>
      <zds-icon-button icon="zoom-out" label="Zoom out"></zds-icon-button>
    </zds-button-group>
    ${e("mixed, one disabled")}
    <zds-button-group label="Message actions" shape="rounded">
      <zds-button leading-icon="send">Send</zds-button>
      <zds-button leading-icon="attachment" disabled>Attach</zds-button>
      <zds-icon-button icon="more-vertical" label="More options"></zds-icon-button>
    </zds-button-group>
  `)},u={render:()=>t`
    <div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(360px,1fr))">
      ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(o=>t`
        <div class=${o} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:8px;justify-items:start">
          ${e(o||"base / light")}
          <zds-button-group label="File actions">${d()}</zds-button-group>
          <zds-button-group label="File actions" shape="rounded" size="small">${d()}</zds-button-group>
          <zds-button-group label="History" shape="rounded">
            <zds-icon-button icon="undo" label="Undo"></zds-icon-button>
            <zds-icon-button icon="redo" label="Redo"></zds-icon-button>
            <zds-icon-button icon="more-vertical" label="More options" disabled></zds-icon-button>
          </zds-button-group>
        </div>
      `)}
    </div>
  `};var l,b,m;i.parameters={...i.parameters,docs:{...(l=i.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(m=(b=i.parameters)==null?void 0:b.docs)==null?void 0:m.source}}};var z,g,h,$,v;n.parameters={...n.parameters,docs:{...(z=n.parameters)==null?void 0:z.docs,source:{originalSource:'{\n  render: () => stack((["small", "medium", "large"] as const).map(s => html`${cap(s)}<zds-button-group label="Review actions" size=${s}>${figmaItems()}</zds-button-group>`))\n}',...(h=(g=n.parameters)==null?void 0:g.docs)==null?void 0:h.source},description:{story:"Spec \\`size\\`: row height and every item's size together.",...(v=($=n.parameters)==null?void 0:$.docs)==null?void 0:v.description}}};var y,f,S,x,w;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:'{\n  render: () => stack((["sharp", "rounded"] as const).map(s => html`${cap(s)}<zds-button-group label="File actions" shape=${s}>${fileItems()}</zds-button-group>`))\n}',...(S=(f=s.parameters)==null?void 0:f.docs)==null?void 0:S.source},description:{story:"Spec \\`shape\\`: only the group's outline and the outer ends of the first and last item round.",...(w=(x=s.parameters)==null?void 0:x.docs)==null?void 0:w.description}}};var k,F,I,R,M;a.parameters={...a.parameters,docs:{...(k=a.parameters)==null?void 0:k.docs,source:{originalSource:'{\n  render: () => stack((["small", "medium", "large"] as const).flatMap(size => (["sharp", "rounded"] as const).map(shape => html`${cap(`${size} / ${shape}`)}<zds-button-group label="File actions" size=${size} shape=${shape}>${fileItems()}</zds-button-group>`)))\n}',...(I=(F=a.parameters)==null?void 0:F.docs)==null?void 0:I.source},description:{story:"Every size × shape: a divider between every pair, no overlap (fixes the three mis-assembled Figma variants).",...(M=(R=a.parameters)==null?void 0:R.docs)==null?void 0:M.description}}};var C,A,H,B,T;r.parameters={...r.parameters,docs:{...(C=r.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => stack(html\`
    \${cap("two")}
    <zds-button-group label="Confirm" shape="rounded"><zds-button>Cancel</zds-button><zds-button>Save draft</zds-button></zds-button-group>
    \${cap("Figma sample (leading + trailing icon)")}
    <zds-button-group label="Review actions" shape="rounded">\${figmaItems()}</zds-button-group>
    \${cap("icon buttons")}
    <zds-button-group label="History and zoom" shape="rounded">
      <zds-icon-button icon="undo" label="Undo"></zds-icon-button>
      <zds-icon-button icon="redo" label="Redo"></zds-icon-button>
      <zds-icon-button icon="zoom-in" label="Zoom in"></zds-icon-button>
      <zds-icon-button icon="zoom-out" label="Zoom out"></zds-icon-button>
    </zds-button-group>
    \${cap("mixed, one disabled")}
    <zds-button-group label="Message actions" shape="rounded">
      <zds-button leading-icon="send">Send</zds-button>
      <zds-button leading-icon="attachment" disabled>Attach</zds-button>
      <zds-icon-button icon="more-vertical" label="More options"></zds-icon-button>
    </zds-button-group>
  \`)
}`,...(H=(A=r.parameters)==null?void 0:A.docs)==null?void 0:H.source},description:{story:"Spec \\`items\\`: any number of buttons, icon buttons or both. Hover, press and keyboard focus (Tab) come from each item.",...(T=(B=r.parameters)==null?void 0:B.docs)==null?void 0:T.description}}};var U,Z,j;u.parameters={...u.parameters,docs:{...(U=u.parameters)==null?void 0:U.docs,source:{originalSource:`{
  render: () => html\`
    <div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(360px,1fr))">
      \${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => html\`
        <div class=\${cls} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:8px;justify-items:start">
          \${cap(cls || "base / light")}
          <zds-button-group label="File actions">\${fileItems()}</zds-button-group>
          <zds-button-group label="File actions" shape="rounded" size="small">\${fileItems()}</zds-button-group>
          <zds-button-group label="History" shape="rounded">
            <zds-icon-button icon="undo" label="Undo"></zds-icon-button>
            <zds-icon-button icon="redo" label="Redo"></zds-icon-button>
            <zds-icon-button icon="more-vertical" label="More options" disabled></zds-icon-button>
          </zds-button-group>
        </div>
      \`)}
    </div>
  \`
}`,...(j=(Z=u.parameters)==null?void 0:Z.docs)==null?void 0:j.source}}};const V=["Playground","Size","Shape","SizeByShape","Items","ThemingCascade"];export{r as Items,i as Playground,s as Shape,n as Size,a as SizeByShape,u as ThemingCascade,V as __namedExportsOrder,Q as default};
