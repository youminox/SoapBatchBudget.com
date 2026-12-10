#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const lines = fs.readFileSync(PLAN_PATH, "utf8").split("\n").filter(Boolean);
const items = lines.map((l) => JSON.parse(l));

const transactional = items.filter((i) => i.type === "transactional");
const informational = items.filter((i) => i.type === "informational");

console.log(`Total items: ${items.length}`);
console.log(`Transactional: ${transactional.length} (expected 50)`);
console.log(`Informational: ${informational.length} (expected 1500)`);

if (transactional.length !== 50 || informational.length !== 1500) {
  console.error("ERROR: Exact 50/1500 count mismatch!");
  process.exit(1);
}

const slugs = new Set();
const keywords = new Set();
const titles = new Set();
const metas = new Set();
const transSlugs = new Set(transactional.map((t) => t.slug));
const inboundCount = new Map(items.map((i) => [i.slug, 0]));

for (const item of items) {
  if (/202\d/.test(item.slug)) {
    console.error(`Non-evergreen year in slug: ${item.slug}`);
    process.exit(1);
  }
  if (slugs.has(item.slug)) {
    console.error(`Duplicate slug: ${item.slug}`);
    process.exit(1);
  }
  slugs.add(item.slug);

  const kw = item.primaryKeyword.toLowerCase().trim();
  if (keywords.has(kw)) {
    console.error(`Duplicate primaryKeyword: ${kw}`);
    process.exit(1);
  }
  keywords.add(kw);

  const tt = item.title.toLowerCase().trim();
  if (titles.has(tt)) {
    console.error(`Duplicate title: ${item.title}`);
    process.exit(1);
  }
  titles.add(tt);

  const md = item.metaDescription.toLowerCase().trim();
  if (metas.has(md)) {
    console.error(`Duplicate metaDescription: ${item.metaDescription}`);
    process.exit(1);
  }
  metas.add(md);

  if (item.type === "informational") {
    if (item.requiresImage !== false || item.uniqueVisualBrief !== null) {
      console.error(`Informational item must NOT require image: ${item.slug}`);
      process.exit(1);
    }
    if (item.minWords !== 850) {
      console.error(`Informational minWords must be 850: ${item.slug}`);
      process.exit(1);
    }
  } else {
    if (item.requiresImage !== true || !item.uniqueVisualBrief || item.uniqueVisualBrief.length < 20) {
      console.error(`Transactional item must require image & visual brief: ${item.slug}`);
      process.exit(1);
    }
    if (item.minWords !== 1100) {
      console.error(`Transactional minWords must be 1100: ${item.slug}`);
      process.exit(1);
    }
  }

  if (!transSlugs.has(item.targetTransactionalSlug)) {
    console.error(`Invalid targetTransactionalSlug (${item.targetTransactionalSlug}) on ${item.slug}`);
    process.exit(1);
  }

  for (const rel of item.relatedClusterSlugs || []) {
    if (inboundCount.has(rel)) {
      inboundCount.set(rel, inboundCount.get(rel) + 1);
    }
  }
  if (item.targetTransactionalSlug !== item.slug) {
    inboundCount.set(
      item.targetTransactionalSlug,
      (inboundCount.get(item.targetTransactionalSlug) || 0) + 1
    );
  }
}

const orphans = [...inboundCount.entries()].filter(([, c]) => c === 0);
if (orphans.length > 0) {
  console.error(`Found ${orphans.length} orphan pages! Example: ${orphans[0][0]}`);
  process.exit(1);
}

// Check normalized token-set SERP overlap on primaryKeyword
const tokenSets = new Set();
for (const item of items) {
  const norm = item.primaryKeyword
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, "")
    .split(/\s+/)
    .filter((w) => !["the", "for", "and", "of", "in", "to", "a", "an", "with", "on", "vs"].includes(w))
    .sort()
    .join(" ");
  if (tokenSets.has(norm)) {
    console.error(`SERP overlap token collision: "${item.primaryKeyword}" (${norm})`);
    process.exit(1);
  }
  tokenSets.add(norm);
}

console.log(
  "VALIDATION PASSED: 1,550 unique URLs (50 transactional, 1,500 informational), 0 duplicates, 0 SERP-overlap collisions, 0 orphan pages."
);
