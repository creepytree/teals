"""The Teals app shell: design assets, templates and auth for a FastAPI app.

One instance per app::

    from teals import Teals, LoginSettings

    teals = Teals(
        "Myapp",
        version="1.2.0",
        author="you",
        github_url="https://github.com/you/myapp",
        logo="myapp/static/logo.svg",
        glow="logo",
        login=LoginSettings(user="me", password="secret"),
        templates_dir="myapp/templates",
    )
    teals.install(app)

``install`` mounts the framework's static bundle at ``{base_path}/teals``
(``teals.js`` with every <teals-*> element, ``teals.css`` with the tokens),
registers the login/logout routes and the session middleware. App templates
extend ``teals/base.jinja2`` and use the components as plain HTML tags.
"""

from __future__ import annotations

import os
import re
from collections.abc import Sequence
from dataclasses import dataclass
from importlib.metadata import PackageNotFoundError, version as pkg_version

from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates
from jinja2 import ChoiceLoader, Environment, FileSystemLoader, select_autoescape
from markupsafe import Markup, escape

from teals.auth.manager import AuthManager
from teals.auth.middleware import AuthMiddleware, _normalize_public
from teals.auth.routes import build_auth_router

_PKG_DIR = os.path.dirname(os.path.abspath(__file__))
STATIC_DIR = os.path.join(_PKG_DIR, "static")
TEMPLATES_DIR = os.path.join(_PKG_DIR, "templates")

try:
    FRAMEWORK_VERSION = pkg_version("teals")
except PackageNotFoundError:  # running from a checkout without install
    FRAMEWORK_VERSION = "dev"


@dataclass(frozen=True)
class LoginSettings:
    """Static single-user credentials; sessions expire after ``timeout_minutes`` idle."""

    user: str
    password: str
    timeout_minutes: int = 60


class Teals:
    def __init__(
        self,
        brand: str,
        *,
        slug: str | None = None,
        version: str = "",
        author: str = "",
        github_url: str = "",
        base_path: str = "",
        login: LoginSettings | None = None,
        templates_dir: str | None = None,
        public_paths: Sequence[str] = (),
        logo: str | None = None,
        glow: str = "",
    ):
        self.brand = brand
        # slug namespaces the session cookie and the browser's stored accent + flavor
        self.slug = slug or "".join(c for c in brand.lower() if c.isalnum()) or "teals"
        self.version = version
        self.author = author
        self.github_url = github_url
        self.base_path = base_path.rstrip("/")
        # app-relative subtrees the session middleware lets through untouched —
        # for routes that bring their own auth (a bearer-key API, a webhook)
        self.public_paths = _normalize_public(public_paths)
        # the app's own mark for the navbar and login card (the framework ships none);
        # glow lights "logo", "title" or "logo title" in the accent
        self.logo_html = _logo_html(logo)
        self.glow = glow

        # Clamp so a non-positive timeout cannot lock everyone out instantly.
        ttl_minutes = max(login.timeout_minutes, 1) if login else 1
        self.auth = AuthManager(
            enabled=login is not None,
            user=login.user if login else "",
            password=login.password if login else "",
            ttl_seconds=ttl_minutes * 60,
            cookie_name=f"{self.slug}_session",
        )

        # App templates first so they can shadow framework ones.
        loaders = []
        if templates_dir:
            loaders.append(FileSystemLoader(templates_dir))
        loaders.append(FileSystemLoader(TEMPLATES_DIR))
        env = Environment(loader=ChoiceLoader(loaders), autoescape=select_autoescape(["html", "jinja2"]))
        env.globals["teals"] = self
        env.globals["base_path"] = self.base_path
        self.templates = Jinja2Templates(env=env)

    @property
    def login_enabled(self) -> bool:
        return self.auth.enabled

    def install(self, app: FastAPI) -> None:
        """Mount static assets, auth routes and session middleware on the app."""
        if self.auth.misconfigured:
            raise ValueError(f"{self.brand}: login enabled but user/password missing")

        # Mounts and routes are app-relative; ``base_path`` only prefixes
        # generated URLs (templates, redirects, cookie path). Apps serving
        # under a proxy prefix strip it in their own middleware, added
        # *after* this so it runs first.
        app.mount("/teals", StaticFiles(directory=STATIC_DIR), name="teals-static")
        if self.auth.enabled:
            app.include_router(build_auth_router(self))
            app.add_middleware(
                AuthMiddleware,
                manager=self.auth,
                base_path=self.base_path,
                public_paths=self.public_paths,
            )


def _logo_html(logo: str | None) -> Markup:
    """An .svg file is inlined, so it can take the accent through currentColor and
    tint the favicon; anything else is a URL for an <img>."""
    if not logo:
        return Markup("")
    if logo.endswith(".svg") and os.path.isfile(logo):
        with open(logo, encoding="utf-8") as f:
            source = f.read()
        source = re.sub(r"<\?xml[^>]*>|<!DOCTYPE[^>]*>|<!--.*?-->", "", source, flags=re.S).strip()
        return Markup(re.sub(r"<svg\b", '<svg slot="logo" aria-hidden="true"', source, count=1))
    return Markup('<img slot="logo" alt="" src="{}">').format(escape(logo))
