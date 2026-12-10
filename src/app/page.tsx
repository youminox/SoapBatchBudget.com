import Link from "next/link";
import SoapBatchCalculator from "@/components/SoapBatchCalculator";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import JsonLd from "@/components/JsonLd";
import { CATALOG } from "@/lib/amazon";
import { getAllArticles, getTransactionalArticles } from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export default function HomePage() {
  const allArticles = getAllArticles();
  const transactional = getTransactionalArticles();
  const informational = allArticles.filter((a) => a.type === "informational");

  const featuredTransactional = transactional.slice(0, 12);
  const featuredInformational = informational.slice(0, 12);

  const countByCluster = new Map<string, number>();
  for (const a of allArticles) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        name: SITE_DOMAIN,
        url: `${SITE_URL}/`,
        description:
          "Interactive soap batch cost calculator, wholesale vs. retail pricing guides, and hands-on equipment comparisons for small-batch soapmakers.",
      },
      {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        email: LEGAL_OWNER.email,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
        },
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
      <JsonLd data={ld} />

      {/* Hero */}
      <section className="space-y-6">
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-[#e9f2ec] border border-[#cde0d4] text-[#1e4230] text-xs font-semibold px-3.5 py-1">
            Small-Batch Soap Costing &amp; Margin Architecture
          </span>
          <h1 className="text-4xl sm:text-5xl font-display font-bold text-[#16231d] mt-4 leading-[1.08]">
            Price Every Soap Batch From True Landed Cost—Not Guesswork.
          </h1>
          <p className="text-base sm:text-lg text-[#4b5a53] mt-4 leading-relaxed">
            Enter your base oils, lye, fragrance load, packaging, direct labor, and actual sellable cured bars below. {SITE_DOMAIN} calculates your exact unit COGS and compares retail vs. wholesale profit margins before you pour.
          </p>
        </div>

        <SoapBatchCalculator />
      </section>

      {/* Featured Transactional Guides with Real WebP Photos (< 100 KB) */}
      <section id="equipment-guides" className="space-y-6 reveal-up">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#b85d3b]">
              Equipment &amp; Packaging Buyer&apos;s Guides
            </p>
            <h2 className="text-3xl font-display font-bold text-[#16231d] mt-1">
              Featured Mold, Cutter, Scale &amp; Packaging Comparisons
            </h2>
          </div>
          <Link
            href="/category/soap-molds/"
            className="text-sm font-semibold text-[#2d5a43] hover:underline"
          >
            Browse all {transactional.length} equipment comparisons →
          </Link>
        </div>

        {featuredTransactional.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredTransactional.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="group rounded-3xl border border-[#e4ddd0] bg-white overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
              >
                {art.heroImage && (
                  <div className="relative aspect-[16/9] bg-[#f2ede2] overflow-hidden">
                    <img
                      src={art.heroImage}
                      alt={art.heroAlt || art.title}
                      width={960}
                      height={540}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition duration-500"
                    />
                  </div>
                )}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#2d5a43]">
                      {art.cluster.replace(/-/g, " ")}
                    </span>
                    <h3 className="text-lg font-display font-semibold text-[#16231d] group-hover:text-[#b85d3b] transition mt-1 leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-xs text-[#4b5a53] mt-2 line-clamp-3 leading-relaxed">
                      {art.metaDescription}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center text-xs font-semibold text-[#b85d3b]">
                    Read Full Comparison ({art.wordCount} words) →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-[#e4ddd0] bg-white p-6 text-sm text-[#4b5a53]">
            Equipment buyer&apos;s guides are loading into the catalog.
          </div>
        )}
      </section>

      {/* 8 Topical Silo Hubs (Guarantees <= 2 Clicks to All 1,550 Articles) */}
      <section id="clusters" className="space-y-6 reveal-up">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#2d5a43]">
            Structured Costing Library
          </p>
          <h2 className="text-3xl font-display font-bold text-[#16231d] mt-1">
            Explore All 8 Soapmaking Cost &amp; Equipment Hubs
          </h2>
          <p className="text-sm text-[#4b5a53] mt-1.5 max-w-2xl">
            Every guide is organized into dedicated silos covering batch overhead distribution, landed ingredient math, fragrance retention, wholesale pricing, and workshop tools.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CLUSTERS.map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}/`}
              className="group rounded-2xl border border-[#e4ddd0] bg-white p-5 hover:border-[#2d5a43] transition flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold text-[#2d5a43]">
                  <span>{countByCluster.get(c.id) || c.transactionalTarget + c.informationalTarget} Guides</span>
                  {c.transactionalTarget > 0 && (
                    <span className="rounded-full bg-[#fdf0ea] text-[#b85d3b] px-2 py-0.5 text-[10px]">
                      {c.transactionalTarget} Gear Reviews
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-display font-semibold text-[#16231d] group-hover:text-[#2d5a43] mt-2 leading-snug">
                  {c.name}
                </h3>
                <p className="text-xs text-[#4b5a53] mt-2 leading-relaxed">
                  {c.description}
                </p>
              </div>
              <span className="mt-4 text-xs font-semibold text-[#16231d] group-hover:text-[#b85d3b]">
                Open Hub →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Contextual Amazon Workshop Core Kit */}
      <AmazonAffiliateBox
        heading="Core Soap Studio Essentials to Lower Cost Per Bar"
        items={[
          CATALOG.PRECISION_SCALE_001G,
          CATALOG.MULTI_WIRE_CUTTER,
          CATALOG.KRAFT_WINDOW_BOXES,
        ]}
        customSearchQueryUS="cold process soap making equipment molds cutter scale"
        customSearchQueryES="equipo hacer jabon artesanal moldes cortador bascula"
      />

      {/* Latest Informational Guides (Clean Typographic Cards, Zero Images) */}
      {featuredInformational.length > 0 && (
        <section className="space-y-6 reveal-up">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#2d5a43]">
                Overhead &amp; Batch Math Guides
              </p>
              <h2 className="text-3xl font-display font-bold text-[#16231d] mt-1">
                Deep-Dive Soap Costing &amp; Margin Walkthroughs
              </h2>
            </div>
            <Link
              href="/category/overhead-and-batch-accounting/"
              className="text-sm font-semibold text-[#2d5a43] hover:underline"
            >
              Explore {informational.length} costing guides →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {featuredInformational.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="group rounded-2xl border border-[#e4ddd0] bg-white p-5 hover:border-[#2d5a43] transition flex flex-col justify-between"
              >
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#2d5a43]">
                    {art.cluster.replace(/-/g, " ")}
                  </span>
                  <h3 className="text-base font-display font-semibold text-[#16231d] group-hover:text-[#b85d3b] mt-1 leading-snug">
                    {art.title}
                  </h3>
                  <p className="text-xs text-[#4b5a53] mt-2 line-clamp-2 leading-relaxed">
                    {art.metaDescription}
                  </p>
                </div>
                <span className="mt-3 text-xs font-semibold text-[#4b5a53] group-hover:text-[#16231d]">
                  Read guide ({art.readTimeMinutes} min read) →
                </span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
