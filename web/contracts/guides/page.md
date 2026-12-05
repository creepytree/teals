---
summary: The page skeleton every app shares, and which navigation to pick — navbar tabs, sub-tabs or the sidenav drawer.
tags: chrome layout navigation
---
A page is `teals-navbar`, `main`, `teals-footer` as direct children of `<body>`, with
`<body data-teals-slug="myapp">` so the stored theme, accent and flavor are per app. The FastAPI
adapter renders this from `teals/base.jinja2` (see guide `fastapi`); everywhere else you write it.

```html
<link rel="stylesheet" href="…/teals.css">
<link rel="modulepreload" href="…/lit-vendor.js">
<script type="module" src="…/teals.js"></script>

<body data-teals-slug="myapp">
  <teals-navbar brand="Myapp" glow="logo">
    <svg slot="logo" viewBox="0 0 24 24" fill="currentColor">…</svg>
    <teals-tabs active="home">
      <teals-tab panel="home">Home</teals-tab>
      <teals-tab panel="logs">Logs</teals-tab>
    </teals-tabs>
    <teals-icon-button slot="actions" icon="refresh" label="Reload"></teals-icon-button>
  </teals-navbar>
  <main>
    <section class="tl-tab-panel active" data-tab-panel="home">…</section>
    <section class="tl-tab-panel scroll" data-tab-panel="logs">…</section>
  </main>
  <teals-footer brand="Myapp"></teals-footer>
</body>
```

The framework ships no logo: `slot="logo"` takes the app's own (an inline svg in `currentColor`
takes the accent; a `<link rel="icon" data-tl-tint>` is then redrawn from it), `slot="title"` may
replace the `brand` text, and `glow="logo"`, `"title"` or `"logo title"` lights them. The
navbar's default slot holds the tabs, `slot="actions"` the right-hand buttons; the theme,
flavor and accent controls are built in. `logout-href` adds a logout button.

**Which navigation**
- Up to ~6 sections, one page: `teals-tabs` in the navbar; the panels are your own
  `.tl-tab-panel[data-tab-panel]` sections (`.active` = visible, `.scroll` = scrolls itself).
- More sections, groups, sub-entries, or one page per section: `teals-sidenav` as a direct child of
  `<body>` (between navbar and main). Links (`href`) or panel switches (`data-panel`), never
  together with a `teals-tabs` strip on the same page.
- Tabs inside a section: `teals-subtabs` — scoped to itself, so it nests inside a page tab.
- Actions behind a button: `teals-popover` with a `.tl-menu` (see `.tl-menu`).

**Icons** — the framework ships none. Register a set once with `teals.registerIcons({name: svg})`
and reference it by `name` on `<teals-icon>` or `icon=`; unknown names render nothing. Lucide fits
the house style (24px grid, `currentColor`, round caps).

**`hidden`** works on every `<teals-*>` as on a native element.
