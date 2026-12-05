#!/usr/bin/env python3
"""teals catalog — query the framework's contract from a shell or as a stdio MCP server.

The catalog is the generated manifest (teals.components.json + teals.tokens.json): every guide,
component, light-DOM class, JS API and design token, with its full contract. This file reads it and
answers two questions fast: "what is there for X?" (search) and "what exactly is Y?" (show).

    python3 catalog.py search sidebar navigation     # ranked one-liners
    python3 catalog.py search --kind class --tag forms
    python3 catalog.py show teals-select             # full contract: attributes, events, gotchas, example
    python3 catalog.py show page                     # a guide
    python3 catalog.py guides                        # the guides, read `page` first
    python3 catalog.py mcp                           # serve the same as MCP tools over stdio

Where it finds the manifest, first hit wins: --contracts DIR|URL, $TEALS_CONTRACTS, the directory
of this file, ./static next to it (the pip package), ../dist/contracts (the framework repo). A URL
points at a directory serving the manifest files (a CDN copy of dist/contracts, or /teals of a
running app).

Python 3.8+, standard library only. Generated copies ship in the npm package
(dist/contracts/catalog.py) and the pip package (teals/catalog.py, `python -m teals.catalog`);
the source is tools/catalog.py in the framework repo.
"""

from __future__ import annotations

import argparse
import io
import json
import os
import re
import sys
import urllib.request
from pathlib import Path

KINDS = ("guide", "component", "class", "api", "token")
MANIFEST = "teals.components.json"
TOKENS = "teals.tokens.json"
INDEX = "teals.index.txt"


# ---------------------------------------------------------------- loading


def _candidates(explicit: str | None) -> list[str]:
    here = Path(__file__).resolve().parent
    out = [explicit, os.environ.get("TEALS_CONTRACTS")]
    out += [str(here), str(here / "static"), str(here.parent / "dist" / "contracts")]
    return [c for c in out if c]


def _read(source: str, name: str) -> str | None:
    if re.match(r"https?://", source):
        try:
            with urllib.request.urlopen(source.rstrip("/") + "/" + name, timeout=15) as r:
                return r.read().decode("utf-8")
        except Exception:
            return None
    path = Path(source) / name
    return path.read_text(encoding="utf-8") if path.is_file() else None


class Catalog:
    def __init__(self, explicit: str | None = None):
        for source in _candidates(explicit):
            text = _read(source, MANIFEST)
            if text is not None:
                self.source = source
                break
        else:
            raise SystemExit(
                "catalog: no teals.components.json found. Pass --contracts DIR|URL or set TEALS_CONTRACTS."
            )
        manifest = json.loads(text)
        tokens = json.loads(_read(self.source, TOKENS) or '{"groups": {}}')
        self.version = manifest.get("version", "?")
        self.vocabulary = self._vocabulary(_read(self.source, INDEX) or "")
        self.entities: list[dict] = []
        for g in manifest.get("guides", []):
            self._add("guide", g["guide"], g)
        for c in manifest.get("components", []):
            self._add("component", c["tag"], c)
        for c in manifest.get("classes", []):
            self._add("class", "." + c["class"], c)
        for a in manifest.get("apis", []):
            self._add("api", a["api"], a)
        for group, items in tokens.get("groups", {}).items():
            for t in items:
                self._add("token", t["name"], {**t, "group": group})
        self.by_name = {e["name"]: e for e in self.entities}

    @staticmethod
    def _vocabulary(index: str) -> dict[str, str]:
        """The tag vocabulary, from the index header ('#   tag   meaning' after 'tags in use')."""
        vocab, on = {}, False
        for line in index.splitlines():
            if not line.startswith("#"):
                if on:
                    break
                continue
            if "tags in use" in line:
                on = True
                continue
            m = re.match(r"#\s{3}(\S+)\s+(.+)", line)
            if on and m:
                vocab[m.group(1)] = m.group(2).strip()
        return vocab

    def _add(self, kind: str, name: str, data: dict) -> None:
        summary = data.get("summary") or data.get("role") or ""
        self.entities.append(
            {
                "kind": kind,
                "name": name,
                "tags": data.get("tags") or [],
                "summary": " ".join(summary.split()),
                "data": data,
                "hay": json.dumps(data, ensure_ascii=False).lower(),
            }
        )

    # ------------------------------------------------------------ queries

    def resolve(self, name: str) -> dict | None:
        raw = name.strip().strip("<>").strip()
        bare = raw.lstrip(".")
        for cand in (raw, "." + bare, "teals-" + bare, "teals." + bare, "--" + bare.lstrip("-"), bare):
            if cand in self.by_name:
                return self.by_name[cand]
        low = {k.lower(): v for k, v in self.by_name.items()}
        return low.get(raw.lower()) or low.get("." + bare.lower())

    def search(self, query: str = "", kind: str | None = None, tag: str | None = None, limit: int = 25) -> list[dict]:
        words = [w for w in re.split(r"[\s,]+", query.lower()) if w]
        hits = []
        for e in self.entities:
            if kind and e["kind"] != kind:
                continue
            if tag and tag not in e["tags"]:
                continue
            if not words:
                hits.append((0, 0, e))
                continue
            name = e["name"].lower()
            core = name.lstrip(".-").replace("teals.", "").replace("teals-", "").replace("tl-", "")
            matched = score = 0
            for w in words:
                s = 0
                if w in (name, core):
                    s += 50
                elif w in name:
                    s += 12
                if w in e["tags"]:
                    s += 8
                if w in e["summary"].lower():
                    s += 4
                if w in e["hay"]:
                    s += 1
                if s:
                    matched += 1
                    score += s
            if matched:
                hits.append((matched, score, e))
        hits.sort(key=lambda h: (-h[0], -h[1], KINDS.index(h[2]["kind"]), h[2]["name"]))
        return [h[2] for h in hits[: max(1, limit)]]

    # ------------------------------------------------------------ rendering

    @staticmethod
    def line(e: dict) -> str:
        tags = " ".join(e["tags"])
        return f"{e['kind']:<9} {e['name']:<26} [{tags}]  {e['summary']}"

    def render_search(self, query: str = "", kind: str | None = None, tag: str | None = None, limit: int = 25) -> str:
        hits = self.search(query, kind, tag, limit)
        if not hits:
            return f"No match for {query!r}. Try fewer or broader words, or a tag: " + ", ".join(self.vocabulary)
        more = "" if len(hits) < limit else f"\n(first {limit}; narrow with kind/tag or raise limit)"
        return "\n".join(self.line(e) for e in hits) + more + "\n\nFull contract: show <name>."

    def render_show(self, name: str) -> str:
        e = self.resolve(name)
        if not e:
            near = self.search(name, limit=6)
            hint = "\n".join(self.line(x) for x in near) if near else "(nothing close)"
            return f"No entry named {name!r}. Closest:\n{hint}"
        d, out = e["data"], []
        since = f", since {d['since']}" if d.get("since") else ""
        out.append(f"# {e['name']}  ({e['kind']}{since})")
        if e["tags"]:
            out.append("tags: " + " ".join(e["tags"]))
        if e["summary"]:
            out.append("\n" + e["summary"])
        k = e["kind"]
        if k == "guide":
            out.append("\n" + d.get("body", ""))
        elif k == "component":
            out += self._component(d)
        elif k == "api":
            out += self._api(d)
        elif k == "class":
            if d.get("modifiers"):
                out.append("\n## Modifiers / parts")
                out += [f"- {m}: {v}" for m, v in d["modifiers"].items()]
            if d.get("notes"):
                out.append("\n## Notes\n" + d["notes"])
        elif k == "token":
            out.append(f"\ngroup: {d.get('group')}")
            if "default" in d:
                out.append(f"default (dark): {d['default']}")
            if "default_light" in d:
                out.append(f"default (light): {d['default_light']}")
        return "\n".join(out).rstrip() + "\n"

    @staticmethod
    def _component(d: dict) -> list[str]:
        out = []
        if d.get("attributes"):
            out.append("\n## Attributes")
            for a in d["attributes"]:
                t = a.get("type", "")
                if a.get("values"):
                    t += ": " + " | ".join(map(str, a["values"]))
                default = f" = {json.dumps(a['default'], ensure_ascii=False)}" if "default" in a else ""
                note = f" — {a['notes']}" if a.get("notes") else ""
                out.append(f"- {a['name']} ({t}){default}{note}")
        if d.get("slots"):
            out.append("\n## Slots")
            out += [f"- {s.get('name') or '(default)'}: {s.get('purpose', '')}" for s in d["slots"]]
        if d.get("events"):
            out.append("\n## Events")
            for ev in d["events"]:
                detail = json.dumps(ev.get("detail"), ensure_ascii=False) if ev.get("detail") else ""
                out.append(f"- {ev['name']} {detail}{' (bubbles)' if ev.get('bubbles') else ''}".rstrip())
        if d.get("methods"):
            out.append("\n## Methods")
            out += [f"- {m.get('signature') or m['name']}" for m in d["methods"]]
        if d.get("parts"):
            out.append("\n## Parts")
            out += [f"- {p}" if isinstance(p, str) else f"- {p.get('name')}: {p.get('purpose', '')}" for p in d["parts"]]
        if d.get("consumes_css_vars"):
            out.append("\n## CSS vars it reads")
            out += [f"- {v['var']}" + (f" — {v['affects']}" if v.get("affects") else "") for v in d["consumes_css_vars"]]
        if d.get("a11y"):
            out.append("\n## A11y\n" + d["a11y"])
        if d.get("gotchas"):
            out.append("\n## Gotchas")
            out += [f"- {g}" for g in d["gotchas"]]
        if d.get("example"):
            out.append("\n## Example\n```html\n" + d["example"] + "\n```")
        return out

    @staticmethod
    def _api(d: dict) -> list[str]:
        out = []
        if d.get("signature"):
            out.append("\n## Signature\n" + d["signature"])
        params = d.get("params") or {}
        if params.get("opts"):
            out.append("\n## Options")
            out += [f"- {k}: {v}" for k, v in params["opts"].items()]
        for tname, fields in (params.get("types") or {}).items():
            out.append(f"\n## {tname}")
            out += [f"- {k}: {v}" for k, v in fields.items()]
        if d.get("gotchas"):
            out.append("\n## Gotchas")
            out += [f"- {g}" for g in d["gotchas"]]
        if d.get("example"):
            out.append("\n## Example\n```js\n" + d["example"] + "\n```")
        return out

    def render_guides(self) -> str:
        guides = [e for e in self.entities if e["kind"] == "guide"]
        return "\n".join(self.line(e) for e in guides) + "\n\nRead one with: show <name>  (start with `page`)."


# ---------------------------------------------------------------- MCP (stdio)

PROTOCOLS = ("2025-06-18", "2025-03-26", "2024-11-05")


def _tools(cat: Catalog) -> list[dict]:
    tags = ", ".join(cat.vocabulary) or "see the index header"
    return [
        {
            "name": "teals_search",
            "description": (
                "Find what the teals UI framework offers: guides, <teals-*> components, tl-* CSS classes, "
                "window.teals JS APIs and design tokens. Words are matched against names, tags and summaries; "
                "results are ranked one-liners. An empty query with kind/tag lists everything in it. "
                f"Tags: {tags}."
            ),
            "inputSchema": {
                "type": "object",
                "properties": {
                    "query": {"type": "string", "description": "Words, e.g. 'sidebar navigation' or 'read-only key value'."},
                    "kind": {"type": "string", "enum": list(KINDS)},
                    "tag": {"type": "string", "description": "Restrict to one tag."},
                    "limit": {"type": "integer", "minimum": 1, "maximum": 200, "default": 25},
                },
            },
        },
        {
            "name": "teals_show",
            "description": (
                "The full contract of one framework entry: attributes, events with detail shape, slots, methods, "
                "consumed CSS vars, a11y, gotchas and a canonical example — or a guide's text, or a token's "
                "defaults per theme. Names as teals_search prints them (teals-select, .tl-card, teals.toast, "
                "--bg, page); prefixes may be left off."
            ),
            "inputSchema": {
                "type": "object",
                "properties": {"name": {"type": "string"}},
                "required": ["name"],
            },
        },
        {
            "name": "teals_guides",
            "description": (
                "List the framework's guides — the cross-cutting rules no single entry carries: the page skeleton "
                "and which navigation to use, the shell, surfaces, theming, forms, typography, the FastAPI adapter, "
                "npm/extension use. Read `page` before building a page."
            ),
            "inputSchema": {"type": "object", "properties": {}},
        },
    ]


def _call(cat: Catalog, name: str, args: dict) -> str:
    if name == "teals_search":
        return cat.render_search(
            str(args.get("query") or ""), args.get("kind") or None, args.get("tag") or None, int(args.get("limit") or 25)
        )
    if name == "teals_show":
        return cat.render_show(str(args.get("name") or ""))
    if name == "teals_guides":
        return cat.render_guides()
    raise KeyError(name)


def serve(cat: Catalog) -> None:
    stdin = io.TextIOWrapper(sys.stdin.buffer, encoding="utf-8")

    def send(obj: dict) -> None:
        sys.stdout.write(json.dumps(obj, ensure_ascii=False) + "\n")
        sys.stdout.flush()

    for raw in stdin:
        raw = raw.strip()
        if not raw:
            continue
        try:
            msg = json.loads(raw)
        except ValueError:
            send({"jsonrpc": "2.0", "id": None, "error": {"code": -32700, "message": "parse error"}})
            continue
        for m in msg if isinstance(msg, list) else [msg]:
            mid, method, params = m.get("id"), m.get("method"), m.get("params") or {}
            if mid is None:  # a notification (initialized, cancelled): nothing to answer
                continue
            try:
                if method == "initialize":
                    want = params.get("protocolVersion")
                    result = {
                        "protocolVersion": want if want in PROTOCOLS else PROTOCOLS[0],
                        "capabilities": {"tools": {}},
                        "serverInfo": {"name": "teals-catalog", "version": cat.version},
                        "instructions": (
                            f"Catalog of the teals UI framework {cat.version}. Build UI only from what it documents: "
                            "teals_guides for the rules (start with `page`), teals_search to find what exists, "
                            "teals_show for the exact contract before writing markup."
                        ),
                    }
                elif method == "ping":
                    result = {}
                elif method == "tools/list":
                    result = {"tools": _tools(cat)}
                elif method == "tools/call":
                    try:
                        text, err = _call(cat, params.get("name", ""), params.get("arguments") or {}), False
                    except KeyError:
                        text, err = f"unknown tool {params.get('name')!r}", True
                    result = {"content": [{"type": "text", "text": text}], "isError": err}
                else:
                    send({"jsonrpc": "2.0", "id": mid, "error": {"code": -32601, "message": f"method not found: {method}"}})
                    continue
                send({"jsonrpc": "2.0", "id": mid, "result": result})
            except Exception as exc:  # never let one bad request end the server
                send({"jsonrpc": "2.0", "id": mid, "error": {"code": -32603, "message": str(exc)}})


# ---------------------------------------------------------------- CLI


def main(argv: list[str] | None = None) -> None:
    ap = argparse.ArgumentParser(prog="catalog", description="Query the teals framework catalog.")
    ap.add_argument("--contracts", help="directory or URL holding teals.components.json")
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("search", help="ranked one-liners for some words")
    s.add_argument("words", nargs="*")
    s.add_argument("--kind", choices=KINDS)
    s.add_argument("--tag")
    s.add_argument("--limit", type=int, default=25)
    sh = sub.add_parser("show", help="the full contract of one entry")
    sh.add_argument("name")
    sub.add_parser("guides", help="list the guides")
    sub.add_parser("tags", help="the tag vocabulary")
    sub.add_parser("mcp", help="serve as an MCP server over stdio")
    args = ap.parse_args(argv)

    cat = Catalog(args.contracts)
    if args.cmd == "mcp":
        serve(cat)
        return
    if args.cmd == "search":
        text = cat.render_search(" ".join(args.words), args.kind, args.tag, args.limit)
    elif args.cmd == "show":
        text = cat.render_show(args.name)
    elif args.cmd == "guides":
        text = cat.render_guides()
    else:
        text = "\n".join(f"{t:<20} {m}" for t, m in cat.vocabulary.items())
    sys.stdout.write(text.rstrip() + "\n")


if __name__ == "__main__":
    main()
