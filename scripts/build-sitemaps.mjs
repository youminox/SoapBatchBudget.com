#!/usr/bin/env node
/**
 * Generates public/sitemap-index.xml + clean segmented sub-sitemaps in public/sitemaps/
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SITE_URL = "https://soapbatchbudget.com";
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const SITEMAPS_DIR = path.join(ROOT, "public", "sitemaps");
fs.mkdirSync(SITEMAPS_DIR, { recursive: true });

const today = new Date().toISOString().slice(0, 10);

const CLUSTERS = [
  "soap-molds",
  "soap-cutters",
  "scales-and-mixing-gear",
  "packaging-and-labels",
  "ingredient-costing",
  "fragrance-and-scent-budget",
  "overhead-and-batch-accounting",
  "retail-and-wholesale-pricing",
];

const CORE_URLS = [
  { loc: `${SITE_URL}/`, priority: "1.0", changefreq: "weekly" },
  ...CLUSTERS.map((c) => ({ loc: `${SITE_URL}/category/${c}/`, priority: "0.9", changefreq: "weekly" })),
  { loc: `${SITE_URL}/about/`, priority: "0.6", changefreq: "monthly" },
  { loc: `${SITE_URL}/carlos-eden-lingan-borja/`, priority: "0.7", changefreq: "monthly" },
  { loc: `${SITE_URL}/affiliate-disclosure/`, priority: "0.4", changefreq: "yearly" },
  { loc: `${SITE_URL}/privacy-policy/`, priority: "0.4", changefreq: "yearly" },
  { loc: `${SITE_URL}/terms-of-service/`, priority: "0.4", changefreq: "yearly" },
  { loc: `${SITE_URL}/legal-notice/`, priority: "0.4", changefreq: "yearly" },
];

function renderUrlset(urls) {
  const body = urls
    .map(
      (u) =>
        `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod || today}</lastmod>\n    <changefreq>${u.changefreq || "monthly"}</changefreq>\n    <priority>${u.priority || "0.7"}</priority>\n  </url>`
    )
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}

const files = fs.existsSync(ARTICLES_DIR)
  ? fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"))
  : [];

const transactional = [];
const informational = [];

for (const f of files) {
  const art = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
  const entry = {
    loc: `${SITE_URL}/${art.slug}/`,
    lastmod: art.updatedAt || today,
    changefreq: "monthly",
    priority: art.type === "transactional" ? "0.85" : "0.7",
  };
  if (art.type === "transactional") transactional.push(entry);
  else informational.push(entry);
}

const subSitemaps = [];

fs.writeFileSync(path.join(SITEMAPS_DIR, "sitemap-core.xml"), renderUrlset(CORE_URLS));
subSitemaps.push(`${SITE_URL}/sitemaps/sitemap-core.xml`);

if (transactional.length > 0) {
  fs.writeFileSync(path.join(SITEMAPS_DIR, "sitemap-transactional.xml"), renderUrlset(transactional));
  subSitemaps.push(`${SITE_URL}/sitemaps/sitemap-transactional.xml`);
}

const CHUNK = 500;
for (let i = 0; i < informational.length; i += CHUNK) {
  const part = Math.floor(i / CHUNK) + 1;
  const slice = informational.slice(i, i + CHUNK);
  const name = `sitemap-informational-${part}.xml`;
  fs.writeFileSync(path.join(SITEMAPS_DIR, name), renderUrlset(slice));
  subSitemaps.push(`${SITE_URL}/sitemaps/${name}`);
}

const indexXml =
  `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
  subSitemaps
    .map((loc) => `  <sitemap>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n  </sitemap>`)
    .join("\n") +
  `\n</sitemapindex>\n`;

fs.writeFileSync(path.join(ROOT, "public", "sitemap-index.xml"), indexXml);
fs.writeFileSync(path.join(ROOT, "public", "sitemap.xml"), indexXml);
console.log(
  `Sitemaps built: ${subSitemaps.length} sub-sitemaps covering ${CORE_URLS.length + transactional.length + informational.length} total URLs.`
);
