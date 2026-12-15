import{b as e}from"./lit-element-D_R2mqmO.js";import"./avatar-8oBMecke.js";import{i as u}from"./icon-names-CnQTetUX.js";import"./property-Dm4jgkQH.js";import"./codepoints-DpncRXOs.js";const ta=["xxxsmall","xxsmall","xsmall","small","medium","large","xlarge","xxlarge","xxxlarge"],ra=["purple","blue","sea","yellow","orange","green","burgundy"],oa=["available","away","busy","dnd","on-shift","offline"],p="https://i.pravatar.cc/200?img=47",ua={title:"Components/Avatar",component:"zds-avatar",tags:["autodocs"],argTypes:{size:{control:"select",options:ta},type:{control:"inline-radio",options:["initials","photo","icon"]},swatchColor:{control:"select",options:ra},icon:{control:"select",options:[null,...u]},statusIcon:{control:"select",options:[null,...u]},status:{control:"select",options:[...oa,"icon"]},showClose:{control:"boolean"},showStatus:{control:"boolean"},showRing:{control:"boolean"}},args:{size:"medium",type:"initials",initials:"AA",swatchColor:"purple",showClose:!1,showStatus:!0,status:"available",statusLabel:"Available",showRing:!0,alt:"Ada Alden"},render:a=>e`
    <zds-avatar
      size=${a.size}
      type=${a.type}
      initials=${a.initials??void 0}
      swatch-color=${a.swatchColor}
      src=${a.type==="photo"?p:void 0}
      alt=${a.alt??void 0}
      icon=${a.icon??void 0}
      ?show-close=${a.showClose}
      status=${a.status}
      status-icon=${a.statusIcon??void 0}
      status-label=${a.statusLabel??void 0}
      ?show-status=${a.showStatus}
      ?show-ring=${a.showRing}
    ></zds-avatar>
  `},s=a=>e`<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">${a}</div>`,m={},t={render:()=>s(ta.map(a=>e`<zds-avatar size=${a} type="initials" initials="AA" show-ring></zds-avatar>`))},r={render:()=>s(e`
    <zds-avatar size="xlarge" type="initials" initials="AA"></zds-avatar>
    <zds-avatar size="xlarge" type="photo" src=${p} alt="Ada Alden"></zds-avatar>
    <zds-avatar size="xlarge" type="icon" icon="person"></zds-avatar>
  `)},o={render:()=>s(ra.map(a=>e`<zds-avatar size="large" type="initials" initials="AA" swatch-color=${a}></zds-avatar>`))},i={render:()=>s(["chart/series/2","feedback/error/background/strong","--chart-series-10","#0b7a75"].map(a=>e`<zds-avatar size="large" type="initials" initials="AA" swatch-color=${a} title=${a} .showStatus=${!1} .showClose=${!1}></zds-avatar>`))},n={render:()=>s(e`
    ${oa.map(a=>e`<zds-avatar size="large" type="initials" initials="AA" status=${a} status-label=${a}></zds-avatar>`)}
    <zds-avatar size="large" type="initials" initials="AA" status="icon" status-icon="star" status-label="Custom"></zds-avatar>
  `)},l={render:()=>e`
    <zds-avatar
      size="large"
      type="photo"
      src=${p}
      alt="Ada Alden"
      show-close
      @close=${a=>a.currentTarget.remove()}
    ></zds-avatar>
  `},d={render:()=>s(e`
    <zds-avatar size="xlarge" type="photo" src=${p} alt="Ada Alden" show-ring></zds-avatar>
    <zds-avatar size="xlarge" type="photo" src=${p} alt="Ada Alden"></zds-avatar>
  `)},c={render:()=>{const a=(ia,na)=>e`
      <div class=${ia} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">${na||"base / light"}</div>
        <zds-avatar size="medium" type="initials" initials="AA" status="available" status-label="Available"></zds-avatar>
      </div>`;return e`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
      ${a("","")}
      ${a("mode-dark","mode-dark")}
      ${a("ext-companion","ext-companion")}
      ${a("ext-companion mode-dark","ext-companion mode-dark")}
    </div>`}};var g,v,h;m.parameters={...m.parameters,docs:{...(g=m.parameters)==null?void 0:g.docs,source:{originalSource:"{}",...(h=(v=m.parameters)==null?void 0:v.docs)==null?void 0:h.source}}};var z,y,x,A,$;t.parameters={...t.parameters,docs:{...(z=t.parameters)==null?void 0:z.docs,source:{originalSource:'{\n  render: () => row(SIZES.map(s => html`<zds-avatar size=${s} type="initials" initials="AA" show-ring></zds-avatar>`))\n}',...(x=(y=t.parameters)==null?void 0:y.docs)==null?void 0:x.source},description:{story:"Nine sizes, xxxsmall to xxxlarge. Only medium is bound to a real token.",...($=(A=t.parameters)==null?void 0:A.docs)==null?void 0:$.description}}};var b,w,S,f,C;r.parameters={...r.parameters,docs:{...(b=r.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: () => row(html\`
    <zds-avatar size="xlarge" type="initials" initials="AA"></zds-avatar>
    <zds-avatar size="xlarge" type="photo" src=\${PHOTO} alt="Ada Alden"></zds-avatar>
    <zds-avatar size="xlarge" type="icon" icon="person"></zds-avatar>
  \`)
}`,...(S=(w=r.parameters)==null?void 0:w.docs)==null?void 0:S.source},description:{story:"Initials, a photo, or an icon — swap-only in Figma, exposed here as `type`.",...(C=(f=r.parameters)==null?void 0:f.docs)==null?void 0:C.description}}};var T,k,O,H,P;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:'{\n  render: () => row(SWATCH_COLORS.map(c => html`<zds-avatar size="large" type="initials" initials="AA" swatch-color=${c}></zds-avatar>`))\n}',...(O=(k=o.parameters)==null?void 0:k.docs)==null?void 0:O.source},description:{story:"Background behind initials or a content icon. Not used behind a photo.",...(P=(H=o.parameters)==null?void 0:H.docs)==null?void 0:P.description}}};var E,R,I,L,N;i.parameters={...i.parameters,docs:{...(E=i.parameters)==null?void 0:E.docs,source:{originalSource:'{\n  render: () => row(["chart/series/2", "feedback/error/background/strong", "--chart-series-10", "#0b7a75"].map(c => html`<zds-avatar size="large" type="initials" initials="AA" swatch-color=${c} title=${c} .showStatus=${false} .showClose=${false}></zds-avatar>`))\n}',...(I=(R=i.parameters)==null?void 0:R.docs)==null?void 0:I.source},description:{story:"Any other colour: a token name, a custom property, or a CSS colour value.",...(N=(L=i.parameters)==null?void 0:L.docs)==null?void 0:N.description}}};var _,F,U,W,Z;n.parameters={...n.parameters,docs:{...(_=n.parameters)==null?void 0:_.docs,source:{originalSource:'{\n  render: () => row(html`\n    ${STATUSES.map(s => html`<zds-avatar size="large" type="initials" initials="AA" status=${s} status-label=${s}></zds-avatar>`)}\n    <zds-avatar size="large" type="initials" initials="AA" status="icon" status-icon="star" status-label="Custom"></zds-avatar>\n  `)\n}',...(U=(F=n.parameters)==null?void 0:F.docs)==null?void 0:U.source},description:{story:`Presence states. In the current Figma file every state but "icon" shares
one glyph and differs only by fill colour (spec issue) — this element
follows that rather than inventing a distinct glyph the design doesn't specify.`,...(Z=(W=n.parameters)==null?void 0:W.docs)==null?void 0:Z.description}}};var B,M,j,q,D;l.parameters={...l.parameters,docs:{...(B=l.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => html\`
    <zds-avatar
      size="large"
      type="photo"
      src=\${PHOTO}
      alt="Ada Alden"
      show-close
      @close=\${(e: Event) => (e.currentTarget as HTMLElement).remove()}
    ></zds-avatar>
  \`
}`,...(j=(M=l.parameters)==null?void 0:M.docs)==null?void 0:j.source},description:{story:"The dismiss badge. Listen for the `close` event and give it an accessible name — Figma has no interactive state for it.",...(D=(q=l.parameters)==null?void 0:q.docs)==null?void 0:D.description}}};var G,J,K,Q,V;d.parameters={...d.parameters,docs:{...(G=d.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => row(html\`
    <zds-avatar size="xlarge" type="photo" src=\${PHOTO} alt="Ada Alden" show-ring></zds-avatar>
    <zds-avatar size="xlarge" type="photo" src=\${PHOTO} alt="Ada Alden"></zds-avatar>
  \`)
}`,...(K=(J=d.parameters)==null?void 0:J.docs)==null?void 0:K.source},description:{story:"Hides the ring on a background where the outline would compete.",...(V=(Q=d.parameters)==null?void 0:Q.docs)==null?void 0:V.description}}};var X,Y,aa,ea,sa;c.parameters={...c.parameters,docs:{...(X=c.parameters)==null?void 0:X.docs,source:{originalSource:`{
  render: () => {
    const panel = (cls: string, label: string) => html\`
      <div class=\${cls} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">\${label || "base / light"}</div>
        <zds-avatar size="medium" type="initials" initials="AA" status="available" status-label="Available"></zds-avatar>
      </div>\`;
    return html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
      \${panel("", "")}
      \${panel("mode-dark", "mode-dark")}
      \${panel("ext-companion", "ext-companion")}
      \${panel("ext-companion mode-dark", "ext-companion mode-dark")}
    </div>\`;
  }
}`,...(aa=(Y=c.parameters)==null?void 0:Y.docs)==null?void 0:aa.source},description:{story:"Theming is a class, at any level, cascading to everything inside.",...(sa=(ea=c.parameters)==null?void 0:ea.docs)==null?void 0:sa.description}}};const ga=["Playground","Sizes","ContentTypes","SwatchColors","CustomSwatch","StatusStates","Closable","NoRing","ThemingCascade"];export{l as Closable,r as ContentTypes,i as CustomSwatch,d as NoRing,m as Playground,t as Sizes,n as StatusStates,o as SwatchColors,c as ThemingCascade,ga as __namedExportsOrder,ua as default};
