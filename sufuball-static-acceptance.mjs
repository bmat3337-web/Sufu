/**
 * SUFUball website static acceptance gate.
 *
 * Run after a successful production build:
 *   npm run build && npm run test:sufuball
 *
 * This is a build-artifact and source-contract check. It does not replace
 * browser, accessibility, or live-deployment testing.
 */
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const root = process.cwd();
const read = (path) => readFileSync(join(root, path), "utf8");
const checks = [];
function check(name, fn) {
  try {
    fn();
    checks.push({ name, ok: true });
  } catch (error) {
    checks.push({ name, ok: false, detail: error.message });
  }
}
function filesUnder(dir, suffix) {
  if (!existsSync(dir)) return [];
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? filesUnder(path, suffix) : (path.endsWith(suffix) ? [path] : []);
  });
}

const app = read("src/sufuball/App.tsx");
const css = read("src/sufuball/sufuball.css");
const vite = read("vite.config.ts");
const routes = JSON.parse(read("vercel.json"));
const htmlPath = join(root, "dist/sport.html");

check("production SUFUball entry exists", () => {
  assert.ok(existsSync(htmlPath), "dist/sport.html missing; run npm run build first");
});
check("production SUFUball metadata and entry point", () => {
  const html = readFileSync(htmlPath, "utf8");
  assert.match(html, /<title>SUFUball — A Sport of Its Own<\/title>/);
  assert.match(html, /name="description"/);
  assert.match(html, /sufuball-mark\.svg/);
  const assets = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)].map((m) => m[1]);
  assert.ok(assets.length >= 2, "expected built JS and CSS asset references");
  for (const asset of assets) {
    const local = join(root, "dist", asset.replace(/^\//, ""));
    assert.ok(existsSync(local), `built entry asset missing: ${asset}`);
  }
});
check("Vite declares independent marketplace and SUFUball entries", () => {
  assert.match(vite, /main:\s*resolve\(['"]index\.html['"]\)/);
  assert.match(vite, /sufuball:\s*resolve\(['"]sport\.html['"]\)/);
});
check("Vercel /sport rewrite precedes fallback", () => {
  const sport = routes.rewrites.findIndex((r) => r.source === "/sport" && r.destination === "/sport.html");
  const fallback = routes.rewrites.findIndex((r) => r.source === "/(.*)" && r.destination === "/index.html");
  assert.ok(sport >= 0 && fallback > sport, "expected /sport -> /sport.html before catch-all");
});
check("Capsule SVG is present in the rendered application", () => {
  assert.match(app, /<svg viewBox="0 0 640 440" role="img" aria-label="Illustration of the SUFUball Capsule playing field"/);
  assert.match(app, /148 m overall length/);
  assert.match(app, /56 m maximum width/);
  assert.match(app, /R 28 m/);
  assert.match(app, /92 m/);
  assert.match(app, /74 m/);
});
check("central Playing Area dimensions remain explicit", () => {
  for (const dimension of ["25.05 m", "3.05 m", "22 m", "1.525 m"]) assert.ok(app.includes(dimension), `missing ${dimension}`);
});
check("navigation and keyboard access hooks exist", () => {
  assert.match(app, /className="skip-link" href="#main-content"/);
  assert.match(app, /<main id="main-content">/);
  assert.match(app, /aria-expanded=\{menuOpen\}/);
  assert.match(app, /aria-controls="sufuball-mobile-navigation"/);
  assert.match(css, /:focus-visible/);
});
check("responsive and reduced-motion styles exist", () => {
  assert.match(css, /@media\s*\(max-width:\s*1000px\)/);
  assert.match(css, /@media\s*\(max-width:\s*760px\)/);
  assert.match(css, /@media\s*\(max-width:\s*390px\)/);
  assert.match(css, /prefers-reduced-motion/);
});
check("all published resource links resolve to repository files", () => {
  const links = [...app.matchAll(/https:\/\/github\.com\/bmat3337-web\/Sufu\/blob\/website\/sufuball-official-2026-12-05-r1\/([^"]+)/g)]
    .map((m) => decodeURIComponent(m[1]));
  assert.equal(links.length, 7, `expected 7 published resource links, found ${links.length}`);
  for (const path of links) assert.ok(existsSync(join(root, path)), `resource target missing: ${path}`);
});
check("production output contains SUFUball application bundle", () => {
  const js = filesUnder(join(root, "dist/assets"), ".js");
  assert.ok(js.length > 0, "no JavaScript bundles found in dist/assets");
  const bundle = js.map((path) => readFileSync(path, "utf8")).join("\n");
  for (const phrase of ["A NEW SPORT", "THE CAPSULE", "OFFICIAL RESOURCES", "playing-kit-and-protective-equipment-specification.md"]) {
    assert.ok(bundle.includes(phrase), `built bundle missing expected content: ${phrase}`);
  }
});
check("SUFUball favicon copied into production output", () => {
  assert.ok(existsSync(join(root, "dist/sufuball-mark.svg")));
});

for (const result of checks) {
  process.stdout.write(`${result.ok ? "PASS" : "FAIL"}  ${result.name}${result.detail ? ` — ${result.detail}` : ""}\n`);
}
const failed = checks.filter((result) => !result.ok);
process.stdout.write(`\n${checks.length - failed.length}/${checks.length} checks passed\n`);
if (failed.length) process.exitCode = 1;
