import{b as t}from"./lit-element-D_R2mqmO.js";import"./checkbox-CFevqZmK.js";import"./property-Dm4jgkQH.js";import"./icon-D1eK0fjK.js";import"./codepoints-DpncRXOs.js";const G=["large","small"],ce={title:"Components/Form/Checkbox",component:"zds-checkbox",tags:["autodocs"],parameters:{docs:{description:{component:"Checked is one axis in the spec (false, true, indeterminate); here `checked` + `indeterminate`, never shown together. Indeterminate is set from a mixed set of children, never chosen."}}},argTypes:{size:{control:"inline-radio",options:G},checked:{control:"boolean"},indeterminate:{control:"boolean"},disabled:{control:"boolean"},label:{control:"text"}},args:{size:"large",checked:!0,indeterminate:!1,disabled:!1,label:"Email me updates"},render:e=>t`<zds-checkbox size=${e.size} ?checked=${e.checked} ?indeterminate=${e.indeterminate} ?disabled=${e.disabled}>${e.label}</zds-checkbox>`},m={},K=e=>t`<span style="font:500 12px/1.4 system-ui;opacity:.7">${e}</span>`,Q=e=>t`<div style="display:grid;grid-template-columns:repeat(4,auto);gap:8px 24px;justify-content:start;align-items:center">${e}</div>`,s={render:()=>Q(G.map(e=>t`
    ${K(e)}
    <zds-checkbox size=${e} checked>Checked</zds-checkbox>
    <zds-checkbox size=${e} indeterminate>Indeterminate</zds-checkbox>
    <zds-checkbox size=${e}>Unchecked</zds-checkbox>`))},r={render:()=>Q(["enabled","disabled"].map(e=>t`
    ${K(e)}
    <zds-checkbox checked ?disabled=${e==="disabled"}>Checked</zds-checkbox>
    <zds-checkbox indeterminate ?disabled=${e==="disabled"}>Indeterminate</zds-checkbox>
    <zds-checkbox ?disabled=${e==="disabled"}>Unchecked</zds-checkbox>`))},d={render:()=>t`<div @change=${c=>{const b=c.currentTarget,i=b.querySelector("[data-parent]"),l=[...b.querySelectorAll("[data-child]")];c.target===i&&l.forEach(h=>h.checked=i.checked);const p=l.filter(h=>h.checked).length;i.checked=p===l.length,i.indeterminate=p>0&&p<l.length}} style="display:flex;flex-direction:column;align-items:flex-start">
      <zds-checkbox data-parent indeterminate>All toppings</zds-checkbox>
      <div style="display:flex;flex-direction:column;align-items:flex-start;padding-inline-start:var(--space-xl)">
        <zds-checkbox data-child checked>Cheese</zds-checkbox>
        <zds-checkbox data-child>Olives</zds-checkbox>
        <zds-checkbox data-child>Peppers</zds-checkbox>
      </div>
    </div>`},a={render:()=>t`<zds-checkbox checked aria-label="Select row"></zds-checkbox>`},o={render:()=>t`
    <form
      style="display:grid;gap:4px;justify-items:start;font:14px/1.4 system-ui;color:var(--foreground-primary)"
      @submit=${e=>{e.preventDefault();const c=e.currentTarget;c.querySelector("output").textContent=JSON.stringify([...new FormData(c)])}}
    >
      <zds-checkbox name="updates" value="yes" checked>Email me updates</zds-checkbox>
      <zds-checkbox name="extras" value="sms">Text me too</zds-checkbox>
      <zds-checkbox name="terms" required>I accept the terms (required)</zds-checkbox>
      <div style="display:flex;gap:8px;margin-top:8px"><button type="submit">Submit</button><button type="reset">Reset</button></div>
      <output></output>
    </form>`},n={render:()=>t`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
    ${["","mode-dark","ext-companion","ext-companion mode-dark"].map(e=>t`
      <div class=${e} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default);display:flex;flex-direction:column;align-items:flex-start">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">${e||"base / light"}</div>
        <zds-checkbox checked>Checked</zds-checkbox>
        <zds-checkbox indeterminate>Indeterminate</zds-checkbox>
        <zds-checkbox>Unchecked</zds-checkbox>
        <zds-checkbox checked disabled>Disabled checked</zds-checkbox>
      </div>`)}
  </div>`};var x,k,u;m.parameters={...m.parameters,docs:{...(x=m.parameters)==null?void 0:x.docs,source:{originalSource:"{}",...(u=(k=m.parameters)==null?void 0:k.docs)==null?void 0:u.source}}};var z,g,y,f,v;s.parameters={...s.parameters,docs:{...(z=s.parameters)==null?void 0:z.docs,source:{originalSource:"{\n  render: () => grid(SIZES.map(s => html`\n    ${caption(s)}\n    <zds-checkbox size=${s} checked>Checked</zds-checkbox>\n    <zds-checkbox size=${s} indeterminate>Indeterminate</zds-checkbox>\n    <zds-checkbox size=${s}>Unchecked</zds-checkbox>`))\n}",...(y=(g=s.parameters)==null?void 0:g.docs)==null?void 0:y.source},description:{story:"The box changes size; the 40 by 40 touch target and the label's type do not.",...(v=(f=s.parameters)==null?void 0:f.docs)==null?void 0:v.description}}};var $,S,C,T,E;r.parameters={...r.parameters,docs:{...($=r.parameters)==null?void 0:$.docs,source:{originalSource:'{\n  render: () => grid(["enabled", "disabled"].map(st => html`\n    ${caption(st)}\n    <zds-checkbox checked ?disabled=${st === "disabled"}>Checked</zds-checkbox>\n    <zds-checkbox indeterminate ?disabled=${st === "disabled"}>Indeterminate</zds-checkbox>\n    <zds-checkbox ?disabled=${st === "disabled"}>Unchecked</zds-checkbox>`))\n}',...(C=(S=r.parameters)==null?void 0:S.docs)==null?void 0:C.source},description:{story:"Every value, enabled and disabled. Hover a row or Tab through for the interactive states.",...(E=(T=r.parameters)==null?void 0:T.docs)==null?void 0:E.description}}};var I,q,w,A,D;d.parameters={...d.parameters,docs:{...(I=d.parameters)==null?void 0:I.docs,source:{originalSource:`{
  render: () => {
    const sync = (e: Event) => {
      const root = e.currentTarget as HTMLElement;
      const parent = root.querySelector<HTMLElement & {
        checked: boolean;
        indeterminate: boolean;
      }>("[data-parent]")!;
      const kids = [...root.querySelectorAll<HTMLElement & {
        checked: boolean;
      }>("[data-child]")];
      if (e.target === parent) kids.forEach(k => k.checked = parent.checked);
      const n = kids.filter(k => k.checked).length;
      parent.checked = n === kids.length;
      parent.indeterminate = n > 0 && n < kids.length;
    };
    return html\`<div @change=\${sync} style="display:flex;flex-direction:column;align-items:flex-start">
      <zds-checkbox data-parent indeterminate>All toppings</zds-checkbox>
      <div style="display:flex;flex-direction:column;align-items:flex-start;padding-inline-start:var(--space-xl)">
        <zds-checkbox data-child checked>Cheese</zds-checkbox>
        <zds-checkbox data-child>Olives</zds-checkbox>
        <zds-checkbox data-child>Peppers</zds-checkbox>
      </div>
    </div>\`;
  }
}`,...(w=(q=d.parameters)==null?void 0:q.docs)==null?void 0:w.source},description:{story:"A parent box that reflects its children: indeterminate when some are checked.",...(D=(A=d.parameters)==null?void 0:A.docs)==null?void 0:D.description}}};var F,L,P,U,H;a.parameters={...a.parameters,docs:{...(F=a.parameters)==null?void 0:F.docs,source:{originalSource:'{\n  render: () => html`<zds-checkbox checked aria-label="Select row"></zds-checkbox>`\n}',...(P=(L=a.parameters)==null?void 0:L.docs)==null?void 0:P.source},description:{story:"No label: the control alone, at its 40 by 40 target. Name it another way.",...(H=(U=a.parameters)==null?void 0:U.docs)==null?void 0:H.description}}};var O,M,N,j,R;o.parameters={...o.parameters,docs:{...(O=o.parameters)==null?void 0:O.docs,source:{originalSource:`{
  render: () => html\`
    <form
      style="display:grid;gap:4px;justify-items:start;font:14px/1.4 system-ui;color:var(--foreground-primary)"
      @submit=\${(e: SubmitEvent) => {
    e.preventDefault();
    const f = e.currentTarget as HTMLFormElement;
    f.querySelector("output")!.textContent = JSON.stringify([...new FormData(f)]);
  }}
    >
      <zds-checkbox name="updates" value="yes" checked>Email me updates</zds-checkbox>
      <zds-checkbox name="extras" value="sms">Text me too</zds-checkbox>
      <zds-checkbox name="terms" required>I accept the terms (required)</zds-checkbox>
      <div style="display:flex;gap:8px;margin-top:8px"><button type="submit">Submit</button><button type="reset">Reset</button></div>
      <output></output>
    </form>\`
}`,...(N=(M=o.parameters)==null?void 0:M.docs)==null?void 0:N.source},description:{story:"Inside a form: submits value under name when checked; required blocks submit; Reset restores.",...(R=(j=o.parameters)==null?void 0:j.docs)==null?void 0:R.description}}};var J,W,Z,_,B;n.parameters={...n.parameters,docs:{...(J=n.parameters)==null?void 0:J.docs,source:{originalSource:`{
  render: () => html\`<div style="display:grid;gap:12px;grid-template-columns:repeat(auto-fit,minmax(220px,1fr))">
    \${["", "mode-dark", "ext-companion", "ext-companion mode-dark"].map(cls => html\`
      <div class=\${cls} style="padding:16px;border-radius:8px;background:var(--surface-page);color:var(--foreground-primary);border:1px solid var(--border-default);display:flex;flex-direction:column;align-items:flex-start">
        <div style="font:500 12px/1.4 system-ui;margin-bottom:8px;opacity:.7">\${cls || "base / light"}</div>
        <zds-checkbox checked>Checked</zds-checkbox>
        <zds-checkbox indeterminate>Indeterminate</zds-checkbox>
        <zds-checkbox>Unchecked</zds-checkbox>
        <zds-checkbox checked disabled>Disabled checked</zds-checkbox>
      </div>\`)}
  </div>\`
}`,...(Z=(W=n.parameters)==null?void 0:W.docs)==null?void 0:Z.source},description:{story:"Theming is a class, at any level.",...(B=(_=n.parameters)==null?void 0:_.docs)==null?void 0:B.description}}};const se=["Playground","Sizes","States","ParentAndChildren","WithoutLabel","InAForm","ThemingCascade"];export{o as InAForm,d as ParentAndChildren,m as Playground,s as Sizes,r as States,n as ThemingCascade,a as WithoutLabel,se as __namedExportsOrder,ce as default};
