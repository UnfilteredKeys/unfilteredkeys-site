// Builds sitemap.xml from the real route list (src/App.tsx) plus blog posts (src/content/posts.ts).
// lastmod: blog posts use their publish date; other pages use the last git commit date of the page's
// source file. When git history is unavailable (e.g. a shallow CI clone), the committed
// public/sitemap.xml value is reused so dates never fall back to the build time.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const BASE = "https://shalandasmith.com";
const EXCLUDE = (p) => p === "/thank-you" || p.startsWith("/partners/"); // noindex pages

function gitDate(file, root) {
  try {
    if (execFileSync("git", ["rev-parse", "--is-shallow-repository"], { cwd: root }).toString().trim() === "true") return null;
    return execFileSync("git", ["log", "-1", "--format=%cs", "--", file], { cwd: root }).toString().trim() || null;
  } catch {
    return null;
  }
}

export function buildSitemap(root) {
  const app = fs.readFileSync(path.join(root, "src/App.tsx"), "utf8");
  const imports = {};
  for (const [, name, p] of app.matchAll(/(?:import\s+(\w+)\s+from|const\s+(?:\w+)\s*=\s*lazy\(\(\)\s*=>\s*import\()\s*["']([^"']+)["']/g)) if (name) imports[name] = p;
  for (const [, name, p] of app.matchAll(/const\s+(\w+)\s*=\s*lazy\(\(\)\s*=>\s*import\(["']([^"']+)["']\)/g)) imports[name] = p;
  const resolve = (spec) => {
    if (!spec) return null;
    const rel = spec.replace(/^@\//, "src/").replace(/^\.\//, "src/");
    for (const ext of [".tsx", ".ts", "/index.tsx"]) if (fs.existsSync(path.join(root, rel + ext))) return rel + ext;
    return null;
  };

  const prev = {};
  const prevPath = path.join(root, "public/sitemap.xml");
  if (fs.existsSync(prevPath)) {
    for (const [, body] of fs.readFileSync(prevPath, "utf8").matchAll(/<url>([\s\S]*?)<\/url>/g)) {
      const get = (t) => body.match(new RegExp(`<${t}>([^<]*)</${t}>`))?.[1];
      prev[get("loc")] = { lastmod: get("lastmod"), changefreq: get("changefreq"), priority: get("priority") };
    }
  }

  const entries = [];
  for (const [, p, el] of app.matchAll(/<Route\s+path="([^"]+)"\s+element=\{<([A-Za-z]+)/g)) {
    if (p === "*" || el === "Navigate" || p.includes(":") || EXCLUDE(p)) continue;
    const loc = BASE + (p === "/" ? "/" : p);
    const file = resolve(imports[el]);
    entries.push({ loc, lastmod: (file && gitDate(file, root)) || prev[loc]?.lastmod });
  }
  const posts = fs.readFileSync(path.join(root, "src/content/posts.ts"), "utf8");
  for (const [, slug, date] of posts.matchAll(/slug:\s*"([^"]+)"[\s\S]*?"?date"?:\s*"(\d{4}-\d{2}-\d{2})"/g)) {
    entries.push({ loc: `${BASE}/blog/${slug}`, lastmod: date });
  }

  const xml = entries
    .map(({ loc, lastmod }) => {
      const meta = prev[loc] ?? {};
      return `<url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ""}<changefreq>${meta.changefreq ?? "monthly"}</changefreq><priority>${meta.priority ?? "0.7"}</priority></url>`;
    })
    .join("\n");
  return { xml: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${xml}\n</urlset>\n`, entries };
}

// `node scripts/sitemap.mjs` refreshes the committed public/sitemap.xml.
if (import.meta.url === `file://${process.argv[1]}`) {
  const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
  const { xml, entries } = buildSitemap(root);
  fs.writeFileSync(path.join(root, "public/sitemap.xml"), xml);
  console.log(`sitemap: ${entries.length} URLs, ${entries.filter((e) => !e.lastmod).length} without lastmod`);
}
