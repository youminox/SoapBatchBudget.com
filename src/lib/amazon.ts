export const AMAZON_TAG_US = "soapbatchbudget-20";
export const AMAZON_TAG_ES = "soapbatchbudget-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonProductRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  features: string[];
  categoryType:
    | "mold"
    | "cutter"
    | "scale"
    | "mixing"
    | "packaging"
    | "labels"
    | "curing";
  queryUS: string;
  queryES: string;
  ctaLabel: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store support:
 * - USA & Americas / Global (US): amazon.com with tag=soapbatchbudget-20
 * - Spain & Europe (ES): amazon.es with tag=soapbatchbudget-21
 */
export function buildAmazonUrl(
  product: AmazonProductRecommendation,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    const q = encodeURIComponent(product.queryES);
    return `https://www.amazon.es/s?k=${q}&tag=${AMAZON_TAG_ES}`;
  }
  const q = encodeURIComponent(product.queryUS);
  return `https://www.amazon.com/s?k=${q}&tag=${AMAZON_TAG_US}`;
}

export function buildAmazonSearchUrl(
  queryUS: string,
  queryES: string,
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    return `https://www.amazon.es/s?k=${encodeURIComponent(queryES)}&tag=${AMAZON_TAG_ES}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") return "US";
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const CATALOG: Record<string, AmazonProductRecommendation> = {
  SILICONE_LOAF_42OZ: {
    id: "silicone-loaf-42oz",
    badge: "Best Standard Batch Mold",
    title: "42 oz Silicone Soap Loaf Mold with Solid Wood Support Box",
    subtitle: "Prevents silicone side-bowing on 10-bar cold-process batches while unmolding cleanly without freezer paper.",
    features: [
      "Produces 10 consistent 4.5 oz bars per batch (1-inch cut)",
      "Thick food-grade silicone liner resists lye and 446°F gel-phase heat",
      "Rigid pine support frame eliminates warped edges and trim waste",
    ],
    categoryType: "mold",
    queryUS: "42 oz silicone soap loaf mold wooden box",
    queryES: "molde silicona jabon caja madera 1200ml",
    ctaLabel: "Check 42 oz Loaf Molds on Amazon",
  },
  WOODEN_SLAB_5LB: {
    id: "wooden-slab-5lb",
    badge: "Wholesale Production Mold",
    title: "5 lb Commercial Wooden Soap Slab Mold with Reusable Silicone Liner",
    subtitle: "Scales output to 18–24 uniform bars per pour to cut direct labor minutes per sellable bar in half.",
    features: [
      "Holds 5 lbs of oils plus water/lye for wholesale production runs",
      "Removable silicone liner saves $0.45+ per batch in parchment waste",
      "Flat top surface ideal for textured botanicals and swirl dividers",
    ],
    categoryType: "mold",
    queryUS: "5 lb wooden soap slab mold silicone liner",
    queryES: "molde madera jabon grande silicona profesional",
    ctaLabel: "View 5 lb Slab Molds on Amazon",
  },
  MULTI_WIRE_CUTTER: {
    id: "multi-wire-cutter",
    badge: "Top Labor-Saving Cutter",
    title: "Multi-Bar Stainless Steel Wire Soap Loaf Cutter (1-Inch Spacing)",
    subtitle: "Slices an entire 10-to-12-bar cold-process loaf in one smooth 5-second pass with zero bar-weight drift.",
    features: [
      "Tensioned stainless steel guitar wires deliver clean, drag-free faces",
      "Locks every bar to exact 1.0\" thickness for consistent net weight",
      "Saves 10–15 minutes of hand-slicing and beveling per loaf",
    ],
    categoryType: "cutter",
    queryUS: "multi bar wire soap loaf cutter stainless steel",
    queryES: "cortador jabon multihilo acero inoxidable",
    ctaLabel: "Compare Multi-Wire Cutters on Amazon",
  },
  SINGLE_WIRE_BEVELER: {
    id: "single-wire-beveler",
    badge: "Precision Cut & Finish",
    title: "Adjustable Single-Wire Soap Cutter & Acrylic Soap Beveler Planer",
    subtitle: "Dial in custom bar widths (0.75\" to 1.5\") for sample sizes, guest bars, or chunky 5.5 oz retail bars.",
    features: [
      "Built-in engraved ruler guide prevents uneven end-cut waste",
      "Paired acrylic planer shaves soda ash and cleans all 4 bar edges",
      "Easy-swap wire tensioners handle firm salt and tallow bars",
    ],
    categoryType: "cutter",
    queryUS: "adjustable wire soap cutter with acrylic beveler planer",
    queryES: "cortador jabon ajustable alambre biselador",
    ctaLabel: "See Wire Cutters & Planers on Amazon",
  },
  PRECISION_SCALE_001G: {
    id: "precision-scale-001g",
    badge: "Essential Fragrance & Lye Scale",
    title: "0.01g Precision Digital Scale (500g–1000g) for Fragrance & Essential Oils",
    subtitle: "Eliminates costly 0.2 oz over-pouring on $4/oz essential oils and keeps IFRA scent loads exact.",
    features: [
      "0.01g readability with stainless steel weighing platform",
      "Instant tare and g/oz/ozt unit switching for small test batches",
      "Pays for itself in 6–8 batches by stopping essential oil drift",
    ],
    categoryType: "scale",
    queryUS: "0.01g precision digital scale stainless steel soap making",
    queryES: "bascula precision 0.01g acero inoxidable aceites esenciales",
    ctaLabel: "Shop 0.01g Fragrance Scales on Amazon",
  },
  BATCH_SCALE_30LB: {
    id: "batch-scale-30lb",
    badge: "Heavy-Duty Batch Scale",
    title: "30 lb Waterproof Stainless Steel Digital Batch Scale (1g / 0.1 oz)",
    subtitle: "Weighs heavy stainless soap pots, 7 lb oil jugs, and full master-batched lye pitchers without overload errors.",
    features: [
      "30 lb (15 kg) capacity in 1g increments with pull-out LCD display",
      "Water-resistant sealed keypad resists caustic lye splashes",
      "AC adapter + battery dual power prevents mid-pour auto-shutoff",
    ],
    categoryType: "scale",
    queryUS: "30 lb digital kitchen scale 1g stainless steel soap making",
    queryES: "bascula digital 15kg 1g acero inoxidable cocina profesional",
    ctaLabel: "Check 30 lb Batch Scales on Amazon",
  },
  IMMERSION_BLENDER: {
    id: "immersion-blender",
    badge: "Cold Process Workhorse",
    title: "Stainless Steel Immersion Stick Blender for Cold Process Soap",
    subtitle: "Reaches smooth emulsion and light trace quickly without whipping air bubbles into your soap batter.",
    features: [
      "Detachable 304 stainless steel bell withstands high-pH lye batter",
      "Dual-speed pulse control prevents false trace and seized batches",
      "Dedicated studio unit keeps fragrance oils separate from kitchen food",
    ],
    categoryType: "mixing",
    queryUS: "stainless steel immersion stick blender soap making",
    queryES: "batidora mano acero inoxidable jabon artesanal",
    ctaLabel: "Browse Soap Stick Blenders on Amazon",
  },
  CURING_RACK_DEHUMIDIFIER: {
    id: "curing-rack-dehumidifier",
    badge: "Curing Room Protection",
    title: "Stackable Coated Soap Curing Racks & Compact Curing Room Dehumidifier",
    subtitle: "Maximizes 360-degree airflow across 100+ bars while preventing glycerin dew and DOS humidity spoilage.",
    features: [
      "Coated steel/plastic mesh avoids aluminum reaction with raw soap",
      "Keeps curing room under 50% RH for faster, harder retail bars",
      "Compact vertical footprint saves paid studio square footage",
    ],
    categoryType: "curing",
    queryUS: "stackable soap curing drying rack non aluminum",
    queryES: "estanteria secado curado jabon artesanal",
    ctaLabel: "View Soap Curing Racks on Amazon",
  },
  KRAFT_WINDOW_BOXES: {
    id: "kraft-window-boxes",
    badge: "Best Retail & Wholesale Box",
    title: "Recyclable Kraft Soap Boxes with Open Scent Window (50–100 Pack)",
    subtitle: "Lets craft-fair and boutique shoppers smell each bar while protecting corners during wholesale shipping.",
    features: [
      "Fits standard 3.5\" × 2.5\" × 1.25\" cured cold-process bars",
      "Bulk 100-packs bring box cost down to $0.19–$0.26 per bar",
      "Flat-packed ship-ready tuck flaps cut folding labor to 8 seconds",
    ],
    categoryType: "packaging",
    queryUS: "kraft soap boxes with window bulk 100 pack",
    queryES: "cajas papel kraft jabon ventana 100 unidades",
    ctaLabel: "Compare Kraft Soap Boxes on Amazon",
  },
  SHRINK_BANDS_HEAT_GUN: {
    id: "shrink-bands-heat-gun",
    badge: "Low-Cost Moisture Barrier",
    title: "Biodegradable Polyolefin Soap Shrink Bands & Dual-Temp Heat Gun",
    subtitle: "Delivers a tight, tamper-evident wrap for under $0.05 per bar while letting fragrance breathe through.",
    features: [
      "Odor-permeable polyolefin film prevents trapped moisture sweat",
      "Low-cost alternative to $0.35 tuck boxes for high-volume fairs",
      "Dual-speed craft heat gun seals 60 bars in under 15 minutes",
    ],
    categoryType: "packaging",
    queryUS: "soap shrink wrap bags polyolefin heat gun kit",
    queryES: "bolsas termorretractiles jabon pistola calor",
    ctaLabel: "Check Shrink Wrap Kits on Amazon",
  },
  THERMAL_LABEL_PRINTER: {
    id: "thermal-label-printer",
    badge: "Zero-Ink Label Savings",
    title: "Direct Thermal Label Printer & Waterproof Matte BOPP Soap Labels",
    subtitle: "Prints crisp INCI ingredient lists, batch lot codes, and net-weight labels with zero ink cartridge costs.",
    features: [
      "Cuts per-bar label cost from $0.28 inkjet to ~$0.03–$0.06 thermal",
      "Oil-resistant matte BOPP labels resist essential oil smudging",
      "Prints 4×6 wholesale shipping labels and 2×3 cigar-band stickers",
    ],
    categoryType: "labels",
    queryUS: "thermal label printer waterproof soap labels roll",
    queryES: "impresora termica etiquetas impermeables jabon",
    ctaLabel: "Shop Thermal Soap Label Printers on Amazon",
  },
};

export function getAmazonProductsForCluster(
  cluster: string,
  amazonProductFocus?: string
): {
  heading: string;
  items: AmazonProductRecommendation[];
  customSearchQueryUS: string;
  customSearchQueryES: string;
} {
  const focus = (amazonProductFocus || "").trim();
  const byCluster: Record<string, AmazonProductRecommendation[]> = {
    "soap-molds": [CATALOG.SILICONE_LOAF_42OZ, CATALOG.WOODEN_SLAB_5LB, CATALOG.MULTI_WIRE_CUTTER],
    "soap-cutters": [CATALOG.MULTI_WIRE_CUTTER, CATALOG.SINGLE_WIRE_BEVELER, CATALOG.SILICONE_LOAF_42OZ],
    "scales-and-mixing-gear": [CATALOG.PRECISION_SCALE_001G, CATALOG.BATCH_SCALE_30LB, CATALOG.IMMERSION_BLENDER],
    "packaging-and-labels": [CATALOG.KRAFT_WINDOW_BOXES, CATALOG.THERMAL_LABEL_PRINTER, CATALOG.SHRINK_BANDS_HEAT_GUN],
    "ingredient-costing": [CATALOG.BATCH_SCALE_30LB, CATALOG.IMMERSION_BLENDER, CATALOG.SILICONE_LOAF_42OZ],
    "fragrance-and-scent-budget": [CATALOG.PRECISION_SCALE_001G, CATALOG.SHRINK_BANDS_HEAT_GUN, CATALOG.CURING_RACK_DEHUMIDIFIER],
    "overhead-and-batch-accounting": [CATALOG.CURING_RACK_DEHUMIDIFIER, CATALOG.WOODEN_SLAB_5LB, CATALOG.MULTI_WIRE_CUTTER],
    "retail-and-wholesale-pricing": [CATALOG.KRAFT_WINDOW_BOXES, CATALOG.THERMAL_LABEL_PRINTER, CATALOG.WOODEN_SLAB_5LB],
  };

  return {
    heading: focus
      ? `Recommended Soapmaking Gear for ${focus}`
      : "Recommended Soapmaking Production & Packaging Gear",
    items: byCluster[cluster] || [CATALOG.BATCH_SCALE_30LB, CATALOG.SILICONE_LOAF_42OZ, CATALOG.KRAFT_WINDOW_BOXES],
    customSearchQueryUS: focus ? `${focus} soap making` : "cold process soap making supplies",
    customSearchQueryES: focus ? `${focus} hacer jabon artesanal` : "utensilios hacer jabon artesanal",
  };
}
