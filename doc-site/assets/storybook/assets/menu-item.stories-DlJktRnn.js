import{b as n,A as M}from"./lit-element-D_R2mqmO.js";import"./menu-item-eGzeO7sI.js";import{i as c}from"./icon-names-CnQTetUX.js";import"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./checkbox-CFevqZmK.js";import"./radio-C7yQAq6P.js";const P=["icon","checkbox","radio","custom"],F={title:"Components/MenuItem",component:"zds-menu-item",tags:["autodocs"],argTypes:{type:{control:"inline-radio",options:P,description:"What leads the row: an icon, a real checkbox or radio that shows selected, or the leading slot."},rounded:{control:"boolean"},disabled:{control:"boolean"},selected:{control:"boolean"},leadingIcon:{control:"select",options:[null,...c]},trailingIcon:{control:"select",options:[null,...c]},label:{control:"text"}},args:{type:"icon",rounded:!1,disabled:!1,selected:!1,leadingIcon:"check-mark",trailingIcon:null,label:"Menu Item"},render:e=>n`
    <div style="width:221px">
      <zds-menu-item
        type=${e.type}
        ?rounded=${e.rounded}
        ?disabled=${e.disabled}
        ?selected=${e.selected}
        leading-icon=${e.leadingIcon??void 0}
        trailing-icon=${e.trailingIcon??void 0}
      >${e.label}</zds-menu-item>
    </div>
  `},r={},s=e=>n`<div style="display:flex;flex-direction:column;width:221px;gap:2px">${e}</div>`,t={render:()=>n`<div style="display:grid;grid-template-columns:repeat(3,221px);gap:2px">${P.map(e=>["Default","Selected","Disabled"].map(o=>{const R=e==="custom"?n`<span slot="leading" style="width:16px;height:16px;border-radius:50%;background:var(--interactive-primary-background-default);display:inline-block"></span>`:null;return n`<zds-menu-item type=${e} leading-icon=${e==="icon"?"check-mark":M} ?selected=${o==="Selected"} ?disabled=${o==="Disabled"}>${R}${e} ${o.toLowerCase()}</zds-menu-item>`}))}</div>`},i={render:()=>s(n`
    <zds-menu-item leading-icon="check-mark">Default</zds-menu-item>
    <zds-menu-item leading-icon="check-mark" selected>Selected</zds-menu-item>
    <zds-menu-item leading-icon="check-mark" disabled>Disabled</zds-menu-item>
  `)},d={render:()=>s(n`
    <zds-menu-item leading-icon="check-mark">Square</zds-menu-item>
    <zds-menu-item leading-icon="check-mark" rounded>Rounded</zds-menu-item>
  `)},a={render:()=>s(n`
    <zds-menu-item>No leading icon</zds-menu-item>
    <zds-menu-item leading-icon="check-mark">Leading only</zds-menu-item>
    <zds-menu-item trailing-icon="chevron-right">Trailing only</zds-menu-item>
    <zds-menu-item leading-icon="check-mark" trailing-icon="chevron-right">Both</zds-menu-item>
  `)};var l,m,u;r.parameters={...r.parameters,docs:{...(l=r.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(u=(m=r.parameters)==null?void 0:m.docs)==null?void 0:u.source}}};var p,g,h,k,z;t.parameters={...t.parameters,docs:{...(p=t.parameters)==null?void 0:p.docs,source:{originalSource:'{\n  render: () => html`<div style="display:grid;grid-template-columns:repeat(3,221px);gap:2px">${TYPES.map(t => (["Default", "Selected", "Disabled"] as const).map(s => {\n    const lead = t === "custom" ? html`<span slot="leading" style="width:16px;height:16px;border-radius:50%;background:var(--interactive-primary-background-default);display:inline-block"></span>` : null;\n    return html`<zds-menu-item type=${t} leading-icon=${t === "icon" ? "check-mark" : nothing} ?selected=${s === "Selected"} ?disabled=${s === "Disabled"}>${lead}${t} ${s.toLowerCase()}</zds-menu-item>`;\n  }))}</div>`\n}',...(h=(g=t.parameters)==null?void 0:g.docs)==null?void 0:h.source},description:{story:"Each type at rest, selected and disabled. Checkbox and radio lead with the real control and drop the row gap; custom swaps in the leading slot.",...(z=(k=t.parameters)==null?void 0:k.docs)==null?void 0:z.description}}};var b,y,$,f,v;i.parameters={...i.parameters,docs:{...(b=i.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => stack(html\`
    <zds-menu-item leading-icon="check-mark">Default</zds-menu-item>
    <zds-menu-item leading-icon="check-mark" selected>Selected</zds-menu-item>
    <zds-menu-item leading-icon="check-mark" disabled>Disabled</zds-menu-item>
  \`)
}`,...($=(y=i.parameters)==null?void 0:y.docs)==null?void 0:$.source},description:{story:"Mostly CSS: hover and focus are real :hover / :focus-visible. Selected and disabled are the two properties a consumer sets directly.",...(v=(f=i.parameters)==null?void 0:f.docs)==null?void 0:v.description}}};var S,x,w,D,I;d.parameters={...d.parameters,docs:{...(S=d.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => stack(html\`
    <zds-menu-item leading-icon="check-mark">Square</zds-menu-item>
    <zds-menu-item leading-icon="check-mark" rounded>Rounded</zds-menu-item>
  \`)
}`,...(w=(x=d.parameters)==null?void 0:x.docs)==null?void 0:w.source},description:{story:"Square corners for a panel sitting flush with square surfaces; rounded to agree with a floating, rounded panel.",...(I=(D=d.parameters)==null?void 0:D.docs)==null?void 0:I.description}}};var T,C,L,q,E;a.parameters={...a.parameters,docs:{...(T=a.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: () => stack(html\`
    <zds-menu-item>No leading icon</zds-menu-item>
    <zds-menu-item leading-icon="check-mark">Leading only</zds-menu-item>
    <zds-menu-item trailing-icon="chevron-right">Trailing only</zds-menu-item>
    <zds-menu-item leading-icon="check-mark" trailing-icon="chevron-right">Both</zds-menu-item>
  \`)
}`,...(L=(C=a.parameters)==null?void 0:C.docs)==null?void 0:L.source},description:{story:"Leading and trailing icons are independent toggles; a null leading-icon shifts the label to the leading edge.",...(E=(q=a.parameters)==null?void 0:q.docs)==null?void 0:E.description}}};const G=["Playground","Types","States","Rounded","Icons"];export{a as Icons,r as Playground,d as Rounded,i as States,t as Types,G as __namedExportsOrder,F as default};
