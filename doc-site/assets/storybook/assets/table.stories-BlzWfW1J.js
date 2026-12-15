import{b as a,D as We}from"./lit-element-D_R2mqmO.js";import"./table-ByqShcS2.js";import"./icon-button-DyM33cAH.js";import"./property-Dm4jgkQH.js";import"./state-Dil1y_mb.js";import"./query-BApjzB0v.js";import"./class-map-DfUhhTl4.js";import"./directive-CvdRHFdJ.js";import"./style-map-D2SEVPGE.js";import"./search-BkrEbNAR.js";import"./live-oCp-_riX.js";import"./directive-helpers-CS0XJxlb.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./divider-1SkGxRxf.js";import"./avatar-8oBMecke.js";import"./pagination-CqfVcu4y.js";import"./checkbox-CFevqZmK.js";import"./dropdown-menu-nKUJTqTN.js";import"./menu-item-eGzeO7sI.js";import"./radio-C7yQAq6P.js";import"./select-4dvy_6oL.js";import"./input-field.styles-SYI35Tml.js";import"./input.styles-nazep46r.js";import"./input-hint-DIWbuqdv.js";import"./caret-indicator-BgwIDTtf.js";import"./tooltip-DXybOHas.js";import"./badge-label-at9_yfwY.js";import"./chip-C5ZXw1wG.js";import"./button.styles-B-KEXxd9.js";const r=[{key:"name",header:"Name",width:260,sortable:!0},{key:"role",header:"Role",width:200,sortable:!0,filterable:!0},{key:"team",header:"Team",width:160,filterable:!0},{key:"location",header:"Location",width:160},{key:"lastActive",header:"Last active",width:140,sortable:!0}],$=[{key:"p1",cells:{name:{title:"Amara Okafor",subtitle:"amara.okafor@example.com",avatar:{initials:"AO"}},role:"Store Manager",team:"Retail Ops",location:"Lagos",lastActive:"2 min ago"}},{key:"p2",cells:{name:{title:"Ben Hartley",subtitle:"ben.hartley@example.com",avatar:{src:"https://i.pravatar.cc/80?img=12"}},role:"Warehouse Associate",team:"Fulfilment",location:"Leeds",lastActive:"1 hr ago"}},{key:"p3",cells:{name:{title:"Chen Wei",subtitle:"chen.wei@example.com",avatar:{initials:"CW"}},role:"Field Technician",team:"Service",location:"Shenzhen",lastActive:"Yesterday"}},{key:"p4",cells:{name:{title:"Dolores Ruiz",subtitle:"dolores.ruiz@example.com",avatar:{src:"https://i.pravatar.cc/80?img=47"}},role:"Shift Supervisor",team:"Fulfilment",location:"Madrid",lastActive:"3 days ago"}},{key:"p5",cells:{name:{title:"Emeka Nwosu",subtitle:"emeka.nwosu@example.com",avatar:{initials:"EN"}},role:"Inventory Analyst",team:"Retail Ops",location:"Abuja",lastActive:"Last week"}}],C=[{key:"order",header:"Order",width:140,sortable:!0},{key:"customer",header:"Customer",width:200,sortable:!0},{key:"items",header:"Items",width:100,sortable:!0},{key:"total",header:"Total",width:120,sortable:!0},{key:"status",header:"Status",width:140}],v=[{key:"o1",cells:{order:"#10482",customer:"Northwind Grocers",items:"12",total:"$1,284.00",status:"Shipped"}},{key:"o2",cells:{order:"#10483",customer:"Bluebell Pharmacy",items:"3",total:"$96.50",status:"Packing"}},{key:"o3",cells:{order:"#10484",customer:"Atlas Hardware",items:"27",total:"$4,310.75",status:"Delivered"}},{key:"o4",cells:{order:"#10485",customer:"Cedar Street Books",items:"8",total:"$212.40",status:"Awaiting payment"}},{key:"o5",cells:{order:"#10486",customer:"Harbour Fresh Market",items:"19",total:"$2,045.10",status:"Shipped"}}],Ue=[{key:"serial",header:"Serial",width:160,sortable:!0},{key:"model",header:"Model",width:160},{key:"assignee",header:"Assigned to",width:220},{key:"site",header:"Site",width:180,filterable:!0},{key:"battery",header:"Battery",width:120,sortable:!0},{key:"os",header:"OS version",width:140},{key:"lastSync",header:"Last sync",width:160,sortable:!0},{key:"warranty",header:"Warranty ends",width:160}],Ie=[{key:"d1",cells:{serial:"TC58-21044",model:"TC58 Mobile",assignee:{title:"Amara Okafor",subtitle:"Retail Ops",avatar:{initials:"AO"}},site:"Lagos Ikeja",battery:"86%",os:"Android 14",lastSync:"09:42 today",warranty:"Mar 2027"}},{key:"d2",cells:{serial:"ZQ620-8817",model:"ZQ620 Printer",assignee:{title:"Ben Hartley",subtitle:"Fulfilment",avatar:{initials:"BH"}},site:"Leeds DC",battery:"41%",os:"Link-OS 7",lastSync:"08:15 today",warranty:"Nov 2026"}},{key:"d3",cells:{serial:"MC93-5521",model:"MC9300 Scanner",assignee:{title:"Chen Wei",subtitle:"Service",avatar:{initials:"CW"}},site:"Shenzhen Hub",battery:"12%",os:"Android 13",lastSync:"Yesterday",warranty:"Jan 2028"}},{key:"d4",cells:{serial:"ET45-0093",model:"ET45 Tablet",assignee:{title:"Dolores Ruiz",subtitle:"Fulfilment",avatar:{initials:"DR"}},site:"Madrid Norte",battery:"100%",os:"Android 14",lastSync:"10:03 today",warranty:"Jun 2027"},disabled:!0},{key:"d5",cells:{serial:"TC22-7730",model:"TC22 Mobile",assignee:{title:"Emeka Nwosu",subtitle:"Retail Ops",avatar:{initials:"EN"}},site:"Abuja Central",battery:"64%",os:"Android 14",lastSync:"2 days ago",warranty:"Sep 2027"}}],y=a`
  <zds-icon-button slot="controls" flavour="outline-subtle" icon="refresh" label="Refresh"></zds-icon-button>
  <zds-icon-button slot="controls" flavour="outline-subtle" icon="download" label="Export"></zds-icon-button>
  <zds-icon-button slot="controls" flavour="outline-subtle" icon="more-vertical" label="More actions"></zds-icon-button>
`,R=e=>a`
  <zds-icon-button slot="controls" flavour="outline-subtle" shape=${e} icon="refresh" label="Refresh"></zds-icon-button>
  <zds-icon-button slot="controls" flavour="outline-subtle" shape=${e} icon="download" label="Export"></zds-icon-button>
`,He=(e,t,o)=>`Showing ${(e-1)*t+1}-${Math.min(e*t,o)} of ${o}`,w=(e,t)=>o=>{const s=o.currentTarget;s.page=o.detail.page,s.pageDetails=He(o.detail.page,e,t)},vt={title:"Components/Table",component:"zds-table",tags:["autodocs"],argTypes:{hasControl:{control:"boolean"},hasFooter:{control:"boolean"},showSearch:{control:"boolean"},searchPlaceholder:{control:"text"},pageDetails:{control:"text"},frozenColumns:{control:{type:"range",min:0,max:3}},page:{control:{type:"number",min:1}},pageCount:{control:{type:"number",min:0}},shape:{control:"inline-radio",options:["rounded","sharp"]}},args:{hasControl:!0,hasFooter:!0,showSearch:!0,searchPlaceholder:"Search people",pageDetails:"Showing 1-5 of 21",frozenColumns:0,page:1,pageCount:5,shape:"rounded"},render:e=>a`<zds-table
    .columns=${r}
    .rows=${$}
    .hasControl=${e.hasControl}
    .hasFooter=${e.hasFooter}
    .showSearch=${e.showSearch}
    search-placeholder=${e.searchPlaceholder}
    page-details=${e.pageDetails}
    frozen-columns=${e.frozenColumns}
    shape=${e.shape}
    .page=${e.page}
    .pageCount=${e.pageCount}
    caption="Team members"
    @zds-page-change=${w(5,21)}
    >${R(e.shape)}</zds-table
  >`},Fe=e=>a`<div style="display:grid;gap:32px">${e}</div>`,S=e=>a`<p style="margin:0 0 8px;font:var(--body-small-font-size)/1.4 var(--body-small-font-family);color:var(--foreground-secondary)">${e}</p>`,f={},n={render:()=>Fe(["rounded","sharp"].map(e=>a`<div>
    ${S(`shape=${e}`)}
    <zds-table .columns=${C} .rows=${v.slice(0,3)} shape=${e} page-details="Showing 1-3 of 21" page-count="7" caption="Orders" @zds-page-change=${w(3,21)}>
      ${R(e)}
    </zds-table>
  </div>`))},l={render:()=>Fe([[!0,!0],[!1,!0],[!0,!1],[!1,!1]].map(([e,t])=>a`<div>
      ${S(`hasControl=${e} · hasFooter=${t}`)}
      <zds-table .columns=${C} .rows=${v.slice(0,3)} .hasControl=${e} .hasFooter=${t} page-details="Showing 1-3 of 21" page-count="7" caption="Orders" @zds-page-change=${w(3,21)}>
        ${y}
      </zds-table>
    </div>`))},i={render:()=>{const e=document.createElement("div"),t=s=>{if(!s)return v;const T=k=>Number(k.replace(/[^0-9.]/g,"")),z=s.key;return[...v].sort((k,De)=>{const A=k.cells[z],L=De.cells[z],x=z==="items"||z==="total"?T(A)-T(L):A.localeCompare(L);return s.direction==="ascending"?x:-x})},o={key:"total",direction:"descending"};return We(a`<zds-table
      .columns=${C}
      .rows=${t(o)}
      .sort=${o}
      page-details="Showing 1-5 of 5"
      caption="Orders"
      @zds-sort-change=${s=>{s.currentTarget.rows=t(s.detail.sort)}}
    ></zds-table>`,e),e}},c={render:()=>a`${S("Hover or Tab to a header: Role and Team carry a filter control (fires zds-filter).")}
    <zds-table
      .columns=${r}
      .rows=${$}
      page-details="Showing 1-5 of 21"
      caption="Team members"
      @zds-filter=${e=>console.log("zds-filter",e.detail.key)}
    >${y}</zds-table>`},d={render:()=>{const e=$.map((t,o)=>({...t,selected:o===1,disabled:o===3}));return a`${S("Row 2 selected, row 4 disabled. Rows are clickable (a zds-row-click listener is attached): hover for the hover fill.")}
      <zds-table
        .columns=${r}
        .rows=${e}
        .hasControl=${!1}
        page-details="Showing 1-5 of 21"
        caption="Team members"
        @zds-row-click=${t=>console.log("zds-row-click",t.detail.row.key)}
      ></zds-table>`}},p={render:()=>a`<zds-table .columns=${r.slice(0,3)} .rows=${$} .hasFooter=${!1} .showSearch=${!1} caption="Team members">
    ${y}
    <span slot="cell-p3-team" style="color:var(--foreground-link)">Service (slotted)</span>
  </zds-table>`},m={render:()=>a`<div style="max-width:640px">
    <zds-table .columns=${Ue} .rows=${Ie} frozen-columns="2" page-details="Showing 1-5 of 148" page-count="30" caption="Devices" @zds-page-change=${w(5,148)}>
      ${y}
    </zds-table>
  </div>`},h={render:()=>a`<div style="display:grid;gap:16px">
    ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(e=>a`<div class=${e} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary)">
        ${S(e||"base (light)")}
        <zds-table
          .columns=${r.slice(0,4)}
          .rows=${$.slice(0,3).map((t,o)=>({...t,selected:o===1,disabled:o===2}))}
          .sort=${{key:"name",direction:"ascending"}}
          page-details="Showing 4-6 of 21"
          page="2"
          page-count="7"
          caption="Team members"
          @zds-page-change=${w(3,21)}
        >${y}</zds-table>
      </div>`)}
  </div>`},Be=["Amara","Ben","Chen","Dolores","Emeka","Fatima","Gus"],je=["Okafor","Hartley","Wei"],Ye=["Store Manager","Warehouse Associate","Field Technician","Shift Supervisor","Inventory Analyst"],Ve=["Retail Ops","Fulfilment","Service"],E=Array.from({length:21},(e,t)=>{const o=`${Be[t%7]} ${je[t%3]}`;return{key:`m${t+1}`,cells:{name:{title:o,subtitle:`${o.toLowerCase().replace(" ",".")}@example.com`,avatar:{initials:o.split(" ").map(s=>s[0]).join("")}},role:Ye[t%5],team:Ve[t%3],location:["Lagos","Leeds","Shenzhen","Madrid","Abuja"][t%5],lastActive:`${t+1} days ago`}}}),O=[{key:"view",label:"View",icon:"visibility"},{key:"edit",label:"Edit",icon:"edit"},{key:"share",label:"Share",icon:"share"},{key:"delete",label:"Delete",icon:"delete"}],u={render:e=>a`<zds-table
    client-side
    selectable
    resizable
    column-configure
    frozen-columns="1"
    caption="Team members"
    search-placeholder="Search people"
    shape=${e.shape}
    .pageSize=${5}
    .pageSizeOptions=${[5,10,20]}
    .columns=${r}
    .rows=${E.map((t,o)=>o===1?{...t,actions:O.map(s=>s.key==="delete"?{...s,disabled:!0}:s)}:t)}
    .rowActions=${O}
    .disabledRows=${["m4"]}
    .onRowAction=${(t,o)=>console.log(`${t}: ${o.key}`)}
    >${R(e.shape)}</zds-table
  >`},b={render:e=>a`<zds-table
    client-side
    selectable
    frozen-columns="1"
    max-height="320"
    caption="Team members"
    shape=${e.shape}
    .pageSize=${20}
    .columns=${r}
    .rows=${E}
  ></zds-table>`},g={render:e=>a`<zds-table client-side selectable caption="Team members" search-value="zzz" shape=${e.shape} .columns=${r} .rows=${E} .rowActions=${O}></zds-table>`};var P,_,M;f.parameters={...f.parameters,docs:{...(P=f.parameters)==null?void 0:P.docs,source:{originalSource:"{}",...(M=(_=f.parameters)==null?void 0:_.docs)==null?void 0:M.source}}};var N,F,D,W,U;n.parameters={...n.parameters,docs:{...(N=n.parameters)==null?void 0:N.docs,source:{originalSource:'{\n  render: () => col((["rounded", "sharp"] as const).map(shape => html`<div>\n    ${note(`shape=${shape}`)}\n    <zds-table .columns=${ORDER_COLUMNS} .rows=${ORDER_ROWS.slice(0, 3)} shape=${shape} page-details="Showing 1-3 of 21" page-count="7" caption="Orders" @zds-page-change=${onPage(3, 21)}>\n      ${shaped(shape)}\n    </zds-table>\n  </div>`))\n}',...(D=(F=n.parameters)==null?void 0:F.docs)==null?void 0:D.source},description:{story:"rounded rounds the table's corners, its Search and its built-in pagination (outline, rounded); sharp keeps all three square. Slotted controls match it themselves.",...(U=(W=n.parameters)==null?void 0:W.docs)==null?void 0:U.description}}};var I,H,B,j,Y;l.parameters={...l.parameters,docs:{...(I=l.parameters)==null?void 0:I.docs,source:{originalSource:'{\n  render: () => col(([[true, true], [false, true], [true, false], [false, false]] as const).map(([c, f]) => html`<div>\n      ${note(`hasControl=${c} · hasFooter=${f}`)}\n      <zds-table .columns=${ORDER_COLUMNS} .rows=${ORDER_ROWS.slice(0, 3)} .hasControl=${c} .hasFooter=${f} page-details="Showing 1-3 of 21" page-count="7" caption="Orders" @zds-page-change=${onPage(3, 21)}>\n        ${controls}\n      </zds-table>\n    </div>`))\n}',...(B=(H=l.parameters)==null?void 0:H.docs)==null?void 0:B.source},description:{story:"The spec's two properties: each bar toggles whole, independently of the other.",...(Y=(j=l.parameters)==null?void 0:j.docs)==null?void 0:Y.description}}};var V,Z,G,J,Q;i.parameters={...i.parameters,docs:{...(V=i.parameters)==null?void 0:V.docs,source:{originalSource:`{
  render: () => {
    const host = document.createElement("div");
    const sortRows = (sort: TableSort | null) => {
      if (!sort) return ORDER_ROWS;
      const num = (v: string) => Number(v.replace(/[^0-9.]/g, ""));
      const k = sort.key;
      return [...ORDER_ROWS].sort((a, b) => {
        const x = a.cells[k] as string,
          y = b.cells[k] as string;
        const r = k === "items" || k === "total" ? num(x) - num(y) : x.localeCompare(y);
        return sort.direction === "ascending" ? r : -r;
      });
    };
    const initial: TableSort = {
      key: "total",
      direction: "descending"
    };
    render(html\`<zds-table
      .columns=\${ORDER_COLUMNS}
      .rows=\${sortRows(initial)}
      .sort=\${initial}
      page-details="Showing 1-5 of 5"
      caption="Orders"
      @zds-sort-change=\${(e: CustomEvent<{
      sort: TableSort | null;
    }>) => {
      (e.currentTarget as ZdsTable).rows = sortRows(e.detail.sort);
    }}
    ></zds-table>\`, host);
    return host;
  }
}`,...(G=(Z=i.parameters)==null?void 0:Z.docs)==null?void 0:G.source},description:{story:"Sortable headers cycle none → ascending → descending. The table only reports the sort; the story reorders the rows.",...(Q=(J=i.parameters)==null?void 0:J.docs)==null?void 0:Q.description}}};var q,K,X,ee,te;c.parameters={...c.parameters,docs:{...(q=c.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => html\`\${note("Hover or Tab to a header: Role and Team carry a filter control (fires zds-filter).")}
    <zds-table
      .columns=\${PEOPLE_COLUMNS}
      .rows=\${PEOPLE_ROWS}
      page-details="Showing 1-5 of 21"
      caption="Team members"
      @zds-filter=\${(e: CustomEvent<{
    key: string;
  }>) => console.log("zds-filter", e.detail.key)}
    >\${controls}</zds-table>\`
}`,...(X=(K=c.parameters)==null?void 0:K.docs)==null?void 0:X.source},description:{story:"Filterable headers show their filter glyph on hover and keyboard focus; the glyph is always in the accessibility tree.",...(te=(ee=c.parameters)==null?void 0:ee.docs)==null?void 0:te.description}}};var oe,ae,se,re,ne;d.parameters={...d.parameters,docs:{...(oe=d.parameters)==null?void 0:oe.docs,source:{originalSource:`{
  render: () => {
    const rows: TableRow[] = PEOPLE_ROWS.map((r, i) => ({
      ...r,
      selected: i === 1,
      disabled: i === 3
    }));
    return html\`\${note("Row 2 selected, row 4 disabled. Rows are clickable (a zds-row-click listener is attached): hover for the hover fill.")}
      <zds-table
        .columns=\${PEOPLE_COLUMNS}
        .rows=\${rows}
        .hasControl=\${false}
        page-details="Showing 1-5 of 21"
        caption="Team members"
        @zds-row-click=\${(e: CustomEvent<{
      row: TableRow;
    }>) => console.log("zds-row-click", e.detail.row.key)}
      ></zds-table>\`;
  }
}`,...(se=(ae=d.parameters)==null?void 0:ae.docs)==null?void 0:se.source},description:{story:"Selected and disabled rows. Hover a row for the hover fill; disabled rows take no fill, dim their content and don't fire zds-row-click.",...(ne=(re=d.parameters)==null?void 0:re.docs)==null?void 0:ne.description}}};var le,ie,ce,de,pe;p.parameters={...p.parameters,docs:{...(le=p.parameters)==null?void 0:le.docs,source:{originalSource:'{\n  render: () => html`<zds-table .columns=${PEOPLE_COLUMNS.slice(0, 3)} .rows=${PEOPLE_ROWS} .hasFooter=${false} .showSearch=${false} caption="Team members">\n    ${controls}\n    <span slot="cell-p3-team" style="color:var(--foreground-link)">Service (slotted)</span>\n  </zds-table>`\n}',...(ce=(ie=p.parameters)==null?void 0:ie.docs)==null?void 0:ce.source},description:{story:"Object cell values render the spec's _Avatar and text cell: photo or initials, title, optional subtitle. One cell replaced through its named slot.",...(pe=(de=p.parameters)==null?void 0:de.docs)==null?void 0:pe.description}}};var me,he,ue,be,ge;m.parameters={...m.parameters,docs:{...(me=m.parameters)==null?void 0:me.docs,source:{originalSource:'{\n  render: () => html`<div style="max-width:640px">\n    <zds-table .columns=${DEVICE_COLUMNS} .rows=${DEVICE_ROWS} frozen-columns="2" page-details="Showing 1-5 of 148" page-count="30" caption="Devices" @zds-page-change=${onPage(5, 148)}>\n      ${controls}\n    </zds-table>\n  </div>`\n}',...(ue=(he=m.parameters)==null?void 0:he.docs)==null?void 0:ue.source},description:{story:"Two frozen columns in a narrow container. Scroll sideways: the frozen columns stay and cast a horizontal shadow.",...(ge=(be=m.parameters)==null?void 0:be.docs)==null?void 0:ge.description}}};var $e,ye,we,Se,ze;h.parameters={...h.parameters,docs:{...($e=h.parameters)==null?void 0:$e.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:16px">
    \${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => html\`<div class=\${cls} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary)">
        \${note(cls || "base (light)")}
        <zds-table
          .columns=\${PEOPLE_COLUMNS.slice(0, 4)}
          .rows=\${PEOPLE_ROWS.slice(0, 3).map((r, i) => ({
    ...r,
    selected: i === 1,
    disabled: i === 2
  }))}
          .sort=\${{
    key: "name",
    direction: "ascending"
  }}
          page-details="Showing 4-6 of 21"
          page="2"
          page-count="7"
          caption="Team members"
          @zds-page-change=\${onPage(3, 21)}
        >\${controls}</zds-table>
      </div>\`)}
  </div>\`
}`,...(we=(ye=h.parameters)==null?void 0:ye.docs)==null?void 0:we.source},description:{story:"The same table under each theme scope; every cell, bar and glyph follows.",...(ze=(Se=h.parameters)==null?void 0:Se.docs)==null?void 0:ze.description}}};var fe,ve,ke,Oe,Ce;u.parameters={...u.parameters,docs:{...(fe=u.parameters)==null?void 0:fe.docs,source:{originalSource:`{
  render: a => html\`<zds-table
    client-side
    selectable
    resizable
    column-configure
    frozen-columns="1"
    caption="Team members"
    search-placeholder="Search people"
    shape=\${a.shape}
    .pageSize=\${5}
    .pageSizeOptions=\${[5, 10, 20]}
    .columns=\${PEOPLE_COLUMNS}
    .rows=\${MANY_ROWS.map((r, i) => i === 1 ? {
    ...r,
    actions: ACTIONS.map(x => x.key === "delete" ? {
      ...x,
      disabled: true
    } : x)
  } : r)}
    .rowActions=\${ACTIONS}
    .disabledRows=\${["m4"]}
    .onRowAction=\${(key: string, row: TableRow) => console.log(\`\${key}: \${row.key}\`)}
    >\${shaped(a.shape)}</zds-table
  >\`
}`,...(ke=(ve=u.parameters)==null?void 0:ve.docs)==null?void 0:ke.source},description:{story:`Everything the spec adds, client-side over 21 rows: selection with its
count, row actions (Delete disabled on one row), filter menus on Role and
Team, rows per page, column settings, resizable columns, a disabled row and
the first column frozen. Narrow a column and hover cut-off text for its
tooltip.`,...(Ce=(Oe=u.parameters)==null?void 0:Oe.docs)==null?void 0:Ce.description}}};var Re,Ee,Te,Ae,Le;b.parameters={...b.parameters,docs:{...(Re=b.parameters)==null?void 0:Re.docs,source:{originalSource:`{
  render: a => html\`<zds-table
    client-side
    selectable
    frozen-columns="1"
    max-height="320"
    caption="Team members"
    shape=\${a.shape}
    .pageSize=\${20}
    .columns=\${PEOPLE_COLUMNS}
    .rows=\${MANY_ROWS}
  ></zds-table>\`
}`,...(Te=(Ee=b.parameters)==null?void 0:Ee.docs)==null?void 0:Te.source},description:{story:"`max-height` caps the content; rows scroll under a header that sticks to the top.",...(Le=(Ae=b.parameters)==null?void 0:Ae.docs)==null?void 0:Le.description}}};var xe,Pe,_e,Me,Ne;g.parameters={...g.parameters,docs:{...(xe=g.parameters)==null?void 0:xe.docs,source:{originalSource:'{\n  render: a => html`<zds-table client-side selectable caption="Team members" search-value="zzz" shape=${a.shape} .columns=${PEOPLE_COLUMNS} .rows=${MANY_ROWS} .rowActions=${ACTIONS}></zds-table>`\n}',...(_e=(Pe=g.parameters)==null?void 0:Pe.docs)==null?void 0:_e.source},description:{story:"With nothing to show, one row spanning every column reads the empty label.",...(Ne=(Me=g.parameters)==null?void 0:Me.docs)==null?void 0:Ne.description}}};const kt=["Playground","Shape","WithoutControlsOrFooter","Sorting","Filterable","RowStates","AvatarCells","FrozenColumns","ThemingCascade","AllFeatures","StickyHeader","Empty"];export{u as AllFeatures,p as AvatarCells,g as Empty,c as Filterable,m as FrozenColumns,f as Playground,d as RowStates,n as Shape,i as Sorting,b as StickyHeader,h as ThemingCascade,l as WithoutControlsOrFooter,kt as __namedExportsOrder,vt as default};
