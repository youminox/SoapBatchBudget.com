import fs from "node:fs";
import path from "node:path";

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subheading?: string;
  subParagraphs?: string[];
}

export interface ComparisonTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface ProductReviewItem {
  rank: number;
  name: string;
  badge: string;
  bestFor: string;
  priceTier: string;
  keySpecs: string[];
  analysis: string;
  pros: string[];
  cons: string[];
  amazonQueryUS: string;
  amazonQueryES: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface SoapArticle {
  id: number;
  type: "informational" | "transactional";
  cluster: string;
  slug: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  title: string;
  metaDescription: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  wordCount: number;
  readTimeMinutes: number;
  directAnswer: string;
  heroImage: string | null;
  heroAlt: string | null;
  comparisonTable: ComparisonTable;
  sections: ArticleSection[];
  products?: ProductReviewItem[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
    checklist: string[];
  };
  faqs: FaqItem[];
  amazonProductFocus: string;
  targetTransactionalSlug: string;
  relatedSlugs: string[];
}

const ARTICLES_DIR = path.join(process.cwd(), "src", "content", "articles");

let cacheMap: Map<string, SoapArticle> | null = null;
let cacheList: SoapArticle[] | null = null;

function ensureCache(): void {
  if (cacheMap && cacheList) return;
  cacheMap = new Map<string, SoapArticle>();
  cacheList = [];
  if (!fs.existsSync(ARTICLES_DIR)) return;

  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".json"));
  for (const file of files) {
    try {
      const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf8");
      const parsed = JSON.parse(raw) as SoapArticle;
      if (parsed && parsed.slug) {
        cacheMap.set(parsed.slug, parsed);
        cacheList.push(parsed);
      }
    } catch {
      // skip malformed files
    }
  }
  cacheList.sort((a, b) => a.id - b.id);
}

export function getAllArticles(): SoapArticle[] {
  ensureCache();
  return cacheList || [];
}

export function getAllArticleSlugs(): string[] {
  ensureCache();
  return (cacheList || []).map((a) => a.slug);
}

export function getArticleBySlug(slug: string): SoapArticle | null {
  ensureCache();
  return cacheMap?.get(slug) || null;
}

export function getArticlesByCluster(cluster: string): SoapArticle[] {
  ensureCache();
  return (cacheList || []).filter((a) => a.cluster === cluster);
}

export function getTransactionalArticles(): SoapArticle[] {
  ensureCache();
  return (cacheList || []).filter((a) => a.type === "transactional");
}
