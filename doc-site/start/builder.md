# Getting started as a builder

For developers who turn finished designs into code, build from a handoff spec, or refine and audit existing work.

## Set up once

Install the plugin. Your GitHub account needs access to the Zebra repo.

```bash
claude plugin marketplace add "https://github.com/multiplayer-studio/zebra-design-system.git#main"
claude plugin install zebra-design-system@zebra-design-system
```

Then open Claude Code in your repo and ask to start building with the Design System. `builder-start` asks one short question to pick the path. The first time, it also records how the repo is built in a `zebra-build` folder: its own component library, the Zebra packages, or the Zebra packages next to older ones.

To wire a project to the packages, or fix what is missing, run `/zebra-setup`.

## Pick a library

Three libraries share the same designs, tokens and icons. Which one you use depends on the app.

| Library | Use it for | Package |
|---|---|---|
| React | React apps | [`@zebra-design-system/react-baseui`](../../packages/react-baseui/README.md) |
| Web components | Any other stack, or plain pages | [`@zebra-design-system/web-components`](../../packages/web-components/README.md) |
| Zeta Web | Apps already on the legacy Zeta library | [`@zebra-design-system/zeta-web`](../../packages/zeta-web/README.md) |

[Tokens](../../packages/tokens/README.md) and [icons](../../packages/icons/README.md) are their own packages, and so are the [UX patterns](../../patterns/README.md). [Distribution](../../DISTRIBUTION.md) says how they are installed today.

## Build from a finished design

Give Claude the Figma link. `builder-figma-to-code` turns the design into working screens, in a repo on the Zebra packages or one that keeps its own component library.

No design yet? Describe the screen in words and `builder-ui` designs it from the brief.

## Build from a handoff spec

Point Claude at the designer's handoff folder. `builder-handoff-to-code` reads its `spec.md` and builds every part exactly as specified, in your repo's own coding style, then marks what is built.

## Refine or audit existing work

- **Does it match the design?** `builder-design-check` measures a built screen against its Figma frame, handoff or prototype and lists every difference, then fixes the gaps and checks again.
- **Does it follow the UX rules?** `shared-ux-audit` checks any product against the [Patterns](../../patterns/README.md).
- **Moving an older app over?** `builder-migrate` moves it onto the system a screen or a component at a time.

## Rules to build by

- **Tokens, never values.** Components read semantic tokens only.
- **Ask what exists first.** `/zebra-components` answers from the catalog for your installed version.
- **Theme with CSS.** Mode, brand and size are classes on any ancestor. See [Theming](../../README.md#theming).
- **Report gaps.** When Claude names a missing component, token or icon, send it to the design system team.

The full rules are in [Design rules](../../DESIGN.md).

## Where to look things up

- [Components](status.html): properties, behaviour, accessibility and the change log of each.
- [Foundations](colors.html): every token, with its CSS variable.
- [Tools](section.html?s=tools): every skill and command.
