# @zebra-design-system/patterns

## 0.6.0

### Minor Changes

- 2a76ebc: Adds the first whole-screen composition, Capture with the camera, and three blocks it is built from: Capture header, Viewfinder and Capture controls. It follows rule 1.131: the camera view fills the screen, with the header and controls over it. No rule is added or changed.

## 0.5.1

### Patch Changes

- `zebra.md`: compact density is `bp-condensed` on an ancestor. The line still named `bp-desktop-compact` and the
  `ext-condensed` extension, both removed in tokens 0.4.0 and 0.4.1.

## 0.5.0

### Minor Changes

- 49 new pattern rules across nine packs, including screen transitions (8.115 to 8.119), toasts (4.98 to 4.100) and thumb reach on handhelds (5.88). Eight blocks join the compositions as reference ideas: Dialog, Sheet, Side panel, Toast, Notice, System banner, Menu and Error summary. Rules 1.106, 6.22 and 10.63 each gain an exception for a new rule.

## 0.4.0

### Minor Changes

- The skills are renamed for who they are for. Designer skills: `designer-prototype`, `designer-project-onboarding`, `designer-theme`, `designer-handoff`. Builder skills: `builder-figma-to-code`, `builder-ui`. Shared skills: `shared-ux-patterns`, `shared-ux-audit`. The old `zebra-*` names no longer work. Running `npx zebra-skills` (or `npx zebra-patterns-skills`) again installs the new names and removes the old copies.

## 0.3.0

### Minor Changes

- Compositions are reference ideas, never rules, and the set starts again from empty. The seven screen recipes and the organisms drafted in 0.2.0 are removed, with their rows in `zebra.md`; `graph.json` ships with no recipes until new compositions are added. The spacing steps stay. The `zebra-ux-patterns`, `zebra-ux-audit` and `zebra-prototype` skills use a composition as a starting point to adapt when there is one, and compose from the numbered rules when there is none. An audit never reports a difference from a composition as a finding.

### Patch Changes

- READMEs: in the repository, the `zebra-pattern-ingest` skill adds rules and keeps the pattern files and compositions organised. No rule changed.

## 0.2.0

### Minor Changes

- Compositions: seven screen recipes by the person's job, the organisms they are built from and the spacing steps between them, as hand-edited Markdown in `compositions/`. Packaging writes them to `graph.json` with the Zebra binding, and guards every organism, neighbour, spacing step and rule number they name.
