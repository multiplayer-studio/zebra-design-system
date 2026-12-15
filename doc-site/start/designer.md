# Getting started as a designer

For designers who want to build prototypes, review work, or try an idea out in real components. You work by talking to Claude Code. You never touch a package manager.

## Set up once

Open a terminal and paste these two lines. Your GitHub account needs access to the Zebra repo.

```bash
claude plugin marketplace add "https://github.com/multiplayer-studio/zebra-design-system.git#main"
claude plugin install zebra-design-system@zebra-design-system
```

The plugin gives Claude the Zebra components, tokens, UX patterns and the skills named below. Each skill loads when your request matches it.

## Build a prototype

Make an empty folder, open Claude Code in it, and describe the screen. The `designer-prototype` skill builds it from the real components and publishes it as a private claude.ai link you can share.

> Prototype a parcel-tracking dashboard: status cards, a shipments table and a details panel. Publish it as an artifact I can share.

The first time, `designer-project-onboarding` asks how you want to start: from nothing, from a Figma design, or from a codebase. It saves what it learns in a `zebra-context` folder, so later prototypes match the product.

Keep talking to refine it: "make the table denser", "show the empty state", "try it in dark". Claude republishes to the same link.

## Try an idea

You don't need a finished design. Describe the idea in words, paste a Figma link, or drag in a sketch, a whiteboard photo or a screenshot of an old tool.

> Rebuild this on the Zebra system. Keep the layout and intent, but replace every element with our components, colours and type.

Claude names anything it could not match to a component, so you know what was interpreted.

To give the project its own brand colour or font, ask for a theme. `designer-theme` builds one and checks its contrast in every mode.

## Review work

- **Check a product against the UX rules.** Ask for a UX audit. `shared-ux-audit` checks any product against the [Patterns](../../patterns/README.md), whatever it is built with.
- **Check both themes.** Ask Claude to switch what it built to dark. Something that only breaks in dark means an off-system value got in.
- **Check what exists.** Ask `/zebra-components` before asking for something new: "is there a stepper?", "what flavours does Button have?"

## Hand off to developers

When a prototype is ready, ask for a handoff. `designer-handoff` writes a build spec of every change since the last handoff: each component with its props, every token, state and behaviour. A developer's Claude builds from it exactly.

## Where to look things up

- [Components](status.html): every component, live, with its usage and properties.
- [Foundations](colors.html): colour, type, spacing, sizes and icons.
- [Patterns](../../patterns/README.md): how screens are composed and behave.
- [Tools](section.html?s=tools): every skill and command.
