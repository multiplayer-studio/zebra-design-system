import{b as o}from"./lit-element-D_R2mqmO.js";import"./dropdown-DzDWKDKf.js";import"./menu-item-eGzeO7sI.js";import"./button-yPeZfqHV.js";import"./property-Dm4jgkQH.js";import"./query-BApjzB0v.js";import"./dropdown-menu-nKUJTqTN.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";import"./checkbox-CFevqZmK.js";import"./radio-C7yQAq6P.js";import"./button.styles-B-KEXxd9.js";const A=["bottom","top","right","left"],I=["left","right","bottom","top"],t=o`
  <zds-menu-item leading-icon="settings" rounded>Settings</zds-menu-item>
  <zds-menu-item leading-icon="person" rounded>Profile</zds-menu-item>
  <zds-menu-item leading-icon="log-out" rounded>Log out</zds-menu-item>
`,H={title:"Components/Dropdown/Dropdown",component:"zds-dropdown",tags:["autodocs"],argTypes:{open:{control:"boolean"},position:{control:"inline-radio",options:A},align:{control:"inline-radio",options:I},rounded:{control:"boolean"}},args:{open:!0,position:"bottom",align:"left",rounded:!0},render:e=>o`
    <div style="padding:120px 160px">
      <zds-dropdown ?open=${e.open} position=${e.position} align=${e.align} ?rounded=${e.rounded}>
        <zds-button slot="trigger" shape="rounded" size="small">Open menu</zds-button>
        ${t}
      </zds-dropdown>
    </div>
  `},r={},n={render:()=>o`
    <div style="padding:24px;display:flex;gap:48px">
      <div>
        <div style="font:500 12px/1.4 system-ui;opacity:.7;margin-bottom:8px">Closed (default)</div>
        <zds-dropdown>
          <zds-button slot="trigger" shape="rounded" size="small">Open menu</zds-button>
          ${t}
        </zds-dropdown>
      </div>
      <div>
        <div style="font:500 12px/1.4 system-ui;opacity:.7;margin-bottom:8px">Click to toggle</div>
        <zds-dropdown>
          <zds-button slot="trigger" shape="rounded" size="small">Open menu</zds-button>
          ${t}
        </zds-dropdown>
      </div>
    </div>
  `},s={render:()=>o`
    <!-- right and left open their panels TOWARD each other (right's panel
         grows rightward from its trigger, left's grows leftward from its),
         so no amount of horizontal gap between the two triggers stops the
         panels themselves from colliding once they're side by side — the
         panels converge from both directions into the same middle ground.
         Stacking every specimen on its own row (rather than a wrapping flex
         row) sidesteps that regardless of viewport width, instead of
         guessing a gap wide enough to outrun two ~155-213px panels. -->
    <div style="padding:80px 260px;display:flex;flex-direction:column;gap:360px">
      ${A.map(e=>o`
        <div>
          <div style="font:500 12px/1.4 system-ui;opacity:.7;margin-bottom:8px">${e}</div>
          <zds-dropdown open position=${e} align=${e==="bottom"||e==="top"?"left":"top"} rounded>
            <zds-button slot="trigger" shape="rounded" size="small">Trigger</zds-button>
            ${t}
          </zds-dropdown>
        </div>
      `)}
    </div>
  `},d={render:()=>o`
    <div style="padding:140px 260px;display:flex;gap:260px;flex-wrap:wrap">
      ${I.map(e=>o`
        <div>
          <div style="font:500 12px/1.4 system-ui;opacity:.7;margin-bottom:8px">align=${e}</div>
          <zds-dropdown open position=${e==="left"||e==="right"?"bottom":"right"} align=${e} rounded>
            <zds-button slot="trigger" shape="rounded" size="small">Trigger</zds-button>
            ${t}
          </zds-dropdown>
        </div>
      `)}
    </div>
  `},i={render:()=>o`
    <div style="padding:24px;display:flex;gap:48px">
      <zds-dropdown open position="bottom" align="left">
        <zds-button slot="trigger" shape="rounded" size="small">Rounded (default)</zds-button>
        ${t}
      </zds-dropdown>
      <zds-dropdown open position="bottom" align="left" ?rounded=${!1}>
        <zds-button slot="trigger" shape="sharp" size="small">Square</zds-button>
        <zds-menu-item leading-icon="settings">Settings</zds-menu-item>
        <zds-menu-item leading-icon="person">Profile</zds-menu-item>
        <zds-menu-item leading-icon="log-out">Log out</zds-menu-item>
      </zds-dropdown>
    </div>
  `};var p,a,l;r.parameters={...r.parameters,docs:{...(p=r.parameters)==null?void 0:p.docs,source:{originalSource:"{}",...(l=(a=r.parameters)==null?void 0:a.docs)==null?void 0:l.source}}};var g,m,u,c,h;n.parameters={...n.parameters,docs:{...(g=n.parameters)==null?void 0:g.docs,source:{originalSource:`{
  render: () => html\`
    <div style="padding:24px;display:flex;gap:48px">
      <div>
        <div style="font:500 12px/1.4 system-ui;opacity:.7;margin-bottom:8px">Closed (default)</div>
        <zds-dropdown>
          <zds-button slot="trigger" shape="rounded" size="small">Open menu</zds-button>
          \${defaultRows}
        </zds-dropdown>
      </div>
      <div>
        <div style="font:500 12px/1.4 system-ui;opacity:.7;margin-bottom:8px">Click to toggle</div>
        <zds-dropdown>
          <zds-button slot="trigger" shape="rounded" size="small">Open menu</zds-button>
          \${defaultRows}
        </zds-dropdown>
      </div>
    </div>
  \`
}`,...(u=(m=n.parameters)==null?void 0:m.docs)==null?void 0:u.source},description:{story:`Open is a static variant in Figma, not a behaviour — this element drives
showing/hiding, click-outside, Escape and focus return itself. Clicking the
trigger below toggles it live, unlike the Playground control above.`,...(h=(c=n.parameters)==null?void 0:c.docs)==null?void 0:h.description}}};var z,f,w,v,b;s.parameters={...s.parameters,docs:{...(z=s.parameters)==null?void 0:z.docs,source:{originalSource:`{
  render: () => html\`
    <!-- right and left open their panels TOWARD each other (right's panel
         grows rightward from its trigger, left's grows leftward from its),
         so no amount of horizontal gap between the two triggers stops the
         panels themselves from colliding once they're side by side — the
         panels converge from both directions into the same middle ground.
         Stacking every specimen on its own row (rather than a wrapping flex
         row) sidesteps that regardless of viewport width, instead of
         guessing a gap wide enough to outrun two ~155-213px panels. -->
    <div style="padding:80px 260px;display:flex;flex-direction:column;gap:360px">
      \${POSITIONS.map(p => html\`
        <div>
          <div style="font:500 12px/1.4 system-ui;opacity:.7;margin-bottom:8px">\${p}</div>
          <zds-dropdown open position=\${p} align=\${p === "bottom" || p === "top" ? "left" : "top"} rounded>
            <zds-button slot="trigger" shape="rounded" size="small">Trigger</zds-button>
            \${defaultRows}
          </zds-dropdown>
        </div>
      \`)}
    </div>
  \`
}`,...(w=(f=s.parameters)==null?void 0:f.docs)==null?void 0:w.source},description:{story:`Position picks which side the menu opens on; each panel here is pinned
open so all four render at once. In a real page, near enough to a
viewport edge, flipping Position is left to whoever places the dropdown —
this pattern does no collision detection (see dropdown.styles.ts).`,...(b=(v=s.parameters)==null?void 0:v.docs)==null?void 0:b.description}}};var x,y,$,S,O;d.parameters={...d.parameters,docs:{...(x=d.parameters)==null?void 0:x.docs,source:{originalSource:`{
  render: () => html\`
    <div style="padding:140px 260px;display:flex;gap:260px;flex-wrap:wrap">
      \${ALIGNS.map(al => html\`
        <div>
          <div style="font:500 12px/1.4 system-ui;opacity:.7;margin-bottom:8px">align=\${al}</div>
          <zds-dropdown open position=\${al === "left" || al === "right" ? "bottom" : "right"} align=\${al} rounded>
            <zds-button slot="trigger" shape="rounded" size="small">Trigger</zds-button>
            \${defaultRows}
          </zds-dropdown>
        </div>
      \`)}
    </div>
  \`
}`,...($=(y=d.parameters)==null?void 0:y.docs)==null?void 0:$.source},description:{story:"Align pins the matching edge pair — left/right with Position bottom/top, top/bottom with Position left/right.",...(O=(S=d.parameters)==null?void 0:S.docs)==null?void 0:O.description}}};var P,R,T,k,C;i.parameters={...i.parameters,docs:{...(P=i.parameters)==null?void 0:P.docs,source:{originalSource:`{
  render: () => html\`
    <div style="padding:24px;display:flex;gap:48px">
      <zds-dropdown open position="bottom" align="left">
        <zds-button slot="trigger" shape="rounded" size="small">Rounded (default)</zds-button>
        \${defaultRows}
      </zds-dropdown>
      <zds-dropdown open position="bottom" align="left" ?rounded=\${false}>
        <zds-button slot="trigger" shape="sharp" size="small">Square</zds-button>
        <zds-menu-item leading-icon="settings">Settings</zds-menu-item>
        <zds-menu-item leading-icon="person">Profile</zds-menu-item>
        <zds-menu-item leading-icon="log-out">Log out</zds-menu-item>
      </zds-dropdown>
    </div>
  \`
}`,...(T=(R=i.parameters)==null?void 0:R.docs)==null?void 0:T.source},description:{story:"Matches the spec's pinned Rounded=true on the nested panel; square is also reachable through the prop.",...(C=(k=i.parameters)==null?void 0:k.docs)==null?void 0:C.description}}};const J=["Playground","OpenClosed","Positions","Aligns","Rounded"];export{d as Aligns,n as OpenClosed,r as Playground,s as Positions,i as Rounded,J as __namedExportsOrder,H as default};
