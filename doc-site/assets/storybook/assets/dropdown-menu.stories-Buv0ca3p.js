import{b as o}from"./lit-element-D_R2mqmO.js";import"./dropdown-menu-nKUJTqTN.js";import"./menu-item-eGzeO7sI.js";import"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./checkbox-CFevqZmK.js";import"./radio-C7yQAq6P.js";const d=e=>o`
  <zds-menu-item leading-icon="settings" ?rounded=${e}>Settings</zds-menu-item>
  <zds-menu-item leading-icon="person" ?rounded=${e}>Profile</zds-menu-item>
  <zds-menu-item leading-icon="log-out" ?rounded=${e}>Log out</zds-menu-item>
`,M={title:"Components/Dropdown/Dropdown Menu",component:"zds-dropdown-menu",tags:["autodocs"],argTypes:{rounded:{control:"boolean"},compact:{control:"boolean"}},args:{rounded:!1,compact:!1},render:e=>o`
    <zds-dropdown-menu ?rounded=${e.rounded} ?compact=${e.compact}>${d(e.rounded)}</zds-dropdown-menu>
  `},t={},m=e=>o`<div style="display:flex;gap:24px;align-items:flex-start;flex-wrap:wrap">${e}</div>`,n={render:()=>m(o`
    <zds-dropdown-menu>${d(!1)}</zds-dropdown-menu>
    <zds-dropdown-menu rounded>${d(!0)}</zds-dropdown-menu>
  `)},r={render:()=>m(o`
    <zds-dropdown-menu>${d(!1)}</zds-dropdown-menu>
    <zds-dropdown-menu compact>${d(!1)}</zds-dropdown-menu>
    <zds-dropdown-menu rounded compact>${d(!0)}</zds-dropdown-menu>
  `)},s={render:()=>m(o`
    <zds-dropdown-menu rounded>
      <zds-menu-item leading-icon="check-mark" rounded>Only row</zds-menu-item>
    </zds-dropdown-menu>
    <zds-dropdown-menu rounded>
      <zds-menu-item leading-icon="check-mark" rounded>One</zds-menu-item>
      <zds-menu-item leading-icon="check-mark" rounded selected>Two (selected)</zds-menu-item>
      <zds-menu-item leading-icon="check-mark" rounded disabled>Three (disabled)</zds-menu-item>
      <zds-menu-item leading-icon="check-mark" rounded>Four</zds-menu-item>
      <zds-menu-item leading-icon="check-mark" rounded>Five</zds-menu-item>
    </zds-dropdown-menu>
  `)};var a,i,u;t.parameters={...t.parameters,docs:{...(a=t.parameters)==null?void 0:a.docs,source:{originalSource:"{}",...(u=(i=t.parameters)==null?void 0:i.docs)==null?void 0:u.source}}};var c,p,l,w,z;n.parameters={...n.parameters,docs:{...(c=n.parameters)==null?void 0:c.docs,source:{originalSource:`{
  render: () => row(html\`
    <zds-dropdown-menu>\${rows(false)}</zds-dropdown-menu>
    <zds-dropdown-menu rounded>\${rows(true)}</zds-dropdown-menu>
  \`)
}`,...(l=(p=n.parameters)==null?void 0:p.docs)==null?void 0:l.source},description:{story:`Square for a panel sitting flush against square surfaces, rounded to read
as a floating object. Rows inherit whichever the panel picks — mixing the
two is a "don't" in the spec, so the rows here are always passed the same
\`rounded\` value as the panel around them.`,...(z=(w=n.parameters)==null?void 0:w.docs)==null?void 0:z.description}}};var h,g,k,f,$;r.parameters={...r.parameters,docs:{...(h=r.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => row(html\`
    <zds-dropdown-menu>\${rows(false)}</zds-dropdown-menu>
    <zds-dropdown-menu compact>\${rows(false)}</zds-dropdown-menu>
    <zds-dropdown-menu rounded compact>\${rows(true)}</zds-dropdown-menu>
  \`)
}`,...(k=(g=r.parameters)==null?void 0:g.docs)==null?void 0:k.source},description:{story:"Spec `compact`: the inset drops from space/card to space/xs; rows, gaps and radii hold.",...($=(f=r.parameters)==null?void 0:f.docs)==null?void 0:$.description}}};var y,b,v,x,R;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => row(html\`
    <zds-dropdown-menu rounded>
      <zds-menu-item leading-icon="check-mark" rounded>Only row</zds-menu-item>
    </zds-dropdown-menu>
    <zds-dropdown-menu rounded>
      <zds-menu-item leading-icon="check-mark" rounded>One</zds-menu-item>
      <zds-menu-item leading-icon="check-mark" rounded selected>Two (selected)</zds-menu-item>
      <zds-menu-item leading-icon="check-mark" rounded disabled>Three (disabled)</zds-menu-item>
      <zds-menu-item leading-icon="check-mark" rounded>Four</zds-menu-item>
      <zds-menu-item leading-icon="check-mark" rounded>Five</zds-menu-item>
    </zds-dropdown-menu>
  \`)
}`,...(v=(b=s.parameters)==null?void 0:b.docs)==null?void 0:v.source},description:{story:`The spec models "two built-in rows plus a More Items slot for the rest" as
a single panel with a separately-stored slot per Rounded variant — a
Figma-authoring artifact (spec issue: switching Rounded leaves the slot's
content behind in Figma). This element has no such split: every row, however
many, goes through the one default slot.`,...(R=(x=s.parameters)==null?void 0:x.docs)==null?void 0:R.description}}};const _=["Playground","Rounded","Compact","RowCount"];export{r as Compact,t as Playground,n as Rounded,s as RowCount,_ as __namedExportsOrder,M as default};
