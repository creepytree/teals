---
summary: The FastAPI adapter — Teals(...) settings, install(), the Jinja base template and its blocks, login and public paths.
tags: chrome
---
```python
from fastapi import FastAPI
from teals import Teals, LoginSettings

app = FastAPI()
teals = Teals(
    "Myapp",
    version="1.0.0",
    author="you",
    github_url="https://github.com/you/myapp",
    logo="myapp/static/logo.svg",                       # your mark; the framework ships none
    glow="logo",                                        # "logo", "title" or "logo title"
    login=LoginSettings(user="me", password="secret"),  # omit for no auth
    templates_dir="myapp/templates",                     # your Jinja dir
)
teals.install(app)          # mounts /teals/* static, auth routes, session mw
templates = teals.templates # Jinja2Templates with ChoiceLoader (yours + framework)
```

`install()` mounts the bundle and the contracts at `/teals` and registers `/login` + `/logout`
and the session middleware when `login` is set.

| Arg | Default | Purpose |
| --- | --- | --- |
| `brand` (positional) | — | App name, shown in navbar/footer/login |
| `slug` | derived from brand | Namespaces session cookie + stored theme axes |
| `version` / `author` / `github_url` | `""` | Footer metadata |
| `base_path` | `""` | URL prefix when served behind a proxy subpath |
| `login` | `None` | `LoginSettings(user, password, timeout_minutes=60)`; `None` = no auth |
| `logo` | `None` | The app's mark in navbar and login card: a path to an `.svg` file (inlined, so it takes the accent through `currentColor`, tints the favicon and the `.tl-empty` watermark) or a URL for an `<img>` |
| `glow` | `""` | Which brand parts glow in the accent: `"logo"`, `"title"` or `"logo title"` |
| `templates_dir` | `None` | Your template dir; loaded *before* the framework's so you can shadow them |
| `public_paths` | `()` | App-relative subtrees the login does not gate, e.g. `("/v1",)`; `"/v1"` covers `/v1` and `/v1/…`, not `/v1beta` |

Every page extends the base template and fills blocks:

```jinja2
{% extends "teals/base.jinja2" %}
{% block tabs %}
  <teals-tabs active="home"><teals-tab panel="home">Home</teals-tab></teals-tabs>
{% endblock %}
{% block content %}
  <section class="tl-tab-panel active" data-tab-panel="home">…</section>
{% endblock %}
```

Blocks: `title`, `favicon`, `styles`, `logo`, `brand_attrs`, `navbar_attrs`, `tabs`, `actions`, `sidenav`, `content`, `scripts`,
`body_class`, `body`. Navbar and footer render from the `teals` object; `body_class` is where
`tl-shell-*` classes go; `logo` / `brand_attrs` default to `logo=` / `glow=` and feed the login
page too; `sidenav` takes a `<teals-sidenav>` (it sits between navbar and main) —
see guide `page`.
