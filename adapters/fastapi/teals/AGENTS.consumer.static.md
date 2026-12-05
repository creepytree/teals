# <App> — agent reference

<!--
Template for a consumer app of the teals design framework that uses **neither pip nor npm**
for it: any backend (Django, Go, Rails, PHP, nginx, a static host) that serves the framework's
prebuilt files, copied into the repo or loaded from a CDN. Copy this file to the consumer app's
repo root as AGENTS.md, replace <App>/<app>/<vendor dir>, and fill the Layout section with the
app's own files. Everything between the teals:generic markers is generic — keep it as-is, and
re-copy it from this template whenever the framework is updated (step 2 of "On resuming edits").
The substitutions to re-apply after a re-copy are `<App>`, `<app>`, `<vendor dir>` and
`<framework-repo-url>`.
A FastAPI app uses AGENTS.consumer.md, a Lit app or browser extension AGENTS.consumer.npm.md.
-->

<App> is a **consumer of the `teals` design framework**. Its pages load the framework's prebuilt
bundle — all design, theming, the app shell and every `<teals-*>` element come from it — and the
framework lives in the repo as copied files under `<vendor dir>/`:

- `<vendor dir>/bundle/` — `teals.js`, its sibling `lit-vendor.js`, `teals.css`, `fonts/`
  (what the pages load; skip it when the pages use the CDN)
- `<vendor dir>/contracts/` — the catalog: the manifest and `catalog.py`
- `<vendor dir>/docs/` — the framework's `AGENTS.md`, `CHANGELOG.md` and these templates

<!-- teals:generic:start — everything down to teals:generic:end is copied verbatim from
     the framework's template (docs/AGENTS.consumer.static.md). Do not edit it here: the framework
     owns it, and step 2 of "On resuming edits" overwrites it on every framework update.
     The only edits that survive are the placeholder substitutions listed above. App-specific
     content goes below teals:generic:end. -->

## On resuming edits

1. **Update the framework files** from the current release:
   ```bash
   git clone --depth 1 <framework-repo-url> /tmp/teals
   rsync -a --delete /tmp/teals/dist/bundle/ <vendor dir>/bundle/
   rsync -a --delete /tmp/teals/dist/contracts/ <vendor dir>/contracts/
   rsync -a --delete /tmp/teals/docs/ <vendor dir>/docs/
   ```
   The framework is one commit per release, so this always takes the current one; the version is
   in `<vendor dir>/contracts/teals.registry.json`. Pages on the CDN
   (`https://cdn.jsdelivr.net/gh/creepytree/teals@main/dist/bundle/`) pick a release up by
   themselves, after jsDelivr's branch cache (up to a few days) — the catalog is still updated here.
2. **Re-sync this file's generic block.** Replace everything between the `teals:generic:start`
   and `teals:generic:end` markers below with the same block from
   `<vendor dir>/docs/AGENTS.consumer.static.md`, then re-apply the substitutions listed in the
   header comment. If the blocks are already identical this is a no-op. Check
   `README.consumer.static.md` the same way. Skipping this is how an app
   ends up following rules the framework retired two versions ago.
3. **Study `<vendor dir>/docs/CHANGELOG.md`** since the version you had: does the app need patches,
   or would it gain quality, simplification or fewer lines by adopting something new?
4. **Check the catalog server is registered** — `.mcp.json` in the workspace root names the
   `teals` server (step 3 of *Startup new project*); add it if missing. Look framework parts up
   through it, not from memory.
5. **Read GAPS_FIX.md** if you came from a previous run and reported gaps: adopt what it lists and
   replace the local stand-ins it makes obsolete.
6. **Add bugs, gaps, wanted patches to GAPS.md.** The agent working on the framework consumes it.
   Overwrite it with fresh content on a new round if it notes a resolved state.
7. **Remove resolved GAPS_FIX.md** when you are done.

## Startup new project

**On the first turn, before writing any UI, get the framework and study it:**

1. **Copy the framework files** into `<vendor dir>/` with the commands of step 1 above.
2. **Wire every page** — in `<head>`, then the slug on `<body>`:
   ```html
   <link rel="stylesheet" href="/<served path>/teals.css">
   <link rel="modulepreload" href="/<served path>/lit-vendor.js">
   <script type="module" src="/<served path>/teals.js"></script>
   …
   <body data-teals-slug="<app>">
   ```
   Serve `<vendor dir>/bundle/` at `<served path>` with the backend's static files, or point the
   three URLs at the CDN. Keep the three files and `fonts/` together: `teals.js` imports its
   sibling, `teals.css` loads the fonts relatively. ES modules do not load from `file://`.
3. **Register the framework catalog** as an MCP server: `.mcp.json` in the workspace root
   ```json
   {"mcpServers": {"teals": {"command": "python3", "args": ["<vendor dir>/contracts/catalog.py", "mcp"]}}}
   ```
   (approve it when asked). Its tools: `teals_guides`, `teals_search`, `teals_show`. Without
   MCP, the same from a shell: `python3 <vendor dir>/contracts/catalog.py guides | search <words> |
   show <name>`; without Python, grep `<vendor dir>/contracts/teals.index.txt` and read
   `teals.components.json`.
4. **Study the framework through the catalog:** `<vendor dir>/docs/AGENTS.md` is the entry (routes,
   the loop); then the guides `page` and `shell`, then search for what each screen needs and `show`
   its contract before writing markup. **Build UI only from what the catalog documents.** Login,
   sessions and templating are this backend's own: `teals-login-card` posts `username` /
   `password` to its `action`, and `teals-navbar logout-href` links wherever logout is routed.
5. Write AGENTS.md in the workspace root of the consumer from this template.
6. Write README.md for the consumer from `<vendor dir>/docs/README.consumer.static.md`;
   @placeholder@ define allowed changes, keep it strict on this.

## Do always

> **Build on the framework, never reinvent it.** Before adding markup, CSS or JS, check
> whether teals already provides it: a `<teals-*>` component, a `tl-*` class, a design
> token (`--accent`, `--border`, `--bg-raised`, `--radius`, …) or `teals.toast()` /
> `teals.applyAccent()`. App CSS must theme with those tokens, not hardcoded colors,
> and must not re-implement a component the framework already ships.
>
> **Never edit `<vendor dir>/`.** It is the framework's, replaced wholesale on every update.
>
> **Keep this app matching the framework's current API.** The catalog (the `teals` MCP tools,
> reading `<vendor dir>/contracts/`) is the source of truth. If a teals component, attribute,
> event or class was renamed or removed upstream, update this app's pages/CSS/JS to match in the
> same change.
>
> **Missing or wrong in the design system → fix it upstream, not here.** If a UI need isn't met,
> record it in GAPS.md for the framework rather than growing a local one-off. Only genuinely
> app-specific UI lives in this app.

<!-- teals:generic:end -->

## Layout

<!-- Fill this in per app. Point at the backend's templates/pages, where <vendor dir>/bundle is
     served from, and where app-specific (non-framework) CSS/JS lives. Example: -->

- `<vendor dir>/` — the framework's files (never edited; see *On resuming edits*).
- `templates/base.html` — the page shell: the three framework tags, `teals-navbar`, `main`,
  `teals-footer`.
- `static/app.css` / `static/app.js` — only app-specific UI. Framework CSS is prefixed `tl-`;
  keep app class names distinct and token-driven.
