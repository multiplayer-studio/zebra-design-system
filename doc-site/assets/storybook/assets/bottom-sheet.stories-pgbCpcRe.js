import{b as o}from"./lit-element-D_R2mqmO.js";import"./bottom-sheet-Bwq0Ykb4.js";import"./button-yPeZfqHV.js";import"./grid-menu-item-7kSeHhg7.js";import"./menu-item-eGzeO7sI.js";import"./property-Dm4jgkQH.js";import"./state-Dil1y_mb.js";import"./query-BApjzB0v.js";import"./card-footer-DSsyAWH5.js";import"./icon-button-DyM33cAH.js";import"./button.styles-B-KEXxd9.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./scrim-BNg1VOTC.js";import"./dialog-Bz1l-zyx.js";import"./chip-C5ZXw1wG.js";import"./notification-indicator-CqpNgrCm.js";import"./checkbox-CFevqZmK.js";import"./radio-C7yQAq6P.js";const c=o`
  <zds-button slot="actions" flavour="outline" size="small" shape="rounded">Cancel</zds-button>
  <zds-button slot="actions" size="small" shape="rounded">Apply</zds-button>
`,d=t=>o`<div style="max-width:360px">${t}</div>`,x=["Share","Edit","Move","Duplicate","Archive","Delete"],H=[{label:"Camera",icon:"camera"},{label:"Gallery",icon:"image"},{label:"Document",icon:"document"},{label:"Location",icon:"location"},{label:"Contacts",icon:"contacts"},{label:"Audio",icon:"microphone"}],ee={title:"Components/Bottom Sheet",component:"zds-bottom-sheet",tags:["autodocs"],argTypes:{contentType:{control:"inline-radio",options:["list","grid","generic"]},headerAlignment:{control:"inline-radio",options:["start","center"]}},args:{contentType:"list",heading:"Sheet Title",showLeadingIcon:!0,headerAlignment:"start"},render:t=>d(o`<zds-bottom-sheet content-type=${t.contentType} heading=${t.heading} .showLeadingIcon=${t.showLeadingIcon} header-alignment=${t.headerAlignment}>
    ${x.map(e=>o`<zds-menu-item leading-icon="star">${e}</zds-menu-item>`)}
    ${c}
  </zds-bottom-sheet>`)},a={},s={render:()=>d(o`<zds-bottom-sheet content-type="grid" heading="Attach">
    ${H.map((t,e)=>o`<zds-grid-menu-item label=${t.label} icon=${t.icon} ?active=${e===0} ?show-badge=${e===1} ?disabled=${e===5}></zds-grid-menu-item>`)}
    ${c}
  </zds-bottom-sheet>`)},n={render:()=>d(o`<zds-bottom-sheet content-type="generic">
    <p style="margin:0;color:var(--foreground-primary)">Any content the product supplies.</p>
    ${c}
  </zds-bottom-sheet>`)},r={args:{headerAlignment:"center"}},i={render:()=>{const t=e=>e.currentTarget.closest("[data-sheet-demo]").querySelector("zds-bottom-sheet");return o`<div data-sheet-demo>
      <zds-button @click=${e=>t(e).show()}>Open sheet</zds-button>
      <zds-bottom-sheet modal open @zds-leading-click=${e=>e.currentTarget.close()}>
        ${["Share","Edit","Move","Duplicate","Archive","Delete"].map(e=>o`<zds-menu-item leading-icon="star">${e}</zds-menu-item>`)}
        <zds-button slot="actions" flavour="outline" size="small" shape="rounded" @click=${e=>t(e).close()}>Cancel</zds-button>
        <zds-button slot="actions" size="small" shape="rounded" @click=${e=>t(e).close()}>Apply</zds-button>
      </zds-bottom-sheet>
    </div>`}};var l,m,p;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(p=(m=a.parameters)==null?void 0:m.docs)==null?void 0:p.source}}};var h,u,g,z,b;s.parameters={...s.parameters,docs:{...(h=s.parameters)==null?void 0:h.docs,source:{originalSource:'{\n  render: () => screen(html`<zds-bottom-sheet content-type="grid" heading="Attach">\n    ${tiles.map((t, i) => html`<zds-grid-menu-item label=${t.label} icon=${t.icon} ?active=${i === 0} ?show-badge=${i === 1} ?disabled=${i === 5}></zds-grid-menu-item>`)}\n    ${actions}\n  </zds-bottom-sheet>`)\n}',...(g=(u=s.parameters)==null?void 0:u.docs)==null?void 0:g.source},description:{story:"Three tiles to a row, each taking an equal share.",...(b=(z=s.parameters)==null?void 0:z.docs)==null?void 0:b.description}}};var $,y,v,A,S;n.parameters={...n.parameters,docs:{...($=n.parameters)==null?void 0:$.docs,source:{originalSource:`{
  render: () => screen(html\`<zds-bottom-sheet content-type="generic">
    <p style="margin:0;color:var(--foreground-primary)">Any content the product supplies.</p>
    \${actions}
  </zds-bottom-sheet>\`)
}`,...(v=(y=n.parameters)==null?void 0:y.docs)==null?void 0:v.source},description:{story:"Anything else. Spacing between items is the consumer's.",...(S=(A=n.parameters)==null?void 0:A.docs)==null?void 0:S.description}}};var E,T,w,k,f;r.parameters={...r.parameters,docs:{...(E=r.parameters)==null?void 0:E.docs,source:{originalSource:`{
  args: {
    headerAlignment: "center"
  }
}`,...(w=(T=r.parameters)==null?void 0:T.docs)==null?void 0:w.source},description:{story:"center centres the title and pins the icon to the leading edge.",...(f=(k=r.parameters)==null?void 0:k.docs)==null?void 0:f.description}}};var C,L,D,M,G;i.parameters={...i.parameters,docs:{...(C=i.parameters)==null?void 0:C.docs,source:{originalSource:`{
  render: () => {
    const sheet = (e: Event) => (e.currentTarget as HTMLElement).closest("[data-sheet-demo]")!.querySelector("zds-bottom-sheet")!;
    return html\`<div data-sheet-demo>
      <zds-button @click=\${(e: Event) => sheet(e).show()}>Open sheet</zds-button>
      <zds-bottom-sheet modal open @zds-leading-click=\${(e: Event) => (e.currentTarget as HTMLElement & {
      close(): void;
    }).close()}>
        \${["Share", "Edit", "Move", "Duplicate", "Archive", "Delete"].map(r => html\`<zds-menu-item leading-icon="star">\${r}</zds-menu-item>\`)}
        <zds-button slot="actions" flavour="outline" size="small" shape="rounded" @click=\${(e: Event) => sheet(e).close()}>Cancel</zds-button>
        <zds-button slot="actions" size="small" shape="rounded" @click=\${(e: Event) => sheet(e).close()}>Apply</zds-button>
      </zds-bottom-sheet>
    </div>\`;
  }
}`,...(D=(L=i.parameters)==null?void 0:L.docs)==null?void 0:D.source},description:{story:"modal: the sheet presents itself over a zds-scrim, rising from the bottom edge. Escape or a scrim click closes it.",...(G=(M=i.parameters)==null?void 0:M.docs)==null?void 0:G.description}}};const te=["List","Grid","Generic","CenteredHeader","Modal"];export{r as CenteredHeader,n as Generic,s as Grid,a as List,i as Modal,te as __namedExportsOrder,ee as default};
