# <App> — agent reference

<!--
Template for a consumer app of the teals design framework. Copy this file to the
consumer app's repo root as AGENTS.md, replace <App>/<app>, and fill the Layout
section with the app's own files. Everything between the teals:generic markers is
generic — keep it as-is so every consumer app follows the same rules, and re-copy it
from this template whenever the framework is updated (step 3 of "On resuming edits").
The substitutions to re-apply after a re-copy are `<App>`, `<app>` and
`<framework-repo-url>`.
This is the pip / FastAPI + Jinja variant; an npm consumer (a Lit app, a browser
extension) uses AGENTS.consumer.npm.md instead.
-->

<App> is a **consumer of the `teals` design framework** (pip name `teals`,
import name `teals`). It is pure Python: FastAPI + Jinja. It ships **no JS build
step** — all design, theming, the app shell, login/session and every `<teals-*>`
element come from the installed `teals` package.

<!-- teals:generic:start — everything down to teals:generic:end is copied verbatim from
     the framework's template (docs/AGENTS.consumer.md, installed as teals/AGENTS.consumer.md). Do not edit it here: the framework
     owns it, and step 3 of "On resuming edits" overwrites it on every framework update.
     The only edits that survive are the placeholder substitutions listed above. App-specific
     content goes below teals:generic:end. -->

## On resuming edits

1. **Create a venv** and activate it: `python -m venv .venv && . .venv/bin/activate`.
2. **Update the framework** into it from its git URL: `pip install -U "teals @ git+<framework-repo-url>#subdirectory=adapters/fastapi"`.
   The Python package lives in that subdirectory of the framework repo; a URL without the
   `#subdirectory=` part finds no package and fails.
   The dependency stays unpinned — the framework is one commit, so every install takes the
   current release and a patch needs no commit here. **A Dockerfile keeps one line right before its `pip install`:**
   `ADD https://api.github.com/repos/creepytree/teals/git/refs/heads/main /tmp/teals.ref`.
   Docker re-checks that URL on every build and its content is the framework's current commit,
   so a framework release invalidates the cached install layer — without it a rebuild with an
   unchanged `requirements.txt` silently keeps the old framework.
3. **Re-sync this file's generic block.** The framework ships the template this file was made
   from. Replace everything between the `teals:generic:start` and `teals:generic:end` markers
   below with the same block from `<site-packages>/teals/AGENTS.consumer.md`, then re-apply the
   substitutions listed in the header comment (`<App>`, `<app>`, `<framework-repo-url>`). If the
   blocks are already identical this is a no-op. Check `README.consumer.md` the same way.
   Skipping this is how an app ends up following rules the framework retired two versions ago.
4. **Study the CHANGELOG.md** (`<site-packages>/teals/CHANGELOG.md`). Compare local version with latest pull and check if the project needs patches on the new version or would gain quality, simplification or a reduction in line-count by patching.
5. **Check the catalog server is registered** — `.mcp.json` in the workspace root names the
   `teals` server (step 3 of *Startup new project*); add it if missing. Look framework parts up through it, not from memory.
6. **Read GAPS_FIX.md** if you came from a previous run and reported gaps: adopt what it lists and
   replace the local stand-ins it makes obsolete.
7. **Add bugs, gaps, wanted patches to GAPS.md** This gets consumed by the Agent processing the framework. Overwrite with fresh content on a new edit roundtrip if the file notes a resolved state.
8. **Remove resolved GAPS_FIX.md** if you are done.

## Startup new project

**On the first turn, before writing any UI, install the framework and study it:**

1. **Create a venv** and activate it: `python -m venv .venv && . .venv/bin/activate`.
2. **Install the framework** into the venv: `teals @ git+<framework-repo-url>#subdirectory=adapters/fastapi` in
   `requirements.txt` (unpinned — see step 2 of *On resuming edits*, including the Dockerfile line),
   then `pip install -r requirements.txt`
3. **Register the framework catalog** as an MCP server: `.mcp.json` in the workspace root
   ```json
   {"mcpServers": {"teals": {"command": ".venv/bin/python", "args": ["-m", "teals.catalog", "mcp"]}}}
   ```
   (approve it when asked; it updates with the framework). Its tools: `teals_guides`,
   `teals_search`, `teals_show`. Without MCP, the same from a shell:
   `python -m teals.catalog guides | search <words> | show <name>`.
4. **Study the framework through the catalog:** `<site-packages>/teals/AGENTS.md` is the entry
   (routes, the loop); then the guides `page` and `fastapi`, then search for what each screen needs
   and `show` its contract before writing markup. **Build UI only from what the catalog documents.**
5. Write AGENTS.consumer.md in the workspace root of the consumer
6. Write README.consumer.md for the consumer, @placeholder@ define allowed changes, keep it strict on this

## Do always

> **Build on the framework, never reinvent it.** Before adding markup, CSS or JS, check
> whether teals already provides it: a `<teals-*>` component, a `tl-*` class, a design
> token (`--accent`, `--border`, `--bg-raised`, `--radius`, …) or `teals.toast()` /
> `teals.applyAccent()`. App CSS must theme with those tokens, not hardcoded colors,
> and must not re-implement a component the framework already ships.
>
> **Keep this app matching the framework's current API.** The catalog (the `teals` MCP tools, or
> `python -m teals.catalog`, reading `teals/static/teals.*`) is the source of truth. If a
> teals component, attribute, event or class was renamed or removed upstream, update this
> app's templates/CSS/JS to match in the same change.
>
> **Missing or wrong in the design system → fix it upstream, not here.** If a UI need
> isn't met, add or change the component in the `teals` framework repo (rebuild its
> bundle there) rather than growing a local one-off. Only genuinely app-specific UI
> lives in this app.

<!-- teals:generic:end -->

## Layout

<!-- Fill this in per app. Point at the Teals(...) instance, the routes/templates,
     and where app-specific (non-framework) CSS/JS lives. Example: -->

- `<app>/shell.py` — the single `Teals(...)` instance (brand, version, login,
  `templates_dir`); `<app>/app.py` calls `teals.install(app)`.
- `<app>/routes.py` — pages render via `teals.templates`.
- `<app>/templates/*.jinja2` — extend `teals/base.jinja2`; fill the `styles`, `tabs`,
  `actions`, `content`, `scripts` blocks with `<teals-*>` tags.
- `<app>/static/{css,js}/` — only app-specific UI. Framework CSS is prefixed `tl-`;
  keep app class names distinct and token-driven.
