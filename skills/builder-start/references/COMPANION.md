# A Companion DS design or repo

The Zebra Companion Design System is a separate system with its own Figma
library, components, tokens and plugin. When the design or the repo is
Companion DS, the builder skills keep doing the build (reading the design,
the repo's style, the fidelity steps, the design check). The component and
token side is handed to the `companion-ds` plugin.

This is not the Companion colour extension of the Zebra library
(`ext-companion`). A Zebra design in the Companion colours is still a Zebra
design and is built as usual.

## 1. Check, once

Skip the check when `zebra-build/PROJECT.md` already names Companion DS in
its Rules for this repo: the hand-over is done, follow the record.

| Sign | How it is read |
|---|---|
| The repo builds with Companion DS | the survey prints "Companion DS in use": the `@zebra/companion-ds` or `companion_ds` package, or a `companion-ds/PROJECT.md` |
| The design is from the Companion DS library | `scan-library.js` in the `builder-figma-to-code` skill's `scripts` folder, run on the frame through the Figma MCP's `use_figma` tool. It is read-only and answers `companion`, `zebra`, `mixed` or `other` |

Run the scan only when there is a Figma link. Never ask the developer which
library a design uses: the scan answers it.

| The design | The repo | Do |
|---|---|---|
| `companion` | Companion DS, or no interface library recorded yet | hand over (step 2) |
| `companion` | recorded as `zebra` or `zebra-plus-legacy` | stop and ask once: the design is Companion DS and this repo builds with the Zebra packages. Hand over only on a yes, and change the record's case to `own-library` |
| `zebra` or `other`, or no design | Companion DS | hand over (step 2). The plugin's map gives the Companion part for each Zebra one |
| `mixed` | Companion DS | hand over (step 2) |
| `mixed` | anything else | build as usual, and list the Companion DS parts in the report |
| `zebra` or `other`, or no design | anything else | build as usual. This file no longer applies |

## 2. Hand over

1. **Check the plugin is there.** The `companion-zebra-bridge` skill must be
   available (`companion-ds:companion-zebra-bridge`). If it isn't, ask once,
   with the question prompt, saying what you found ("This is a Companion DS
   design. Its components and tokens come from the companion-ds plugin,
   which isn't installed here."):

   - **Install it and build with Companion DS**
   - **Build without it:** "With this repo's own parts only. Companion
     components are not guessed at; each is reported as no match."

   On a yes, install only this plugin:

   ```bash
   claude plugin marketplace add zebratechnologies/Companion-Design-System-Components
   claude plugin install companion-ds@companion-ds
   ```

   Its skills may not show in this session yet. Then read them as files
   from the installed plugin's `skills` folder (under
   `~/.claude/plugins/marketplaces/companion-ds/plugin/companion-ds/`) and
   go on. If the install fails (no access to the repository, or no `claude`
   command here), say so with the two commands and stop: do not build with
   Zebra components or guess at Companion ones.

   On **Build without it**, build as an `own-library` repo, never add a
   Zebra package, and say in the report that the plugin was declined. Don't
   ask again for this repo: note the answer in `zebra-build/PROJECT.md`.

2. **Run `companion-zebra-bridge`.** It runs `companion-start` when the repo
   has no `companion-ds/PROJECT.md`, writes or corrects
   `zebra-build/PROJECT.md` with the case `own-library`, and adds the
   Companion rules to it. Don't write the record yourself first, and skip the
   "How is this repo built?" question: the bridge settles it.

3. **Carry on with the build**, in the skill the developer started with. The
   repo is now an `own-library` repo whose own library is Companion DS.

## 3. What changes in the build

| Part of the build | Who decides |
|---|---|
| Which component and props, which token | the Companion plugin: one component's `spec.md`, its `tokens.flat.json`, and its `bridge/zebra-map.md` for a Zebra part |
| A part Companion DS doesn't have | the plugin's `companion-custom-component` skill, never a free lookalike |
| A Companion component missing on this technology | the plugin's `companion-build-from-spec` skill |
| Reading the design, pictures, spacing, text, dividers | the builder skill, as written |
| The repo's coding style | `zebra-build/PROJECT.md`, as always |
| Measuring the result | `builder-design-check`, as always |

On a Companion DS design the layers already carry Companion names, so no
lookup is needed: use the component and token of the same name. Read what a
component is and does from the Companion plugin's spec, not from this
plugin's component docs, and don't read this plugin's `DESIGN.md` for it.

Where the design and a Companion spec disagree on a system component, the
component is not restyled. Report it as a deviation.

## 4. Check the build, always

The hand-over changes where the parts come from, not who checks the result.
After every build, whatever the Companion plugin's skills already checked:

1. **Run `builder-design-check`** against the frame or the handoff, and fix
   and rerun until no gap is left that can be closed. A gap in layout,
   order, spacing between parts, words, pictures, or which component and
   variant was used is fixed. A gap inside a Companion component (its
   height, corners, colours, type) is left as its spec says and listed as
   "differs from the design by spec", with the two values.
2. **Look once, side by side**, as the `builder-figma-to-code` skill's
   `references/FIDELITY.md` step 5 says, in light and dark.
3. **Run the repo's lint and tests** from the record, then the plugin's
   `companion-audit` when the build added components.

## 5. Report

Add to the builder's report: that the build was handed to Companion DS and
why (the scan's verdict, or the sign in the repo), what the bridge added to
`MAP.md`, the result of the design check, every gap left by spec, custom
components added, and Companion DS gaps.
