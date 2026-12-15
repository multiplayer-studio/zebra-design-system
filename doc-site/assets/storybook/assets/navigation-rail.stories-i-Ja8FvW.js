import{b as s,A as d}from"./lit-element-D_R2mqmO.js";import"./sub-menu-header-Ds1N9IZL.js";import"./collapsible-menu-item-CvjjOGfe.js";import"./navigation-rail-item-DwJ9zqH6.js";import"./sub-menu-item-CFr2HQHl.js";import"./caret-indicator-BgwIDTtf.js";import"./divider-1SkGxRxf.js";import"./button-yPeZfqHV.js";import"./icon-button-DyM33cAH.js";import"./property-Dm4jgkQH.js";import"./state-Dil1y_mb.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./avatar-8oBMecke.js";import"./notification-indicator-CqpNgrCm.js";import"./tooltip-DXybOHas.js";import"./query-BApjzB0v.js";import"./button.styles-B-KEXxd9.js";const p=e=>s`<div style="font:500 12px/1.4 system-ui;opacity:.7">${e}</div>`,i=e=>s`<div style="display:flex;gap:24px;align-items:flex-start;flex-wrap:wrap">${e}</div>`,r=(e,a=640)=>s`<div style="height:${a}px;display:flex;border:1px dashed var(--border-subtle);background:var(--surface-page);width:fit-content">${e}</div>`,n=(e,a)=>s`<div style="display:grid;gap:8px">${p(e)}${a}</div>`,M=s`
  <zds-navigation-rail-item label="Home" icon="home" href="#home" selected></zds-navigation-rail-item>
  <zds-navigation-rail-item label="Inbox" icon="inbox" href="#inbox" badge badge-label="New messages"></zds-navigation-rail-item>
  <zds-navigation-rail-item label="Reports" icon="dashboard" href="#reports"></zds-navigation-rail-item>
  <zds-divider></zds-divider>
  <zds-navigation-rail-item label="Calendar" icon="calendar" href="#calendar"></zds-navigation-rail-item>
  <zds-navigation-rail-item label="Map" icon="map" href="#map"></zds-navigation-rail-item>
  <zds-navigation-rail-item label="Stores" icon="store" href="#stores" disabled></zds-navigation-rail-item>`,aa=s`
  <zds-divider slot="footer"></zds-divider>
  <zds-navigation-rail-item slot="footer" label="Help" icon="help" href="#help"></zds-navigation-rail-item>
  <zds-navigation-rail-item slot="footer" label="Settings" icon="settings" href="#settings"></zds-navigation-rail-item>`,A=(e="avatar")=>s`<zds-navigation-header slot="header" type=${e} heading="Zebra Workcloud" avatar-initials="MY"></zds-navigation-header>`,da=(e=!0,a="rounded")=>s`
  <zds-sub-menu-header slot="sub-menu-header" type="sub-page" heading="Operations">
    <zds-icon-button slot="actions" flavour="subtle" size="small" shape=${a} icon="search" label="Search operations"></zds-icon-button>
  </zds-sub-menu-header>
  <zds-collapsible-menu-item slot="sub-menu" label="Orders" icon="list" badge="4" ?open=${e}>
    <zds-sub-menu-item label="Open orders" href="#open" selected></zds-sub-menu-item>
    <zds-sub-menu-item label="Back orders" href="#back" badge="12"></zds-sub-menu-item>
    <zds-sub-menu-item label="Returns" href="#returns"></zds-sub-menu-item>
    <zds-sub-menu-item label="Archived orders from previous seasons" href="#archived" disabled></zds-sub-menu-item>
  </zds-collapsible-menu-item>
  <zds-sub-menu-item slot="sub-menu" label="Analytics" icon="analytics" href="#analytics"></zds-sub-menu-item>
  <zds-sub-menu-item slot="sub-menu" label="Schedule" icon="schedule" href="#schedule" badge="2"></zds-sub-menu-item>
  <zds-sub-menu-item slot="sub-menu" label="Teams" icon="group" sub-menu href="#teams"></zds-sub-menu-item>
  <zds-sub-menu-item slot="sub-menu" label="Files" icon="folder" href="#files"></zds-sub-menu-item>`,o=({expanded:e=!1,showLabels:a=!1,showToggleItem:t=!0,showDivider:l=!0,shape:O="rounded",inverse:sa=!1,locked:ra=!1,panel:I=!0,open:ta=!0,railMaxWidth:na,subMenuMaxWidth:oa,longRow:ia=!1}={})=>s`
  <zds-navigation-rail ?expanded=${e} ?show-labels=${a} .showToggleItem=${t} .showDivider=${l} shape=${O} ?inverse=${sa} ?locked=${ra} action-label="Create"
    rail-max-width=${na||d} sub-menu-max-width=${oa||d}>
    ${A()} ${M} ${aa} ${I?da(ta,O):d}
    ${I&&ia?s`<zds-sub-menu-item slot="sub-menu" label="Quarterly inventory reconciliation reports" icon="folder" href="#quarterly"></zds-sub-menu-item>`:d}
  </zds-navigation-rail>`,Aa={title:"Components/Navigation Rail/Navigation Rail",component:"zds-navigation-rail",tags:["autodocs"],args:{expanded:!1,showLabels:!1,showToggleItem:!0,showDivider:!0,shape:"rounded",inverse:!1,locked:!1,panel:!0},argTypes:{expanded:{control:"boolean"},shape:{control:"inline-radio",options:["rounded","sharp"]},inverse:{control:"boolean"},locked:{control:"boolean"},railMaxWidth:{control:"text",name:"rail-max-width",description:"Caps the wide rail. A CSS length, or a number in px."},subMenuMaxWidth:{control:"text",name:"sub-menu-max-width",description:"Caps the hugged sub menu. A CSS length, or a number in px."},showLabels:{control:"boolean"},showToggleItem:{control:"boolean"},showDivider:{control:"boolean"},panel:{control:"boolean",name:"sub menu (fills the sub-menu slots)"}}},C={render:e=>r(o(e))},m={render:()=>i([!1,!0].map(e=>n(`expanded=${e}`,r(o({expanded:e})))))},c={render:()=>i([["no caps",{}],["sub-menu-max-width=220",{subMenuMaxWidth:"220"}],["expanded, rail-max-width=160, sub-menu-max-width=220",{expanded:!0,railMaxWidth:"160",subMenuMaxWidth:"220"}]].map(([e,a])=>n(e,r(o({...a,longRow:!0})))))},u={render:()=>s`<div style="display:grid;gap:16px">
      ${[!1,!0].map(e=>i(["rounded","sharp"].map(a=>n(`shape=${a}, expanded=${e}`,r(o({shape:a,expanded:e}))))))}
    </div>`},g={render:()=>s`<div style="display:grid;gap:12px;grid-template-columns:repeat(3,max-content)">
    ${[["light page","mode-light",!1,!1],["dark page","mode-dark",!1,!1],["AAA dark page","mode-aaa-dark",!1,!1],["light page, inverse","mode-light",!0,!1],["dark page, inverse","mode-dark",!0,!1],["AAA light page, inverse","mode-aaa-light",!0,!1],["light page, locked","mode-light",!1,!0],["light page, locked + inverse","mode-light",!0,!0],["ext-companion dark page, inverse","ext-companion mode-dark",!0,!1]].map(([e,a,t,l])=>s`<div class=${a} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:8px">
        ${p(e)} ${r(o({inverse:t,locked:l}),600)}
      </div>`)}
  </div>`},h={render:()=>i([["showLabels=false",!1,!1],["showLabels=true",!0,!1],["showLabels=true + expanded",!0,!0]].map(([e,a,t])=>n(e,r(o({showLabels:a,expanded:t,panel:!1})))))},b={render:()=>i([...[!1,!0].map(e=>n(`with action, expanded=${e}`,r(s`<zds-navigation-rail ?expanded=${e} action-label="Create">${A()} ${M}</zds-navigation-rail>`,420))),n("no action",r(s`<zds-navigation-rail>${A()} ${M}</zds-navigation-rail>`,420))])},f={render:()=>i([["default (200px)",null,260],["rail-width=255","255",300],['rail-width="fill" in a 320px column',"fill",320]].map(([e,a,t])=>n(e,s`<div style="inline-size:${t}px;block-size:420px;display:flex;border:1px dashed var(--border-subtle);background:var(--surface-page)">
        <zds-navigation-rail expanded rail-width=${a??d}>${A()} ${M}</zds-navigation-rail>
      </div>`)))},v={render:()=>i(["settings","home","swap"].map(e=>r(s`<zds-navigation-rail expanded .showToggleItem=${!1}>
        <zds-navigation-header slot="header" heading="ACME" action-icon=${e} action-label=${e==="home"?"Home":e==="settings"?"Settings":"Switch tenant"}></zds-navigation-header>
      </zds-navigation-rail>`,200)))},z={render:()=>i([["toggle + footer",!0,!0],["footer, no toggle",!1,!0],["toggle only",!0,!1]].map(([e,a,t])=>n(e,r(s`<zds-navigation-rail .showToggleItem=${a}>${A()} ${M} ${t?aa:d}</zds-navigation-rail>`,480))))},x={render:()=>i([n("panel, group open",r(o())),n("panel, group closed",r(o({open:!1}))),n("no panel",r(o({panel:!1})))])},y={render:()=>s`<div style="display:grid;gap:12px;grid-template-columns:repeat(2,200px);background:var(--surface-section);padding:12px;width:fit-content">
    ${["avatar","logo"].flatMap(e=>[!0,!1].map(a=>s`<div style="display:grid;gap:4px;justify-items:start">
          ${p(`type=${e}, expanded=${a}`)}
          <div style="width:${a?"176px":"auto"}">
            <zds-navigation-header type=${e} .expanded=${a} heading="Zebra Workcloud" avatar-initials="MY"></zds-navigation-header>
          </div>
        </div>`))}
  </div>`},$={render:()=>s`<div style="display:grid;gap:12px;width:240px;background:var(--surface-section)">
    <zds-sub-menu-header type="default" icon="store" heading="Store 1042"></zds-sub-menu-header>
    <zds-sub-menu-header type="sub-page" heading="Operations">
      <zds-button slot="actions" size="small" shape="rounded" flavour="text">Edit</zds-button>
    </zds-sub-menu-header>
    <zds-sub-menu-header type="sub-page" heading="Operations" shape="sharp">
      <zds-button slot="actions" size="small" shape="sharp" flavour="text">Edit</zds-button>
    </zds-sub-menu-header>
    <zds-sub-menu-header type="sub-page" heading="Operations" .showLeadingIcon=${!1}></zds-sub-menu-header>
  </div>`},w={render:()=>s`<div data-carets style="display:grid;gap:12px;color:var(--foreground-primary)">
      <zds-button size="small" flavour="primary" style="justify-self:start" @click=${a=>{a.target.closest("[data-carets]").querySelectorAll("zds-caret-indicator[data-live]").forEach(O=>O.toggleAttribute("open"));const l=a.currentTarget;l.textContent=l.textContent==="Open"?"Close":"Open"}}>Open</zds-button>
      ${["vertical","horizontal"].map(a=>s`<div style="display:flex;gap:16px;align-items:center">
          ${p(a)}
          ${["small","medium","large"].map(t=>s`<zds-caret-indicator data-live direction=${a} size=${t}></zds-caret-indicator>`)}
          ${p("open=true:")}
          ${["small","medium","large"].map(t=>s`<zds-caret-indicator direction=${a} size=${t} open></zds-caret-indicator>`)}
        </div>`)}
    </div>`},k={render:()=>s`<div style="display:grid;gap:12px;width:224px;padding:8px;background:var(--surface-section)">
    <zds-collapsible-menu-item label="Orders (sharp)" icon="list" open shape="sharp">
      <zds-sub-menu-item label="Open orders" href="#a" selected></zds-sub-menu-item>
      <zds-sub-menu-item label="Returns" href="#b"></zds-sub-menu-item>
    </zds-collapsible-menu-item>
    <zds-collapsible-menu-item label="Orders" icon="list">
      <zds-sub-menu-item label="Open orders" href="#a"></zds-sub-menu-item>
      <zds-sub-menu-item label="Returns" href="#b"></zds-sub-menu-item>
    </zds-collapsible-menu-item>
    <zds-collapsible-menu-item label="Orders" icon="list" open badge="4">
      <zds-sub-menu-item label="Open orders" href="#a" selected></zds-sub-menu-item>
      <zds-sub-menu-item label="Back orders" href="#c" badge="12"></zds-sub-menu-item>
      <zds-sub-menu-item label="Returns" href="#b"></zds-sub-menu-item>
    </zds-collapsible-menu-item>
  </div>`},S={render:()=>s`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(820px,1fr))">
    ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(e=>s`<div class=${e||d} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:8px">
        ${p(e||"base / light")}
        <div style="display:flex;gap:16px">${r(o(),600)} ${r(o({expanded:!0}),600)}</div>
      </div>`)}
  </div>`};var T,H,L;C.parameters={...C.parameters,docs:{...(T=C.parameters)==null?void 0:T.docs,source:{originalSource:`{
  render: a => frame(composed(a))
}`,...(L=(H=C.parameters)==null?void 0:H.docs)==null?void 0:L.source}}};var W,E,R,F,B;m.parameters={...m.parameters,docs:{...(W=m.parameters)==null?void 0:W.docs,source:{originalSource:`{
  render: () => row([false, true].map(e => col(\`expanded=\${e}\`, frame(composed({
    expanded: e
  })))))
}`,...(R=(E=m.parameters)==null?void 0:E.docs)==null?void 0:R.source},description:{story:"expanded: the narrow icon rail vs the wide labelled one. The toggle item switches between them.",...(B=(F=m.parameters)==null?void 0:F.docs)==null?void 0:B.description}}};var N,j,P,q,D;c.parameters={...c.parameters,docs:{...(N=c.parameters)==null?void 0:N.docs,source:{originalSource:`{
  render: () => row(([["no caps", {}], ["sub-menu-max-width=220", {
    subMenuMaxWidth: "220"
  }], ["expanded, rail-max-width=160, sub-menu-max-width=220", {
    expanded: true,
    railMaxWidth: "160",
    subMenuMaxWidth: "220"
  }]] as const).map(([cap, o]) => col(cap, frame(composed({
    ...o,
    longRow: true
  })))))
}`,...(P=(j=c.parameters)==null?void 0:j.docs)==null?void 0:P.source},description:{story:`rail-max-width / sub-menu-max-width (code-only): caps on the wide rail and
the hugged sub menu. Capped rows truncate; hover one for 3s for its full
label.`,...(D=(q=c.parameters)==null?void 0:q.docs)==null?void 0:D.description}}};var Y,Z,_,Q,G;u.parameters={...u.parameters,docs:{...(Y=u.parameters)==null?void 0:Y.docs,source:{originalSource:'{\n  render: () => html`<div style="display:grid;gap:16px">\n      ${[false, true].map(e => row((["rounded", "sharp"] as const).map(shape => col(`shape=${shape}, expanded=${e}`, frame(composed({\n    shape,\n    expanded: e\n  }))))))}\n    </div>`\n}',...(_=(Z=u.parameters)==null?void 0:Z.docs)==null?void 0:_.source},description:{story:`shape (code-only, no Figma counterpart): every nested component follows the
rail — items, the open group, the header action, the header's settings
button and the sub menu header's back button. rounded = radius/sm, sharp =
radius/none. The rail itself is unaffected.`,...(G=(Q=u.parameters)==null?void 0:Q.docs)==null?void 0:G.description}}};var J,K,U,V,X;g.parameters={...g.parameters,docs:{...(J=g.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(3,max-content)">
    \${([["light page", "mode-light", false, false], ["dark page", "mode-dark", false, false], ["AAA dark page", "mode-aaa-dark", false, false], ["light page, inverse", "mode-light", true, false], ["dark page, inverse", "mode-dark", true, false], ["AAA light page, inverse", "mode-aaa-light", true, false], ["light page, locked", "mode-light", false, true], ["light page, locked + inverse", "mode-light", true, true], ["ext-companion dark page, inverse", "ext-companion mode-dark", true, false]] as const).map(([t, cls, inv, lock]) => html\`<div class=\${cls} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:8px">
        \${cap(t)} \${frame(composed({
    inverse: inv,
    locked: lock
  }), 600)}
      </div>\`)}
  </div>\`
}`,...(U=(K=g.parameters)==null?void 0:K.docs)==null?void 0:U.source},description:{story:"Modes (code-only): the rail follows the page's mode. `inverse` shows the\nopposite shade, and `locked` keeps it dark (light with `inverse`) whatever\nthe page does. Each pane is a page scope; AAA and `.ext-*` carry through.",...(X=(V=g.parameters)==null?void 0:V.docs)==null?void 0:X.description}}};var ee,ae,se,re,te;h.parameters={...h.parameters,docs:{...(ee=h.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: () => row(([["showLabels=false", false, false], ["showLabels=true", true, false], ["showLabels=true + expanded", true, true]] as const).map(([t, l, e]) => col(t, frame(composed({
    showLabels: l,
    expanded: e,
    panel: false
  })))))
}`,...(se=(ae=h.parameters)==null?void 0:ae.docs)==null?void 0:se.source},description:{story:"label (show-labels): captions under the glyphs in the narrow rail. With expanded it simply works (Figma never built it).",...(te=(re=h.parameters)==null?void 0:re.docs)==null?void 0:te.description}}};var ne,oe,ie,de,le;b.parameters={...b.parameters,docs:{...(ne=b.parameters)==null?void 0:ne.docs,source:{originalSource:'{\n  render: () => row([...[false, true].map(e => col(`with action, expanded=${e}`, frame(html`<zds-navigation-rail ?expanded=${e} action-label="Create">${header()} ${menu}</zds-navigation-rail>`, 420))), col("no action", frame(html`<zds-navigation-rail>${header()} ${menu}</zds-navigation-rail>`, 420))])\n}',...(ie=(oe=b.parameters)==null?void 0:oe.docs)==null?void 0:ie.source},description:{story:"showHeaderAction: the action shows when `action-label` is set.",...(le=(de=b.parameters)==null?void 0:de.docs)==null?void 0:le.description}}};var pe,me,ce,ue,ge;f.parameters={...f.parameters,docs:{...(pe=f.parameters)==null?void 0:pe.docs,source:{originalSource:'{\n  render: () => row(([["default (200px)", null, 260], ["rail-width=255", "255", 300], [\'rail-width="fill" in a 320px column\', "fill", 320]] as const).map(([cap, w, c]) => col(cap, html`<div style="inline-size:${c}px;block-size:420px;display:flex;border:1px dashed var(--border-subtle);background:var(--surface-page)">\n        <zds-navigation-rail expanded rail-width=${w ?? nothing}>${header()} ${menu}</zds-navigation-rail>\n      </div>`)))\n}',...(ce=(me=f.parameters)==null?void 0:me.docs)==null?void 0:ce.source},description:{story:`rail-width: Figma's 200px by default, a project width, or "fill" to take the container's width.`,...(ge=(ue=f.parameters)==null?void 0:ue.docs)==null?void 0:ge.description}}};var he,be,fe,ve,ze;v.parameters={...v.parameters,docs:{...(he=v.parameters)==null?void 0:he.docs,source:{originalSource:'{\n  render: () => row((["settings", "home", "swap"] as const).map(icon => frame(html`<zds-navigation-rail expanded .showToggleItem=${false}>\n        <zds-navigation-header slot="header" heading="ACME" action-icon=${icon} action-label=${icon === "home" ? "Home" : icon === "settings" ? "Settings" : "Switch tenant"}></zds-navigation-header>\n      </zds-navigation-rail>`, 200)))\n}',...(fe=(be=v.parameters)==null?void 0:be.docs)==null?void 0:fe.source},description:{story:"The header's Icon Button takes any glyph and label (Settings by default); it fires zds-action.",...(ze=(ve=v.parameters)==null?void 0:ve.docs)==null?void 0:ze.description}}};var xe,ye,$e,we,ke;z.parameters={...z.parameters,docs:{...(xe=z.parameters)==null?void 0:xe.docs,source:{originalSource:'{\n  render: () => row(([["toggle + footer", true, true], ["footer, no toggle", false, true], ["toggle only", true, false]] as const).map(([t, tog, f]) => col(t, frame(html`<zds-navigation-rail .showToggleItem=${tog}>${header()} ${menu} ${f ? footer : nothing}</zds-navigation-rail>`, 480))))\n}',...($e=(ye=z.parameters)==null?void 0:ye.docs)==null?void 0:$e.source},description:{story:"showToggleItem, and the footer slot (moreFooterItems).",...(ke=(we=z.parameters)==null?void 0:we.docs)==null?void 0:ke.description}}};var Se,Me,Ae,Oe,Ce;x.parameters={...x.parameters,docs:{...(Se=x.parameters)==null?void 0:Se.docs,source:{originalSource:`{
  render: () => row([col("panel, group open", frame(composed())), col("panel, group closed", frame(composed({
    open: false
  }))), col("no panel", frame(composed({
    panel: false
  })))])
}`,...(Ae=(Me=x.parameters)==null?void 0:Me.docs)==null?void 0:Ae.source},description:{story:"showSubMenu: the panel shows when its slots are filled.",...(Ce=(Oe=x.parameters)==null?void 0:Oe.docs)==null?void 0:Ce.description}}};var Ie,Te,He,Le,We;y.parameters={...y.parameters,docs:{...(Ie=y.parameters)==null?void 0:Ie.docs,source:{originalSource:'{\n  render: () => html`<div style="display:grid;gap:12px;grid-template-columns:repeat(2,200px);background:var(--surface-section);padding:12px;width:fit-content">\n    ${(["avatar", "logo"] as const).flatMap(type => [true, false].map(e => html`<div style="display:grid;gap:4px;justify-items:start">\n          ${cap(`type=${type}, expanded=${e}`)}\n          <div style="width:${e ? "176px" : "auto"}">\n            <zds-navigation-header type=${type} .expanded=${e} heading="Zebra Workcloud" avatar-initials="MY"></zds-navigation-header>\n          </div>\n        </div>`))}\n  </div>`\n}',...(He=(Te=y.parameters)==null?void 0:Te.docs)==null?void 0:He.source},description:{story:"Subcomponent: Navigation Header — type × expanded.",...(We=(Le=y.parameters)==null?void 0:Le.docs)==null?void 0:We.description}}};var Ee,Re,Fe,Be,Ne;$.parameters={...$.parameters,docs:{...(Ee=$.parameters)==null?void 0:Ee.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:12px;width:240px;background:var(--surface-section)">
    <zds-sub-menu-header type="default" icon="store" heading="Store 1042"></zds-sub-menu-header>
    <zds-sub-menu-header type="sub-page" heading="Operations">
      <zds-button slot="actions" size="small" shape="rounded" flavour="text">Edit</zds-button>
    </zds-sub-menu-header>
    <zds-sub-menu-header type="sub-page" heading="Operations" shape="sharp">
      <zds-button slot="actions" size="small" shape="sharp" flavour="text">Edit</zds-button>
    </zds-sub-menu-header>
    <zds-sub-menu-header type="sub-page" heading="Operations" .showLeadingIcon=\${false}></zds-sub-menu-header>
  </div>\`
}`,...(Fe=(Re=$.parameters)==null?void 0:Re.docs)==null?void 0:Fe.source},description:{story:"Subcomponent: Sub Menu Header — type, leading icon, trailing actions.",...(Ne=(Be=$.parameters)==null?void 0:Be.docs)==null?void 0:Ne.description}}};var je,Pe,qe,De,Ye;w.parameters={...w.parameters,docs:{...(je=w.parameters)==null?void 0:je.docs,source:{originalSource:'{\n  render: () => {\n    const toggle = (e: Event) => {\n      const root = (e.target as HTMLElement).closest("[data-carets]")!;\n      root.querySelectorAll("zds-caret-indicator[data-live]").forEach(c => c.toggleAttribute("open"));\n      const b = e.currentTarget as HTMLElement;\n      b.textContent = b.textContent === "Open" ? "Close" : "Open";\n    };\n    return html`<div data-carets style="display:grid;gap:12px;color:var(--foreground-primary)">\n      <zds-button size="small" flavour="primary" style="justify-self:start" @click=${toggle}>Open</zds-button>\n      ${(["vertical", "horizontal"] as const).map(d => html`<div style="display:flex;gap:16px;align-items:center">\n          ${cap(d)}\n          ${(["small", "medium", "large"] as const).map(s => html`<zds-caret-indicator data-live direction=${d} size=${s}></zds-caret-indicator>`)}\n          ${cap("open=true:")}\n          ${(["small", "medium", "large"] as const).map(s => html`<zds-caret-indicator direction=${d} size=${s} open></zds-caret-indicator>`)}\n        </div>`)}\n    </div>`;\n  }\n}',...(qe=(Pe=w.parameters)==null?void 0:Pe.docs)==null?void 0:qe.source},description:{story:"Subcomponent: Caret Indicator — one glyph, turned (owner decision), never swapped.",...(Ye=(De=w.parameters)==null?void 0:De.docs)==null?void 0:Ye.description}}};var Ze,_e,Qe,Ge,Je;k.parameters={...k.parameters,docs:{...(Ze=k.parameters)==null?void 0:Ze.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:12px;width:224px;padding:8px;background:var(--surface-section)">
    <zds-collapsible-menu-item label="Orders (sharp)" icon="list" open shape="sharp">
      <zds-sub-menu-item label="Open orders" href="#a" selected></zds-sub-menu-item>
      <zds-sub-menu-item label="Returns" href="#b"></zds-sub-menu-item>
    </zds-collapsible-menu-item>
    <zds-collapsible-menu-item label="Orders" icon="list">
      <zds-sub-menu-item label="Open orders" href="#a"></zds-sub-menu-item>
      <zds-sub-menu-item label="Returns" href="#b"></zds-sub-menu-item>
    </zds-collapsible-menu-item>
    <zds-collapsible-menu-item label="Orders" icon="list" open badge="4">
      <zds-sub-menu-item label="Open orders" href="#a" selected></zds-sub-menu-item>
      <zds-sub-menu-item label="Back orders" href="#c" badge="12"></zds-sub-menu-item>
      <zds-sub-menu-item label="Returns" href="#b"></zds-sub-menu-item>
    </zds-collapsible-menu-item>
  </div>\`
}`,...(Qe=(_e=k.parameters)==null?void 0:_e.docs)==null?void 0:Qe.source},description:{story:"Subcomponent: Collapsible Menu Item — open false / true, then open and sharp.",...(Je=(Ge=k.parameters)==null?void 0:Ge.docs)==null?void 0:Je.description}}};var Ke,Ue,Ve,Xe,ea;S.parameters={...S.parameters,docs:{...(Ke=S.parameters)==null?void 0:Ke.docs,source:{originalSource:'{\n  render: () => html`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(820px,1fr))">\n    ${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => html`<div class=${cls || nothing} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:8px">\n        ${cap(cls || "base / light")}\n        <div style="display:flex;gap:16px">${frame(composed(), 600)} ${frame(composed({\n    expanded: true\n  }), 600)}</div>\n      </div>`)}\n  </div>`\n}',...(Ve=(Ue=S.parameters)==null?void 0:Ue.docs)==null?void 0:Ve.source},description:{story:"Page scopes light, dark, extension and extension-dark; expanded and collapsed, with an open sub menu. The rail stays dark in every one (locked mode) and keeps the extension brand; see Inverse.",...(ea=(Xe=S.parameters)==null?void 0:Xe.docs)==null?void 0:ea.description}}};const Oa=["Playground","Expanded","MaxWidths","Shape","Inverse","Labels","HeaderAction","RailWidth","HeaderIconButton","ToggleAndFooter","SubMenuPanel","NavigationHeaders","SubMenuHeaders","CaretIndicators","CollapsibleMenuItems","ThemingCascade"];export{w as CaretIndicators,k as CollapsibleMenuItems,m as Expanded,b as HeaderAction,v as HeaderIconButton,g as Inverse,h as Labels,c as MaxWidths,y as NavigationHeaders,C as Playground,f as RailWidth,u as Shape,$ as SubMenuHeaders,x as SubMenuPanel,S as ThemingCascade,z as ToggleAndFooter,Oa as __namedExportsOrder,Aa as default};
