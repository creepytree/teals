# <App> — agent reference

<!--
Template for an *npm* consumer app of the teals design framework — a Lit app with its
own bundler, or a browser extension (MV3 popup / options / side panel). Copy this file to
the consumer app's repo root as AGENTS.md, replace <App>/<app>, and fill the Layout
section with the app's own files. Everything between the teals:generic markers is
generic — keep it as-is so every consumer app follows the same rules, and re-copy it
from this template whenever the framework is updated (step 3 of "On resuming edits").
The substitutions to re-apply after a re-copy are `<App>`, `<app>` and
`<framework-repo-url>`.
For a pip / FastAPI + Jinja consumer use AGENTS.consumer.md instead.
-->

<App> is a **consumer of the `teals` design framework** (npm package `teals`,
installed from git). It has its own build (bundler / TypeScript) and its own entry
pages — all design, theming, the app shell and every `<teals-*>` element come from the
installed `teals` package. The framework's Python half (FastAPI, Jinja,
login/session) is not involved.

<!-- teals:generic:start — everything down to teals:generic:end is copied verbatim from
     the framework's template (docs/AGENTS.consumer.npm.md). Do not edit it here: the framework
     owns it, and step 3 of "On resuming edits" overwrites it on every framework update.
     The only edits that survive are the placeholder substitutions listed above. App-specific
     content goes below teals:generic:end. -->

## On resuming edits

1. **Install dependencies** `npm install` (the repo ships an `.npmrc` with
   `allow-git=all`; npm 12 refuses git dependencies without it).
2. **Update the framework** `npm update teals` — it resolves from its git URL and is
   unpinned, so it takes the current release. The lockfile records the commit it got; commit
   that lockfile change.
3. **Re-sync this file's generic block.** The framework ships the template this file was made
   from. Replace everything between the `teals:generic:start` and `teals:generic:end` markers
   below with the same block from `node_modules/teals/docs/AGENTS.consumer.npm.md`, then
   re-apply the substitutions listed in the header comment (`<App>`, `<app>`,
   `<framework-repo-url>`). If the blocks are already identical this is a no-op. Check
   `README.consumer.npm.md` the same way. Skipping this is how an app ends up following rules the
   framework retired two versions ago.
4. **Study the CHANGELOG.md** in `node_modules/teals/docs/CHANGELOG.md`. Compare
   local version with latest pull and check if the project needs patches on the new
   version or would gain quality, simplification or a reduction in line-count by patching.
5. **Check the catalog server is registered** — `.mcp.json` in the workspace root names the
   `teals` server (step 3 of *Startup new project*); add it if missing. Look framework parts up through it, not from memory.
6. **Read GAPS_FIX.md** if you came from a previous run and reported gaps: adopt what it lists and
   replace the local stand-ins it makes obsolete.
7. **Add bugs, gaps, wanted patches to GAPS.md** This gets consumed by the Agent
   processing the framework. Overwrite with fresh content on a new edit roundtrip if the
   file notes a resolved state.
8. **Remove resolved GAPS_FIX.md** if you are done.

## Startup new project

**On the first turn, before writing any UI, install the framework and study it:**

1. **Allow git dependencies** — write an `.npmrc` next to `package.json` containing
   `allow-git=all` (or install once with `npm i --allow-git=all …`).
2. **Install the framework** `npm i github:creepytree/teals lit` — `lit` is a **peer**
   dependency, so the app and the framework share one Lit instance (two copies mean two
   element registries and a doubled bundle).
3. **Register the framework catalog** as an MCP server: `.mcp.json` in the workspace root
   ```json
   {"mcpServers": {"teals": {"command": "python3", "args": ["node_modules/teals/dist/contracts/catalog.py", "mcp"]}}}
   ```
   (approve it when asked; it updates with the framework). Its tools: `teals_guides`,
   `teals_search`, `teals_show`. Without MCP, the same from a shell:
   `python3 node_modules/teals/dist/contracts/catalog.py guides | search <words> | show <name>`;
   without Python, grep `dist/contracts/teals.index.txt` and read `teals.components.json`.
   **Study the framework through it:** `node_modules/teals/docs/AGENTS.md` is the entry
   (routes, the loop); then the guides `page` and `npm`, then search for what each screen needs
   and `show` its contract before writing markup. **Build UI only from what the catalog documents.**
4. **Wire it into every entry page** — import the bundle and the stylesheet once per page:
   ```ts
   import "teals";                 /* registers every <teals-*> */
   import { toast } from "teals";  /* and/or the JS API */
   import "teals/teals.css";
   ```
   For a page with no bundler, copy the whole `node_modules/teals/dist/bundle/` folder
   (`teals.js`, its sibling `lit-vendor.js`, `teals.css`, `fonts/`) and load `teals.css` +
   `teals.js` (`type="module"`) from it.
5. Write AGENTS.consumer.md in the workspace root of the consumer
6. Write README.consumer.md for the consumer, @placeholder@ define allowed changes, keep it strict on this

## Do always

> **Build on the framework, never reinvent it.** Before adding markup, CSS or JS, check
> whether teals already provides it: a `<teals-*>` component, a `tl-*` class, a design
> token (`--accent`, `--border`, `--bg-raised`, `--radius`, …) or `teals.toast()` /
> `teals.applyAccent()`. App CSS must theme with those tokens, not hardcoded colors,
> and must not re-implement a component the framework already ships.
>
> **`tl-*` classes are light DOM.** A Lit component of this app that renders into a shadow
> root cannot use them — either render into light DOM (`createRenderRoot() { return this; }`)
> or compose `<teals-*>` elements, which carry their own styles through the boundary.
>
> **Keep this app matching the framework's current API.** The catalog (the `teals` MCP tools,
> reading `node_modules/teals/dist/contracts/`) is the source of truth. If a
> teals component, attribute, event or class was renamed or removed upstream, update this
> app's pages/CSS/TS to match in the same change.
>
> **Missing or wrong in the design system → fix it upstream, not here.** If a UI need
> isn't met, add or change the component in the `teals` framework repo (rebuild its
> bundle there) rather than growing a local one-off. Only genuinely app-specific UI
> lives in this app.

<!-- Keep the extension block below only if this app is a browser extension. -->
> **Extension rules.** Put the UI on an **extension page** (popup / options / side panel),
> never inject `teals.css` into a host page — it styles bare `body`, `main` and `*` and
> lays the page out as a shell; use an `<iframe>` pointing at an extension page instead.
> Set the theme namespace on each page's `<body>`: `<body data-teals-slug="<app>">`
> (accent and flavor persist in `localStorage` under that slug). A panel-width page wants
> `class="tl-shell-fixed tl-shell-compact"`. The bundle is MV3-safe as shipped (no `eval`,
> no remote code, no inline script); `<teals-log-view src=…>` is the only component that
> fetches, and a cross-origin `src` needs `host_permissions`.

<!-- teals:generic:end -->

## Layout

<!-- Fill this in per app. Point at the build, the entry pages, and where app-specific
     (non-framework) CSS/TS lives. Example: -->

- `package.json` / `.npmrc` / `<bundler config>` — the build; `npm run build` emits `dist/`.
- `<app>/manifest.json` — the extension manifest (entry pages, permissions), if any.
- `src/<page>/<page>.html` + `<page>.ts` — one entry page each; every page imports
  `teals` and `teals/teals.css`.
- `src/*.ts` — the app's own Lit components; only genuinely app-specific UI.
- `src/app.css` — only app-specific styles. Framework CSS is prefixed `tl-`; keep app
  class names distinct and token-driven.
