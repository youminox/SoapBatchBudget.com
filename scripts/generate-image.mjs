#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for SoapBatchBudget.com
 * STRICT RULE: ONLY runs for items with type === "transactional" and requiresImage === true.
 * Calls Supabase Edge Function `soapbatchbudget-images` (gpt-image-2.5-flare, quality="low", output_format="webp"),
 * compresses via `sharp` to strictly < 100 KB (< 102,400 bytes), and tracks visual signatures in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/soapbatchbudget-images";
const TOKEN = "sbb-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level editorial framing across a tidy artisan soapmaking workbench",
  "50mm shallow depth-of-field close-up highlighting tool craftsmanship and soap textures",
  "three-quarter elevated angle looking down across a clean cold-process soap studio station",
  "diagonal natural documentary angle from the side of a butcher-block soap table",
  "low-angle studio shot emphasizing sturdy equipment geometry and neat cured soap stacks",
  "40mm clean overhead-tilted flatlay with crisp workshop alignment",
  "85mm tight macro detail focusing on stainless steel edges, silicone walls, and botanicals",
  "wide-medium studio frame showing both production hardware and wooden curing racks in soft blur",
];

const LIGHTINGS = [
  "soft diffused morning daylight streaming through a frosted workshop window",
  "crisp neutral 5000K overhead studio task lighting with clean soft shadows",
  "warm late-afternoon golden sun grazing textured clay soap surfaces",
  "bright overcast northern window light with balanced natural tones",
  "clean side-lit botanical studio daylight highlighting wood grain and stainless steel",
  "warm natural apothecary interior light with subtle ambient reflection",
];

const SETTINGS = [
  "bright small-batch cold-process soapmaking studio with butcher-block counter",
  "minimalist stainless steel cosmetic production bench in a tidy workshop",
  "rustic pine shelving and curing room inside a modern artisan soap studio",
  "clean concrete-top packaging and labeling desk with natural kraft rolls",
  "sunlit botanical apothecary workshop with dried lavender and clay jars in soft focus",
  "organized home-based wholesale soap studio with stacked curing trays",
];

const PALETTES = [
  "warm parchment cream, sage green clay, natural pine wood, brushed stainless steel",
  "oatmeal beige, terracotta kaolin clay, matte black hardware, unbleached kraft",
  "ivory shea butter, charcoal swirl, walnut wood, soft eucalyptus green",
  "golden honey amber, raw linen, anodized aluminum, pale olive green",
  "clean alabaster white, muted lavender clay, warm birch plywood, copper accent",
  "natural cedarwood brown, cream tallow soap, cool slate gray, soft moss green",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n");
}

function loadPlan() {
  const lines = fs.readFileSync(SEO_PLAN_PATH, "utf8").split("\n").filter(Boolean);
  return lines.map((l) => JSON.parse(l));
}

function pickUniqueCombo(item, usedList) {
  const usedSignatures = new Set(usedList.map((u) => u.signature));
  for (let offset = 0; offset < 128; offset++) {
    const idx = item.id + offset;
    const camera = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
    const lighting = LIGHTINGS[(idx + 2) % LIGHTINGS.length];
    const setting = SETTINGS[(idx + 3) % SETTINGS.length];
    const palette = PALETTES[(idx + 5) % PALETTES.length];
    const signature = `${camera}|${lighting}|${setting}|${palette}`;
    if (!usedSignatures.has(signature)) {
      return { camera, lighting, setting, palette, signature };
    }
  }
  const idx = item.id;
  return {
    camera: CAMERA_ANGLES[idx % CAMERA_ANGLES.length],
    lighting: LIGHTINGS[(idx + 1) % LIGHTINGS.length],
    setting: SETTINGS[(idx + 2) % SETTINGS.length],
    palette: PALETTES[(idx + 4) % PALETTES.length],
    signature: `unique-${item.id}-${Date.now()}`,
  };
}

async function compressUnder100KB(buffer, outPath) {
  let width = 960;
  let quality = 76;

  for (let attempt = 0; attempt < 10; attempt++) {
    const out = await sharp(buffer)
      .resize({ width, height: Math.round((width * 9) / 16), fit: "cover", withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toBuffer();

    if (out.length < MAX_BYTES) {
      fs.writeFileSync(outPath, out);
      return out.length;
    }

    if (quality > 44) {
      quality -= 8;
    } else {
      width = Math.max(640, Math.round(width * 0.85));
      quality = Math.max(36, quality - 4);
    }
  }

  const finalBuf = await sharp(buffer)
    .resize({ width: 640, height: 360, fit: "cover", withoutEnlargement: true })
    .webp({ quality: 35, effort: 6 })
    .toBuffer();
  fs.writeFileSync(outPath, finalBuf);
  return finalBuf.length;
}

export async function generateImageForItem(item, { force = false } = {}) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`BLOCKED: Refusing image generation for non-transactional item: ${item?.slug}`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (!force && fs.existsSync(outPath) && fs.statSync(outPath).size < MAX_BYTES && fs.statSync(outPath).size > 2000) {
    return { slug: item.slug, skipped: true, bytes: fs.statSync(outPath).size };
  }

  const used = loadUsedPrompts();
  const combo = pickUniqueCombo(item, used);
  const subject = item.uniqueVisualBrief || item.amazonProductFocus || item.title;
  const prompt = `${subject}, photographed in a ${combo.setting}, ${combo.camera}, ${combo.lighting}, color palette of ${combo.palette}`;

  let resJson = null;
  let lastErr = null;

  for (let retry = 0; retry < 3; retry++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-sbb-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt,
          size: "landscape",
        }),
      });
      resJson = await res.json();
      if (res.ok && resJson?.ok && resJson?.b64_json) {
        break;
      }
      lastErr = new Error(resJson?.error || `HTTP ${res.status}`);
    } catch (err) {
      lastErr = err;
    }
    await new Promise((r) => setTimeout(r, 1500 * (retry + 1)));
  }

  if (!resJson?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuffer = Buffer.from(resJson.b64_json, "base64");
  const finalBytes = await compressUnder100KB(rawBuffer, outPath);

  if (finalBytes >= MAX_BYTES) {
    throw new Error(`Image for ${item.slug} exceeded 100 KB (${finalBytes} bytes)`);
  }

  const latestUsed = loadUsedPrompts().filter((u) => u.slug !== item.slug);
  latestUsed.push({
    slug: item.slug,
    subject,
    setting: combo.setting,
    camera: combo.camera,
    lighting: combo.lighting,
    palette: combo.palette,
    signature: combo.signature,
    bytes: finalBytes,
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(latestUsed);

  return { slug: item.slug, skipped: false, bytes: finalBytes };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const slugIdx = args.indexOf("--slug");
  const force = args.includes("--force");

  if (slugIdx !== -1 && args[slugIdx + 1]) {
    const slug = args[slugIdx + 1];
    const plan = loadPlan();
    const item = plan.find((x) => x.slug === slug);
    if (!item) {
      console.error(`Slug not found in seo-plan.json: ${slug}`);
      process.exit(1);
    }
    const r = await generateImageForItem(item, { force });
    console.log(JSON.stringify(r));
  }
}
