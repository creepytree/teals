# teals — agent entry

teals is a backend-agnostic UI framework: `<teals-*>` web components (Lit), light-DOM `tl-*` CSS
classes, design tokens and a `window.teals` JS API, built into plain files any page can load.
This file is only **how to work** with it: how an app gets the framework, how to look things up,
and the loop for app work and framework work. **What exists and how to use it is in the catalog
(§2), not here.**

---

## 1. Get the framework into an app

Pick the route by the app's stack. Each route has a consumer template — the app's own `AGENTS.md`,
plus a `README.md` template — shipped next to this file (`docs/` in the repo and the npm package,
`teals/` in the pip package). The template carries the app's start and resume steps; copy it on
the first turn.

| Stack | Install | Templates |
| ----- | ------- | --------- |
| Python, FastAPI + Jinja | `teals @ git+https://github.com/creepytree/teals#subdirectory=adapters/fastapi` in `requirements.txt`, then `pip install -r requirements.txt` in a venv | `AGENTS.consumer.md`, `README.consumer.md` |
| Lit app or browser extension (has a bundler) | `.npmrc` with `allow-git=all`, then `npm i github:creepytree/teals lit` | `AGENTS.consumer.npm.md`, `README.consumer.npm.md` |
| Any other backend, or no build at all (Django, Go, Rails, nginx, a static host) | copy the framework's `dist/bundle/` (the page files) and `dist/contracts/` (the catalog) into the app, or load the bundle from `https://cdn.jsdelivr.net/gh/creepytree/teals@main/dist/bundle/` | `AGENTS.consumer.static.md`, `README.consumer.static.md` |

All routes install **unpinned**: the framework repo is one commit per release, so every install
takes the current one. A Docker build caches the install unless the Dockerfile has, before
`pip install`:
`ADD https://api.github.com/repos/creepytree/teals/git/refs/heads/main /tmp/teals.ref`.
npm records the commit in `package-lock.json`; `npm update teals` takes a newer release.

---

## 2. Look things up — the catalog

Every guide, component, `tl-*` class, JS API and token, with its full contract (attributes,
events with `detail` shape, slots, methods, CSS vars, a11y, gotchas, a canonical example, token
defaults per theme), is in the generated manifest. **Build UI only from what it documents.** Read
the guide `page` before the first page; it says how a page is put together and which navigation
to use.

**As MCP tools (preferred).** `catalog.py` ships with the manifest and runs as a stdio MCP server
(Python 3.8+, no dependencies). Register it once per workspace — for Claude Code in `.mcp.json` at
the workspace root (approve it when asked); any other MCP client takes the same command and args:

| Route | `.mcp.json` |
| ----- | ----------- |
| pip | `{"mcpServers": {"teals": {"command": ".venv/bin/python", "args": ["-m", "teals.catalog", "mcp"]}}}` |
| npm | `{"mcpServers": {"teals": {"command": "python3", "args": ["node_modules/teals/dist/contracts/catalog.py", "mcp"]}}}` |
| copied files | `{"mcpServers": {"teals": {"command": "python3", "args": ["<vendor dir>/contracts/catalog.py", "mcp"]}}}` |
| framework repo | already in its `.mcp.json`: `python3 tools/catalog.py mcp` |

Tools: `teals_guides` (the guides), `teals_search` (words, optional `kind` / `tag` → ranked
one-liners), `teals_show` (one entry's full contract, or a guide's text).

**From a shell**, the same thing: `python3 <catalog.py> guides | search <words> | show <name>`,
e.g. `python -m teals.catalog search sidebar navigation`. Without Python, grep the index
(`teals.index.txt`: one line per entry, `kind name tags summary`, the tag vocabulary in its
header) and read the entry in `teals.components.json` / `teals.tokens.json`.

| Route | Manifest files |
| ----- | -------------- |
| pip | `<site-packages>/teals/static/teals.*` (also served at `/teals/teals.*`) |
| npm | `node_modules/teals/dist/contracts/` (import specifier `teals/contracts/*`) |
| copied / CDN | `<vendor dir>/contracts/`, or `…/teals@main/dist/contracts/` (`catalog.py --contracts <url>`) |

Never grep `teals.js`: it is minified, and everything in it is in the catalog.

---

## 3. The loop

The framework grows from what apps need, through two files in the **app's** repo:

1. The app's agent hits something the framework lacks or gets wrong, bridges it locally if it must,
   and writes it to `GAPS.md` (what is needed, why the existing parts don't fit, what it wants).
2. The framework's agent consumes `GAPS.md` (§3b), and writes `GAPS_FIX.md`: what now exists and
   how to adopt it.
3. On its next resume the app's agent updates the framework, reads `GAPS_FIX.md`, replaces its
   local stand-ins with the framework parts, and removes `GAPS_FIX.md`.

### 3a. Working on an app

Follow the app's `AGENTS.md` (made from the template for its route, §1). On every resume: update
the framework, re-copy the template's generic block, read the CHANGELOG since the last version,
handle `GAPS_FIX.md`, record new gaps in `GAPS.md`.

### 3b. Working on the framework

1. **Consume `GAPS.md` if present.** Implement each gap, or say why not; note the outcome per gap.
2. **Keep the catalog current.** Whatever you add, remove or rename — component, attribute, event,
   slot, class, token, API, settings arg — gets its prose and `tags` in `web/contracts/meta.json`
   in the same change; a cross-cutting rule goes into a guide in `web/contracts/guides/`. A stale
   catalog makes every agent emit wrong markup.
3. **Keep the consumer templates current.** When a change alters how an app works — a new file to
   read, a changed install step, a retired rule — update the template's **generic block** and list
   it in the CHANGELOG under **`### Consumer templates`**: that heading is the only signal a
   resuming app gets that its block moved.
4. **CHANGELOG** — changes go into `[Unreleased]` (the user bumps): new components, classes,
   tokens, JS, behaviour changes — usage, not implementation.
5. **README.md** stays current.
6. **Write `GAPS_FIX.md`** with what was resolved and how an app adopts it; **remove `GAPS.md`**
   when all are done.
7. `npm run check` and `npm run build`; never run `bump.sh` unless asked — it publishes.

---

## 4. Rules when changing the framework

- **Layout.** Sources: `web/src/` (components), `web/styles/teals.css`, `web/fonts/`,
  `web/contracts/` (meta.json, tags.json, guides/), `assets/` (palette, mark), `tools/catalog.py`.
  `npm run build` writes `dist/` — `bundle/` (drop-in page files, Lit vendored), `teals.js` +
  `types/` (npm entry, Lit external), `contracts/` (manifest + catalog.py) — and syncs bundle,
  manifest, catalog and `docs/*.md` into each adapter (`adapters/fastapi/teals/`). Everything
  generated is committed (git installs run no build) and never hand-edited.
- **Nothing backend-specific in `web/`.** An adapter adds what one backend needs (templates,
  login/session, mounting) and serves the files unchanged. Never name a consuming app in framework
  files.
- **Behaviour/state → Lit component** (`web/src/teals-*.ts`), **pure look → `tl-` class**. Add only
  what ≥2 apps need. All light-DOM classes are prefixed `tl-`.
- **New component:** the file, its import in `web/src/index.ts`, its tag in the `:not(:defined)`
  FOUC list in `teals.css`, `hostHidden` last in its `styles` (the build fails without it), its
  prose and `tags` in `meta.json`. Import Lit from `"./lit-vendor.js"`, never `"lit"`.
- **The manifest is generated** by `web/scripts/gen-contracts.mjs`: mechanical facts come from
  source; `meta.json` holds only what source cannot say. Tags come only from
  `web/contracts/tags.json` (the build fails on an unknown one); a class documented in `meta.json`
  must exist in `teals.css`.
- **Every surface reads a token, never a literal colour** — light mode restates only the ladder
  scalars, so a hardcoded colour stays dark on a white page.
- **Brand assets** live in `assets/` (`palette.json`: accent hex + flavor hue per swatch;
  `teals.svg`); never inline them in `.ts`.
- **Versions.** `package.json` is the version of record; `adapters/fastapi/pyproject.toml` carries
  the same one. `bump.sh` checks that, rebuilds, and publishes one fresh root commit — the repo
  never holds more than one commit and carries no tags. Lit is pinned; update it deliberately.
