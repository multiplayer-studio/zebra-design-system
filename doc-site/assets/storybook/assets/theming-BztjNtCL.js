import{j as e,M as i}from"./index--m0Wy8XC.js";import{useMDXComponents as r}from"./react-C5aZdt3z.js";import"./iframe-xeOwIJMa.js";import"./_commonjsHelpers-Cpj98o6Y.js";import"./index-Ca4lBP7z.js";import"./index-Bhqu_tAV.js";function t(s){const n={code:"code",em:"em",h1:"h1",h2:"h2",li:"li",p:"p",pre:"pre",strong:"strong",ul:"ul",...r(),...s.components};return e.jsxs(e.Fragment,{children:[e.jsx(i,{title:"Theming/How it works"}),`
`,e.jsx(n.h1,{id:"theming",children:"Theming"}),`
`,e.jsx(n.p,{children:`Theming is a class. There is no provider, no JavaScript, and nothing re-renders
when a theme changes.`}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<button class="ext-companion mode-dark">Label</button>
`})}),`
`,e.jsxs(n.p,{children:["Put ",e.jsx(n.code,{children:"ext-*"})," and ",e.jsx(n.code,{children:"mode-*"}),` on any element and every token resolves differently
for that element and everything inside it — including inside component shadow
roots, because CSS custom properties inherit through them.`]}),`
`,e.jsx(n.h2,{id:"the-layers",children:"The layers"}),`
`,e.jsxs(n.p,{children:[`Tokens are emitted in the same layering Figma uses, and each layer references
the one below with `,e.jsx(n.code,{children:"var()"}),` rather than a flattened value. That is what makes a
one-line override re-theme everything downstream of it.`]}),`
`,e.jsxs(n.p,{children:[`| Layer | Custom property | Example |
|---|---|---|
| primitives | `,e.jsx(n.code,{children:"--primitives-*"})," | ",e.jsx(n.code,{children:"--primitives-color-brand-main-60: #1f69ff"}),` |
| palette | `,e.jsx(n.code,{children:"--palette-*"})," | ",e.jsx(n.code,{children:"--palette-brand-primary-default: var(--primitives-color-brand-main-60)"}),` |
| semantics | `,e.jsx(n.em,{children:"unprefixed — the public API"})," | ",e.jsx(n.code,{children:"--interactive-primary-background-default: var(--palette-brand-primary-default)"}),` |
| size / typography | `,e.jsx(n.em,{children:"unprefixed — the public API"})," | ",e.jsx(n.code,{children:"--control-sm"}),", ",e.jsx(n.code,{children:"--label-medium-font-size"})," |"]}),`
`,e.jsxs(n.p,{children:["Use the ",e.jsx(n.strong,{children:"unprefixed"}),` names in component CSS. Never reach past them to a
palette or primitive: that is what breaks theming.`]}),`
`,e.jsx(n.h2,{id:"what-a-class-actually-changes",children:"What a class actually changes"}),`
`,e.jsxs(n.ul,{children:[`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"mode-dark"})," / ",e.jsx(n.code,{children:"mode-light"}),` redeclare only the palette entries that differ
between the two — 79 of 90. Semantics are mode-free, so they never need a
second copy.`]}),`
`,e.jsxs(n.li,{children:[e.jsx(n.code,{children:"ext-companion"})," redeclares the 6 palette entries companion overrides."]}),`
`]}),`
`,e.jsxs(n.p,{children:["Because the layers reference each other, overriding ",e.jsx(n.code,{children:"--palette-brand-primary-default"}),`
alone silently re-themes every semantic token that points at it — background,
border, foreground, hover, pressed, focus — across every component.`]}),`
`,e.jsx(n.h2,{id:"combining-them",children:"Combining them"}),`
`,e.jsx(n.p,{children:"The generated selectors cover the three ways the classes can meet:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-css",children:`.ext-companion.mode-dark,     /* same element   */
.mode-dark .ext-companion,    /* mode outside   */
.ext-companion .mode-dark     /* extension outside */
`})}),`
`,e.jsx(n.p,{children:"So all of these work:"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-html",children:`<html class="mode-dark">            <div class="ext-companion">…</div>
<div class="ext-companion">         <section class="mode-dark">…</section>
<button class="ext-companion mode-dark">Label</button>
`})}),`
`,e.jsxs(n.p,{children:[`To switch back inside a themed subtree, use the explicit counterpart —
`,e.jsx(n.code,{children:"mode-light"})," — rather than relying on removing a class."]}),`
`,e.jsx(n.h2,{id:"size-modes",children:"Size modes"}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"size"})," and ",e.jsx(n.code,{children:"typography"})," have five modes, exposed as ",e.jsx(n.code,{children:"bp-*"}),` classes. One applies
at a time.`]}),`
`,e.jsxs(n.p,{children:[`| Mode | Class | What it is for |
|---|---|---|
| Desktop | none (the default) | The base scale. |
| Tablet | `,e.jsx(n.code,{children:"bp-tablet"}),` | Tablet widths. |
| Mobile | `,e.jsx(n.code,{children:"bp-mobile"}),` | Phone widths. |
| Condensed | `,e.jsx(n.code,{children:"bp-condensed"}),` | Dense screens: smaller controls and type. |
| Gloved | `,e.jsx(n.code,{children:"bp-gloved"})," | Gloved hands: a 64px minimum target, with larger controls and type. |"]}),`
`,e.jsxs(n.p,{children:["In the toolbar they are the ",e.jsx(n.strong,{children:"Size"})," menu."]}),`
`,e.jsxs(n.p,{children:["They are ",e.jsx(n.strong,{children:"not"}),` wired to media queries, because the breakpoint widths
themselves are not in the token file — `,e.jsx(n.code,{children:"scale/container/*"}),` gives the container
widths, not the min-widths to switch at. Supply those and the generator can
emit media queries instead.`]}),`
`,e.jsx(n.h2,{id:"regenerating",children:"Regenerating"}),`
`,e.jsx(n.pre,{children:e.jsx(n.code,{className:"language-bash",children:`pnpm run tokens         # tokens/ -> src/tokens/*.css
pnpm run check:theming  # asserts the cascade still resolves correctly
`})}),`
`,e.jsxs(n.p,{children:[e.jsx(n.code,{children:"src/tokens/*.css"})," is generated. Edit ",e.jsx(n.code,{children:"tokens/"})," (via the ",e.jsx(n.strong,{children:"zebra-figma-token-export"}),`
skill) and re-run, never the CSS.`]})]})}function m(s={}){const{wrapper:n}={...r(),...s.components};return n?e.jsx(n,{...s,children:e.jsx(t,{...s})}):t(s)}export{m as default};
