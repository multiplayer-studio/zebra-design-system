import{b as n,A as V}from"./lit-element-D_R2mqmO.js";import"./snackbar-Dj1k7Juv.js";import"./icon-D1eK0fjK.js";import"./property-Dm4jgkQH.js";import"./state-Dil1y_mb.js";import"./button-yPeZfqHV.js";import"./button.styles-B-KEXxd9.js";import"./icon-button-DyM33cAH.js";import"./codepoints-DpncRXOs.js";const K=["info","positive","warning","negative","view","action","default","deletion"],u={default:"Your changes were saved.",action:"This is an Attention Notification",positive:"This is a Success Notification",info:"This is an Information Notification",warning:"This is a Warning Notification",negative:"This is an Error Notification",deletion:"3 items deleted.",view:"This is an Attention Notification"},de={title:"Components/Snackbar",component:"zds-snackbar",tags:["autodocs"],parameters:{docs:{story:{inline:!1,height:"200px"},description:{component:"contextual: a pill where `status` sets the tint, the glyph and the controls; standard: a plain dark bar. The action is a subtle Button (outline-subtle on action), the close a subtle Icon Button. One line, never wrapping. Floats in the top layer; `inline` keeps it in the flow for these docs. Spec: specs/snackbar."}}},argTypes:{variant:{control:"inline-radio",options:["standard","contextual"]},status:{control:"select",options:K},actionLabel:{control:"text"},duration:{control:{type:"number",step:1e3}}},args:{variant:"contextual",status:"deletion",message:u.deletion,actionLabel:"",duration:0},render:e=>n`<zds-snackbar
    open
    variant=${e.variant}
    status=${e.status}
    duration=${e.duration}
    action-label=${e.actionLabel||V}
    >${e.message}</zds-snackbar
  >`},Q=e=>n`<div style="display:grid;gap:12px;max-width:560px">${e}</div>`,c={parameters:{docs:{story:{height:"200px"}}}},t={parameters:{docs:{story:{height:"260px"}}},render:()=>Q(n`
    <zds-snackbar inline open variant="standard">Message sent.</zds-snackbar>
    <zds-snackbar inline open variant="standard" action-label="Retry">Couldn't send message.</zds-snackbar>
    <zds-snackbar inline open variant="standard" action-label="Undo" show-close>Conversation archived.</zds-snackbar>`)},s={parameters:{docs:{story:{height:"660px"}}},render:()=>n`<div style="display:grid;gap:24px;justify-items:center">${K.map(e=>n`<zds-snackbar inline open status=${e} style="width:max-content;max-width:100%">${u[e]}</zds-snackbar>`)}</div>`},o={parameters:{docs:{story:{height:"520px"}}},render:()=>n`<div style="display:grid;gap:24px;justify-items:center">
    ${["rounded","sharp"].map(e=>n`
      <zds-snackbar inline open shape=${e} status="deletion" style="width:max-content">3 items deleted.</zds-snackbar>
      <zds-snackbar inline open shape=${e} status="action" style="width:max-content">You're offline.</zds-snackbar>
      <zds-snackbar inline open shape=${e} variant="standard" action-label="Undo" show-close style="width:max-content">Conversation archived.</zds-snackbar>`)}
  </div>`},r={parameters:{docs:{story:{height:"300px"}}},render:()=>n`<div style="display:grid;gap:24px;justify-items:center">
    <zds-snackbar inline open status="default" style="width:max-content"><zds-icon slot="icon" name="cloud-done"></zds-icon>Backup complete.</zds-snackbar>
    <zds-snackbar inline open status="action" action-label="Reconnect" style="width:max-content"><zds-icon slot="icon" name="wifi-off"></zds-icon>You're offline.</zds-snackbar>
    <zds-snackbar inline open variant="standard" action-label="Undo" style="width:max-content"><zds-icon slot="icon" name="inbox"></zds-icon>Conversation archived.</zds-snackbar>
  </div>`},i={parameters:{docs:{story:{height:"140px"}}},render:()=>Q(n`<zds-snackbar inline open status="warning" action-label="Review"
    >Two devices in this group haven't checked in for more than 24 hours and may be out of range or powered off.</zds-snackbar
  >`)},d={parameters:{docs:{story:{height:"320px"}}},render:()=>{const e=l=>{const m=document.getElementById("snackbar-log");m&&(m.textContent=`${l.type}${l instanceof CustomEvent?` (${l.detail.reason})`:""}
`+m.textContent)},a=()=>document.getElementById("snackbar-demo");return n`<div style="display:grid;gap:12px;max-width:560px">
      <div style="display:flex;gap:8px">
        <button @click=${()=>a().open=!0}>Show (5 s)</button>
        <button @click=${()=>a().hide()}>Hide</button>
      </div>
      <div style="position:fixed;inset:auto 0 0 0;height:96px;z-index:2147483647;background:repeating-linear-gradient(45deg,var(--surface-section),var(--surface-section) 8px,var(--border-default) 8px,var(--border-default) 16px);display:grid;place-items:center;font:12px system-ui">z-index: 2147483647</div>
      <zds-snackbar id="snackbar-demo" status="deletion" duration="5000" @action=${e} @close=${e}>Item deleted.</zds-snackbar>
      <pre id="snackbar-log" style="font:12px/1.4 ui-monospace,monospace;margin:0"></pre>
    </div>`}},p={parameters:{docs:{story:{height:"660px"}}},render:()=>n`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(400px,1fr))">
    ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(e=>n`<div class=${e} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default);display:grid;gap:8px">
        <div style="font:500 12px/1.4 system-ui;opacity:.7">${e||"base / light"}</div>
        <zds-snackbar inline open variant="standard" action-label="Undo">Conversation archived.</zds-snackbar>
        ${["positive","negative","deletion"].map(a=>n`<zds-snackbar inline open status=${a}>${u[a]}</zds-snackbar>`)}
      </div>`)}
  </div>`};var h,g,b;c.parameters={...c.parameters,docs:{...(h=c.parameters)==null?void 0:h.docs,source:{originalSource:`{
  parameters: {
    docs: {
      story: {
        height: "200px"
      }
    }
  }
}`,...(b=(g=c.parameters)==null?void 0:g.docs)==null?void 0:b.source}}};var v,y,x,k,f;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  parameters: {
    docs: {
      story: {
        height: "260px"
      }
    }
  },
  render: () => stack(html\`
    <zds-snackbar inline open variant="standard">Message sent.</zds-snackbar>
    <zds-snackbar inline open variant="standard" action-label="Retry">Couldn't send message.</zds-snackbar>
    <zds-snackbar inline open variant="standard" action-label="Undo" show-close>Conversation archived.</zds-snackbar>\`)
}`,...(x=(y=t.parameters)==null?void 0:y.docs)==null?void 0:x.source},description:{story:"A quiet bar: message only, or with one action and a close.",...(f=(k=t.parameters)==null?void 0:k.docs)==null?void 0:f.description}}};var z,w,$,S,C;s.parameters={...s.parameters,docs:{...(z=s.parameters)==null?void 0:z.docs,source:{originalSource:`{
  parameters: {
    docs: {
      story: {
        height: "660px"
      }
    }
  },
  render: () => html\`<div style="display:grid;gap:24px;justify-items:center">\${STATUSES.map(k => html\`<zds-snackbar inline open status=\${k} style="width:max-content;max-width:100%">\${MESSAGES[k]}</zds-snackbar>\`)}</div>\`
}`,...($=(w=s.parameters)==null?void 0:w.docs)==null?void 0:$.source},description:{story:"Every contextual status with its default controls.",...(C=(S=s.parameters)==null?void 0:S.docs)==null?void 0:C.description}}};var T,E,B,I,U;o.parameters={...o.parameters,docs:{...(T=o.parameters)==null?void 0:T.docs,source:{originalSource:`{
  parameters: {
    docs: {
      story: {
        height: "520px"
      }
    }
  },
  render: () => html\`<div style="display:grid;gap:24px;justify-items:center">
    \${(["rounded", "sharp"] as const).map(sh => html\`
      <zds-snackbar inline open shape=\${sh} status="deletion" style="width:max-content">3 items deleted.</zds-snackbar>
      <zds-snackbar inline open shape=\${sh} status="action" style="width:max-content">You're offline.</zds-snackbar>
      <zds-snackbar inline open shape=\${sh} variant="standard" action-label="Undo" show-close style="width:max-content">Conversation archived.</zds-snackbar>\`)}
  </div>\`
}`,...(B=(E=o.parameters)==null?void 0:E.docs)==null?void 0:B.source},description:{story:"Shape: rounded (a pill; radius/md on standard) or sharp (radius/none), carried into the buttons.",...(U=(I=o.parameters)==null?void 0:I.docs)==null?void 0:U.description}}};var A,M,j,N,R;r.parameters={...r.parameters,docs:{...(A=r.parameters)==null?void 0:A.docs,source:{originalSource:`{
  parameters: {
    docs: {
      story: {
        height: "300px"
      }
    }
  },
  render: () => html\`<div style="display:grid;gap:24px;justify-items:center">
    <zds-snackbar inline open status="default" style="width:max-content"><zds-icon slot="icon" name="cloud-done"></zds-icon>Backup complete.</zds-snackbar>
    <zds-snackbar inline open status="action" action-label="Reconnect" style="width:max-content"><zds-icon slot="icon" name="wifi-off"></zds-icon>You're offline.</zds-snackbar>
    <zds-snackbar inline open variant="standard" action-label="Undo" style="width:max-content"><zds-icon slot="icon" name="inbox"></zds-icon>Conversation archived.</zds-snackbar>
  </div>\`
}`,...(j=(M=r.parameters)==null?void 0:M.docs)==null?void 0:j.source},description:{story:"The statuses without a glyph of their own take one in the icon slot.",...(R=(N=r.parameters)==null?void 0:N.docs)==null?void 0:R.description}}};var L,Y,G,O,F;i.parameters={...i.parameters,docs:{...(L=i.parameters)==null?void 0:L.docs,source:{originalSource:`{
  parameters: {
    docs: {
      story: {
        height: "140px"
      }
    }
  },
  render: () => stack(html\`<zds-snackbar inline open status="warning" action-label="Review"
    >Two devices in this group haven't checked in for more than 24 hours and may be out of range or powered off.</zds-snackbar
  >\`)
}`,...(G=(Y=i.parameters)==null?void 0:Y.docs)==null?void 0:G.source},description:{story:"The message stays on one line; where the space runs out it ends in an ellipsis.",...(F=(O=i.parameters)==null?void 0:O.docs)==null?void 0:F.description}}};var H,P,_,q,W;d.parameters={...d.parameters,docs:{...(H=d.parameters)==null?void 0:H.docs,source:{originalSource:`{
  parameters: {
    docs: {
      story: {
        height: "320px"
      }
    }
  },
  render: () => {
    const log = (e: Event) => {
      const out = document.getElementById("snackbar-log");
      if (out) out.textContent = \`\${e.type}\${e instanceof CustomEvent ? \` (\${e.detail.reason})\` : ""}\\n\` + out.textContent;
    };
    const el = () => document.getElementById("snackbar-demo") as ZdsSnackbar;
    return html\`<div style="display:grid;gap:12px;max-width:560px">
      <div style="display:flex;gap:8px">
        <button @click=\${() => el().open = true}>Show (5 s)</button>
        <button @click=\${() => el().hide()}>Hide</button>
      </div>
      <div style="position:fixed;inset:auto 0 0 0;height:96px;z-index:2147483647;background:repeating-linear-gradient(45deg,var(--surface-section),var(--surface-section) 8px,var(--border-default) 8px,var(--border-default) 16px);display:grid;place-items:center;font:12px system-ui">z-index: 2147483647</div>
      <zds-snackbar id="snackbar-demo" status="deletion" duration="5000" @action=\${log} @close=\${log}>Item deleted.</zds-snackbar>
      <pre id="snackbar-log" style="font:12px/1.4 ui-monospace,monospace;margin:0"></pre>
    </div>\`;
  }
}`,...(_=(P=d.parameters)==null?void 0:P.docs)==null?void 0:_.source},description:{story:`Open one, let it time out (paused while hovered or focused), and watch the events.
Floats in the top layer: it slides in from below (300ms) and leaves sliding
up and fading (200ms). The striped bar is fixed at the highest z-index there
is, and the snackbar still sits above it.`,...(W=(q=d.parameters)==null?void 0:q.docs)==null?void 0:W.description}}};var Z,D,J;p.parameters={...p.parameters,docs:{...(Z=p.parameters)==null?void 0:Z.docs,source:{originalSource:`{
  parameters: {
    docs: {
      story: {
        height: "660px"
      }
    }
  },
  render: () => html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(400px,1fr))">
    \${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => html\`<div class=\${cls} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default);display:grid;gap:8px">
        <div style="font:500 12px/1.4 system-ui;opacity:.7">\${cls || "base / light"}</div>
        <zds-snackbar inline open variant="standard" action-label="Undo">Conversation archived.</zds-snackbar>
        \${(["positive", "negative", "deletion"] as const).map(k => html\`<zds-snackbar inline open status=\${k}>\${MESSAGES[k]}</zds-snackbar>\`)}
      </div>\`)}
  </div>\`
}`,...(J=(D=p.parameters)==null?void 0:D.docs)==null?void 0:J.source}}};const ce=["Playground","Standard","Contextual","Shape","IconSlot","LongMessage","Behaviour","ThemingCascade"];export{d as Behaviour,s as Contextual,r as IconSlot,i as LongMessage,c as Playground,o as Shape,t as Standard,p as ThemingCascade,ce as __namedExportsOrder,de as default};
