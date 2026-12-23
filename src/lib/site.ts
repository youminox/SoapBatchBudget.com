export const SITE_NAME = "SoapBatchBudget";
export const SITE_DOMAIN = "SoapBatchBudget.com";
export const SITE_URL = "https://soapbatchbudget.com";
export const SITE_TAGLINE = "Soap Batch Cost Calculator, Wholesale Pricing & Gear Guides";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";

export const LEGAL_OWNER = {
  name: "CARLOS EDEN LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "soap-molds",
    name: "Soap Molds & Batch Sizing",
    shortName: "Soap Molds",
    description:
      "Silicone loaf molds, wooden slab molds, tall-and-skinny molds, mold volume math, yield conversions, and liner amortization.",
    transactionalTarget: 13,
    informationalTarget: 190,
  },
  {
    id: "soap-cutters",
    name: "Soap Cutters, Planers & Trim Recovery",
    shortName: "Soap Cutters",
    description:
      "Multi-bar wire soap cutters, single-wire slicers, bevelers, slab splitters, end-cut loss math, and cutting labor efficiency.",
    transactionalTarget: 12,
    informationalTarget: 175,
  },
  {
    id: "scales-and-mixing-gear",
    name: "Precision Scales, Lye & Mixing Gear",
    shortName: "Scales & Mixing",
    description:
      "0.01g fragrance scales, 30 lb stainless batch scales, immersion stick blenders, IR thermometers, curing racks, and dehumidifiers.",
    transactionalTarget: 13,
    informationalTarget: 180,
  },
  {
    id: "packaging-and-labels",
    name: "Soap Packaging, Labels & Shipping",
    shortName: "Packaging & Labels",
    description:
      "Kraft window soap boxes, odor-permeable shrink bands, glassine bags, thermal cigar-band printers, and wholesale master cartons.",
    transactionalTarget: 12,
    informationalTarget: 195,
  },
  {
    id: "ingredient-costing",
    name: "Base Oils, Butters & Additive Costing",
    shortName: "Ingredient Costing",
    description:
      "Landed per-ounce cost math for olive, coconut, shea, cocoa butter, castor, tallow, lye purity, clays, goat milk, and botanicals.",
    transactionalTarget: 0,
    informationalTarget: 200,
  },
  {
    id: "fragrance-and-scent-budget",
    name: "Fragrance & Essential Oil Economics",
    shortName: "Fragrance Budget",
    description:
      "IFRA Category 9 usage limits, 3%–6% scent load cost per bar, essential oil blend economics, clay anchors, and R&D sample overhead.",
    transactionalTarget: 0,
    informationalTarget: 185,
  },
  {
    id: "overhead-and-batch-accounting",
    name: "Overhead, Labor & Curing Loss Math",
    shortName: "Batch Overhead",
    description:
      "Distributing studio rent, cosmetic product liability insurance, utilities, dishwashing minutes, curing shrinkage, and DOS spoilage.",
    transactionalTarget: 0,
    informationalTarget: 190,
  },
  {
    id: "retail-and-wholesale-pricing",
    name: "Retail, Wholesale & Channel Pricing",
    shortName: "Retail & Wholesale",
    description:
      "Stress-testing 2x wholesale and 4x retail formulas, Faire & consignment splits, craft fair booth break-even, and Etsy/Shopify fees.",
    transactionalTarget: 0,
    informationalTarget: 185,
  },
];

export const CLUSTER_MAP: Record<string, ClusterDef> = Object.fromEntries(
  CLUSTERS.map((c) => [c.id, c])
);
