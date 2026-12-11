// Cloudflare Pages build: copy the static site into dist/ (no bundling).
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
for (const f of ["index.html", "app.js", "config.js", "robots.txt", "sitemap.xml"]) {
  cpSync(f, `dist/${f}`);
}
if (existsSync("images")) cpSync("images", "dist/images", { recursive: true });
console.log("built dist/");
