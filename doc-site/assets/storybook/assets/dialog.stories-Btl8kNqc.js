import{b as a,A as s}from"./lit-element-D_R2mqmO.js";import"./dialog-Bz1l-zyx.js";import"./button-yPeZfqHV.js";import"./icon-button-DyM33cAH.js";import"./property-Dm4jgkQH.js";import"./query-BApjzB0v.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./scrim-BNg1VOTC.js";import"./chip-C5ZXw1wG.js";import"./button.styles-B-KEXxd9.js";const me=["rounded","sharp"],fe="Deleting this project removes its 14 files and revokes access for the 3 people it is shared with. You can restore it from the bin for 30 days.",ze={title:"Components/Dialog",component:"zds-dialog",tags:["autodocs"],parameters:{docs:{description:{component:"A modal message that interrupts the current task until the user responds or dismisses it. `show-leading-icon` adds a glyph before the title (`leading-icon` picks it); `shape` sets the corners and the shape of every button inside. The footer layout follows from which labels are set (primary; secondary + primary; tertiary | secondary + primary), or the `footer-start` / `footer-end` slots for custom content. Built on the native `<dialog>` with `showModal()`: top layer, inert page, Escape; plus backdrop click and `dismissible`, initial focus, focus return and scroll lock. Fires `zds-open-change` and `zds-action`. `inline` renders the panel in flow, always open, for documentation."}}},argTypes:{leadingIcon:{control:"text"},shape:{control:"inline-radio",options:me},heading:{control:"text"},body:{control:"text"},primaryLabel:{control:"text"},secondaryLabel:{control:"text"},tertiaryLabel:{control:"text"},closeLabel:{control:"text"}},args:{heading:"Delete project?",body:fe,showLeadingIcon:!1,leadingIcon:"block",shape:"rounded",showFooter:!0,showClose:!0,dismissible:!0,keepOpenOnAction:!1,primaryLabel:"Delete",secondaryLabel:"Cancel",tertiaryLabel:"Learn more",closeLabel:"Close"}},ye=e=>a`<span style="font:500 12px/1.4 system-ui;opacity:.7">${e}</span>`,f=e=>a`<div style="display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start">${e}</div>`,n=(e,o)=>a`<div style="display:grid;gap:8px;justify-items:start">${ye(e)}${o}</div>`;function r(e,o={}){const t={...e,...o};return a`<zds-dialog
    heading=${t.heading}
    ?show-leading-icon=${t.showLeadingIcon}
    leading-icon=${t.leadingIcon}
    shape=${t.shape}
    show-footer=${String(t.showFooter)}
    show-close=${String(t.showClose)}
    dismissible=${String(t.dismissible)}
    ?keep-open-on-action=${t.keepOpenOnAction}
    ?inline=${o.inline}
    primary-label=${t.primaryLabel||s}
    secondary-label=${t.secondaryLabel||s}
    tertiary-label=${t.tertiaryLabel||s}
    close-label=${t.closeLabel}
  >${o.trigger??s}${o.content??t.body}${o.footer??s}</zds-dialog>`}const b=(e,o="rounded")=>a`<zds-button slot="trigger" shape=${o}>${e}</zds-button>`,i={render:e=>r(e,{trigger:b("Delete project",e.shape)})},l={render:e=>r(e,{inline:!0})},d={render:e=>f([n("default",r(e,{inline:!0})),n("show-leading-icon",r(e,{showLeadingIcon:!0,inline:!0})),n('leading-icon="warning"',r(e,{showLeadingIcon:!0,leadingIcon:"warning",inline:!0})),n("long title",r(e,{showLeadingIcon:!0,heading:"Delete the Q3 regional sales forecast project and everything shared from it?",inline:!0}))])},c={render:e=>f(me.map(o=>n(o,r(e,{shape:o,inline:!0}))))},p={render:e=>f([!0,!1].map(o=>n(`showFooter=${o}`,r(e,{showFooter:o,inline:!0}))))},g={render:e=>{const o=e.shape==="sharp"?"sharp":"rounded";return f([n("1 action",r(e,{showLeadingIcon:!0,leadingIcon:"verified",heading:"Export complete",inline:!0,primaryLabel:"Done",secondaryLabel:"",tertiaryLabel:"",content:"Your report was exported to Downloads as quarterly-report.pdf."})),n("2 actions",r(e,{tertiaryLabel:"",inline:!0})),n("3 actions",r(e,{inline:!0})),n("custom (footer-start / footer-end)",r(e,{heading:"Share project",inline:!0,content:"Invite people by email. They get view access until you change it.",footer:a`<zds-icon-button slot="footer-start" flavour="subtle" size="medium" shape=${o} icon="link" label="Copy link"></zds-icon-button>
          <zds-button slot="footer-end" size="medium" shape=${o}>Send invite</zds-button>`}))])}},h={render:e=>f([!0,!1].map(o=>n(`showClose=${o}`,r(e,{showClose:o,inline:!0}))))},u={render:e=>r(e,{heading:"Terms of service",primaryLabel:"Accept",secondaryLabel:"Decline",tertiaryLabel:"",trigger:b("Read terms"),content:Array.from({length:14},(o,t)=>a`<p style="margin:0 0 12px">${t+1}. You keep ownership of the content you upload. We store it to provide the service and delete it within 30 days of you removing it, except where the law requires us to keep it longer.</p>`)})},m={args:{dismissible:!1,showClose:!1,showLeadingIcon:!0,leadingIcon:"warning",heading:"Unsaved changes",tertiaryLabel:"",primaryLabel:"Save",secondaryLabel:"Discard"},render:e=>r(e,{trigger:b("Leave editor"),content:"You have unsaved changes in 2 files. Save them before leaving?"})},y={render:e=>a`<div style="display:grid;gap:12px">
    ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(o=>a`
      <div class=${o} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:12px;justify-items:start">
        ${ye(o||"base / light")}
        ${r(e,{inline:!0})}
      </div>`)}
  </div>`};var w,v,L,$,x;i.parameters={...i.parameters,docs:{...(w=i.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: a => dialog(a, {
    trigger: trig("Delete project", a.shape)
  })
}`,...(L=(v=i.parameters)==null?void 0:v.docs)==null?void 0:L.source},description:{story:"Press the button. Escape, the backdrop, the close button or a footer button closes it; focus returns to the trigger.",...(x=($=i.parameters)==null?void 0:$.docs)==null?void 0:x.description}}};var S,k,I,D,C;l.parameters={...l.parameters,docs:{...(S=l.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: a => dialog(a, {
    inline: true
  })
}`,...(I=(k=l.parameters)==null?void 0:k.docs)==null?void 0:I.source},description:{story:"The panel as the spec draws it — always open, in flow, for screenshots.",...(C=(D=l.parameters)==null?void 0:D.docs)==null?void 0:C.description}}};var z,A,F,T,j;d.parameters={...d.parameters,docs:{...(z=d.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: a => row([cell("default", dialog(a, {
    inline: true
  })), cell("show-leading-icon", dialog(a, {
    showLeadingIcon: true,
    inline: true
  })), cell('leading-icon="warning"', dialog(a, {
    showLeadingIcon: true,
    leadingIcon: "warning",
    inline: true
  })), cell("long title", dialog(a, {
    showLeadingIcon: true,
    heading: "Delete the Q3 regional sales forecast project and everything shared from it?",
    inline: true
  }))])
}`,...(F=(A=d.parameters)==null?void 0:A.docs)==null?void 0:F.source},description:{story:"The leading glyph is off by default; `leading-icon` picks it. A long title wraps and the close button stays on its first line.",...(j=(T=d.parameters)==null?void 0:T.docs)==null?void 0:j.description}}};var E,Y,O,P,q;c.parameters={...c.parameters,docs:{...(E=c.parameters)==null?void 0:E.docs,source:{originalSource:`{
  render: a => row(SHAPES.map(s => cell(s, dialog(a, {
    shape: s,
    inline: true
  }))))
}`,...(O=(Y=c.parameters)==null?void 0:Y.docs)==null?void 0:O.source},description:{story:"rounded or sharp — corners, and the shape of the close and footer buttons.",...(q=(P=c.parameters)==null?void 0:P.docs)==null?void 0:q.description}}};var H,_,B,N,Q;p.parameters={...p.parameters,docs:{...(H=p.parameters)==null?void 0:H.docs,source:{originalSource:`{
  render: a => row([true, false].map(v => cell(\`showFooter=\${v}\`, dialog(a, {
    showFooter: v,
    inline: true
  }))))
}`,...(B=(_=p.parameters)==null?void 0:_.docs)==null?void 0:B.source},description:{story:"showFooter off: an informational dialog with nothing to decide.",...(Q=(N=p.parameters)==null?void 0:N.docs)==null?void 0:Q.description}}};var R,U,W,M,G;g.parameters={...g.parameters,docs:{...(R=g.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: a => {
    const shape = a.shape === "sharp" ? "sharp" : "rounded";
    return row([cell("1 action", dialog(a, {
      showLeadingIcon: true,
      leadingIcon: "verified",
      heading: "Export complete",
      inline: true,
      primaryLabel: "Done",
      secondaryLabel: "",
      tertiaryLabel: "",
      content: "Your report was exported to Downloads as quarterly-report.pdf."
    })), cell("2 actions", dialog(a, {
      tertiaryLabel: "",
      inline: true
    })), cell("3 actions", dialog(a, {
      inline: true
    })), cell("custom (footer-start / footer-end)", dialog(a, {
      heading: "Share project",
      inline: true,
      content: "Invite people by email. They get view access until you change it.",
      footer: html\`<zds-icon-button slot="footer-start" flavour="subtle" size="medium" shape=\${shape} icon="link" label="Copy link"></zds-icon-button>
          <zds-button slot="footer-end" size="medium" shape=\${shape}>Send invite</zds-button>\`
    }))]);
  }
}`,...(W=(U=g.parameters)==null?void 0:U.docs)==null?void 0:W.source},description:{story:"The footer presets — 1, 2, 3 buttons — and the custom slots.",...(G=(M=g.parameters)==null?void 0:M.docs)==null?void 0:G.description}}};var J,K,V,X,Z;h.parameters={...h.parameters,docs:{...(J=h.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: a => row([true, false].map(v => cell(\`showClose=\${v}\`, dialog(a, {
    showClose: v,
    inline: true
  }))))
}`,...(V=(K=h.parameters)==null?void 0:K.docs)==null?void 0:V.source},description:{story:"showClose off (spec Dev Deviation) — dismissible stays on, so Escape still closes.",...(Z=(X=h.parameters)==null?void 0:X.docs)==null?void 0:Z.description}}};var ee,oe,re,te,ne;u.parameters={...u.parameters,docs:{...(ee=u.parameters)==null?void 0:ee.docs,source:{originalSource:`{
  render: a => dialog(a, {
    heading: "Terms of service",
    primaryLabel: "Accept",
    secondaryLabel: "Decline",
    tertiaryLabel: "",
    trigger: trig("Read terms"),
    content: Array.from({
      length: 14
    }, (_, i) => html\`<p style="margin:0 0 12px">\${i + 1}. You keep ownership of the content you upload. We store it to provide the service and delete it within 30 days of you removing it, except where the law requires us to keep it longer.</p>\`)
  })
}`,...(re=(oe=u.parameters)==null?void 0:oe.docs)==null?void 0:re.source},description:{story:"Long body content scrolls inside the body; the header and footer stay put.",...(ne=(te=u.parameters)==null?void 0:te.docs)==null?void 0:ne.description}}};var ae,se,ie,le,de;m.parameters={...m.parameters,docs:{...(ae=m.parameters)==null?void 0:ae.docs,source:{originalSource:`{
  args: {
    dismissible: false,
    showClose: false,
    showLeadingIcon: true,
    leadingIcon: "warning",
    heading: "Unsaved changes",
    tertiaryLabel: "",
    primaryLabel: "Save",
    secondaryLabel: "Discard"
  },
  render: a => dialog(a, {
    trigger: trig("Leave editor"),
    content: "You have unsaved changes in 2 files. Save them before leaving?"
  })
}`,...(ie=(se=m.parameters)==null?void 0:se.docs)==null?void 0:ie.source},description:{story:"dismissible off: Escape and the backdrop do nothing — the user has to choose.",...(de=(le=m.parameters)==null?void 0:le.docs)==null?void 0:de.description}}};var ce,pe,ge,he,ue;y.parameters={...y.parameters,docs:{...(ce=y.parameters)==null?void 0:ce.docs,source:{originalSource:`{
  render: a => html\`<div style="display:grid;gap:12px">
    \${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => html\`
      <div class=\${cls} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:12px;justify-items:start">
        \${cap(cls || "base / light")}
        \${dialog(a, {
    inline: true
  })}
      </div>\`)}
  </div>\`
}`,...(ge=(pe=y.parameters)==null?void 0:pe.docs)==null?void 0:ge.source},description:{story:"The static panel in each theme scope: base, dark, companion, companion dark.",...(ue=(he=y.parameters)==null?void 0:he.docs)==null?void 0:ue.description}}};const Ae=["Playground","Static","Header","Shapes","ShowFooter","FooterActions","ShowClose","LongContent","NotDismissible","ThemingCascade"];export{g as FooterActions,d as Header,u as LongContent,m as NotDismissible,i as Playground,c as Shapes,h as ShowClose,p as ShowFooter,l as Static,y as ThemingCascade,Ae as __namedExportsOrder,ze as default};
