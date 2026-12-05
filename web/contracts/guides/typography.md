---
summary: Plain elements are styled as prose; when a list or pre is structure instead, opt out with .tl-plain.
tags: text light-dom
---
`h1`–`h4` (`h4` is an uppercase section label), `p`, `ul`/`ol` (accent markers), `code`, `pre`,
`kbd`, `hr`, `small` are all styled — write normal HTML, no classes.

That styling is for **prose**. A `ul` or `pre` used as **structure** — a file list, a resource list
in a side panel, an editor's highlight layer or line gutter, a deploy log — takes `.tl-plain`: lists
lose markers, margins, padding and the prose line-height; a `pre` keeps `white-space` and the
monospace face but loses its border, background, padding and the 0.85em size (which otherwise
shifts a highlight layer against the textarea above it). It applies to the element only, so prose
nested inside stays prose. `.tl-tree`, `.tl-meta` and `.tl-menu` already include it.

The whole ramp is rem-based: `--tl-font-scale` on `:root` makes a calmer, smaller UI without
touching `body`.
