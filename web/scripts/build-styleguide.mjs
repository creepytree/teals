/* build-styleguide — web/styleguide/ → dist/styleguide/
 *
 * The styleguide is a static page beside the bundle (it loads ../bundle/teals.*), so
 * dist/styleguide/ is served as-is: GitHub Pages, any static host, or a local server.
 * This step only fills in what lives elsewhere:
 *   @MARK@    → assets/teals.svg as the navbar / login-card logo (slot="logo")
 *   @VERSION@ → the version from package.json
 */
import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const src = join(root, "web", "styleguide");
const out = join(root, "dist", "styleguide");

const { version } = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const mark = readFileSync(join(root, "assets", "teals.svg"), "utf8")
    .trim()
    .replace(/<svg\b/, '<svg slot="logo" aria-hidden="true"')
    .replace(/\s*role="img"|\s*aria-label="[^"]*"/g, "");

mkdirSync(out, { recursive: true });
for (const file of readdirSync(src)) {
    if (file === "index.html") {
        const html = readFileSync(join(src, file), "utf8").replaceAll("@MARK@", mark).replaceAll("@VERSION@", version);
        writeFileSync(join(out, file), html);
    } else {
        cpSync(join(src, file), join(out, file), { recursive: true });
    }
}
console.log(`styleguide: web/styleguide → dist/styleguide/ (v${version})`);
