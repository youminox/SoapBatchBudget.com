#!/usr/bin/env node
/**
 * Syncs all completed SoapBatchBudget.com article metadata to Supabase (`soapbatchbudget_articles`)
 * via the `soapbatchbudget-chat` Edge Function `sync_articles` action in chunks of 200.
 */
import fs from "node:fs";
import path from "node:path";

const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/soapbatchbudget-chat";
const SYNC_KEY = "sbb-sync-2026";
const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

const CLUSTER_NAMES = {
  "soap-molds": "Soap Molds & Batch Sizing",
  "soap-cutters": "Soap Cutters, Planers & Trim Recovery",
  "scales-and-mixing-gear": "Precision Scales, Lye & Mixing Gear",
  "packaging-and-labels": "Soap Packaging, Labels & Shipping",
  "ingredient-costing": "Base Oils, Butters & Additive Costing",
  "fragrance-and-scent-budget": "Fragrance & Essential Oil Economics",
  "overhead-and-batch-accounting": "Overhead, Labor & Curing Loss Math",
  "retail-and-wholesale-pricing": "Retail, Wholesale & Channel Pricing",
};

const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
const rows = files.map((f) => {
  const a = JSON.parse(fs.readFileSync(path.join(ARTICLES_DIR, f), "utf8"));
  return {
    slug: a.slug,
    title: a.title,
    category: a.cluster,
    category_name: CLUSTER_NAMES[a.cluster] || a.cluster,
    excerpt: a.metaDescription,
    featured_image: a.heroImage || null,
    read_time: `${a.readTimeMinutes} min read`,
    search_text: `${a.title} ${a.primaryKeyword} ${(a.secondaryKeywords || []).join(" ")}`.toLowerCase(),
    active: true,
  };
});

const CHUNK = 200;
let synced = 0;
for (let i = 0; i < rows.length; i += CHUNK) {
  const slice = rows.slice(i, i + CHUNK);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-sync-key": SYNC_KEY,
    },
    body: JSON.stringify({ action: "sync_articles", articles: slice }),
  });
  const json = await res.json();
  if (!res.ok || !json.ok) {
    console.error("Sync failed on chunk", i, json);
    process.exit(1);
  }
  synced += json.synced || slice.length;
  console.log(`Synced ${synced} / ${rows.length} articles to Supabase...`);
}
console.log(`SUPABASE SYNC COMPLETE: ${synced} active articles registered in soapbatchbudget_articles.`);
