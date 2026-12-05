---
summary: Form markup — fields and labels, which controls need a component and which are plain inputs, and the imperative dialogs.
tags: forms form-participating
---
Light DOM throughout, so controls post in normal forms and autofill.

```html
<label class="tl-field"><span class="tl-label">Name</span><input name="name"></label>
<div class="tl-field"><span class="tl-label">Model</span>
  <teals-select name="model" label="Model" filter placeholder="Choose">
    <option value="a">Model A</option>
  </teals-select>
</div>
<label class="tl-row"><input type="checkbox" class="tl-switch" name="on"> Enabled</label>
```

- Plain `input[type=text|checkbox|radio|range|file|date|…]`, `select` and `textarea` are restyled
  natively — no component needed. `class="tl-switch"` on a checkbox makes it a switch.
- `teals-select` is **not labelable**: wrap it in a `div.tl-field`, not a `<label>`, and give it
  `label="…"` for its accessible name. `multiple` makes it an ordered list of picks.
- `.tl-hint` under a control, `.tl-form-error` for a form-level message, `.tl-pairs` for key/value
  rows, `.tl-static` for a value that is shown but not editable. Read-only facts outside a form are
  `.tl-meta`.

**Dialogs** — `teals.confirm()` / `prompt()` / `form()` / `modal()` build on the native
`<dialog class="tl-dialog">` chrome (open your own with `showModal()`). `form()` takes a field list
(`text`, `number`, `select`, `checkbox`, `textarea`, `pairs`, `static`, …), validates (`required`,
the control's own constraints, a per-field `validate`) and resolves an object or `null`. Never
prefill a value that applies anyway into an editable field — show it as a `static` field.
`teals.toast()` is the transient message, `.tl-alert` the one that stays.
