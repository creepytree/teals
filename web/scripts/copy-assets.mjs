/* copy-assets.mjs — complete dist/bundle/ with the files esbuild does not emit.
 *
 * dist/bundle/ is the drop-in folder for any backend, a CDN or a plain static
 * page: teals.js (Lit vendored as the sibling lit-vendor.js), teals.css and
 * the fonts teals.css references relatively. esbuild writes the two scripts;
 * this copies the stylesheet and the fonts from their sources in web/.
 * It also puts the catalog tool (tools/catalog.py) next to the manifest it
 * reads, in dist/contracts/, so the npm package carries it.
 */
import { cpSync, mkdirSync, rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const bundle = join(root, "dist", "bundle");

mkdirSync(bundle, { recursive: true });
cpSync(join(root, "web", "styles", "teals.css"), join(bundle, "teals.css"));
rmSync(join(bundle, "fonts"), { recursive: true, force: true });
cpSync(join(root, "web", "fonts"), join(bundle, "fonts"), { recursive: true });

mkdirSync(join(root, "dist", "contracts"), { recursive: true });
cpSync(join(root, "tools", "catalog.py"), join(root, "dist", "contracts", "catalog.py"));

console.log("assets: teals.css + fonts/ → dist/bundle/, catalog.py → dist/contracts/");
