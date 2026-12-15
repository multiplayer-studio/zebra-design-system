import{b as a}from"./lit-element-D_R2mqmO.js";import"./pagination-CqfVcu4y.js";import"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";const E=e=>{const o=e.currentTarget.nextElementSibling;o&&(o.textContent=`zds-page-change → ${e.detail.page}`)},i=e=>a`<div style="font:500 12px/1.4 system-ui;color:var(--foreground-secondary)">${e}</div>`,p=e=>a`<div style="display:grid;gap:16px;justify-items:start">${e}</div>`,R=[[!1,!1],[!0,!1],[!1,!0],[!0,!0]],G={title:"Components/Pagination",component:"zds-pagination",tags:["autodocs"],parameters:{docs:{description:{component:'Jump controls, a window of page numbers centred on the current page, and an overflow "…" with the last page for a long range. Renders nothing at one page. Controlled like Table\'s sort: a click sets `page` and fires `zds-page-change`. Spec: specs/pagination.'}}},argTypes:{page:{control:{type:"number",min:1}},pageCount:{control:{type:"number",min:0}},visiblePages:{control:{type:"number",min:1,max:9}},showControls:{control:"boolean"},showMore:{control:"boolean"},outline:{control:"boolean"},rounded:{control:"boolean"},label:{control:"text"}},args:{page:1,pageCount:10,visiblePages:3,showControls:!0,showMore:!0,outline:!1,rounded:!1,label:"Pagination"},render:e=>a`<zds-pagination
      .page=${e.page}
      .pageCount=${e.pageCount}
      .visiblePages=${e.visiblePages}
      .showControls=${e.showControls}
      .showMore=${e.showMore}
      ?outline=${e.outline}
      ?rounded=${e.rounded}
      label=${e.label}
      @zds-page-change=${E}
    ></zds-pagination
    ><div style="margin-top:12px;font:12px/1.4 system-ui;color:var(--foreground-secondary)"></div>`},d={},n={render:()=>p(R.map(([e,o])=>a`<div style="display:grid;gap:6px">
      ${i(`showControls=${e} · showMore=${o}`)}
      <zds-pagination page="1" page-count="10" .showControls=${e} .showMore=${o}></zds-pagination>
    </div>`))},r={render:()=>p(R.map(([e,o])=>a`<div style="display:grid;gap:6px">
      ${i(`outline=${e} · rounded=${o}`)}
      <zds-pagination page="2" page-count="10" ?outline=${e} ?rounded=${o}></zds-pagination>
    </div>`))},t={render:()=>p([["first page",1,10],["middle page",5,10],["near the end: window reaches the last page, no overflow",9,10],["last page",10,10],["long range 1..20, page 1",1,20],["long range 1..20, page 11",11,20],["long range 1..20, page 20",20,20],["one page: renders nothing",1,1]].map(([e,o,B])=>a`<div style="display:grid;gap:6px">
      ${i(e)}
      <zds-pagination outline .page=${o} .pageCount=${B}></zds-pagination>
    </div>`))},s={render:()=>a`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(440px,1fr))">
    ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(e=>a`<div class=${e} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default);display:grid;gap:12px;justify-items:start">
        ${i(e||"base / light")}
        <zds-pagination page="2" page-count="10"></zds-pagination>
        <zds-pagination page="1" page-count="10" outline rounded></zds-pagination>
      </div>`)}
  </div>`};var l,g,c;d.parameters={...d.parameters,docs:{...(l=d.parameters)==null?void 0:l.docs,source:{originalSource:"{}",...(c=(g=d.parameters)==null?void 0:g.docs)==null?void 0:c.source}}};var u,m,h,y,v;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:'{\n  render: () => col(COMBOS.map(([c, m]) => html`<div style="display:grid;gap:6px">\n      ${note(`showControls=${c} · showMore=${m}`)}\n      <zds-pagination page="1" page-count="10" .showControls=${c} .showMore=${m}></zds-pagination>\n    </div>`))\n}',...(h=(m=n.parameters)==null?void 0:m.docs)==null?void 0:h.source},description:{story:"The two show props, independently: jump controls and the overflow pair each toggle whole.",...(v=(y=n.parameters)==null?void 0:y.docs)==null?void 0:v.description}}};var $,f,b,x,w;r.parameters={...r.parameters,docs:{...($=r.parameters)==null?void 0:$.docs,source:{originalSource:'{\n  render: () => col(COMBOS.map(([o, r]) => html`<div style="display:grid;gap:6px">\n      ${note(`outline=${o} · rounded=${r}`)}\n      <zds-pagination page="2" page-count="10" ?outline=${o} ?rounded=${r}></zds-pagination>\n    </div>`))\n}',...(b=(f=r.parameters)==null?void 0:f.docs)==null?void 0:b.source},description:{story:"The Outline × Rounded variant table: outline adds a stroke/thin border, rounded radius/sm corners.",...(w=(x=r.parameters)==null?void 0:x.docs)==null?void 0:w.description}}};var z,C,S,M,O;t.parameters={...t.parameters,docs:{...(z=t.parameters)==null?void 0:z.docs,source:{originalSource:'{\n  render: () => col(([["first page", 1, 10], ["middle page", 5, 10], ["near the end: window reaches the last page, no overflow", 9, 10], ["last page", 10, 10], ["long range 1..20, page 1", 1, 20], ["long range 1..20, page 11", 11, 20], ["long range 1..20, page 20", 20, 20], ["one page: renders nothing", 1, 1]] as const).map(([label, page, count]) => html`<div style="display:grid;gap:6px">\n      ${note(label)}\n      <zds-pagination outline .page=${page} .pageCount=${count}></zds-pagination>\n    </div>`))\n}',...(S=(C=t.parameters)==null?void 0:C.docs)==null?void 0:S.source},description:{story:"First page (start jumps disabled), a middle page, the last page (end jumps disabled), and a 20-page range.",...(O=(M=t.parameters)==null?void 0:M.docs)==null?void 0:O.description}}};var k,P,T,j,A;s.parameters={...s.parameters,docs:{...(k=s.parameters)==null?void 0:k.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(440px,1fr))">
    \${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => html\`<div class=\${cls} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default);display:grid;gap:12px;justify-items:start">
        \${note(cls || "base / light")}
        <zds-pagination page="2" page-count="10"></zds-pagination>
        <zds-pagination page="1" page-count="10" outline rounded></zds-pagination>
      </div>\`)}
  </div>\`
}`,...(T=(P=s.parameters)==null?void 0:P.docs)==null?void 0:T.source},description:{story:"The same bar under each theme scope; fills, borders, glyphs and the selected inverse fill all follow.",...(A=(j=s.parameters)==null?void 0:j.docs)==null?void 0:A.description}}};const H=["Playground","ShowControlsAndMore","OutlineAndRounded","States","ThemingCascade"];export{r as OutlineAndRounded,d as Playground,n as ShowControlsAndMore,t as States,s as ThemingCascade,H as __namedExportsOrder,G as default};
