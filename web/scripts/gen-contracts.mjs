/* gen-contracts.mjs — generate the agent-facing contract manifest from source.
 *
 * Emits version-stamped contract files into dist/contracts/ (the npm package
 * ships them; sync-adapters.mjs copies them next to the bundle in each backend
 * adapter):
 *
 *   teals.components.json  — per-component + per-JS-API + per-class contract
 *   teals.registry.json    — tag/API → version-landed ledger
 *   teals.tokens.json      — theme token roles + per-theme defaults
 *   teals.index.txt        — one line per entity, for grep
 *
 * The mechanical facts (tags, attributes, events, methods, slots, consumed CSS
 * vars, API signatures) are extracted from web/src so they cannot drift. The
 * non-derivable prose (event detail types, gotchas, a11y, examples, `since`,
 * token roles, tags, the class catalog) is merged in from
 * web/contracts/meta.json. Tags are checked against web/contracts/tags.json and
 * an unknown one fails the build, so the vocabulary cannot drift into free
 * text. Run from `npm run build`; see the acceptance test in
 * TEALS_AGENT_DOCS_SPEC.md.
 */
import { readFileSync, writeFileSync, readdirSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, "..", "..");
const srcDir = join(root, "web", "src");
const outDir = join(root, "dist", "contracts");
const cssPath = join(root, "web", "styles", "teals.css");
const read = (p) => readFileSync(p, "utf8");

const meta = JSON.parse(read(join(root, "web", "contracts", "meta.json")));
const vocabulary = JSON.parse(read(join(root, "web", "contracts", "tags.json"))).tags;

/* The vocabulary is closed on purpose: a tag nobody else uses is a tag nobody
   will ever grep for. Adding one is a deliberate edit to tags.json. */
function checkTags(kind, name, tags) {
    for (const tag of tags ?? []) {
        if (!(tag in vocabulary)) {
            console.error(
                `contracts: ${kind} "${name}" uses the tag "${tag}", which is not in web/contracts/tags.json.\n` +
                `           Either fix the typo or add it there with a one-line meaning.`,
            );
            process.exit(1);
        }
    }
    return tags ?? [];
}
/* package.json is the version of record; bump.sh keeps the adapters in lockstep */
const version = JSON.parse(read(join(root, "package.json"))).version ?? "0.0.0";

/* ---- helpers ---------------------------------------------------------- */

/* first sentence of the leading /* … *\/ block comment in a source file */
function leadSummary(src) {
    const block = src.match(/\/\*([\s\S]*?)\*\//)?.[1] ?? "";
    const text = block
        .split("\n")
        .map((l) => l.replace(/^\s*\*?\s?/, "").trim())
        .join(" ")
        .replace(/\s+/g, " ")
        .trim();
    // "<teals-x> — desc. more" → "desc." ; else first sentence
    const afterDash = text.replace(/^<[^>]+>\s*[—-]\s*/, "");
    const dot = afterDash.indexOf(". ");
    return (dot === -1 ? afterDash : afterDash.slice(0, dot + 1)).trim();
}

/* the `static styles = css` … `` block, for var() extraction */
function stylesBlock(src) {
    const i = src.indexOf("css`");
    if (i === -1) return "";
    const end = src.indexOf("`;", i);
    return src.slice(i, end === -1 ? undefined : end);
}

function cssVars(src) {
    const block = stylesBlock(src);
    const seen = new Set();
    for (const m of block.matchAll(/var\(\s*(--[\w-]+)/g)) seen.add(m[1]);
    return [...seen];
}

/* @property fields → attribute contracts (skips @state internal fields) */
function attributes(src) {
    const out = [];
    const re = /@property\(([^)]*)\)\s+(?:private\s+)?(\w+)(?:\s*:\s*([^=;]+?))?\s*=\s*([^;]+);/g;
    for (const m of src.matchAll(re)) {
        const [, opts, name, tsType, rawDefault] = m;
        const def = rawDefault.trim().replace(/^["']|["']$/g, "");
        const attr = { name };
        const union = (tsType ?? "").match(/"[^"]+"/g);
        if (/type:\s*Boolean/.test(opts)) attr.type = "boolean";
        else if (/type:\s*Number/.test(opts)) attr.type = "number";
        else if (union && union.length > 1) {
            attr.type = "enum";
            attr.values = union.map((v) => v.replace(/"/g, ""));
        } else attr.type = "string";
        attr.default = attr.type === "boolean" ? def === "true" : attr.type === "number" ? Number(def) : def;
        if (/reflect:\s*true/.test(opts)) attr.reflects = true;
        out.push(attr);
    }
    return out;
}

/* dispatched CustomEvents → { name, bubbles, detail: {keys} } */
function events(src) {
    const out = [];
    for (const m of src.matchAll(/new CustomEvent\(\s*["']([^"']+)["']/g)) {
        const name = m[1];
        const tail = src.slice(m.index, m.index + 260);
        const detailBlock = tail.match(/detail:\s*\{([^}]*)\}/)?.[1] ?? "";
        // a property is `key: value` or shorthand `key`; the key is the token
        // before the first colon (never the value literal, e.g. true/false)
        const keys = detailBlock
            .split(",")
            .map((prop) => (prop.includes(":") ? prop.split(":")[0] : prop).trim())
            .filter((k) => /^\w+$/.test(k));
        const ev = { name, bubbles: /bubbles:\s*true/.test(tail) };
        if (keys.length) {
            ev.detail = {};
            for (const k of [...new Set(keys)]) ev.detail[k] = "unknown";
        }
        out.push(ev);
    }
    // de-dupe by name
    return [...new Map(out.map((e) => [e.name, e])).values()];
}

const LIFECYCLE = new Set([
    "render", "connectedCallback", "disconnectedCallback", "updated", "firstUpdated",
    "willUpdate", "attributeChangedCallback", "createRenderRoot", "constructor",
]);

/* public instance methods (skips private/protected/static, lifecycle, getters) */
function methods(src) {
    const out = [];
    const re = /^\s{4}(?!private|protected|static|get |set |#)(\w+)\s*\(([^)]*)\)\s*(?::\s*([\w<>|\[\]., ]+?))?\s*\{/gm;
    for (const m of src.matchAll(re)) {
        const [, name, params, ret] = m;
        if (LIFECYCLE.has(name)) continue;
        const sig = `${name}(${params.trim()})${ret ? ": " + ret.trim() : ""}`;
        out.push({ name, signature: sig });
    }
    return out;
}

/* <slot name="x"> / bare <slot> in the render template */
function slots(src) {
    const out = [];
    if (/<slot(?![^>]*\bname=)/.test(src)) out.push({ name: "" });
    for (const m of src.matchAll(/<slot[^>]*\bname=["']([^"']+)["']/g)) out.push({ name: m[1] });
    return [...new Map(out.map((s) => [s.name, s])).values()];
}

/* part="x" in the render template → styleable ::part() names */
function parts(src) {
    return [...new Set([...src.matchAll(/\bpart=["']([^"']+)["']/g)].map((m) => m[1]))];
}

function roles(src) {
    const set = new Set();
    for (const m of src.matchAll(/role=["']([^"']+)["']/g)) set.add(m[1]);
    return [...set];
}

/* ---- components -------------------------------------------------------- */

const componentFiles = readdirSync(srcDir).filter((f) => /^teals-.+\.ts$/.test(f));
const components = [];

/* one file can register several elements (e.g. teals-tabs + teals-tab); slice
   the source from each @customElement decorator to the next so per-class
   extraction stays scoped */
function elementBlocks(file, fileSrc) {
    const decos = [...fileSrc.matchAll(/@customElement\(["']([^"']+)["']\)/g)];
    return decos.map((d, i) => ({
        tag: d[1],
        // keep the leading file comment with the first element for its summary
        src: fileSrc.slice(i === 0 ? 0 : d.index, decos[i + 1]?.index ?? fileSrc.length),
    }));
}

for (const file of componentFiles) {
    const fileSrc = read(join(srcDir, file));
    for (const block of elementBlocks(file, fileSrc)) {
    const { tag, src } = block;
    /* a shadow component without hostHidden ignores the `hidden` attribute — its
       own :host display outranks the UA rule. Light-DOM ones (createRenderRoot)
       are covered in teals.css instead. */
    if (/static styles\s*=/.test(src) && !/static styles\s*=\s*\[[\s\S]*?\bhostHidden,?\s*\];/.test(src)) {
        console.error(
            `contracts: <${tag}> has shadow styles but does not end its styles array with hostHidden (web/src/host-hidden.ts),\n` +
            `           so el.hidden = true would leave it visible. Add it last in its styles array.`,
        );
        process.exit(1);
    }
    const cm = meta.components?.[tag] ?? {};
    const evs = events(src);
    // overlay curated detail types onto extracted event keys
    for (const ev of evs) {
        const cd = cm.events?.[ev.name];
        if (cd && ev.detail) for (const k of Object.keys(ev.detail)) if (cd[k]) ev.detail[k] = cd[k];
    }
    const sl = slots(src).map((s) => ({ ...s, purpose: cm.slots?.[s.name] ?? cm.slots?.[s.name === "" ? "default" : s.name] }));
    const entry = {
        tag,
        since: cm.since ?? meta.since?.[tag] ?? version,
        tags: checkTags("component", tag, cm.tags),
        summary: cm.summary ?? leadSummary(src),
        attributes: attributes(src).map((a) => {
            const note = cm.attribute_notes?.[a.name];
            return note ? { ...a, notes: note } : a;
        }),
        slots: sl,
        ...(parts(src).length ? { parts: parts(src).map((p) => ({ name: p, purpose: cm.parts?.[p] })) } : {}),
        events: evs,
        methods: methods(src),
        consumes_css_vars: cssVars(src).map((v) => ({ var: v, affects: cm.css_vars?.[v] })),
        a11y: cm.a11y ?? (roles(src).length ? `roles: ${roles(src).join(", ")}` : undefined),
        example: cm.example,
        gotchas: cm.gotchas ?? [],
    };
    components.push(entry);
    }
}
components.sort((a, b) => a.tag.localeCompare(b.tag));

/* ---- JS APIs on window.teals ----------------------------------------- */

const index = read(join(srcDir, "index.ts"));
const exposed = (index.match(/window\.teals\s*=\s*\{([^}]*)\}/)?.[1] ?? "")
    .split(",").map((s) => s.trim()).filter(Boolean);

const apiSources = ["dialog.ts", "toast.ts", "theme.ts", "icons.ts", "anchor.ts"].map((f) => read(join(srcDir, f))).join("\n");

/* body of `interface Name { … }`, brace-matched so an inline object type
   (`options?: { value: string; label: string }[]`) does not end it early, with
   comments stripped so a `;` or `:` in prose is never read as a field */
function interfaceBody(name) {
    const start = apiSources.search(new RegExp(`interface ${name}\\s*\\{`));
    if (start < 0) return undefined;
    let i = apiSources.indexOf("{", start) + 1;
    const from = i;
    for (let depth = 1; depth && i < apiSources.length; i++) {
        if (apiSources[i] === "{") depth++;
        else if (apiSources[i] === "}") depth--;
    }
    return apiSources.slice(from, i - 1).replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
}

function interfaceFields(name) {
    const body = interfaceBody(name);
    if (!body) return undefined;
    const fields = {};
    /* split on top-level `;` only */
    let depth = 0, cur = "";
    const parts = [];
    for (const ch of body) {
        if (ch === "{" || ch === "(" || ch === "[") depth++;
        else if (ch === "}" || ch === ")" || ch === "]") depth--;
        if (ch === ";" && depth === 0) { parts.push(cur); cur = ""; } else cur += ch;
    }
    parts.push(cur);
    for (const part of parts) {
        const m = part.trim().match(/^(\w+)\??\s*:\s*([\s\S]+)$/);
        if (m) fields[m[1]] = m[2].replace(/\s+/g, " ").trim();
    }
    return Object.keys(fields).length ? fields : undefined;
}

/* the interfaces an opts interface refers to (FormOptions.fields → FormField),
   resolved one level deep so a nested option shape reaches the manifest too */
function referencedTypes(fields) {
    const types = {};
    for (const type of Object.values(fields ?? {})) {
        for (const [, ref] of type.matchAll(/\b([A-Z]\w+)\b/g)) {
            if (ref in types || /^(Record|Promise|HTMLElement|Node|Partial)$/.test(ref)) continue;
            const sub = interfaceFields(ref);
            if (sub) types[ref] = sub;
        }
    }
    return Object.keys(types).length ? types : undefined;
}

const apis = [];
for (const name of exposed) {
    const cm = meta.apis?.[name] ?? {};
    let signature, returns, params;
    const fn = apiSources.match(new RegExp(`export function ${name}\\s*\\(([^)]*)\\)\\s*(?::\\s*([^{]+?))?\\s*\\{`));
    if (fn) {
        signature = `${name}(${fn[1].trim()})${fn[2] ? ": " + fn[2].trim() : ""}`;
        returns = fn[2]?.trim();
        // resolve an opts interface referenced in the params, e.g. ConfirmOptions
        const optsType = fn[1].match(/:\s*(\w*Options)\b/)?.[1];
        if (optsType) {
            const opts = interfaceFields(optsType);
            const types = referencedTypes(opts);
            params = { opts, ...(types ? { types } : {}) };
        }
    } else {
        const cst = apiSources.match(new RegExp(`export const ${name}\\s*:\\s*([^=]+?)\\s*=`));
        if (cst) { signature = `${name}: ${cst[1].trim()}`; returns = cst[1].trim(); }
    }
    apis.push({
        api: `teals.${name}`,
        since: cm.since ?? meta.since?.[`teals.${name}`] ?? version,
        tags: checkTags("api", name, cm.tags),
        signature,
        returns,
        ...(params && params.opts ? { params } : {}),
        summary: cm.summary,
        example: cm.example,
        ...(cm.gotchas?.length ? { gotchas: cm.gotchas } : {}),
    });
}
apis.sort((a, b) => a.api.localeCompare(b.api));

/* ---- registry --------------------------------------------------------- */

const registry = {
    version,
    generated: new Date().toISOString().slice(0, 10),
    elements: components.map((c) => {
        const variantAttr = c.attributes.find((a) => a.name === "variant");
        return variantAttr ? { tag: c.tag, since: c.since, variants: variantAttr.values } : { tag: c.tag, since: c.since };
    }),
    apis: apis.map((a) => ({ name: a.api, since: a.since })),
};

/* ---- light-DOM classes ------------------------------------------------- */

/* Classes have no source to extract from — they are CSS selectors, and which
   of them is public API is a curation call. So the catalog is meta.json's, and
   the only mechanical check is that each one actually exists in the
   stylesheet: a class documented but never shipped is the worst kind of lie to
   tell an agent. */
const css = read(cssPath);
const classes = [];
for (const [name, cm] of Object.entries(meta.classes ?? {})) {
    if (!new RegExp(`\\.${name}\\b`).test(css)) {
        console.error(`contracts: class "${name}" is in meta.json but no ".${name}" selector exists in teals.css.`);
        process.exit(1);
    }
    classes.push({
        class: name,
        since: cm.since ?? meta.since?.[`.${name}`] ?? version,
        tags: checkTags("class", name, cm.tags),
        summary: cm.summary,
        ...(cm.modifiers ? { modifiers: cm.modifiers } : {}),
        ...(cm.notes ? { notes: cm.notes } : {}),
    });
}

/* ---- guides ----------------------------------------------------------- */

/* The cross-cutting rules no per-entity record can carry — the page skeleton,
   the shell, the surface ladder, the theming axes, an adapter's wiring. One
   markdown file each in web/contracts/guides/, with a front-matter `summary`
   and `tags`, so they are found the same way as everything else: one grep of
   the index, or a query through the catalog tool. */
const guidesDir = join(root, "web", "contracts", "guides");
const guides = [];
for (const file of readdirSync(guidesDir).filter((f) => f.endsWith(".md")).sort()) {
    const name = file.replace(/\.md$/, "");
    const m = read(join(guidesDir, file)).match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
    const fm = Object.fromEntries(
        (m?.[1] ?? "").split("\n").map((l) => l.match(/^(\w+):\s*(.*)$/)).filter(Boolean).map((x) => [x[1], x[2].trim()]),
    );
    if (!m || !fm.summary || !fm.tags) {
        console.error(`contracts: guide ${file} needs a front matter with summary: and tags:.`);
        process.exit(1);
    }
    guides.push({
        guide: name,
        tags: checkTags("guide", name, fm.tags.split(/\s+/)),
        summary: fm.summary,
        body: m[2].trim(),
    });
}

/* ---- tokens ----------------------------------------------------------- */

/* Defaults are read per theme: the base :root block, then the light override
   block layered on top of it, so each token carries what it actually resolves
   to in both themes rather than only in the one that happens to be first. */
function rawBlockVars(selector) {
    const re = new RegExp(`${selector}\\s*\\{([\\s\\S]*?)\\n\\}`);
    const body = css.match(re)?.[1] ?? "";
    const out = {};
    for (const m of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) out[m[1]] = m[2].trim();
    return out;
}

/* The ladder is one oklch formula over per-theme lightness/chroma scalars, so
   the literal declaration is the same string in both themes. Substitute the
   scalars back in — after the theme's own overrides are layered on, or every
   rung would report the base theme's numbers and the manifest would say
   nothing about what light mode actually does. */
function resolveVars(vars) {
    const out = { ...vars };
    for (const [name, value] of Object.entries(out)) {
        out[name] = value.replace(/var\((--tl-[lc]-[\w-]+)\)/g, (whole, ref) => out[ref] ?? whole);
    }
    return out;
}

const rawDark = rawBlockVars(":root");

/* the first paint uses teals.css's default hue, then theme.ts takes over with the
   palette's default swatch — if the two disagree the page shifts hue on load */
{
    const palette = JSON.parse(read(join(root, "assets", "palette.json")));
    const want = palette.accents.find((a) => a.name === palette.default)?.hue;
    const got = parseFloat(rawDark["--tl-flavor-default-hue"]);
    if (want !== got) {
        console.error(
            `contracts: --tl-flavor-default-hue in teals.css is ${got}, but the palette's default swatch ` +
            `"${palette.default}" has hue ${want}. Set them equal.`,
        );
        process.exit(1);
    }
}
const darkDefaults = resolveVars(rawDark);
const lightDefaults = resolveVars({ ...rawDark, ...rawBlockVars(':root\\[data-theme="light"\\]') });

const tokens = { version, themes: ["dark", "light"], default_theme: "auto", groups: {} };
for (const [group, entries] of Object.entries(meta.tokens ?? {})) {
    tokens.groups[group] = Object.entries(entries).map(([name, role]) => {
        const entry = {
            name,
            role,
            tags: checkTags("token group", group, meta.token_tags?.[group]),
            default: darkDefaults[name],
        };
        /* only worth printing when the theme actually moves it */
        if (lightDefaults[name] !== darkDefaults[name]) entry.default_light = lightDefaults[name];
        return entry;
    });
}

/* ---- the grep index ---------------------------------------------------- */

/* One line per entity, column-aligned, no JSON. The point is that an agent
   that does not yet know what exists can run one grep — by tag, by name, by a
   word in the summary — and get back a list plus the file to read next. JSON
   is the wrong shape for that: a grep hit in a pretty-printed manifest returns
   one key, not the record it belongs to. */
function indexLines() {
    const rows = [
        ...guides.map((g) => ["guide", g.guide, g.tags, g.summary]),
        ...components.map((c) => ["component", c.tag, c.tags, c.summary]),
        ...classes.map((c) => ["class", "." + c.class, c.tags, c.summary]),
        ...apis.map((a) => ["api", a.api, a.tags, a.summary]),
        ...Object.entries(tokens.groups).flatMap(([, entries]) =>
            entries.map((t) => ["token", t.name, t.tags, t.role]),
        ),
    ];
    const width = (i) => Math.max(...rows.map((r) => String(r[i]).length));
    const kindWidth = width(0);
    const nameWidth = width(1);
    const tagWidth = Math.max(...rows.map((r) => (r[2] ?? []).join(" ").length));
    return rows.map(
        ([kind, name, tags, summary]) =>
            `${kind.padEnd(kindWidth)}  ${name.padEnd(nameWidth)}  ` +
            `${(tags ?? []).join(" ").padEnd(tagWidth)}  ${(summary ?? "").replace(/\s+/g, " ").trim()}`,
    );
}

const indexText = [
    `# teals ${version} — every documented thing, one per line. Generated; do not edit.`,
    "#",
    "# columns:  kind  name  tags  summary",
    "#",
    "# Grep this file first. Then read the full contract for what you found:",
    "#   guide, component, api, class  →  teals.components.json",
    "#   token                         →  teals.tokens.json",
    "#   since-which-version           →  teals.registry.json",
    "# Guides are the cross-cutting rules (page skeleton, shell, surfaces, theming, forms):",
    "# read `guide page` first. catalog.py, next to this file, queries all of it",
    "# (`python3 catalog.py search <words>` / `show <name>`, or `mcp` as a stdio MCP server).",
    "#",
    "# tags in use:",
    ...Object.entries(vocabulary).map(([tag, meaning]) => `#   ${tag.padEnd(20)} ${meaning}`),
    "",
    ...indexLines(),
    "",
].join("\n");

/* ---- write ------------------------------------------------------------ */

mkdirSync(outDir, { recursive: true });
const manifest = { version, generated: registry.generated, guides, components, apis, classes };
const stamp = (obj) => JSON.stringify(obj, null, 2) + "\n";
writeFileSync(join(outDir, "teals.components.json"), stamp(manifest));
writeFileSync(join(outDir, "teals.registry.json"), stamp(registry));
writeFileSync(join(outDir, "teals.tokens.json"), stamp(tokens));
writeFileSync(join(outDir, "teals.index.txt"), indexText);

console.log(
    `contracts: ${guides.length} guides, ${components.length} components, ${apis.length} APIs, ${classes.length} classes, ` +
    `${Object.values(tokens.groups).flat().length} tokens → dist/contracts/ (v${version})`
);
