# teals — FastAPI adapter

The teals design system packaged for FastAPI + Jinja apps. Pip name `teals`, import name
`teals`. It serves the prebuilt bundle (components, `teals.css`, fonts, contracts) at
`/teals/*` and adds what a FastAPI app needs around it: a Jinja base template, a login page,
in-memory sliding sessions and the cookie middleware. The consuming app needs no Node and no build
step.

The components themselves are backend-agnostic and live at the repo root (`web/`, built into
`dist/`). This package only carries a generated copy of them in `teals/static/` — never edit it;
edit the sources and run `npm run build` at the repo root.

## Install

```
pip install "teals @ git+https://github.com/creepytree/teals#subdirectory=adapters/fastapi"
```

The same line, minus `pip install`, goes into `requirements.txt`, unpinned — the repo is one commit
per release. A Dockerfile keeps this line right before its `pip install` so a release invalidates
the cached layer:

```dockerfile
ADD https://api.github.com/repos/creepytree/teals/git/refs/heads/main /tmp/teals.ref
```

## Use

```python
from fastapi import FastAPI
from teals import Teals, LoginSettings

app = FastAPI()
teals = Teals(
    "Myapp",
    version="1.2.0",
    author="you",
    github_url="https://github.com/you/myapp",
    logo="myapp/static/logo.svg",  # optional: your mark in navbar + login (the framework ships none)
    glow="logo",                   # optional: "logo", "title" or "logo title"
    login=LoginSettings(user="me", password="secret", timeout_minutes=60),  # or None
    templates_dir="myapp/templates",
    public_paths=("/v1",),  # optional: subtrees with their own auth, left ungated
)
teals.install(app)          # mounts /teals assets, login routes, session middleware
templates = teals.templates # app templates shadow the framework's
```

```jinja2
{% extends "teals/base.jinja2" %}
{% block tabs %}
    <teals-tabs active="home">
        <teals-tab panel="home">Home</teals-tab>
        <teals-tab panel="log">Log</teals-tab>
    </teals-tabs>
{% endblock %}
{% block content %}
    <section class="tl-tab-panel active" data-tab-panel="home">
        <teals-button variant="primary">Save</teals-button>
    </section>
    <section class="tl-tab-panel scroll" data-tab-panel="log">…</section>
{% endblock %}
```

Everything else — settings, template blocks (a `sidenav` block takes a `<teals-sidenav>`),
components, classes, tokens, JS API — is in the catalog that ships with the package:

```
python -m teals.catalog show fastapi          # this adapter's guide
python -m teals.catalog search sidebar        # what exists for X
python -m teals.catalog mcp                   # the same as a stdio MCP server
```

`<site-packages>/teals/AGENTS.md` is the agent entry (routes, the loop, the MCP setup).

## Styleguide

The styleguide is a static page of the framework itself, not part of this package: `npm run
styleguide` in the repo root, or the published copy (see the root README).
