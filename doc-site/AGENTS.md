# Working on the Zebra Design System site

Read `README.md` first. It has the commands to view and refresh the site, where each part comes from, and what each file does.

Rules:

- **Never edit the files in `content/` by hand.** They're generated. To change the words, edit the source file in the repo (a README, `DESIGN.md`, a pattern, a spec) and run the matching `build-*.py` script, or `python3 build.py` for all of them.
- **This site is separate from the Manager's Playbook** in `docs/guide/`. Don't replace one with the other, and don't publish this site as that artifact.
- **Never print, commit, or share the Figma token.** `build-figma-log.py` reads `FIGMA_PERSONAL_ACCESS_TOKEN` from the environment or the repo's `.env`. It only reads Figma.
- **Keep the local server private:** `python3 -m http.server 8765 --bind 127.0.0.1`.
- **Fix how things look in the site's code** (`*.html`, `*.css`, `render.js`, `nav.js`), never by changing the words.
- **Preview before committing.** Open the pages you changed and check them.
