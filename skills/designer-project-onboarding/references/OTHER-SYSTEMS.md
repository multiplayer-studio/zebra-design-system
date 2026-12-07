# A source built on another Zebra system

Some sources are built on a sister system that has its own plugin: its own
components, tokens, icons and specs. For those, the designer can choose to
build prototypes with that system's own parts, read from its plugin, instead
of the Design System's.

This is a kind of off-system build with a much better source: the system's
own specs and tokens, not a reading of the frames.

The sister system supplies the parts. This skill still runs the job: it
reads the source, builds the page, and checks the result against the source
when the build is done (step 5). The other system's plugin never replaces
those checks.

## The systems

| System | Figma sign | Repo sign | Its plugin is here when |
|---|---|---|---|
| **Companion DS** (`companion-ds`) | `scripts/scan-library.js` answers `companion` on the frames being built | the survey prints "Companion DS in use" | the `companion-components` skill is available (`companion-ds:companion-components`) |

Companion DS is not the Companion colour extension of the Design System. A
design in the Companion colours that is built from the Design System's
library scans as `zebra`, and is handled as SKILL.md step 4 says.

## 1. Is it an option? Find out silently

Do this inside the quick look (SKILL.md step 3a). It costs one scan or
nothing, and the designer is not told about it.

It is an option when the source is built on the system. Whether its plugin
is here only changes how the option is worded:

1. **The source is built on the system.** A Figma design: run
   `scripts/scan-library.js` from this skill's folder on the frames being
   built, through the Figma MCP's `use_figma` tool (read-only; set `NODE_ID`
   first). A codebase: the survey's "Companion DS in use" section. A `mixed`
   scan is not a yes.
2. **The system's plugin is available in this session.** Look at the skills
   you have. Don't install anything yet.

| Source on the system | Plugin here | Do |
|---|---|---|
| yes | yes | offer it (step 2) |
| yes | no | offer it, saying it installs the plugin first (step 2). Install only when the designer picks it |
| no | either | say and ask nothing about it. This file no longer applies |

On the free exploration path there is no source, so it is not offered.

## 2. Offer it, in the question already being asked

Don't add a dialog. Add one option to the "match its look" question
(SKILL.md step 3b), listed first, and say what you found in the question's
own lines: "This design is built from the Companion DS library."

- **Build with Companion DS:** "Built from Companion DS's own parts and
  colours, as that system describes them. It follows Companion DS, not the
  Design System."

When the plugin isn't installed, the same option says so, and picking it is
the designer's yes to installing:

- **Build with Companion DS:** "Built from Companion DS's own parts and
  colours, as that system describes them. It follows Companion DS, not the
  Design System. I'll install the Companion DS plugin first."

The other two options stay as they are. Offer no recommendation: it is the
designer's call. Ask once per project.

### Installing the plugin

Only after the designer picked the option, and only this plugin:

```bash
claude plugin marketplace add zebratechnologies/Companion-Design-System-Components
claude plugin install companion-ds@companion-ds
```

- **It installed.** Its skills may not show in this session yet. Then read
  them as files from the installed plugin's `skills` folder (under
  `~/.claude/plugins/marketplaces/companion-ds/plugin/companion-ds/`), and
  carry on. Say in one line that it was installed.
- **It didn't** (no access to the repository, or no `claude` command here).
  Say so in one plain line with the two commands, record it in Decisions,
  and go back to the question with the two usual options. Don't try again
  for this project unless the designer asks.

## 3. When the designer picks it

This was the last question. Skip SKILL.md steps 4 and 5, save, say in one
line what was saved, and build.

Record in `PROJECT.md`:

```yaml
level: off-system
system: companion-ds
library: companion-ds <the plugin's version, from its content/versions.json>, read from the companion-ds plugin
look: match
modes: [light, dark]           # Light-AA and Dark-AA. Higher contrast is Light-AAA
```

Add a line to Decisions with the date.

## 4. How its prototypes are built

`OFF-SYSTEM.md` applies, with the plugin in place of a library loaded from
the web. Reach the plugin's content through its skills; open one file per
need, never the whole content folder.

| Need | Where it comes from | Where it is kept |
|---|---|---|
| What exists, and which part fits | the `companion-components` skill: its index, then one component's docs | a row in `COMPONENTS.md` |
| Colours, spacing, corners, type, shadows | the `companion-tokens` skill: the plugin's `tokens.css`, copied unchanged with a first line naming the plugin's version | `zebra-context/tokens.css` |
| Font and icons | the plugin's font files (IBM Plex Sans) and icon set. Copy only the icons used, as inline SVG | the prototype's `assets/` |
| A Companion component | built once from its `spec.md`, as the `companion-build-from-spec` skill's steps 2 and 3 say: every variant and state, checked in light and dark | `zebra-context/components.css`, class named after the Companion name |
| A part Companion DS doesn't have | the `companion-custom-component` skill's steps 1 to 3: check nothing fits, apply its 80/20 rule, build it from Companion tokens only | `zebra-context/components.css`, and a row in `COMPONENTS.md` with Match set to custom |

Rules that differ from a plain off-system build:

- **The spec decides, not the frame.** Where the design and a Companion spec
  disagree on a system component, the component is not restyled. Build it
  as specified and report the difference.
- **The record stays in `zebra-context`.** The plugin's skills keep their
  own record in a `companion-ds` folder, for an app's code. A prototype is
  not the app: don't run `companion-start`, and don't write or change a
  `companion-ds` folder. Use `COMPONENTS.md` where those skills say ledger.
- **The 80/20 share is counted from `COMPONENTS.md`.** If a custom part
  would take the project past 20%, ask the one question that skill asks,
  and record the answer in Decisions.
- **The UX patterns still apply**, as `OFF-SYSTEM.md` says. Where a
  Companion spec disagrees with a pattern that starts "By default", follow
  Companion and say so.
- **Never mix** the Design System's components into these prototypes.

## 5. Check every build, always

Run both checks after every build, whatever the sister system's own skills
already checked. A component passing its spec's checklist says the part is
right; it says nothing about the screen.

1. **Parity with the source.** Follow `SOURCE-PARITY.md` section 2: save
   the reference for each screen before building it (the Figma frame's
   values, or the codebase's), mark the parts with `data-parity`, run
   `scripts/parity.mjs`, fix the gaps and run it again until none is left
   that can be closed.

   | The gap is in | Do |
   |---|---|
   | layout, order, nesting, spacing between parts, sizes of regions, words, pictures | fix it. Never ask |
   | which component or variant was used | fix it: use the one the source uses |
   | the inside of a Companion component: its height, corners, colours, type | leave the component as its spec says. List it as "differs from the design by spec" |
   | a part built for the project | fix it to match the source, with Companion tokens only |

2. **The look.** Run part 2 of the `designer-prototype` skill's
   `references/VISUAL-REVIEW.md` on every screen, in light and dark:
   capture, look in its five passes, measure, fix, capture again. With a
   Figma source, compare each screen with its frame at the frame's width
   first.

3. **Report**, without asking: the parity result for each screen, what the
   look review changed, every gap left "by spec" with the two values, the
   custom parts, and the Companion DS gaps. The gaps left by spec are
   feedback for the Companion DS team and for the designer of the source.

## 6. Later builds

- Read `PROJECT.md`. `system: companion-ds` means this file applies and
  nothing is asked again.
- **The plugin has a newer version** than `library` records: say so in one
  line, update the line, refresh `tokens.css`, and re-check only the
  components whose spec changed.
- **The plugin is no longer here:** build from what is saved in
  `zebra-context`. Only when a build needs a Companion component that isn't
  built yet, say once that it needs the `companion-ds` plugin
  (`/plugin marketplace add zebratechnologies/Companion-Design-System-Components`,
  then `/plugin install companion-ds@companion-ds`), and leave that part out.

## 7. Handing off

`designer-handoff` names each part by its Companion name, so the developers'
builder skills hand the build to the same plugin.
