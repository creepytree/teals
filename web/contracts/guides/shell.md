---
summary: How the page shell behaves — fixed on a desktop, document flow below 900px — and the supported knobs: shell classes, density tokens, arrangement classes, card sizing, table width.
tags: layout chrome density
---
**The shell** is a fixed-height flex column (navbar and footer stay, the panel scrolls) down to
900px; below that it hands itself back to document flow and the document scrolls. Panels, `.fill`
/ `.fit` cards and `.scroll` bodies stop constraining themselves there, so build for the desktop
model and the narrow one follows. With a `teals-sidenav` the body becomes a grid (navbar on top,
drawer left, content right) and below 900px the drawer goes off-canvas.

Do **not** override `body`, `main` or `.tl-tab-panel` from app CSS. The supported knobs:
- `--tl-main-pad` / `--tl-main-max` — gutters and the content cap (1100px).
- `body.tl-shell-wide` — data-heavy apps: 1640px cap, normal gutters.
- `body.tl-shell-compact` — panel-width hosts (side panel, popup): 10px gutters, no cap.
- `body.tl-shell-fixed` — keep the fixed shell at every width (kiosk, side panel; pair with compact).
- `--tl-font-scale` on `:root` — scales the whole type ramp (0.92 ≈ a 14px body).

**Arrangement** — `.tl-row` / `.tl-stack` / `.tl-grid` / `.tl-toolbar` instead of hand-rolled
flexbox: they carry the spacing and collapse to one column under 720px.

**Card sizing** — bare `.tl-card` sizes to content, `.fill` stretches to the tab, `.fit` sizes to
content but never past the tab and scrolls inside once it hits. A `.fit` body is a flex column so
one child (`.tl-table-wrap`, `teals-table`) takes the scrolling over; `.tl-card-body.column` does
that on its own and spaces its children like `.tl-stack`.

**Table width** — `.wide` gives a table a width floor (`--tl-table-min-width`, 620px) so it scrolls
instead of squeezing; tables with 5+ columns get it automatically under 720px. That scroll only
engages if the table's ancestors can shrink: give grid tracks `minmax(0, …)` and flex/grid items
`min-width: 0`, or the table's floor becomes the page's.
