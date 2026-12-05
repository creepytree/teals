---
summary: The three theming axes — theme, accent, flavor — how they are stored and resolved, and the motion tokens.
tags: theming brand motion
---
All three are stored in `localStorage` under the app slug (`<body data-teals-slug>`), restored as
soon as the bundle loads, and each has a control the navbar renders on its own.

| Axis | Moves | Control | API |
| --- | --- | --- | --- |
| theme | which end of the ladder is up | `teals-theme-toggle` | `teals.applyTheme("auto"\|"light"\|"dark")` |
| accent | the vivid hue of accent elements | `teals-accent-picker` | `teals.applyAccent(hex)` |
| flavor | the hue of the neutral surfaces | `teals-flavor-picker` | `teals.applyFlavor(name)` |

**Theme** — `auto` (default) follows `prefers-color-scheme` and is resolved in JS: the resolved value
is written to `<html data-theme="light|dark">`. Read it with `teals.resolvedTheme()`, the
preference with `teals.currentTheme()`. In light mode `--accent` (text) is walked toward black until
it clears 4.5:1 on white, `--accent-mark` (the app's logo and other graphics) only until 3:1, and
`--accent-soft` is the mark colour at 16% — so on a light page none of them is the hex you passed.
Use `--accent-mark` for a decorative graphic that should stay bright.

**Accent and flavor are one palette** — same names and order in both pickers; each swatch has a
`hex` (accent) and an oklch `hue` (flavor). Both default to the palette's default swatch (blue).
`--flavor-hue` is the live surface hue.

**Motion** — `--tl-dur-fast` / `--tl-dur` / `--tl-dur-slow` and `--tl-ease` drive every transition
in light and shadow DOM. `0s` on `:root` switches motion off; `prefers-reduced-motion` already does.
