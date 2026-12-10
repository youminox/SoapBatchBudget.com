import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import JsonLd from "@/components/JsonLd";
import { getAmazonProductsForCluster } from "@/lib/amazon";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, CLUSTER_MAP, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export async function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const def = CLUSTER_MAP[cluster];
  if (!def) return { title: "Category Not Found" };

  const canonical = `${SITE_URL}/category/${def.id}/`;
  return {
    title: `${def.name} — Costing Guides & Gear Reviews`,
    description: `${def.description} Browse every batch costing walkthrough and equipment comparison on ${SITE_DOMAIN}.`,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title: `${def.name} | ${SITE_NAME}`,
      description: def.description,
    },
  };
}

export default async function CategoryHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const def = CLUSTER_MAP[cluster];
  if (!def) notFound();

  const articles = getArticlesByCluster(def.id);
  const transactional = articles.filter((a) => a.type === "transactional");
  const informational = articles.filter((a) => a.type === "informational");
  const amazonGroup = getAmazonProductsForCluster(def.id, def.shortName);

  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
          {
            "@type": "ListItem",
            position: 2,
            name: def.name,
            item: `${SITE_URL}/category/${def.id}/`,
          },
        ],
      },
      {
        "@type": "CollectionPage",
        name: def.name,
        description: def.description,
        url: `${SITE_URL}/category/${def.id}/`,
      },
    ],
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      <JsonLd data={ld} />

      <header className="max-w-3xl">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: def.name },
          ]}
        />
        <span className="inline-block rounded-full bg-[#e9f2ec] text-[#1e4230] text-xs font-semibold px-3 py-1">
          Topical Hub · {articles.length} Published Guides
        </span>
        <h1 className="text-3xl sm:text-4xl font-display font-bold text-[#16231d] mt-3">
          {def.name}
        </h1>
        <p className="text-base text-[#4b5a53] mt-3 leading-relaxed">
          {def.description}
        </p>
      </header>

      {transactional.length > 0 && (
        <section className="space-y-5">
          <h2 className="text-2xl font-display font-bold text-[#16231d]">
            Equipment &amp; Supply Comparisons ({transactional.length})
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {transactional.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="group rounded-3xl border border-[#e4ddd0] bg-white overflow-hidden shadow-sm hover:shadow-md transition flex flex-col"
              >
                {art.heroImage && (
                  <div className="aspect-[16/9] bg-[#f2ede2] overflow-hidden">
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
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#b85d3b]">
                      Buyer&apos;s Guide &amp; Review
                    </span>
                    <h3 className="text-lg font-display font-semibold text-[#16231d] group-hover:text-[#b85d3b] mt-1 leading-snug">
                      {art.title}
                    </h3>
                    <p className="text-xs text-[#4b5a53] mt-2 line-clamp-3">
                      {art.metaDescription}
                    </p>
                  </div>
                  <span className="mt-4 text-xs font-semibold text-[#2d5a43]">
                    Read Comparison →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <AmazonAffiliateBox
        heading={amazonGroup.heading}
        items={amazonGroup.items}
        customSearchQueryUS={amazonGroup.customSearchQueryUS}
        customSearchQueryES={amazonGroup.customSearchQueryES}
      />

      <section className="space-y-5">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-display font-bold text-[#16231d]">
            All Costing &amp; Batch Math Guides in {def.shortName} ({informational.length})
          </h2>
          <Link href="/#calculator" className="text-xs font-semibold text-[#2d5a43] hover:underline">
            Open Batch Calculator →
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {informational.map((art) => (
            <Link
              key={art.slug}
              href={`/${art.slug}/`}
              className="rounded-2xl border border-[#e4ddd0] bg-white p-4 hover:border-[#2d5a43] transition flex flex-col justify-between"
            >
              <div>
                <h3 className="text-sm font-display font-semibold text-[#16231d] hover:text-[#b85d3b] leading-snug">
                  {art.title}
                </h3>
                <p className="text-xs text-[#4b5a53] mt-1.5 line-clamp-2">
                  {art.metaDescription}
                </p>
              </div>
              <span className="mt-2.5 text-[11px] font-semibold text-[#2d5a43]">
                {art.wordCount} words · {art.readTimeMinutes} min read →
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="pt-6 border-t border-[#e4ddd0]">
        <h2 className="text-sm font-bold uppercase tracking-wider text-[#4b5a53] mb-3">
          Other SoapBatchBudget Costing Hubs
        </h2>
        <div className="flex flex-wrap gap-2">
          {CLUSTERS.filter((c) => c.id !== def.id).map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}/`}
              className="rounded-full border border-[#d6cdbd] bg-white hover:border-[#2d5a43] px-3.5 py-1.5 text-xs font-semibold text-[#16231d] transition"
            >
              {c.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
