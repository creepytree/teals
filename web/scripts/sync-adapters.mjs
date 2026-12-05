/* sync-adapters.mjs — copy the built design system into each backend adapter.
 *
 * The design system itself (dist/bundle + dist/contracts + docs/) knows nothing
 * about a backend. An adapter is a thin package for one backend that serves
 * those files and adds what that backend needs (templates, login, sessions).
 * Consumers install an adapter straight from git with no build step, so its
 * copy of the files is generated here and committed with it — never edit the
 * copies, edit the sources and rebuild.
 *
 * Layout per adapter (paths relative to the adapter's package dir):
 *   static/     = dist/bundle/* + the dist/contracts manifest   (flat: served at one URL prefix)
 *   catalog.py  = the catalog tool (`python -m teals.catalog`), reading static/
 *   *.md        = docs/AGENTS.md, CHANGELOG.md and the consumer templates
 */
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const bundle = join(root, "dist", "bundle");
const contracts = join(root, "dist", "contracts");
const docs = join(root, "docs");

/* adapter name → its package directory (where static/ and the docs land) */
const adapters = {
    fastapi: join(root, "adapters", "fastapi", "teals"),
};

for (const dir of [bundle, contracts]) {
    if (!existsSync(dir)) {
        console.error(`sync-adapters: ${dir} is missing — run the full \`npm run build\` first.`);
        process.exit(1);
    }
}

for (const [name, pkg] of Object.entries(adapters)) {
    const staticDir = join(pkg, "static");
    rmSync(staticDir, { recursive: true, force: true });
    mkdirSync(staticDir, { recursive: true });
    cpSync(bundle, staticDir, { recursive: true });
    cpSync(contracts, staticDir, { recursive: true, filter: (src) => !src.endsWith(".py") });
    cpSync(join(contracts, "catalog.py"), join(pkg, "catalog.py"));
    for (const file of readdirSync(docs).filter((f) => f.endsWith(".md"))) {
        cpSync(join(docs, file), join(pkg, file));
    }
    console.log(`sync-adapters: ${name} ← dist/bundle + dist/contracts + catalog.py + docs/*.md`);
}
