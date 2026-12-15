# Getting started as a system manager

For the people who run the system: updating foundations (tokens, icons, type), building an experimental component, or shipping a new component or theme.

## Set up once

You work in the repo itself. You need Node 24, Google Chrome for the checks, and Python 3 for token exports.

```bash
corepack enable        # once, provides pnpm
pnpm install
```

The work runs through Claude Code skills in `.claude/skills/`. Skills that touch Figma need the Figma MCP connected. The REST token export and the icon font also need a `.env` file. See [The repository](../../README.md#common-workflows).

Figma holds the design. The skills read it into tokens, icons and specs, and the three libraries are built from those.

## Update foundations

**Tokens and type.** Colours, sizes, spacing and text styles are all tokens.

1. Run `/zebra-figma-token-export`. It updates `tokens/`.
2. Rebuild the CSS with `pnpm run tokens` in each of the three library packages.
3. Run `/zebra-figma-token-documenter` to bring the Figma Tokens page in step and log the change.

**Icons.** In `packages/icons`, run `pnpm run generate:dry` first, then `pnpm run generate`. Existing codepoints never move, and all three libraries read the icons from this package.

Never edit generated files: token CSS, `tokens/` or the icon output. Change the source and regenerate.

## Build an experimental component

An experimental component is code with no spec yet. It appears under `Experimental/` in Storybook and must not be used in product.

To put one in front of design, run `experimental-figma-build`. It drafts the component in Figma for review. It only works for experimental components, and only on a Figma branch.

Once the design is agreed in Figma, ship it as a real component, below.

## Ship a new component

1. **Extract the spec.** Run `zebra-figma-component-spec` with the Figma page link. It writes `specs/<component>/`.
2. **Build it** from the spec with `zebra-web-components`, `zebra-react-baseui` and `zeta-web-components`.
3. **Check it.** Run `pnpm run check` in each package, run the visual audit, and open the story to look at it. The commands are in [The repository](../../README.md#checks).
4. **Version it.** Commits follow Conventional Commits. [Contributing](../../CONTRIBUTING.md) and [Versioning](../../VERSIONING.md) say which bump a change needs.

[Status overview](status.html) shows where every component stands in Figma, as a spec, and in each library.

## Ship a new theme

**A brand in the system**, like Companion, is an extension collection in Figma. The token export writes only what it overrides to `tokens/extensions/`, and rebuilding the CSS adds its `.ext-<name>` class. The token documenter adds it to the Extensions section of the Figma Tokens page.

**A theme for one project** does not change the system. The project runs `zebra-theme` against its installed tokens. See [Project themes](../../DISTRIBUTION.md#project-themes).

## Where to look things up

- [The repository](../../README.md): layout, Storybook, checks and rules.
- [What's new](whats-new.html): every release of each package.
- [Tools](section.html?s=tools): every skill, including the ones for maintaining the system.
