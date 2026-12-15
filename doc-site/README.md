# Zebra Design System site

The docs site for the Zebra Design System. It shows:

- **Getting started**, in three groups: designer, builder and system manager. Each has its own guide (`start/*.md`), with the package READMEs under Builder and the repo's `README.md` under System manager, plus **What's new**
- **Guides**, from `DESIGN.md`, `DISTRIBUTION.md`, `CONTRIBUTING.md` and `VERSIONING.md`
- **Patterns**, from the UX patterns in `patterns/`
- **Foundations** (color, type, spacing, radius, elevation, motion, sizes) from `tokens/`, and **Icons** from `packages/icons`
- **Components**, one page per spec in `specs/`, with a live playground, a **Status overview**, and a change log for code, spec and Figma
- **Tools**, the Claude Code skills and commands

**The site has no words or values of its own.** Everything comes from this repo, and one thing from Figma: each component's Change Log. The site only changes how they look. To change any text, edit the source file, then refresh the site. Never edit the files in `content/` by hand. The next refresh overwrites them.

It is a separate thing from the Manager's Playbook in `docs/guide/`. Neither replaces the other.

It's a static site: plain HTML, CSS, and JavaScript, with no server code. Everything it shows is already saved in `content/` and `assets/`, so it works as-is.

---

## 1. View it on your computer

You need Python 3 (already on a Mac). From this folder:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open <http://127.0.0.1:8765/index.html>. `--bind 127.0.0.1` keeps it private to your computer.

## 2. Refresh the content

```bash
python3 build.py
```

That reruns every script below except the two slow ones. Add `--storybook` to rebuild the live examples, and `--figma` to re-read the Figma change logs. Then reload the site, and check what changed before you commit.

| To update | Run | Reads | Takes |
| --- | --- | --- | --- |
| Getting started, Guides, Patterns, Tools | `python3 build-docs.py` | The repo's Markdown, and each skill's description | Seconds |
| Color | `python3 build-colors.py` | `tokens/` | Seconds |
| Typography, spacing, radius, border width, elevation, motion, sizes | `python3 build-foundations.py` | `tokens/` | Seconds |
| Icons, and the site's fonts | `python3 build-icons.py` | `packages/icons`, `tokens/fonts` | Seconds |
| Every component page, and Status | `python3 build-components.py` | `specs/`, `docs/components/`, the package changelogs, git history | Seconds |
| What's new | `python3 build-changelog.py` | `packages/*/CHANGELOG.md`, `.changeset/`, `tokens/_docs/changelog.md` | Seconds |
| The live examples | `node build-storybook.mjs` | `packages/web-components` (needs `pnpm install` at the repo root) | About a minute |
| The Figma change logs | `python3 build-figma-log.py` | Figma, over its REST API. It only reads. | Seconds |
| The site's own UI icons (rarely) | `python3 build-site-icons.py` | Phosphor icons, from the web | Seconds |

Only the last two need a connection. `build-figma-log.py` needs `FIGMA_PERSONAL_ACCESS_TOKEN`, from the environment or the repo's `.env`. Never commit, paste, or share the token.

Tokens, icons and specs reach the repo through the export skills (`zebra-figma-token-export`, `zebra-figma-icon-font`, `zebra-figma-component-spec`). Run those first when Figma has changed, then refresh the site.

---

## How the repo maps to the site

| On the site | Comes from |
| --- | --- |
| Getting started tab | Three roles. Each role's guide is `start/designer.md`, `start/builder.md` or `start/manager.md` in this folder; edit those to change the words. The line on each role's tile is `ROLES` in `build-docs.py`. The package READMEs sit under Builder, and `README.md` is "The repository" under System manager. The home page shows the same three tiles. |
| Guides tab | `DESIGN.md`, `DISTRIBUTION.md`, `CONTRIBUTING.md`, `VERSIONING.md` |
| Patterns tab | `patterns/README.md` is the overview. Each numbered pattern, the reference files and the compositions are pages. |
| Tools tab | The first sentence of each skill's and command's own description |
| Any page | One Markdown file. `PAGES` in `build-docs.py` says which file is which page. |

Every page says which file it comes from and links to it. Links between repo files become links between site pages. Other repo paths open on GitHub.

**To add a page,** add a line to `PAGES` in `build-docs.py` and run it. New numbered patterns and new compositions are picked up on their own.

### What the site changes

The text is the same as the file. These are the places where it looks different:

| In Markdown | On the site |
| --- | --- |
| A list of `- [Page](link): description` | Cards |
| `###` groups inside a section | Cards on overviews, accordions on pages |
| A list of `**Term:** definition` (12 or more) | A term list with a filter box |
| `- [ ]` items | Checkboxes with a progress count |
| A code block | Gets a Copy button |
| An image | Shown in a grey frame |

Longer pages also get an "On this page" list on the right.

## Components

Each spec in `specs/` gets a page. `component.html` shows them all.

| Part of the page | Comes from |
| --- | --- |
| Description and the Usage, Properties, Behaviour and Accessibility tabs | `docs/components/<name>.md`, which is generated from the spec. A spec with no usage doc (the badges, Card) is read directly. |
| Playground | The component's stories in `packages/web-components/stories/`, built into `assets/storybook/`. Brand, mode and size mode are passed to the story. Properties appear when the story takes them and the spec lists their values. |
| Where it is built | A library counts as "From spec" when its source names the spec, the rule the Manager's Playbook uses |
| Change log, **Code** | The entries in the three libraries' `CHANGELOG.md` that name the component, and unreleased changesets. When none names it, the commits that changed its source. |
| Change log, **Spec** | The commits that changed the spec |
| Change log, **Figma** | The Change Log on the component's board in Figma (`content/figma-log.json`) |

**A new component** appears once its spec is in `specs/`. Run `pnpm run docs:components` at the repo root for its usage doc, then `python3 build.py --storybook --figma`.

## Where things are

| File | What it does |
| --- | --- |
| `index.html` | Home page |
| `nav.js` | Top bar, sidebar, search, and the Copy tooltip |
| `render.js` | Turns a Markdown page into the site layout |
| `section.html`, `guide.html` | Each tab's overview, and every other Markdown page |
| `colors.html`, `foundation.html` | Foundations pages |
| `component.html`, `status.html` | Component pages and the status overview |
| `whats-new.html` | What's new |
| `build.py`, `build-*.py`, `build-storybook.mjs` | Repo → `content/` and `assets/` |
| `sitelib.py` | What the build scripts share: paths, git, and reading tokens |
| `styles.css`, `guide.css`, `colors.css`, `foundation.css` | Styles |
| `assets/fonts/`, `assets/zebra-logo.svg` | IBM Plex Sans, the two Zebra icon fonts, and the logo |
| `assets/storybook/` | The built Storybook the playgrounds load |
| `vendor/` | Third-party code the site uses (a Markdown parser) |

## Light and dark

The switch in the header turns the site light or dark. The choice is kept in the browser. The colours are variables at the end of `styles.css`.

## Needs doing

- **Not hosted yet.** The site is a static folder, so any static hosting works. The repo is private, so decide who should see the site before it goes online.
- **Refreshing is by hand.** Nothing runs `build.py` when the repo changes. A CI step could, apart from the Figma change logs, which need the token.
- **React and Zeta Web have no live examples here.** The playground shows the web components. Their own Storybooks are at ports 6008 and 6006 (see The repository, under Getting started).
- **Icons are in the site's search by name and category only.** The icon font carries no tags.
