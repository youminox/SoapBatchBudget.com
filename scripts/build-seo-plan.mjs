#!/usr/bin/env node
/**
 * Generates data/seo-plan.json (1 compact JSON object per line) for SoapBatchBudget.com:
 * - EXACTLY 50 transactional articles (soap-molds: 13, soap-cutters: 12, scales-and-mixing-gear: 13, packaging-and-labels: 12)
 * - EXACTLY 1,500 informational articles across all 8 silos (0 images, >= 850 words)
 * - 0% keyword cannibalization, evergreen slugs (no years), 0 orphan pages
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "data");
fs.mkdirSync(DATA_DIR, { recursive: true });

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-{2,}/g, "-");
}

function fitLength(str, min, max, fallbackSuffix = "") {
  let s = str.trim().replace(/\s+/g, " ");
  if (s.length > max) {
    s = s.slice(0, max - 1).replace(/\s+\S*$/, "").replace(/[,:;—–-]+$/, "");
  }
  if (s.length < min && fallbackSuffix) {
    const candidate = `${s}${fallbackSuffix}`;
    s = candidate.length <= max ? candidate : candidate.slice(0, max).replace(/\s+\S*$/, "");
  }
  return s;
}

const TRANSACTIONAL_SPECS = [
  // 1. soap-molds (13)
  ["soap-molds", "best-42-oz-silicone-soap-loaf-molds", "best 42 oz silicone soap loaf molds", "Best 42 oz Silicone Soap Loaf Molds for 10-Bar Batches", "Compare rigid-frame 42 oz silicone loaf molds that prevent side bowing, reduce trim waste, and speed up unmolding on 10-bar batches.", "42 oz silicone soap loaf mold with wood box", "A freshly unmolded artisan cold-process soap loaf beside a thick silicone liner and solid pine wooden box on a clean studio workbench"],
  ["soap-molds", "best-5-lb-tall-skinny-soap-molds", "best 5 lb tall and skinny soap molds", "Best 5 lb Tall and Skinny Soap Molds for Swirl Bars", "Hands-on review of 5 lb tall-and-skinny silicone and wooden soap molds built for crisp vertical layers and 18-bar production yields.", "5 lb tall and skinny soap mold", "Tall slender marbled cold-process soap loaf standing beside a narrow wooden tall-and-skinny mold with silicone liner"],
  ["soap-molds", "best-10-lb-wooden-soap-slab-molds", "best 10 lb wooden soap slab molds", "Best 10 lb Wooden Soap Slab Molds for Wholesale Runs", "Evaluate commercial 10 lb wooden slab molds with reusable liners that produce 36 uniform wholesale bars per pour.", "10 lb wooden soap slab mold with liner", "Large flat wooden slab soap mold filled with textured botanical cold-process soap topped with dried calendula petals"],
  ["soap-molds", "best-6-cavity-silicone-soap-molds", "best 6 cavity silicone soap molds", "Best 6-Cavity Silicone Soap Molds for Zero Trim Loss", "Compare heavy-wall 6-cavity rectangular silicone molds for melt-and-pour and test batches with zero end-cut waste.", "6 cavity rectangular silicone soap mold", "Six uniform ivory handmade oat soap bars unmolding cleanly from a sturdy 6-cavity rectangular silicone tray"],
  ["soap-molds", "best-round-cylinder-soap-molds", "best round cylinder soap molds", "Best Round Cylinder Soap Molds for Shave & Facial Bars", "Review vertical silicone and PVC cylinder soap molds engineered for circular 3.5 oz facial and shaving soap pucks.", "round cylinder silicone soap mold", "Circular botanical clay soap pucks arranged neatly next to a vertical split-seam silicone cylinder soap mold"],
  ["soap-molds", "best-acrylic-soap-slab-molds", "best acrylic soap slab molds", "Best Acrylic Soap Slab Molds for Commercial Studios", "Compare thick cast-acrylic soap slab molds with bolted sides for razor-sharp edges and 200+ batch studio lifespans.", "acrylic soap slab mold commercial", "Clear thick cast-acrylic soap loaf mold with stainless wingnuts beside smooth glossy cold-process soap bars"],
  ["soap-molds", "best-honeycomb-silicone-soap-molds", "best honeycomb silicone soap molds", "Best Honeycomb Silicone Soap Molds for Honey Bars", "Find deep-relief honeycomb cavity and loaf-topper silicone molds that release clean hexagonal detail without tearing.", "honeycomb silicone soap mold beeswax", "Golden raw honey and oat handmade soap bars displaying crisp honeycomb embossed tops beside a silicone impression mat"],
  ["soap-molds", "best-custom-acrylic-soap-stamps", "best custom acrylic soap stamps", "Best Custom Acrylic Soap Stamps for Branded Bars", "Compare CNC-engraved acrylic and brass soap stamps that press crisp logos into cured bars without sticking or cracking.", "custom acrylic soap stamp with handle", "Artisan soapmaker pressing a clear acrylic botanical emblem stamp into a smooth olive-green cold-process soap bar"],
  ["soap-molds", "best-guest-size-mini-soap-molds", "best guest size mini soap molds", "Best Guest-Size Mini Soap Molds for Hotel & Sample Bars", "Review 1 oz and 1.5 oz multi-cavity mini bar molds designed for boutique hotel amenities, sampler flights, and gift sets.", "guest size mini rectangular soap mold", "Grid of tidy 1 oz miniature handmade lavender and charcoal guest soap bars arranged beside a 20-cavity silicone tray"],
  ["soap-molds", "best-swirl-divider-soap-slab-molds", "best swirl divider soap slab molds", "Best Swirl Divider Soap Slab Molds for Multi-Color Bars", "Compare removable grid-divider slab molds for Taiwan swirls, color-block pours, and consistent 18-to-24-bar wholesale slabs.", "soap slab mold with swirl dividers", "Wooden soap slab mold fitted with removable vertical acrylic dividers showing distinct clay-tinted soap pours"],
  ["soap-molds", "best-hdpe-commercial-soap-loaf-molds", "best hdpe commercial soap loaf molds", "Best HDPE Commercial Soap Loaf Molds for High Volume", "Review rigid non-stick HDPE production loaf molds that eliminate silicone replacement costs across hundreds of cold-process pours.", "hdpe commercial soap loaf mold", "Heavy white high-density polyethylene commercial soap loaf mold with interlocking bolted end-plates on a stainless bench"],
  ["soap-molds", "best-oval-apothecary-soap-molds", "best oval apothecary soap molds", "Best Oval Apothecary Soap Molds for Luxury Spa Bars", "Compare ergonomic oval cavity silicone molds that deliver palm-friendly curved luxury bars with zero beveling labor.", "oval silicone soap mold spa bars", "Smooth curved oval chamomile and French green clay soap bars arranged on linen beside an oval cavity silicone mold"],
  ["soap-molds", "best-budget-soap-loaf-molds-under-35", "best budget soap loaf molds under 35", "Best Budget Soap Loaf Molds Under $35 for Starters", "Test affordable under-$35 wood-framed silicone loaf molds that hold straight walls and protect starter batch margins.", "silicone soap loaf mold kit under 35", "Two compact 42 oz pine-framed purple silicone soap loaf molds lined up on a starter soapmaking worktable"],

  // 2. soap-cutters (12)
  ["soap-cutters", "best-multi-bar-wire-soap-loaf-cutters", "best multi bar wire soap loaf cutters", "Best Multi-Bar Wire Soap Loaf Cutters for Fast Runs", "Compare 10-bar and 12-bar stainless wire loaf cutters that slice an entire batch in five seconds with uniform net weight.", "multi bar wire soap loaf cutter", "Hardwood multi-bar stainless wire soap loaf cutter slicing a full cold-process soap loaf into twelve even bars in one motion"],
  ["soap-cutters", "best-single-wire-soap-cutters", "best single wire soap cutters", "Best Single-Wire Soap Cutters for Adjustable Bar Widths", "Review adjustable single-wire cheese-style soap slicers with built-in measuring decks for custom 0.75-inch to 1.5-inch bars.", "single wire adjustable soap cutter", "Bamboo and stainless single-wire soap cutter slicing a thick botanical swirl bar against an integrated thickness stop"],
  ["soap-cutters", "wavy-vs-straight-stainless-soap-cutter-blades", "wavy vs straight stainless soap cutter blades", "Wavy vs Straight Stainless Soap Cutter Blades Compared", "Compare crinkle wavy blades and straight stainless dough-style cutters on drag marks, cure airflow, and trim weight loss.", "wavy and straight stainless soap cutter blades", "Pair of stainless steel wavy crinkle and straight wooden-handle soap cutters resting beside freshly cut textured soap bars"],
  ["soap-cutters", "best-wooden-miter-soap-cutting-boxes", "best wooden miter soap cutting boxes", "Best Wooden Miter Soap Cutting Boxes for Small Batches", "Evaluate budget-friendly slotted wooden soap miter boxes paired with straight and wavy blades for 10-bar starter studios.", "wooden miter soap cutting box with blade", "Slotted pine wooden soap cutting miter box holding a cold-process loaf with a stainless blade poised in the 1-inch slot"],
  ["soap-cutters", "best-acrylic-soap-bevelers-and-planers", "best acrylic soap bevelers and planers", "Best Acrylic Soap Bevelers & Planers for Crisp Edges", "Compare stainless-blade acrylic soap planers and edge bevelers that strip soda ash and turn rough edges into retail bars.", "acrylic soap beveler planer tool", "Clear acrylic soap planer shaving thin translucent curls off the top of a cured sage clay soap bar on a clean mat"],
  ["soap-cutters", "best-commercial-soap-slab-log-splitters", "best commercial soap slab log splitters", "Best Commercial Soap Slab Log Splitters for 10 lb Slabs", "Review heavy-duty wire slab splitters that divide wide 36-bar soap slabs into clean loaf logs before final bar slicing.", "soap slab log splitter wire cutter", "Wide hardwood wire soap log splitter dividing a 10 lb cold-process soap slab into three even loaves on a studio table"],
  ["soap-cutters", "best-adjustable-thickness-wire-soap-slicers", "best adjustable thickness wire soap slicers", "Best Adjustable-Thickness Wire Soap Slicers Reviewed", "Compare precision sliding-fence wire soap slicers that switch cleanly between 3 oz hotel bars, 4.5 oz retail, and 6 oz loaves.", "adjustable thickness wire soap slicer", "Precision stainless wire soap slicer with sliding fence rail cutting uniform 1.25-inch bars from a white shea butter loaf"],
  ["soap-cutters", "best-replacement-music-wire-for-soap-cutters", "best replacement music wire for soap cutters", "Best Replacement Stainless Wire for Soap Loaf Cutters", "Find high-tensile 0.020-inch to 0.029-inch stainless guitar and music wire spools that resist snapping in firm salt and tallow loaves.", "stainless steel replacement wire for soap cutter", "Coiled spool of fine stainless steel music wire alongside guitar-style tuning pegs on a multi-bar soap cutter frame"],
  ["soap-cutters", "best-hot-process-guillotine-soap-cutters", "best hot process guillotine soap cutters", "Best Heavy-Duty Guillotine Cutters for Hot Process Soap", "Compare rigid vertical-blade guillotine soap cutters built to slice dense rustic hot-process and salt-bar loaves cleanly.", "heavy duty guillotine soap cutter", "Sturdy hinged stainless blade guillotine soap cutter slicing a rustic textured oatmeal hot-process soap loaf"],
  ["soap-cutters", "best-soap-cutter-and-beveler-combo-kits", "best soap cutter and beveler combo kits", "Best Soap Cutter and Beveler Combo Kits for Makers", "Review bundled loaf cutter, planer, and beveler studio sets that lower upfront tool spending for growing soap brands.", "soap cutter and beveler combo kit", "Coordinated studio set of a wire soap cutter, wooden beveling planer, and stainless wave blade arranged with cut soap bars"],
  ["soap-cutters", "best-countertop-wire-soap-cutters-under-60", "best countertop wire soap cutters under 60", "Best Countertop Wire Soap Cutters Under $60 Tested", "Compare compact under-$60 wire soap slicers that deliver straight 1-inch cuts without taking over small home studio benches.", "compact wire soap cutter under 60", "Compact countertop bamboo single-wire soap cutter positioned next to a stack of ten evenly sliced handmade bars"],
  ["soap-cutters", "best-18-bar-production-wire-soap-cutters", "best 18 bar production wire soap cutters", "Best 18-Bar Production Wire Soap Cutters for Wholesale", "Evaluate wide-deck 18-bar multi-wire cutters engineered for wholesale studios slicing 100+ bars per afternoon.", "18 bar multi wire production soap cutter", "Extra-wide commercial multi-wire soap cutter with eighteen tensioned wires slicing a long 5 lb wholesale soap loaf"],

  // 3. scales-and-mixing-gear (13)
  ["scales-and-mixing-gear", "best-001g-digital-scales-for-fragrance-oils", "best 0.01g digital scales for fragrance oils", "Best 0.01g Digital Scales for Soap Fragrance & Lye", "Compare 0.01g precision gram scales that stop costly essential oil over-pouring and keep IFRA scent loads exact.", "0.01g precision digital scale for fragrance oils", "Stainless steel 0.01g precision digital gram scale weighing an amber glass beaker of lavender essential oil on a soap bench"],
  ["scales-and-mixing-gear", "best-30-lb-stainless-soap-batch-scales", "best 30 lb stainless soap batch scales", "Best 30 lb Stainless Digital Scales for Soap Batches", "Review 1g-resolution 30 lb waterproof batch scales that handle heavy stainless soap pots and bulk oil jugs without overload.", "30 lb waterproof stainless steel digital soap scale", "Heavy-duty brushed stainless digital platform scale holding a large stainless soap mixing pot on a studio counter"],
  ["scales-and-mixing-gear", "best-immersion-stick-blenders-for-cold-process-soap", "best immersion stick blenders for cold process soap", "Best Immersion Stick Blenders for Cold Process Soap", "Compare stainless-bell stick blenders that reach emulsion fast without whipping air bubbles or burning out on thick trace.", "stainless immersion stick blender for soap making", "Stainless steel immersion stick blender resting beside a tall polypropylene pitcher filled with creamy soap batter"],
  ["scales-and-mixing-gear", "best-infrared-thermometers-for-soap-making", "best infrared thermometers for soap making", "Best Infrared Thermometers for Lye & Oil Temperatures", "Compare dual-laser non-contact IR thermometers that check lye water and melted butter temperatures in one second.", "infrared thermometer gun for soap making", "Handheld digital infrared thermometer aimed at a clear pitcher of cooling lye solution and melted shea butter pot"],
  ["scales-and-mixing-gear", "best-polypropylene-lye-mixing-pitchers", "best polypropylene lye mixing pitchers", "Best Polypropylene #5 Lye Mixing Pitchers With Lids", "Review heavy-duty HDPE and PP #5 heat-resistant lye pitchers built for safe master-batching and drip-free pouring.", "polypropylene number 5 lye mixing pitcher", "Thick translucent polypropylene pouring pitcher with sturdy handle and lid beside stainless mixing spoons"],
  ["scales-and-mixing-gear", "best-stainless-steel-soap-pouring-pots", "best stainless steel soap pouring pots", "Best 304 Stainless Steel Soap Mixing & Pouring Pots", "Compare heavy-gauge 304 stainless steel stockpots and spouted pitchers that resist caustic NaOH corrosion across years.", "304 stainless steel soap mixing pot", "Polished 304 stainless steel soapmaking stockpot and two spouted pouring pitchers lined up on a clean studio counter"],
  ["scales-and-mixing-gear", "best-stackable-soap-curing-racks", "best stackable soap curing racks", "Best Stackable Non-Aluminum Soap Curing Racks", "Compare coated steel, pine, and perforated plastic curing racks that maximize 360-degree airflow for 100+ bars.", "stackable non aluminum soap curing rack", "Multi-tier wooden and coated-mesh soap curing rack neatly holding rows of colorful cold-process soap bars"],
  ["scales-and-mixing-gear", "best-dehumidifiers-for-soap-curing-rooms", "best dehumidifiers for soap curing rooms", "Best Dehumidifiers for Soap Curing Rooms & Studios", "Compare energy-efficient 30-to-50 pint dehumidifiers that prevent glycerin dew and DOS while keeping kWh cost low.", "compact dehumidifier for soap curing room", "Quiet white compact dehumidifier operating next to tall wooden soap curing shelves in a tidy bright workshop"],
  ["scales-and-mixing-gear", "best-lye-safety-goggles-and-nitrile-gloves", "best lye safety goggles and nitrile gloves", "Best Chemical-Splash Lye Safety Goggles & Gloves", "Review ANSI Z87.1 indirect-vent splash goggles and thick 8-mil nitrile gloves for safe daily cold-process soapmaking.", "chemical splash safety goggles and nitrile gloves", "Clear indirect-vent chemical splash goggles paired with thick black nitrile gloves on a stainless soapmaking prep table"],
  ["scales-and-mixing-gear", "best-50-lb-bulk-oil-platform-scales", "best 50 lb bulk oil platform scales", "Best 50 lb Platform Scales for Bulk Soap Oil Pails", "Compare remote-display 50 lb shipping and oil scales built to weigh 35 lb olive and coconut oil cubes accurately.", "50 lb stainless platform scale with remote display", "Low-profile stainless steel 50 lb platform scale with tethered display weighing a 5-gallon soapmaker oil pail"],
  ["scales-and-mixing-gear", "best-silicone-spatulas-for-soap-making", "best silicone spatulas for soap making", "Best One-Piece Silicone Spatulas for Soap Batter", "Compare rigid-core high-heat silicone spatulas that scrape every last gram of $0.50/oz batter out of mixing pots.", "one piece heat resistant silicone soap spatulas", "Set of seamless sage and charcoal silicone soapmaking spatulas arranged next to a clean stainless mixing bowl"],
  ["scales-and-mixing-gear", "best-mini-blenders-for-soap-mica-colorants", "best mini blenders for soap mica colorants", "Best Mini Mixers for Dispersing Soap Mica & Clays", "Review high-RPM handheld mini frothers and cordless mixers that eliminate dry titanium dioxide and clay speckles.", "mini handheld mixer for soap mica dispersion", "Stainless mini frother mixer blending dispersed rose kaolin clay and mica in small glass cups beside soap batter"],
  ["scales-and-mixing-gear", "best-ph-meters-and-strips-for-liquid-soap", "best ph meters and strips for liquid soap", "Best pH Meters & Test Strips for Liquid & Bar Soap", "Compare phenolphthalein drops, narrow-range pH strips, and calibrated digital pH meters for soap safety verification.", "digital ph meter and strips for soap testing", "Digital pH probe and color-calibrated test strips resting beside a beaker of diluted golden liquid castile soap"],

  // 4. packaging-and-labels (12)
  ["packaging-and-labels", "best-kraft-soap-boxes-with-cutout-window", "best kraft soap boxes with cutout window", "Best Kraft Soap Boxes With Cutout Window (Bulk Guide)", "Compare 50-pack and 100-pack recyclable kraft window soap boxes on board thickness, bar fit, and under-$0.25 unit cost.", "kraft soap boxes with window bulk", "Stack of natural brown recyclable kraft soap boxes with oval front scent cutouts showing artisanal clay soap bars inside"],
  ["packaging-and-labels", "best-heat-guns-for-soap-shrink-wrapping", "best heat guns for soap shrink wrapping", "Best Dual-Temp Heat Guns for Soap Shrink Wrapping", "Review controlled-airflow craft heat guns that tighten polyolefin shrink bands cleanly without melting botanical tops.", "dual temp heat gun for soap shrink wrap", "Compact matte-black craft heat gun shrinking a clear protective wrap smoothly around an artisanal lavender soap bar"],
  ["packaging-and-labels", "best-polyolefin-odor-permeable-soap-shrink-bands", "best polyolefin odor permeable soap shrink bands", "Best Polyolefin Odor-Permeable Soap Shrink Bands", "Compare 75-gauge biodegradable and odor-permeable shrink bands that keep bars fresh for under $0.05 per unit.", "polyolefin soap shrink wrap bands", "Row of neatly shrink-wrapped cold-process soap bars with crisp open-end scent vents arranged on a packing desk"],
  ["packaging-and-labels", "best-biodegradable-glassine-soap-bags", "best biodegradable glassine soap bags", "Best Biodegradable Glassine & Waxed Paper Soap Bags", "Evaluate grease-resistant translucent glassine soap pouches for plastic-free farmers markets and zero-waste boutiques.", "biodegradable glassine paper soap bags", "Translucent greaseproof glassine paper envelopes holding handmade botanical soap bars sealed with natural kraft stickers"],
  ["packaging-and-labels", "best-thermal-label-printers-for-soap-cigar-bands", "best thermal label printers for soap cigar bands", "Best Thermal Label Printers for Soap Cigar Bands", "Compare 300 DPI direct thermal printers that print crisp INCI ingredient lists and shipping labels with zero ink spend.", "direct thermal label printer for soap labels", "Compact desktop direct thermal label printer outputting crisp matte rectangular ingredient labels on a soap packing bench"],
  ["packaging-and-labels", "best-waterproof-bopp-roll-labels-for-soap", "best waterproof bopp roll labels for soap", "Best Waterproof Matte BOPP Labels for Handmade Soap", "Compare oil-resistant matte polypropylene roll labels that survive essential oil contact and humid bathroom shelves.", "waterproof matte bopp soap labels roll", "Rolls of smooth matte cream waterproof polypropylene soap labels beside freshly labeled handmade botanical bars"],
  ["packaging-and-labels", "best-kraft-cigar-band-soap-wraps", "best kraft cigar band soap wraps", "Best Pre-Cut Kraft Cigar Band Wraps for Soap Bars", "Review printable and textured cardstock cigar-band sleeves that cut per-bar packaging cost under $0.14.", "kraft paper cigar band wraps for soap bars", "Handmade cold-process soap bars wrapped cleanly in textured cream and kraft cardstock belly bands tied with twine"],
  ["packaging-and-labels", "best-crinkle-kraft-fill-for-wholesale-soap-boxes", "best crinkle kraft fill for wholesale soap boxes", "Best Crinkle Kraft Void Fill for Wholesale Soap Orders", "Compare bulk 10 lb and 20 lb recycled crinkle-cut kraft shred on cushioning efficiency and cost per wholesale case.", "crinkle cut kraft paper fill wholesale soap", "Open corrugated gift and wholesale shipping box cushioned with natural brown crinkle-cut kraft paper and boxed soaps"],
  ["packaging-and-labels", "best-corrugated-wholesale-soap-shipping-boxes", "best corrugated wholesale soap shipping boxes", "Best Corrugated Boxes for Shipping 24-Bar Soap Cases", "Compare 32-ECT corrugated shipping cartons sized specifically for 12-bar and 24-bar wholesale soap cases to cut dim weight.", "corrugated shipping boxes for wholesale soap", "Sturdy brown corrugated master shipping cartons neatly packed with twenty-four boxed artisan soap bars ready for dispatch"],
  ["packaging-and-labels", "best-muslin-cotton-soap-saver-pouches", "best muslin cotton soap saver pouches", "Best Muslin & Sisal Soap Saver Pouches for Gift Sets", "Compare bulk drawstring cotton muslin and sisal exfoliating soap bags that raise average order value at craft fairs.", "sisal and muslin cotton soap saver bags bulk", "Natural woven sisal and unbleached cotton drawstring soap saver pouches displayed beside rustic oat and honey bars"],
  ["packaging-and-labels", "best-biodegradable-cello-bags-for-melt-and-pour-soap", "best biodegradable cello bags for melt and pour soap", "Best Biodegradable Cello Bags for Melt-and-Pour Soap", "Compare compostable plant-cellulose gusseted bags that block humidity and prevent glycerin dew on melt-and-pour bars.", "biodegradable cellulose bags for soap bars", "Crystal-clear plant-based cellulose pouches holding colorful botanical melt-and-pour soap bars on a bright studio desk"],
  ["packaging-and-labels", "best-embossers-and-stampers-for-soap-boxes", "best embossers and stampers for soap boxes", "Best Hand Embossers & Ink Stampers for Kraft Soap Boxes", "Compare custom rubber box stampers and steel seal embossers that brand blank bulk kraft soap boxes for pennies.", "custom rubber stamp for kraft soap boxes", "Wooden-handle custom botanical ink stamp and black ink pad branding blank recyclable kraft soap boxes on a worktable"],
];

// Build 1,500 orthogonal, non-overlapping informational topics across all 8 silos
const INFO_BUILDERS = {
  "soap-molds": {
    target: 190,
    generate() {
      const molds = [
        ["42 oz silicone loaf mold", "42-oz-loaf"],
        ["5 lb wooden loaf mold", "5-lb-loaf"],
        ["10 lb wooden slab mold", "10-lb-slab"],
        ["tall and skinny loaf mold", "tall-skinny-mold"],
        ["6-cavity silicone mold", "6-cavity-mold"],
        ["12-cavity guest bar mold", "12-cavity-guest-mold"],
        ["3 inch cylinder tube mold", "3-inch-cylinder-mold"],
        ["18 bar acrylic slab mold", "18-bar-acrylic-slab"],
        ["24 bar hdpe commercial mold", "24-bar-hdpe-mold"],
        ["oval apothecary cavity mold", "oval-cavity-mold"],
        ["swirl divider slab mold", "divider-slab-mold"],
        ["12 inch mitered pine loaf mold", "12-inch-pine-loaf"],
        ["mini 1 oz sample tray mold", "mini-sample-tray"],
        ["round 3.5 oz shave puck mold", "shave-puck-mold"],
        ["half-slab 12 bar soap mold", "half-slab-12-bar"],
        ["double-wide 36 bar slab mold", "36-bar-slab-mold"],
        ["narrow 2.5 inch facial bar mold", "narrow-facial-mold"],
        ["deep 4 inch artisan loaf mold", "deep-4-inch-loaf"],
        ["square 3x3 inch salt bar mold", "square-salt-bar-mold"],
      ];
      const angles = [
        ["oil weight capacity formula", "oil-weight-formula", "Calculate exact base oil weight in ounces and grams for a {M} using the 0.40 volume factor."],
        ["sellable cured bar yield", "sellable-bar-yield", "Estimate net sellable bars after end-cuts and curing shrinkage in a {M}."],
        ["mold depreciation cost per batch", "depreciation-per-batch", "Amortize upfront replacement cost of a {M} across 50 to 200 soap batches."],
        ["freezer paper liner cost vs silicone", "liner-cost-comparison", "Compare per-batch parchment and freezer paper expenses against reusable liners for a {M}."],
        ["silicone bowing and trim waste math", "bowing-trim-waste", "Measure how wall bowing in a {M} inflates trim shavings and raises unit cost per bar."],
        ["batch water discount sizing adjustment", "water-discount-sizing", "Adjust total batter volume in a {M} when switching from 38% water to a 33% lye concentration."],
        ["gel phase insulation cost and timing", "gel-phase-insulation", "Evaluate heat retention, cardboard box insulation, and unmolding wait time in a {M}."],
        ["bar weight target 4 oz vs 5 oz yield", "4oz-vs-5oz-yield", "Compare revenue per pour when cutting 4 oz versus 5 oz retail bars from a {M}."],
        ["storage footprint and curing shelf ratio", "curing-shelf-ratio", "Calculate how many curing rack shelves are needed per weekly pour from a {M}."],
        ["batch scaling from hobby to wholesale", "wholesale-scaling-math", "Determine how many {M} units you need to fill a 72-bar boutique wholesale order efficiently."],
      ];
      const out = [];
      for (const [mName, mSlug] of molds) {
        for (const [aName, aSlug, summaryTpl] of angles) {
          if (out.length >= 190) break;
          const pk = `${mName} ${aName}`;
          out.push({
            cluster: "soap-molds",
            slug: slugify(`${mSlug}-${aSlug}`),
            primaryKeyword: pk,
            secondaryKeywords: [mName, aName, "soap mold volume math", "cured bar yield"],
            searchIntentSummary: summaryTpl.replace("{M}", mName),
            title: fitLength(`${mName.replace(/\b\w/g, (c) => c.toUpperCase())}: ${aName.replace(/\b\w/g, (c) => c.toUpperCase())}`, 48, 60),
            metaDescription: fitLength(`${summaryTpl.replace("{M}", mName)} Includes batch yield math and real unit cost tables for small-batch soapmakers.`, 138, 155),
            amazonProductFocus: mName,
          });
        }
      }
      return out;
    },
  },

  "soap-cutters": {
    target: 175,
    generate() {
      const contexts = [
        ["10 bar cold process loaf", "10-bar-cp-loaf"],
        ["18 bar production loaf", "18-bar-prod-loaf"],
        ["36 bar wholesale soap slab", "36-bar-wholesale-slab"],
        ["himalayan pink salt bar batch", "salt-bar-batch"],
        ["100 percent olive castile loaf", "castile-soap-loaf"],
        ["high tallow cold process loaf", "tallow-soap-loaf"],
        ["rustic hot process soap loaf", "hot-process-loaf"],
        ["goat milk and honey soap loaf", "goat-milk-loaf"],
        ["oatmeal and botanical topped loaf", "botanical-topped-loaf"],
        ["beeswax blend soap loaf", "beeswax-soap-loaf"],
        ["shea and cocoa butter loaf", "high-butter-loaf"],
        ["activated charcoal detox loaf", "charcoal-soap-loaf"],
        ["tall and skinny swirled loaf", "tall-skinny-loaf"],
        ["sample 1 oz hotel soap slab", "hotel-sample-slab"],
        ["chunky 5.5 oz artisan loaf", "chunky-5-5-oz-loaf"],
        ["melt and pour glycerin loaf", "melt-pour-loaf"],
        ["pine tar fast-hardening loaf", "pine-tar-loaf"],
        ["avocado and clay facial loaf", "clay-facial-loaf"],
      ];
      const angles = [
        ["end cut waste cost per batch", "end-cut-waste-cost", "Calculate the exact dollar value lost to uneven end-cuts on a {C}."],
        ["bar thickness tolerance profit leak", "thickness-profit-leak", "Quantify how cutting 1.15-inch bars instead of 1.0-inch bars erodes margins on a {C}."],
        ["multi wire vs hand cutting labor minutes", "wire-vs-hand-labor", "Compare cutting minutes and hourly labor cost per bar for a {C}."],
        ["beveling shavings recovery batch math", "bevel-shavings-recovery", "Turn trimmed soap curls from a {C} into sellable confetti bars or felted soap value."],
        ["optimal unmolding window to avoid drag", "unmolding-cut-window", "Time the ideal hardness window to slice a {C} without wire snapping or soda ash crumble."],
        ["wire tension and replacement cost per 1000 bars", "wire-replacement-cost", "Track stainless music wire breakage rate and pennies-per-bar upkeep on a {C}."],
        ["wavy blade weight variance vs straight cut", "wavy-vs-straight-weight", "Measure cured bar weight consistency and drying speed for wavy versus flat cuts on a {C}."],
        ["botanical drag prevention upside down cutting", "upside-down-cut-method", "Prevent oatmeal and calendula drag marks while keeping trim loss low on a {C}."],
        ["cured weight drift from wet cut target", "wet-to-cured-weight", "Set wet bar cut thickness on a {C} so bars still clear printed net weight after 6 weeks."],
        ["slab splitting sequence for zero scrap", "slab-splitting-sequence", "Plan log-split and bar-cut order on a {C} to maximize uniform retail faces."],
      ];
      const out = [];
      for (const [cName, cSlug] of contexts) {
        for (const [aName, aSlug, tpl] of angles) {
          if (out.length >= 175) break;
          const pk = `${cName} ${aName}`;
          out.push({
            cluster: "soap-cutters",
            slug: slugify(`${cSlug}-${aSlug}`),
            primaryKeyword: pk,
            secondaryKeywords: [cName, aName, "soap cutting waste", "wire soap cutter math"],
            searchIntentSummary: tpl.replace("{C}", cName),
            title: fitLength(`${cName.replace(/\b\w/g, (c) => c.toUpperCase())}: ${aName.replace(/\b\w/g, (c) => c.toUpperCase())}`, 48, 60),
            metaDescription: fitLength(`${tpl.replace("{C}", cName)} Includes cutting labor benchmarks and trim-loss recovery math.`, 138, 155),
            amazonProductFocus: "wire soap loaf cutter and beveler",
          });
        }
      }
      return out;
    },
  },

  "scales-and-mixing-gear": {
    target: 180,
    generate() {
      const gears = [
        ["0.01g fragrance scale", "001g-fragrance-scale"],
        ["1g digital batch scale", "1g-batch-scale"],
        ["30 lb stainless oil scale", "30lb-oil-scale"],
        ["50 lb shipping platform scale", "50lb-platform-scale"],
        ["cold process stick blender", "cp-stick-blender"],
        ["dual laser infrared thermometer", "ir-soap-thermometer"],
        ["polypropylene lye pitcher", "pp-lye-pitcher"],
        ["stainless soap mixing pot", "stainless-soap-pot"],
        ["masterbatch lye storage carboy", "masterbatch-lye-carboy"],
        ["5 gallon oil pail pump", "oil-pail-pump"],
        ["coated wire curing rack", "wire-curing-rack"],
        ["curing room dehumidifier", "curing-dehumidifier"],
        ["studio exhaust fan setup", "studio-exhaust-fan"],
        ["slow cooker hot process pot", "hp-slow-cooker"],
        ["wax melter for soap oils", "soap-oil-melter"],
        ["cordless mica mini mixer", "mica-mini-mixer"],
        ["digital ph meter probe", "soap-ph-meter"],
        ["insulated wooden cure cabinet", "wooden-cure-cabinet"],
      ];
      const angles = [
        ["weighing error cost per 100 bars", "weighing-error-cost", "Calculate how small measurement drift on a {G} compounds across 100 soap bars."],
        ["equipment amortization per soap batch", "amortization-per-batch", "Spread purchase price and realistic lifespan of a {G} into batch overhead COGS."],
        ["electricity and kwh cost per batch", "electricity-kwh-cost", "Estimate studio power draw and monthly utility allocation for running a {G}."],
        ["calibration schedule and accuracy audit", "calibration-audit", "Verify gram accuracy and battery-drift checkpoints for a {G} in daily production."],
        ["cleanup water and labor time per pour", "cleanup-labor-time", "Measure dishwashing minutes and hot water expense tied to using a {G}."],
        ["batch capacity bottleneck threshold", "capacity-bottleneck", "Identify the exact weekly bar volume where upgrading a {G} pays back in labor saved."],
        ["safety replacement interval and lye wear", "lye-wear-lifespan", "Track caustic NaOH degradation and planned replacement budgeting for a {G}."],
        ["small studio space and power budgeting", "studio-space-budget", "Plan bench footprint, GFCI circuits, and shelf clearance for a {G}."],
        ["preventing seized or false trace waste", "seized-batch-prevention", "Calculate how temperature and speed control with a {G} prevents $45 ruined batches."],
        ["backup redundancy cost for peak season", "backup-redundancy-cost", "Decide when keeping a spare {G} protects holiday wholesale deadlines."],
      ];
      const out = [];
      for (const [gName, gSlug] of gears) {
        for (const [aName, aSlug, tpl] of angles) {
          if (out.length >= 180) break;
          const pk = `${gName} ${aName}`;
          out.push({
            cluster: "scales-and-mixing-gear",
            slug: slugify(`${gSlug}-${aSlug}`),
            primaryKeyword: pk,
            secondaryKeywords: [gName, aName, "soap studio equipment", "batch overhead"],
            searchIntentSummary: tpl.replace("{G}", gName),
            title: fitLength(`${gName.replace(/\b\w/g, (c) => c.toUpperCase())}: ${aName.replace(/\b\w/g, (c) => c.toUpperCase())}`, 48, 60),
            metaDescription: fitLength(`${tpl.replace("{G}", gName)} Real workshop numbers for small-batch cold-process soapmakers.`, 138, 155),
            amazonProductFocus: gName,
          });
        }
      }
      return out;
    },
  },

  "packaging-and-labels": {
    target: 195,
    generate() {
      const packs = [
        ["kraft window soap box", "kraft-window-box"],
        ["printed full-tuck soap carton", "full-tuck-carton"],
        ["kraft paper cigar band wrap", "kraft-cigar-band"],
        ["polyolefin shrink wrap band", "polyolefin-shrink-band"],
        ["biodegradable glassine soap bag", "glassine-soap-bag"],
        ["compostable cellulose soap pouch", "cellulose-soap-pouch"],
        ["waxed butcher paper soap wrap", "waxed-paper-wrap"],
        ["muslin drawstring soap pouch", "muslin-soap-pouch"],
        ["sisal exfoliating soap bag", "sisal-soap-bag"],
        ["naked twine and hang-tag bar", "twine-hang-tag"],
        ["thermal roll ingredient label", "thermal-roll-label"],
        ["waterproof bopp matte label", "bopp-matte-label"],
        ["inkjet kraft sheet soap label", "inkjet-kraft-label"],
        ["3-bar retail gift sleeve", "3-bar-gift-sleeve"],
        ["6-bar holiday soap sampler box", "6-bar-sampler-box"],
        ["24-bar corrugated wholesale case", "24-bar-wholesale-case"],
        ["48-bar boutique master carton", "48-bar-master-carton"],
        ["padded kraft retail mailer", "padded-kraft-mailer"],
        ["flat-rate priority soap box", "flat-rate-soap-box"],
        ["crinkle paper gift box fill", "crinkle-paper-fill"],
      ];
      const angles = [
        ["unit cost at 100 vs 1000 pack", "100-vs-1000-unit-cost", "Compare landed per-bar pricing at 100, 500, and 1,000 quantity tiers for a {P}."],
        ["packing labor seconds per bar", "packing-labor-seconds", "Measure folding, wrapping, and labeling minutes per 100 bars using a {P}."],
        ["scent permeability and craft fair sales", "scent-permeability-sales", "Evaluate how customer sniff-testing affects conversion and bar damage in a {P}."],
        ["humidity and glycerin dew protection", "humidity-dew-protection", "Analyze moisture barrier performance for cold-process and melt-and-pour bars in a {P}."],
        ["inci ingredient and net weight layout", "inci-label-compliance", "Fit mandatory INCI names, net weight, and lot code cleanly onto a {P}."],
        ["dimensional weight and shipping margin", "shipping-dim-weight", "Calculate USPS and UPS parcel weight impact when shipping bars in a {P}."],
        ["essential oil smudging and grease test", "oil-smudge-resistance", "Prevent fragrance migration and oil stains that ruin shelf appeal on a {P}."],
        ["wholesale boutique shelf readiness", "wholesale-shelf-readiness", "Check barcode, stacking stability, and buyer requirements for selling with a {P}."],
        ["eco friendly surcharge vs retail price", "eco-surcharge-margin", "Measure whether plastic-free upgrades on a {P} justify a $0.50 to $1.00 higher retail price."],
        ["misprint and damaged wrap waste rate", "wrap-waste-allowance", "Build a realistic 3% to 6% packaging spoilage buffer into batch COGS for a {P}."],
      ];
      const out = [];
      for (const [pName, pSlug] of packs) {
        for (const [aName, aSlug, tpl] of angles) {
          if (out.length >= 195) break;
          const pk = `${pName} ${aName}`;
          out.push({
            cluster: "packaging-and-labels",
            slug: slugify(`${pSlug}-${aSlug}`),
            primaryKeyword: pk,
            secondaryKeywords: [pName, aName, "soap packaging cost", "handmade soap labels"],
            searchIntentSummary: tpl.replace("{P}", pName),
            title: fitLength(`${pName.replace(/\b\w/g, (c) => c.toUpperCase())}: ${aName.replace(/\b\w/g, (c) => c.toUpperCase())}`, 48, 60),
            metaDescription: fitLength(`${tpl.replace("{P}", pName)} Complete unit-cost breakdown and bulk ordering math.`, 138, 155),
            amazonProductFocus: pName,
          });
        }
      }
      return out;
    },
  },

  "ingredient-costing": {
    target: 200,
    generate() {
      const ingredients = [
        ["olive oil pomace vs extra virgin", "olive-oil-pomace-vs-ev"],
        ["76 degree refined coconut oil", "coconut-oil-76-deg"],
        ["sustainable rspo palm oil", "rspo-palm-oil"],
        ["unrefined vs refined shea butter", "shea-butter-soap"],
        ["deodorized cocoa butter", "cocoa-butter-soap"],
        ["cold pressed castor oil", "castor-oil-soap"],
        ["grass fed beef tallow", "beef-tallow-soap"],
        ["rendered pork lard", "pork-lard-soap"],
        ["refined avocado oil", "avocado-oil-soap"],
        ["sweet almond oil", "sweet-almond-oil-soap"],
        ["high oleic sunflower oil", "high-oleic-sunflower"],
        ["babassu oil coconut alternative", "babassu-oil-soap"],
        ["mango butter soap additive", "mango-butter-soap"],
        ["rice bran oil soap base", "rice-bran-oil-soap"],
        ["hemp seed oil soap", "hemp-seed-oil-soap"],
        ["sodium hydroxide naoh lye beads", "naoh-lye-beads"],
        ["potassium hydroxide koh liquid soap", "koh-liquid-lye"],
        ["fresh vs powdered goat milk", "goat-milk-powder-vs-fresh"],
        ["french green and kaolin clay", "kaolin-french-clay"],
        ["colloidal oatmeal and raw honey", "oatmeal-raw-honey"],
      ];
      const angles = [
        ["landed cost per ounce with freight", "landed-cost-per-oz", "Compute true landed cost per ounce including LTL/parcel freight for {I}."],
        ["7 lb jug vs 35 lb pail break even", "7lb-vs-35lb-pail", "Find the monthly batch count where buying 35 lb pails of {I} beats 7 lb jugs."],
        ["cost per 4.5 oz cured bar at 10 to 40 percent", "cost-per-bar-usage", "Calculate exact cents per cured bar across typical formulation percentages of {I}."],
        ["shelf life oxidation and dos spoilage risk", "shelf-life-dos-risk", "Balance bulk discount savings against rancidity and DOS write-off risk for {I}."],
        ["sap value and lye cost adjustment", "sap-lye-cost-math", "Measure how saponification value shifts NaOH usage and total batch cost with {I}."],
        ["superfat percentage margin impact", "superfat-margin-impact", "Check how 5% versus 8% superfat alters raw ingredient cost per bar using {I}."],
        ["seasonal price spike hedging strategy", "price-spike-hedging", "Protect wholesale margins when commodity prices for {I} rise 15% to 25%."],
        ["organic certification cost premium math", "organic-premium-math", "Compare conventional versus USDA organic {I} cost per bar and required retail lift."],
        ["palm free recipe swap unit cost", "palm-free-swap-cost", "Measure the unit cost difference when substituting {I} in palm-free formulations."],
        ["inventory cash flow tie up per batch", "inventory-cash-flow", "Calculate working capital locked in bulk storage of {I} for small studios."],
      ];
      const out = [];
      for (const [iName, iSlug] of ingredients) {
        for (const [aName, aSlug, tpl] of angles) {
          if (out.length >= 200) break;
          const pk = `${iName} ${aName}`;
          out.push({
            cluster: "ingredient-costing",
            slug: slugify(`${iSlug}-${aSlug}`),
            primaryKeyword: pk,
            secondaryKeywords: [iName, aName, "soap ingredient COGS", "landed oil cost"],
            searchIntentSummary: tpl.replace("{I}", iName),
            title: fitLength(`${iName.replace(/\b\w/g, (c) => c.toUpperCase())}: ${aName.replace(/\b\w/g, (c) => c.toUpperCase())}`, 48, 60),
            metaDescription: fitLength(`${tpl.replace("{I}", iName)} Step-by-step per-ounce and per-bar soap costing tables.`, 138, 155),
            amazonProductFocus: "30 lb digital soap batch scale and bulk oil pouring pitchers",
          });
        }
      }
      return out;
    },
  },

  "fragrance-and-scent-budget": {
    target: 185,
    generate() {
      const scents = [
        ["lavender 40/42 essential oil", "lavender-40-42-eo"],
        ["peppermint essential oil", "peppermint-eo"],
        ["10x folded sweet orange oil", "folded-orange-eo"],
        ["eucalyptus globulus essential oil", "eucalyptus-eo"],
        ["tea tree essential oil", "tea-tree-eo"],
        ["cedarwood atlas essential oil", "cedarwood-eo"],
        ["dark patchouli essential oil", "patchouli-eo"],
        ["lemongrass essential oil", "lemongrass-eo"],
        ["rosemary cineole essential oil", "rosemary-eo"],
        ["litsea cubeba anchor oil", "litsea-cubeba-eo"],
        ["bergamot fcf essential oil", "bergamot-fcf-eo"],
        ["ylang ylang essential oil", "ylang-ylang-eo"],
        ["frankincense essential oil", "frankincense-eo"],
        ["oatmeal milk honey fragrance oil", "omh-fragrance-oil"],
        ["phthalate free floral fragrance oil", "floral-fragrance-oil"],
        ["vanilla high-vanillin fragrance oil", "vanilla-fragrance-oil"],
        ["woodsy masculine cologne fragrance", "woodsy-fragrance-oil"],
        ["spiced clove cinnamon fragrance", "spice-fragrance-oil"],
        ["unscented sensitive skin bar line", "unscented-soap-line"],
      ];
      const angles = [
        ["cost per bar at 3 vs 5 percent load", "3-vs-5-pct-cost", "Compare exact scent cost per 4.5 oz bar at 3%, 4%, and 5% usage rates for {S}."],
        ["ifra category 9 max usage cost ceiling", "ifra-cat9-cost-ceiling", "Map IFRA Category 9 dermal limits directly to maximum scent spend per batch for {S}."],
        ["kaolin clay anchor roi vs scent fade", "kaolin-anchor-roi", "Evaluate whether adding $0.06/bar of kaolin clay reduces scent fade for {S}."],
        ["16 oz bottle vs 5 lb jug bulk savings", "16oz-vs-5lb-savings", "Calculate break-even batch count for buying 1 lb versus 5 lb jugs of {S}."],
        ["essential oil blend cost dilution math", "blend-dilution-math", "Pair expensive top/middle notes with affordable base notes when formulating with {S}."],
        ["cure evaporation loss over 6 weeks", "cure-evaporation-loss", "Account for volatile top-note evaporation and shelf-life scent strength with {S}."],
        ["acceleration and ricing spoilage budget", "acceleration-spoilage", "Factor test-batch losses and soap-on-a-stick prevention when testing {S}."],
        ["vanilla color stabilizer added unit cost", "vanilla-stabilizer-cost", "Measure the true per-bar cost of adding vanilla color stabilizer alongside {S}."],
        ["sample 1 oz fragrance testing overhead", "sample-testing-overhead", "Allocate R&D sample bottle purchases and test loaves across commercial runs of {S}."],
        ["tiered retail pricing for premium scents", "tiered-scent-pricing", "Decide whether to charge a $1–$2 premium or average margins across bars using {S}."],
      ];
      const out = [];
      for (const [sName, sSlug] of scents) {
        for (const [aName, aSlug, tpl] of angles) {
          if (out.length >= 185) break;
          const pk = `${sName} ${aName}`;
          out.push({
            cluster: "fragrance-and-scent-budget",
            slug: slugify(`${sSlug}-${aSlug}`),
            primaryKeyword: pk,
            secondaryKeywords: [sName, aName, "soap fragrance cost per bar", "IFRA usage math"],
            searchIntentSummary: tpl.replace("{S}", sName),
            title: fitLength(`${sName.replace(/\b\w/g, (c) => c.toUpperCase())}: ${aName.replace(/\b\w/g, (c) => c.toUpperCase())}`, 48, 60),
            metaDescription: fitLength(`${tpl.replace("{S}", sName)} Includes usage percentage tables and per-bar margin protection.`, 138, 155),
            amazonProductFocus: "0.01g precision fragrance scale and amber glass bottles",
          });
        }
      }
      return out;
    },
  },

  "overhead-and-batch-accounting": {
    target: 190,
    generate() {
      const overheads = [
        ["home studio rent allocation", "home-studio-rent"],
        ["commercial workshop lease", "commercial-lease"],
        ["cosmetic product liability insurance", "product-liability-insurance"],
        ["soapmaker guild membership dues", "guild-membership-dues"],
        ["water heater and dishwashing utility", "dishwashing-utilities"],
        ["curing room hvac and dehumidifier", "curing-room-hvac"],
        ["batch production direct labor", "batch-direct-labor"],
        ["unmolding cutting and beveling labor", "cutting-beveling-labor"],
        ["labeling and box packing labor", "labeling-packing-labor"],
        ["cleanup and sanitizing labor", "cleanup-sanitizing-labor"],
        ["curing weight evaporation shrinkage", "cure-weight-shrinkage"],
        ["soda ash steaming and planing loss", "soda-ash-rework-loss"],
        ["dreaded orange spots dos spoilage", "dos-spoilage-rate"],
        ["seized and riced batch write offs", "seized-batch-writeoff"],
        ["mocra and gmp batch record keeping", "mocra-batch-records"],
        ["recipe testing and r and d loaves", "rd-test-loaves"],
        ["giveaway sample and tester bars", "sample-tester-bars"],
        ["shopify software and bookkeeper fees", "software-bookkeeping"],
        ["equipment depreciation schedule", "equipment-depreciation"],
      ];
      const angles = [
        ["per batch allocation formula at 10 batches monthly", "10-batches-monthly", "Distribute {O} cleanly across a 10-batch monthly hobby-to-pro schedule."],
        ["per bar overhead drop at 40 batches monthly", "40-batches-monthly", "See how scaling to 40 batches per month compresses {O} per sellable bar."],
        ["seasonal low-volume winter allocation", "seasonal-winter-allocation", "Prevent Q1 margin shock by annualizing {O} across 12 months of production."],
        ["spreadsheet and cogs ledger structure", "cogs-ledger-structure", "Track {O} accurately in monthly COGS worksheets without double-counting."],
        ["hourly maker wage vs owner draw math", "maker-wage-vs-draw", "Separate direct production wages from business net profit when booking {O}."],
        ["10 bar loaf vs 36 bar slab dilution", "loaf-vs-slab-dilution", "Compare per-bar impact of {O} on 10-bar loaves versus 36-bar wholesale slabs."],
        ["tax deductible schedule c categorization", "schedule-c-category", "Understand how small US soap studios categorize {O} for clean bookkeeping."],
        ["hidden margin leak audit checklist", "margin-leak-audit", "Spot where unallocated {O} silently wipes out 15% to 25% of wholesale profit."],
        ["break even bar count threshold", "break-even-bars", "Calculate exact monthly bars sold required just to cover {O}."],
        ["price increase trigger benchmark", "price-increase-trigger", "Know the exact percentage rise in {O} that requires updating retail and wholesale sheets."],
      ];
      const out = [];
      for (const [oName, oSlug] of overheads) {
        for (const [aName, aSlug, tpl] of angles) {
          if (out.length >= 190) break;
          const pk = `${oName} ${aName}`;
          out.push({
            cluster: "overhead-and-batch-accounting",
            slug: slugify(`${oSlug}-${aSlug}`),
            primaryKeyword: pk,
            secondaryKeywords: [oName, aName, "soap batch overhead", "COGS per bar"],
            searchIntentSummary: tpl.replace("{O}", oName),
            title: fitLength(`${oName.replace(/\b\w/g, (c) => c.toUpperCase())}: ${aName.replace(/\b\w/g, (c) => c.toUpperCase())}`, 48, 60),
            metaDescription: fitLength(`${tpl.replace("{O}", oName)} Practical batch accounting math for small-batch soapmakers.`, 138, 155),
            amazonProductFocus: "soap curing racks and batch production molds",
          });
        }
      }
      return out;
    },
  },

  "retail-and-wholesale-pricing": {
    target: 185,
    generate() {
      const channels = [
        ["farmers market soap booth", "farmers-market-soap"],
        ["juried craft fair weekend show", "juried-craft-fair"],
        ["boutique wholesale 2x pricing", "boutique-wholesale-2x"],
        ["faire wholesale marketplace orders", "faire-wholesale-orders"],
        ["local shop 60 40 consignment", "consignment-60-40"],
        ["etsy handmade soap listings", "etsy-soap-pricing"],
        ["shopify direct to consumer store", "shopify-soap-store"],
        ["3 for 20 dollar bundle pricing", "3-for-20-bundle"],
        ["4 for 28 dollar bundle margin", "4-for-28-bundle"],
        ["private label hotel amenity soap", "private-label-hotel"],
        ["corporate holiday gift box orders", "corporate-gift-boxes"],
        ["monthly soap subscription box", "soap-subscription-box"],
        ["spa and apothecary luxury retail", "luxury-spa-retail"],
        ["refill store zero waste naked bars", "refill-store-naked"],
        ["wedding favor mini soap orders", "wedding-favor-soaps"],
        ["fundraiser school soap campaigns", "fundraiser-soap-pricing"],
        ["amazon handmade soap fulfillment", "amazon-handmade-soap"],
        ["pop up holiday market pricing", "holiday-pop-up-market"],
        ["end cut and ugly soap scrap bags", "ugly-soap-scrap-bags"],
      ];
      const angles = [
        ["minimum gross margin floor math", "gross-margin-floor", "Set an ironclad gross margin floor before quoting prices for {CH}."],
        ["2x wholesale vs 4x retail stress test", "2x-vs-4x-stress-test", "Test whether standard 2x wholesale and 4x retail formulas survive fees on {CH}."],
        ["payment processing and commission pass through", "fee-pass-through", "Factor card processing, listing fees, and commissions into bar prices for {CH}."],
        ["minimum order quantity moq calculation", "moq-calculation", "Calculate profitable case minimums (12, 24, or 36 bars) for {CH}."],
        ["free shipping threshold and aov math", "free-shipping-aov", "Protect net profit when offering free shipping tiers on {CH}."],
        ["volume discount tiers without margin collapse", "volume-discount-tiers", "Structure 10%, 15%, and 20% bulk breaks safely for {CH}."],
        ["break even bars sold per event or month", "break-even-volume", "Determine how many bars must sell to cover fixed fees and batch COGS on {CH}."],
        ["charm pricing 7.50 vs 8.00 vs 9.00 bar", "charm-pricing-tiers", "Compare customer conversion and net batch profit across $7 to $10 bar tiers for {CH}."],
        ["raising soap prices for repeat buyers", "raising-soap-prices", "Roll out a $0.50 to $1.50 per bar price adjustment smoothly on {CH}."],
        ["net take home profit per 36 bar batch", "net-profit-36-bar", "Project exact take-home cash after COGS, overhead, and fees on a 36-bar run for {CH}."],
      ];
      const out = [];
      for (const [chName, chSlug] of channels) {
        for (const [aName, aSlug, tpl] of angles) {
          if (out.length >= 185) break;
          const pk = `${chName} ${aName}`;
          out.push({
            cluster: "retail-and-wholesale-pricing",
            slug: slugify(`${chSlug}-${aSlug}`),
            primaryKeyword: pk,
            secondaryKeywords: [chName, aName, "soap wholesale pricing", "soap retail margin"],
            searchIntentSummary: tpl.replace("{CH}", chName),
            title: fitLength(`${chName.replace(/\b\w/g, (c) => c.toUpperCase())}: ${aName.replace(/\b\w/g, (c) => c.toUpperCase())}`, 48, 60),
            metaDescription: fitLength(`${tpl.replace("{CH}", chName)} Real retail vs. wholesale pricing tables for small soap brands.`, 138, 155),
            amazonProductFocus: "kraft soap window boxes and thermal label printers",
          });
        }
      }
      return out;
    },
  },
};

// Assemble all 1,550 entries
const allItems = [];
let nextId = 1;

// 1. Add 50 Transactional Items first
for (const [cluster, slug, primaryKeyword, title, metaDescription, amazonProductFocus, uniqueVisualBrief] of TRANSACTIONAL_SPECS) {
  allItems.push({
    id: nextId++,
    type: "transactional",
    cluster,
    slug,
    primaryKeyword,
    secondaryKeywords: [
      `${primaryKeyword} review`,
      `${amazonProductFocus} comparison`,
      `soap making ${cluster.replace(/-/g, " ")}`,
      "small batch soap equipment",
    ],
    searchIntentSummary: `Commercial comparison and buyer's guide for ${primaryKeyword} tailored to small-batch soapmakers.`,
    title: fitLength(title, 48, 60),
    metaDescription: fitLength(metaDescription, 138, 155),
    relatedClusterSlugs: [],
    targetTransactionalSlug: slug,
    amazonProductFocus,
    targetWords: "1200-1800",
    minWords: 1100,
    requiresImage: true,
    uniqueVisualBrief,
    status: "pending",
  });
}

// 2. Add 1,500 Informational Items
for (const [cluster, builder] of Object.entries(INFO_BUILDERS)) {
  const generated = builder.generate();
  if (generated.length !== builder.target) {
    throw new Error(`Cluster ${cluster} generated ${generated.length}, expected ${builder.target}`);
  }
  for (const g of generated) {
    allItems.push({
      id: nextId++,
      type: "informational",
      cluster: g.cluster,
      slug: g.slug,
      primaryKeyword: g.primaryKeyword,
      secondaryKeywords: g.secondaryKeywords,
      searchIntentSummary: g.searchIntentSummary,
      title: g.title,
      metaDescription: g.metaDescription,
      relatedClusterSlugs: [],
      targetTransactionalSlug: "",
      amazonProductFocus: g.amazonProductFocus,
      targetWords: "900-1300",
      minWords: 850,
      requiresImage: false,
      uniqueVisualBrief: null,
      status: "pending",
    });
  }
}

// 3. Wire targetTransactionalSlug & closed circular + cross-cluster relatedClusterSlugs (0 orphan pages)
const transByCluster = {
  "soap-molds": allItems.filter((i) => i.type === "transactional" && i.cluster === "soap-molds").map((i) => i.slug),
  "soap-cutters": allItems.filter((i) => i.type === "transactional" && i.cluster === "soap-cutters").map((i) => i.slug),
  "scales-and-mixing-gear": allItems.filter((i) => i.type === "transactional" && i.cluster === "scales-and-mixing-gear").map((i) => i.slug),
  "packaging-and-labels": allItems.filter((i) => i.type === "transactional" && i.cluster === "packaging-and-labels").map((i) => i.slug),
};
const fallbackTransMap = {
  "ingredient-costing": transByCluster["scales-and-mixing-gear"],
  "fragrance-and-scent-budget": transByCluster["scales-and-mixing-gear"],
  "overhead-and-batch-accounting": transByCluster["soap-molds"].concat(transByCluster["soap-cutters"]),
  "retail-and-wholesale-pricing": transByCluster["packaging-and-labels"],
};

const byCluster = new Map();
for (const item of allItems) {
  if (!byCluster.has(item.cluster)) byCluster.set(item.cluster, []);
  byCluster.get(item.cluster).push(item);
}

for (const [cluster, list] of byCluster.entries()) {
  const n = list.length;
  const transPool = transByCluster[cluster]?.length ? transByCluster[cluster] : fallbackTransMap[cluster];
  for (let i = 0; i < n; i++) {
    const item = list[i];
    if (item.type === "informational") {
      item.targetTransactionalSlug = transPool[i % transPool.length];
    }
    const rel = new Set();
    // Closed ring neighbors guarantee every single page has >= 2 incoming links
    rel.add(list[(i + 1) % n].slug);
    rel.add(list[(i + 2) % n].slug);
    rel.add(list[(i + n - 1) % n].slug);
    rel.add(transPool[(i + 1) % transPool.length]);
    rel.delete(item.slug);
    item.relatedClusterSlugs = [...rel].slice(0, 4);
  }
}

// 4. Write compact JSONL (1 line per object)
const planPath = path.join(DATA_DIR, "seo-plan.json");
const lines = allItems.map((obj) => JSON.stringify(obj)).join("\n") + "\n";
fs.writeFileSync(planPath, lines);

const tCount = allItems.filter((i) => i.type === "transactional").length;
const iCount = allItems.filter((i) => i.type === "informational").length;
console.log(`Generated ${planPath}: ${allItems.length} total (${tCount} transactional, ${iCount} informational).`);
