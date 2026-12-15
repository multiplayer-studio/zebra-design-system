import{b as o}from"./lit-element-D_R2mqmO.js";import"./switch-D_lmkVSi.js";import{i as h}from"./icon-names-CnQTetUX.js";import"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";const Z={title:"Components/Form/Switch",component:"zds-switch",tags:["autodocs"],argTypes:{checked:{control:"boolean",description:"The spec's Switch axis: off / on."},disabled:{control:"boolean"},onIcon:{control:"select",options:[null,...h],description:"Start slot, uncovered while on."},offIcon:{control:"select",options:[null,...h],description:"End slot, uncovered while off."},label:{control:"text",description:"Accessible name when no <label> points at the switch."}},args:{checked:!1,disabled:!1,onIcon:"microphone",offIcon:"microphone-off",label:"Microphone"},render:e=>o`
    <zds-switch
      ?checked=${e.checked}
      ?disabled=${e.disabled}
      on-icon=${e.onIcon??void 0}
      off-icon=${e.offIcon??void 0}
      label=${e.label??void 0}
    ></zds-switch>
  `},l={},s=e=>o`<div style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">${e}</div>`,i=e=>o`<span style="font:500 12px/1.4 system-ui;opacity:.7;min-width:72px">${e}</span>`,t={render:()=>s(o`
    ${i("off")}<zds-switch label="Off"></zds-switch>
    ${i("on")}<zds-switch checked label="On"></zds-switch>
  `)},n={render:()=>o`<div style="display:grid;gap:12px">
    ${s(o`${i("enabled")}<zds-switch label="Enabled, off"></zds-switch><zds-switch checked label="Enabled, on"></zds-switch>`)}
    ${s(o`${i("disabled")}<zds-switch disabled label="Disabled, off"></zds-switch><zds-switch disabled checked label="Disabled, on"></zds-switch>`)}
  </div>`},c={render:()=>o`<div style="display:grid;gap:12px">
    ${s(o`${i("paired")}
      <zds-switch on-icon="microphone" off-icon="microphone-off" label="Microphone"></zds-switch>
      <zds-switch checked on-icon="microphone" off-icon="microphone-off" label="Microphone"></zds-switch>
      <zds-switch disabled on-icon="microphone" off-icon="microphone-off" label="Microphone"></zds-switch>`)}
    ${s(o`${i("no icons")}
      <zds-switch label="Plain"></zds-switch>
      <zds-switch checked label="Plain"></zds-switch>`)}
  </div>`},r={render:()=>o`
    <form
      style="display:grid;gap:12px;font:14px/1.4 system-ui;color:var(--foreground-primary)"
      @submit=${e=>{e.preventDefault();const p=e.currentTarget.querySelector("output");p.textContent=JSON.stringify(Object.fromEntries(new FormData(e.currentTarget)))}}
    >
      <div style="display:flex;gap:8px;align-items:center">
        <zds-switch id="wifi" name="wifi" checked></zds-switch>
        <label for="wifi">Wi-Fi</label>
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        <zds-switch id="bt" name="bluetooth"></zds-switch>
        <label for="bt">Bluetooth</label>
      </div>
      <div style="display:flex;gap:8px">
        <button type="submit">Submit</button><button type="reset">Reset</button>
      </div>
      <output></output>
    </form>`},a={render:()=>o`<div dir="rtl">${s(o`
    <zds-switch on-icon="microphone" off-icon="microphone-off" label="Off"></zds-switch>
    <zds-switch checked on-icon="microphone" off-icon="microphone-off" label="On"></zds-switch>
  `)}</div>`},d={render:()=>{const e=(p,G)=>o`
      <div class=${p} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">${G||"base / light"}</div>
        ${s(o`
          <zds-switch on-icon="microphone" off-icon="microphone-off" label="Off"></zds-switch>
          <zds-switch checked on-icon="microphone" off-icon="microphone-off" label="On"></zds-switch>
          <zds-switch disabled checked label="Disabled"></zds-switch>
        `)}
      </div>`;return o`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
      ${e("","")}
      ${e("mode-dark","mode-dark")}
      ${e("ext-companion","ext-companion")}
      ${e("ext-companion mode-dark","ext-companion mode-dark")}
    </div>`}};var m,f,b;l.parameters={...l.parameters,docs:{...(m=l.parameters)==null?void 0:m.docs,source:{originalSource:"{}",...(b=(f=l.parameters)==null?void 0:f.docs)==null?void 0:b.source}}};var w,u,g,z,y;t.parameters={...t.parameters,docs:{...(w=t.parameters)==null?void 0:w.docs,source:{originalSource:`{
  render: () => row(html\`
    \${caption("off")}<zds-switch label="Off"></zds-switch>
    \${caption("on")}<zds-switch checked label="On"></zds-switch>
  \`)
}`,...(g=(u=t.parameters)==null?void 0:u.docs)==null?void 0:g.source},description:{story:`The spec's Switch axis. Only the track changes colour; the thumb keeps its
colour and moves. Click any of them to see the motion.`,...(y=(z=t.parameters)==null?void 0:z.docs)==null?void 0:y.description}}};var v,x,$,k,O;n.parameters={...n.parameters,docs:{...(v=n.parameters)==null?void 0:v.docs,source:{originalSource:'{\n  render: () => html`<div style="display:grid;gap:12px">\n    ${row(html`${caption("enabled")}<zds-switch label="Enabled, off"></zds-switch><zds-switch checked label="Enabled, on"></zds-switch>`)}\n    ${row(html`${caption("disabled")}<zds-switch disabled label="Disabled, off"></zds-switch><zds-switch disabled checked label="Disabled, on"></zds-switch>`)}\n  </div>`\n}',...($=(x=n.parameters)==null?void 0:x.docs)==null?void 0:$.source},description:{story:`The spec's State axis, against both Switch values. Focus is not an
attribute: tab into the first row to see the ring, which is drawn inside
the footprint.`,...(O=(k=n.parameters)==null?void 0:k.docs)==null?void 0:O.description}}};var S,T,E,D,F;c.parameters={...c.parameters,docs:{...(S=c.parameters)==null?void 0:S.docs,source:{originalSource:'{\n  render: () => html`<div style="display:grid;gap:12px">\n    ${row(html`${caption("paired")}\n      <zds-switch on-icon="microphone" off-icon="microphone-off" label="Microphone"></zds-switch>\n      <zds-switch checked on-icon="microphone" off-icon="microphone-off" label="Microphone"></zds-switch>\n      <zds-switch disabled on-icon="microphone" off-icon="microphone-off" label="Microphone"></zds-switch>`)}\n    ${row(html`${caption("no icons")}\n      <zds-switch label="Plain"></zds-switch>\n      <zds-switch checked label="Plain"></zds-switch>`)}\n  </div>`\n}',...(E=(T=c.parameters)==null?void 0:T.docs)==null?void 0:E.source},description:{story:`The icon slots, as in the spec's sample: a state-communicating pair. Leave
both unset (the spec's hasIcons=false) for a plain track and thumb.`,...(F=(D=c.parameters)==null?void 0:D.docs)==null?void 0:F.description}}};var I,M,L,C,P;r.parameters={...r.parameters,docs:{...(I=r.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => html\`
    <form
      style="display:grid;gap:12px;font:14px/1.4 system-ui;color:var(--foreground-primary)"
      @submit=\${(e: SubmitEvent) => {
    e.preventDefault();
    const out = (e.currentTarget as HTMLFormElement).querySelector("output")!;
    out.textContent = JSON.stringify(Object.fromEntries(new FormData(e.currentTarget as HTMLFormElement)));
  }}
    >
      <div style="display:flex;gap:8px;align-items:center">
        <zds-switch id="wifi" name="wifi" checked></zds-switch>
        <label for="wifi">Wi-Fi</label>
      </div>
      <div style="display:flex;gap:8px;align-items:center">
        <zds-switch id="bt" name="bluetooth"></zds-switch>
        <label for="bt">Bluetooth</label>
      </div>
      <div style="display:flex;gap:8px">
        <button type="submit">Submit</button><button type="reset">Reset</button>
      </div>
      <output></output>
    </form>\`
}`,...(L=(M=r.parameters)==null?void 0:M.docs)==null?void 0:L.source},description:{story:"A native label names the switch and toggles it; inside a form it submits like a checkbox.",...(P=(C=r.parameters)==null?void 0:C.docs)==null?void 0:P.description}}};var R,A,W,N,j;a.parameters={...a.parameters,docs:{...(R=a.parameters)==null?void 0:R.docs,source:{originalSource:'{\n  render: () => html`<div dir="rtl">${row(html`\n    <zds-switch on-icon="microphone" off-icon="microphone-off" label="Off"></zds-switch>\n    <zds-switch checked on-icon="microphone" off-icon="microphone-off" label="On"></zds-switch>\n  `)}</div>`\n}',...(W=(A=a.parameters)==null?void 0:A.docs)==null?void 0:W.source},description:{story:"The thumb is positioned by logical edges, so it starts and travels from the inline-start side in RTL.",...(j=(N=a.parameters)==null?void 0:N.docs)==null?void 0:j.description}}};var q,B,H,J,_;d.parameters={...d.parameters,docs:{...(q=d.parameters)==null?void 0:q.docs,source:{originalSource:`{
  render: () => {
    const panel = (cls: string, label: string) => html\`
      <div class=\${cls} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default)">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">\${label || "base / light"}</div>
        \${row(html\`
          <zds-switch on-icon="microphone" off-icon="microphone-off" label="Off"></zds-switch>
          <zds-switch checked on-icon="microphone" off-icon="microphone-off" label="On"></zds-switch>
          <zds-switch disabled checked label="Disabled"></zds-switch>
        \`)}
      </div>\`;
    return html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(260px,1fr))">
      \${panel("", "")}
      \${panel("mode-dark", "mode-dark")}
      \${panel("ext-companion", "ext-companion")}
      \${panel("ext-companion mode-dark", "ext-companion mode-dark")}
    </div>\`;
  }
}`,...(H=(B=d.parameters)==null?void 0:B.docs)==null?void 0:H.source},description:{story:"Theming is a class, at any level. The switches are identical markup in every panel.",...(_=(J=d.parameters)==null?void 0:J.docs)==null?void 0:_.description}}};const ee=["Playground","OnOff","States","Icons","WithLabelAndForm","RightToLeft","ThemingCascade"];export{c as Icons,t as OnOff,l as Playground,a as RightToLeft,n as States,d as ThemingCascade,r as WithLabelAndForm,ee as __namedExportsOrder,Z as default};
