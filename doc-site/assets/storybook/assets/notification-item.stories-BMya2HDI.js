import{b as i,A as c}from"./lit-element-D_R2mqmO.js";import{i as Q}from"./icon-names-CnQTetUX.js";import"./notification-item-CNm5r-VE.js";import"./button-yPeZfqHV.js";import"./property-Dm4jgkQH.js";import"./state-Dil1y_mb.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./notification-indicator-CqpNgrCm.js";import"./icon-indicator-C6tNQdef.js";import"./avatar-8oBMecke.js";import"./button.styles-B-KEXxd9.js";const j="data:image/svg+xml,"+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6a821"/><stop offset="1" stop-color="#d1315a"/></linearGradient></defs><rect width="36" height="36" fill="url(#g)"/><circle cx="24" cy="12" r="5" fill="#fff8"/></svg>'),H="New urgent message from Phil Starr about the spring donation drive. Please review the attached plan before Friday's stand-up.",m=i`<zds-button slot="actions" size="small" shape="rounded" flavour="outline">Open</zds-button>`,t=e=>i`<div role="feed" style="display:grid;gap:16px;width:360px">${e}</div>`,X=e=>i`<div style="font:500 12px/1.4 system-ui;opacity:.7">${e}</div>`,pe={title:"Components/Notification Item",component:"zds-notification-item",tags:["autodocs"],argTypes:{leading:{control:"inline-radio",options:["avatar","image","icon"]},icon:{control:"select",options:Q}},args:{read:!1,group:!1,urgent:!1,heading:"Urgent Message",timestamp:"Just now",message:H,attachment:"Spring-donation-drive.pdf",leading:"avatar",initials:"PS",icon:"verified"},render:e=>t(i`<zds-notification-item
    ?read=${e.read}
    ?group=${e.group}
    ?urgent=${e.urgent}
    heading=${e.heading}
    timestamp=${e.timestamp}
    message=${e.message??c}
    attachment=${e.attachment||c}
    leading=${e.leading}
    initials=${e.initials??c}
    src=${e.leading==="image"?j:c}
    icon=${e.icon}
  >${m}</zds-notification-item>`)},p={},a={render:()=>t(i`
    <zds-notification-item heading="Shift swap requested" timestamp="2m ago" initials="AK" message="Amara asked to swap Saturday's early shift for your Sunday late.">${m}</zds-notification-item>
    <zds-notification-item read heading="Shift swap requested" timestamp="2m ago" initials="AK" message="Amara asked to swap Saturday's early shift for your Sunday late.">${m}</zds-notification-item>
  `)},o={render:()=>t(i`
    <zds-notification-item group heading="4 new replies in #store-ops" timestamp="10m ago" initials="SO" message="Jordan, Priya and 2 others replied to your thread."></zds-notification-item>
    <zds-notification-item group read heading="4 new replies in #store-ops" timestamp="10m ago" initials="SO" message="Jordan, Priya and 2 others replied to your thread."></zds-notification-item>
  `)},n={render:()=>t(i`
    <zds-notification-item heading="Planogram updated" timestamp="1h ago" initials="MR" message="Aisle 7 has a new layout for the spring range." attachment="Aisle-7-planogram.pdf"></zds-notification-item>
    <zds-notification-item heading="Planogram updated" timestamp="1h ago" initials="MR" message="Aisle 7 has a new layout for the spring range."></zds-notification-item>
  `)},s={render:()=>t(i`
    <zds-notification-item heading="Delivery arriving early" timestamp="5m ago" leading="icon" icon="local-shipping" message="Truck 12 is 20 minutes ahead of schedule.">
      <zds-button slot="actions" size="small" shape="rounded" flavour="outline">Dismiss</zds-button>
      <zds-button slot="actions" size="small" shape="rounded" flavour="primary">Assign dock</zds-button>
    </zds-notification-item>
    <zds-notification-item heading="Delivery arriving early" timestamp="5m ago" leading="icon" icon="local-shipping" message="Truck 12 is 20 minutes ahead of schedule."></zds-notification-item>
  `)},r={render:()=>t(i`
    <zds-notification-item urgent heading="Freezer 3 above temperature" timestamp="Just now" leading="icon" icon="warning" message="Reading 2°C for 15 minutes. Move stock before it spoils.">${m}</zds-notification-item>
    <zds-notification-item heading="Weekly schedule published" timestamp="Yesterday" leading="icon" icon="calendar" message="Next week's rota is ready to view."></zds-notification-item>
  `)},d={render:()=>t(i`
    <zds-notification-item leading="avatar" initials="PS" heading="Phil Starr mentioned you" timestamp="Just now" message="Can you cover the 3pm handover?"></zds-notification-item>
    <zds-notification-item leading="image" src=${j} heading="Spring range is live" timestamp="3h ago" message="12 new products were added to your store's catalogue."></zds-notification-item>
    <zds-notification-item leading="icon" icon="verified" heading="Certification renewed" timestamp="Mon" message="Your food-safety certificate is valid until next October."></zds-notification-item>
  `)},l={render:()=>i`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(400px,1fr))">
    ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(e=>i`
      <div class=${e} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:8px">
        ${X(e||"base / light")}
        ${t(i`
          <zds-notification-item urgent group initials="PS" heading="Urgent Message" timestamp="Just now" message=${H} attachment="Spring-donation-drive.pdf">${m}</zds-notification-item>
          <zds-notification-item read leading="icon" icon="verified" heading="Certification renewed" timestamp="Mon" message="Valid until next October."></zds-notification-item>
        `)}
      </div>`)}
  </div>`};var g,u,f;p.parameters={...p.parameters,docs:{...(g=p.parameters)==null?void 0:g.docs,source:{originalSource:"{}",...(f=(u=p.parameters)==null?void 0:u.docs)==null?void 0:f.source}}};var h,y,z,v,w;a.parameters={...a.parameters,docs:{...(h=a.parameters)==null?void 0:h.docs,source:{originalSource:`{
  render: () => list(html\`
    <zds-notification-item heading="Shift swap requested" timestamp="2m ago" initials="AK" message="Amara asked to swap Saturday's early shift for your Sunday late.">\${action}</zds-notification-item>
    <zds-notification-item read heading="Shift swap requested" timestamp="2m ago" initials="AK" message="Amara asked to swap Saturday's early shift for your Sunday late.">\${action}</zds-notification-item>
  \`)
}`,...(z=(y=a.parameters)==null?void 0:y.docs)==null?void 0:z.source},description:{story:"Spec \\`read\\`: unread carries the card surface, the primary dot and label/large; read sits flush with body/medium.",...(w=(v=a.parameters)==null?void 0:v.docs)==null?void 0:w.description}}};var S,$,b,x,k;o.parameters={...o.parameters,docs:{...(S=o.parameters)==null?void 0:S.docs,source:{originalSource:`{
  render: () => list(html\`
    <zds-notification-item group heading="4 new replies in #store-ops" timestamp="10m ago" initials="SO" message="Jordan, Priya and 2 others replied to your thread."></zds-notification-item>
    <zds-notification-item group read heading="4 new replies in #store-ops" timestamp="10m ago" initials="SO" message="Jordan, Priya and 2 others replied to your thread."></zds-notification-item>
  \`)
}`,...(b=($=o.parameters)==null?void 0:$.docs)==null?void 0:b.source},description:{story:"Spec \\`group\\`: a bar under the card marks a collapsed group. Unread only — the read entry shows none.",...(k=(x=o.parameters)==null?void 0:x.docs)==null?void 0:k.description}}};var A,P,M,C,J;n.parameters={...n.parameters,docs:{...(A=n.parameters)==null?void 0:A.docs,source:{originalSource:`{
  render: () => list(html\`
    <zds-notification-item heading="Planogram updated" timestamp="1h ago" initials="MR" message="Aisle 7 has a new layout for the spring range." attachment="Aisle-7-planogram.pdf"></zds-notification-item>
    <zds-notification-item heading="Planogram updated" timestamp="1h ago" initials="MR" message="Aisle 7 has a new layout for the spring range."></zds-notification-item>
  \`)
}`,...(M=(P=n.parameters)==null?void 0:P.docs)==null?void 0:M.source},description:{story:"Spec \\`showAttachment\\`: the row follows \\`attachment\\`; without one the card shortens.",...(J=(C=n.parameters)==null?void 0:C.docs)==null?void 0:J.description}}};var R,O,T,U,D;s.parameters={...s.parameters,docs:{...(R=s.parameters)==null?void 0:R.docs,source:{originalSource:`{
  render: () => list(html\`
    <zds-notification-item heading="Delivery arriving early" timestamp="5m ago" leading="icon" icon="local-shipping" message="Truck 12 is 20 minutes ahead of schedule.">
      <zds-button slot="actions" size="small" shape="rounded" flavour="outline">Dismiss</zds-button>
      <zds-button slot="actions" size="small" shape="rounded" flavour="primary">Assign dock</zds-button>
    </zds-notification-item>
    <zds-notification-item heading="Delivery arriving early" timestamp="5m ago" leading="icon" icon="local-shipping" message="Truck 12 is 20 minutes ahead of schedule."></zds-notification-item>
  \`)
}`,...(T=(O=s.parameters)==null?void 0:O.docs)==null?void 0:T.source},description:{story:"Spec \\`showActions\\`: the row follows the \\`actions\\` slot; without it the entry is read-only.",...(D=(U=s.parameters)==null?void 0:U.docs)==null?void 0:D.description}}};var G,N,V,q,F;r.parameters={...r.parameters,docs:{...(G=r.parameters)==null?void 0:G.docs,source:{originalSource:`{
  render: () => list(html\`
    <zds-notification-item urgent heading="Freezer 3 above temperature" timestamp="Just now" leading="icon" icon="warning" message="Reading 2°C for 15 minutes. Move stock before it spoils.">\${action}</zds-notification-item>
    <zds-notification-item heading="Weekly schedule published" timestamp="Yesterday" leading="icon" icon="calendar" message="Next week's rota is ready to view."></zds-notification-item>
  \`)
}`,...(V=(N=r.parameters)==null?void 0:N.docs)==null?void 0:V.source},description:{story:"Spec \\`showUrgencyIndicator\\` (wired here; inert in Figma). Default off — reserve it.",...(F=(q=r.parameters)==null?void 0:q.docs)==null?void 0:F.description}}};var K,Y,I,L,_;d.parameters={...d.parameters,docs:{...(K=d.parameters)==null?void 0:K.docs,source:{originalSource:`{
  render: () => list(html\`
    <zds-notification-item leading="avatar" initials="PS" heading="Phil Starr mentioned you" timestamp="Just now" message="Can you cover the 3pm handover?"></zds-notification-item>
    <zds-notification-item leading="image" src=\${ART} heading="Spring range is live" timestamp="3h ago" message="12 new products were added to your store's catalogue."></zds-notification-item>
    <zds-notification-item leading="icon" icon="verified" heading="Certification renewed" timestamp="Mon" message="Your food-safety certificate is valid until next October."></zds-notification-item>
  \`)
}`,...(I=(Y=d.parameters)==null?void 0:Y.docs)==null?void 0:I.source},description:{story:"The private _Leading Visual: avatar (initials or photo), image (artwork as the slot's background) and icon.",...(_=(L=d.parameters)==null?void 0:L.docs)==null?void 0:_.description}}};var W,B,E;l.parameters={...l.parameters,docs:{...(W=l.parameters)==null?void 0:W.docs,source:{originalSource:'{\n  render: () => html`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(400px,1fr))">\n    ${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => html`\n      <div class=${cls} style="padding:16px;background:var(--surface-page);color:var(--foreground-primary);display:grid;gap:8px">\n        ${cap(cls || "base / light")}\n        ${list(html`\n          <zds-notification-item urgent group initials="PS" heading="Urgent Message" timestamp="Just now" message=${MSG} attachment="Spring-donation-drive.pdf">${action}</zds-notification-item>\n          <zds-notification-item read leading="icon" icon="verified" heading="Certification renewed" timestamp="Mon" message="Valid until next October."></zds-notification-item>\n        `)}\n      </div>`)}\n  </div>`\n}',...(E=(B=l.parameters)==null?void 0:B.docs)==null?void 0:E.source}}};const le=["Playground","Read","Group","Attachment","Actions","Urgent","LeadingVisual","ThemingCascade"];export{s as Actions,n as Attachment,o as Group,d as LeadingVisual,p as Playground,a as Read,l as ThemingCascade,r as Urgent,le as __namedExportsOrder,pe as default};
