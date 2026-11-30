// Fails the build if any internal link in dist/ points at a page, file or home-page anchor that doesn't exist.
import fs from "node:fs";
import path from "node:path";

const dist = path.resolve("dist");
const pages = fs.readdirSync(dist, { recursive: true }).filter((f) => f.endsWith(".html"));
const home = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const exists = (p) => fs.existsSync(p) && (fs.statSync(p).isFile() || fs.existsSync(path.join(p, "index.html")));

const broken = [];
for (const page of pages) {
  const html = fs.readFileSync(path.join(dist, page), "utf8");
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    if (/^(https?:|mailto:)/.test(href)) continue;
    const [target, hash] = href.split("#");
    if (target) {
      const abs = target.startsWith("/") ? path.join(dist, target) : path.join(dist, path.dirname(page), target);
      if (!exists(abs)) broken.push(`${page}: ${href}`);
    }
    const anchorPage = target === "/" ? home : target === "" ? html : null;
    if (hash && anchorPage && !anchorPage.includes(`id="${hash}"`)) broken.push(`${page}: ${href} (no #${hash})`);
  }
}

if (broken.length) {
  console.error(`Broken internal links:\n  ${broken.join("\n  ")}`);
  process.exit(1);
}
console.log(`Link check passed: ${pages.length} pages, no broken internal links.`);
