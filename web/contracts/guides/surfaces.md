---
summary: The surface ladder every background picks a rung of, the boxed-panel split, and the rules — edges separate, every surface reads a token, tone classes recolor.
tags: surface theming status
---
| Token | Rung | dark | light |
| --- | --- | --- | --- |
| `--tl-navbar-bg` | the global header bar | `#010409` | `#f6f8fa` |
| `--bg` | the page | `#0d1117` | `#ffffff` |
| `--bg-dim` | wells: inputs, table bodies, logs | = page | = page |
| `--bg-raised` | cards and panels | `#151b23` | `#ffffff` |
| `--bg-header` | the bar that titles a card / panel / table head | = card | `#f6f8fa` |
| `--bg-hover` | pointer feedback only, never a resting fill | `#262c36` | `#eff2f5` |

(GitHub Primer neutrals at the default blue flavor; every other flavor moves only the hue.) **Edges do the separating**: a well is the page
colour and its border draws it. `--border` is a real line, `--border-muted` the quieter divider
inside a box, `--border-strong` an edge that must read as one. Each rung is a lightness and a
chroma scalar (`--tl-l-raised`, `--tl-c-raised`, …) through one oklch formula — nudge one number,
not a colour.

Boxed panels (`.tl-card`, `teals-log-view`, `teals-subtabs`, `teals-table[boxed]`) paint the same
split: header bar (`--bg-header`) over raised body (`--bg-raised`), data sunk to `--bg-dim`.
Retarget with `--tl-panel-header-bg` / `--tl-panel-body-bg`.

**App CSS reads tokens, never literal colours** — a hex or `rgba()` stays dark on a white page the
moment the theme flips. Shadows and washes have tokens too (`--tl-card-shadow`, `--tl-scrim`,
`--tl-zebra`).

**Tone classes** `.tl-ok` / `.tl-warn` / `.tl-danger` set `--tl-accent` / `--tl-accent-soft`, and
every component paints from that pair first — so the class means the same wherever it is put, and
on a wrapper it tones every teals element inside.
