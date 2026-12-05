<h1 align="center"><img src="assets/teals_swatch.svg" width="128" alt="" align="absmiddle"></h1>

## Disclaimer

This framework is here to simplify the pain of frontend design on all apps that derive from it. They are all vibed down because I was fed up with the existing apps serving similar features. They own their small local use-case, and I don't care about quality or readability. They are hosted here mostly for accessibility.

## About

A backend-agnostic design system: the palette, navbar (with a slot for the app's own logo), footer, light/dark + accent + flavor
theming and a set of `<teals-*>` web components (Lit) with light-DOM `tl-*` classes, built once
into plain files any web page can load. Backend adapters are thin packages on top; the FastAPI one
adds a Jinja base template, a login page and sessions.

```
assets/            brand source of truth (palette.json; teals.svg, the framework's own mark for its docs and styleguide)
web/src/           the components (TypeScript, Lit)
web/styles/        teals.css — tokens, tl-* classes, the page shell
web/fonts/         Inter
web/contracts/     curated prose (meta.json), tag vocabulary, guides/ — the catalog's sources
web/styleguide/    the styleguide page (every component, class and API)
dist/              everything built — committed, so git installs need no build
  bundle/          drop-in folder: teals.js (+ lit-vendor.js), teals.css, fonts/
  teals.js        npm entry point (Lit as a peer), types in dist/types/
  contracts/       the catalog: index.txt, components/tokens/registry json, catalog.py
  styleguide/      the built styleguide, served as-is (GitHub Pages)
docs/              AGENTS.md (agent entry), CHANGELOG.md, consumer templates (pip, npm, static)
tools/             catalog.py — query the catalog from a shell or as a stdio MCP server
adapters/fastapi/  pip package `teals` (import `teals`) — a generated copy of dist/ + docs/
examples/          static/index.html, static/admin.html — full pages with no backend
```

## Styleguide

Every component, class and JS API on one page:
**[creepytree.github.io/teals/dist/styleguide/](https://creepytree.github.io/teals/dist/styleguide/)**
(GitHub Pages from `main`, root). Locally: `npm run styleguide`, then
<http://127.0.0.1:8338/dist/styleguide/>.

## The look

GitHub's surfaces with the app's accent: the neutrals, lines and text follow
GitHub Primer's default dark and light themes, and the palette's accent (blue by
default) lights everything that should be found. Rules the whole framework follows:

- **Edges do the separating.** Surfaces stay quiet and close together; a crisp
  `--border` draws a box, `--border-muted` divides inside it, and the accent marks
  what the eye should find — never a loud fill.
- **One surface ladder.** Navbar, page, wells, cards, header bars and hover each
  pick a rung (`--bg-hover` is pointer feedback only). Each rung is a lightness and
  a chroma scalar fed through one oklch formula, so a theme restates numbers, not
  colors, and the flavor retints every rung at once.
- **Three theming axes, one palette.** `theme` (auto/light/dark), `accent` (the
  vivid hue) and `flavor` (the hue of the neutral surfaces) each get a navbar
  control and a `window.teals` call, and all three persist per app slug. Accent
  and flavor default to the same palette swatch (blue).
- **Space-saving.** Compact vertical rhythm; density is the default.
- **Animatable.** All motion runs off `--tl-dur*` / `--tl-ease`, in light and
  shadow DOM alike — retime or disable the whole UI from `:root`, and
  `prefers-reduced-motion` already does.
- **Fixed on a desktop, flowing on a phone.** The shell is a fixed-height column
  where that reads well, and below 900px it hands the page back to document
  flow rather than squeezing every panel into a sliver. Apps get both from the
  same markup.

## Use it

### Any backend, or none

Copy `dist/bundle/` next to your pages (or serve it from a CDN that serves GitHub files) and load
three files. Nothing else is needed; it works the same under Django, Go, Rails, nginx or a static
host.

```html
<link rel="stylesheet" href="/static/teals/teals.css">
<link rel="modulepreload" href="/static/teals/lit-vendor.js">
<script type="module" src="/static/teals/teals.js"></script>

<body data-teals-slug="myapp">
    <teals-navbar brand="Myapp">
        <teals-tabs active="home"><teals-tab panel="home">Home</teals-tab></teals-tabs>
    </teals-navbar>
    <main><section class="tl-tab-panel active" data-tab-panel="home">…</section></main>
</body>
```

CDN: `https://cdn.jsdelivr.net/gh/creepytree/teals@main/dist/bundle/teals.js` (and
`teals.css` beside it). `examples/static/index.html` is a complete page: serve the repo root with
`python -m http.server` and open `/examples/static/`.

### npm (Lit apps, browser extensions)

```
npm i github:creepytree/teals lit
```

npm 12 refuses git dependencies by default (`EALLOWGIT`) — put an `.npmrc` with `allow-git=all`
next to `package.json` first, or install once with `--allow-git=all`.

```ts
import "teals";                 // registers every <teals-*>, sets window.teals
import { toast } from "teals";  // …and exports the JS API
import "teals/teals.css";
```

`lit` is a peer dependency, so the framework and the app share one Lit instance. Other entry
points: `teals/fonts/*`, `teals/bundle/*` (the drop-in folder), `teals/contracts/*`
and `teals/docs/*`. `teals.css` lays out a whole page, so it belongs on an extension page of
your own — not injected into someone else's page from a content script. In a side panel or popup,
`<body class="tl-shell-fixed tl-shell-compact">` keeps the fixed shell and tightens it.

### FastAPI

```
pip install "teals @ git+https://github.com/creepytree/teals#subdirectory=adapters/fastapi"
```

```python
from teals import Teals, LoginSettings

teals = Teals("Myapp", login=LoginSettings(user="me", password="secret"),
                templates_dir="myapp/templates")
teals.install(app)   # mounts /teals assets, login routes, session middleware
```

Pages extend `teals/base.jinja2`. Details: [adapters/fastapi/README.md](adapters/fastapi/README.md).

## Starting a new app (agents start here)

[docs/AGENTS.md](docs/AGENTS.md) is the agent entry: the install route per stack, the consumer
template to copy (`docs/AGENTS.consumer.md` for FastAPI, `.npm.md` for npm, `.static.md` for
copied files / CDN), and the loop between an app and the framework (`GAPS.md` → `GAPS_FIX.md`).

What exists and how it is used lives in the **catalog**, not in prose files: every guide,
component, class, JS API and token with its full contract, queried with

```
python3 tools/catalog.py guides                   # the cross-cutting rules; read `page` first
python3 tools/catalog.py search sidebar navigation
python3 tools/catalog.py show teals-sidenav
```

or as MCP tools (`teals_guides`, `teals_search`, `teals_show`): `catalog.py mcp` is a
dependency-free stdio MCP server. This repo registers it in `.mcp.json`; apps register the copy
that ships with their install (pip: `python -m teals.catalog mcp`, npm:
`node_modules/teals/dist/contracts/catalog.py mcp`).

## Developing

```
npm install
npm run check   # typecheck
npm run build   # web/ -> dist/ (bundle, npm entry, types, contracts) -> adapters/*
```

Commit the rebuilt `dist/` and `adapters/*/teals/static/` with the source change, so `npm i
github:…` and `pip install git+…` both install straight from the repo without Node. `bump.sh`
publishes a release (version in `package.json`, mirrored into the adapter's `pyproject.toml`).
Wanted changes and known gaps live in `GAPS.md`.
