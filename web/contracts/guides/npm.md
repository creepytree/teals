---
summary: Using the components from a Lit app or a browser extension — the peer Lit, light DOM inside your own elements, and extension-page rules.
tags: chrome
---
```ts
import { LitElement, html } from "lit";
import "teals";                 /* registers every <teals-*>, sets window.teals */
import { toast } from "teals";  /* and/or the JS API */
import "teals/teals.css";
```

- `lit` is a **peer** dependency: the app and the framework share one Lit instance (two copies mean
  two element registries and a doubled bundle).
- `tl-*` classes are light DOM. Inside your own LitElement either render into light DOM
  (`createRenderRoot() { return this; }`) or compose `<teals-*>` elements, which carry their own
  styles through the shadow boundary.
- **Extensions**: set `<body data-teals-slug="myext">`. MV3-safe as shipped (no eval, no remote
  code, no inline script). `teals.css` styles bare `body`/`main` as a page shell, so use it on an
  extension page of your own — show UI in a host page through an `<iframe>` to that page, never by
  injecting the stylesheet from a content script. A side panel or popup wants
  `<body class="tl-shell-fixed tl-shell-compact">`.
- `teals-log-view src=…` is the only component that fetches; a cross-origin `src` needs
  `host_permissions`.
- A tooltip in a tiny iframe (a 40px toolbar) has no room — rely on the native `title` a control's
  `label` sets.
