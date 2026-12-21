import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { pages, aliases, accounts, meta } from "../src/lib/seo.js";
const template = readFileSync("dist/index.html", "utf8");
if (!template.includes("<title>GaleoLab</title>"))
  throw new Error("Run a clean Vite build before generating metadata");
for (const key of [
  ...Object.keys(pages),
  ...accounts,
  ...Object.keys(aliases),
]) {
  const { title, description, url, robots } = meta(key);
  const dir = key === "home" ? "dist" : "dist/" + key;
  mkdirSync(dir, { recursive: true });
  writeFileSync(
    dir + "/index.html",
    template
      .replace("<title>GaleoLab</title>", "<title>" + title + "</title>")
      .replace(
        'name="description" content=""',
        'name="description" content="' + description + '"',
      )
      .replace('content="noindex"', 'content="' + robots + '"')
      .replace(
        'rel="canonical" href="https://galeolab.com/"',
        'rel="canonical" href="' + url + '"',
      )
      .replace(
        'property="og:url" content=""',
        'property="og:url" content="' + url + '"',
      )
      .replace(
        'property="og:title" content=""',
        'property="og:title" content="' + title + '"',
      )
      .replace(
        'property="og:description" content=""',
        'property="og:description" content="' + description + '"',
      ),
  );
}
writeFileSync(
  "dist/sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    Object.keys(pages)
      .map((k) => "<url><loc>" + meta(k).url + "</loc></url>")
      .join("") +
    "</urlset>",
);
writeFileSync(
  "dist/robots.txt",
  "User-agent: *\nAllow: /\nSitemap: https://galeolab.com/sitemap.xml\n",
);
