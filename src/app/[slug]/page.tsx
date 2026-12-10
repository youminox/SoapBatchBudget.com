import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonAffiliateBox from "@/components/AmazonAffiliateBox";
import TransactionalProductCards from "@/components/TransactionalProductCards";
import JsonLd from "@/components/JsonLd";
import { getAmazonProductsForCluster } from "@/lib/amazon";
import { getAllArticleSlugs, getArticleBySlug } from "@/lib/articles";
import { CLUSTER_MAP, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export async function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return { title: "Article Not Found" };

  const canonical = `${SITE_URL}/${article.slug}/`;
  const isTransactional = article.type === "transactional" && Boolean(article.heroImage);

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.metaDescription,
      url: canonical,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      images: isTransactional
        ? [
            {
              url: `${SITE_URL}${article.heroImage}`,
              width: 960,
              height: 540,
              alt: article.heroAlt || article.title,
            },
          ]
        : undefined,
    },
    twitter: {
      card: isTransactional ? "summary_large_image" : "summary",
      title: article.title,
      description: article.metaDescription,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const clusterDef = CLUSTER_MAP[article.cluster];
  const amazonGroup = getAmazonProductsForCluster(
    article.cluster,
    article.amazonProductFocus
  );

  const targetPillar =
    article.targetTransactionalSlug && article.targetTransactionalSlug !== article.slug
      ? getArticleBySlug(article.targetTransactionalSlug)
      : null;

  const relatedArticles = (article.relatedSlugs || [])
    .map((s) => getArticleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a && a.slug !== article.slug));

  const canonical = `${SITE_URL}/${article.slug}/`;
  const isTransactional = article.type === "transactional";

  const ldGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
        {
          "@type": "ListItem",
          position: 2,
          name: clusterDef?.name || article.cluster,
          item: `${SITE_URL}/category/${article.cluster}/`,
        },
        { "@type": "ListItem", position: 3, name: article.title, item: canonical },
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      author: {
        "@type": "Organization",
        name: article.author,
        url: `${SITE_URL}/about/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": canonical,
      },
      ...(isTransactional && article.heroImage
        ? { image: `${SITE_URL}${article.heroImage}` }
        : {}),
    },
    {
      "@type": "FAQPage",
      mainEntity: article.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    },
  ];

  if (isTransactional && article.products && article.products.length > 0) {
    ldGraph.push({
      "@type": "ItemList",
      name: article.title,
      itemListOrder: "https://schema.org/ItemListOrderAscending",
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p) => ({
        "@type": "ListItem",
        position: p.rank,
        name: p.name,
        url: `${canonical}#pick-${p.rank}`,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <JsonLd data={{ "@context": "https://schema.org", "@graph": ldGraph }} />

      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            {
              label: clusterDef?.name || article.cluster,
              href: `/category/${article.cluster}/`,
            },
            { label: article.title },
          ]}
        />

        {/* Visible Top Affiliate Transparency Banner */}
        <p className="text-xs text-[#4b5a53] bg-[#f2ede2] border border-[#e4ddd0] rounded-xl px-4 py-2.5 mb-6">
          <strong>Affiliate Disclosure:</strong> {SITE_DOMAIN} is reader-supported. When you buy soapmaking supplies through links on this page, we may earn an Amazon Associate commission (US: soapbatchbudget-20 / ES: soapbatchbudget-21) at no extra cost to you.{" "}
          <Link href="/affiliate-disclosure/" className="underline text-[#2d5a43]">
            Read full disclosure
          </Link>
          .
        </p>

        {/* Article Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <Link
              href={`/category/${article.cluster}/`}
              className="rounded-full bg-[#e9f2ec] text-[#1e4230] px-3 py-1 hover:bg-[#d8e9de] transition"
            >
              {clusterDef?.shortName || article.cluster}
            </Link>
            <span className="rounded-full bg-[#f2ede2] text-[#4b5a53] px-3 py-1">
              {isTransactional ? "Equipment Buyer's Guide" : "Batch Costing Guide"}
            </span>
            <span className="text-[#4b5a53]">
              {article.wordCount.toLocaleString()} words · {article.readTimeMinutes} min read
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-display font-bold text-[#16231d] leading-[1.12]">
            {article.title}
          </h1>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#4b5a53] pt-1">
            <span>
              By <strong className="text-[#16231d]">{article.author}</strong>
            </span>
            <span>·</span>
            <span>Updated {article.updatedAt}</span>
            <span>·</span>
            <Link href="/about/" className="text-[#2d5a43] hover:underline">
              How we research &amp; audit batch costs
            </Link>
          </div>
        </header>

        {/* Direct Answer Box (Snippet / AI Overview Optimized) */}
        <div className="mt-7 rounded-2xl border-l-4 border-[#2d5a43] bg-white p-5 sm:p-6 shadow-sm">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2d5a43]">
            Quick Answer &amp; Core Takeaway
          </p>
          <p className="mt-2 text-[15px] sm:text-base text-[#16231d] leading-relaxed font-medium">
            {article.directAnswer}
          </p>
        </div>

        {/* Transactional ONLY: Realistic WebP Photo (< 100 KB) + Above-the-Fold Quick Comparison Table */}
        {isTransactional && article.heroImage && (
          <figure className="mt-7 rounded-3xl overflow-hidden border border-[#e4ddd0] bg-[#f2ede2]">
            <img
              src={article.heroImage}
              alt={article.heroAlt || article.title}
              width={960}
              height={540}
              className="w-full h-auto object-cover"
            />
            <figcaption className="px-4 py-2.5 text-xs text-[#4b5a53] bg-[#faf8f3] border-t border-[#e4ddd0]">
              {article.heroAlt || article.title}
            </figcaption>
          </figure>
        )}

        {/* Anchor Table of Contents for Google SERP Jump Links */}
        <nav
          aria-label="Table of contents"
          className="mt-7 rounded-2xl border border-[#e4ddd0] bg-[#f7f3ea] p-5"
        >
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#16231d] mb-2.5">
            In This Guide
          </p>
          <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-[#2d5a43]">
            <li>
              <a href="#data-table" className="hover:underline">
                1. {article.comparisonTable.caption}
              </a>
            </li>
            {isTransactional && article.products && article.products.length > 0 && (
              <li>
                <a href="#top-picks" className="hover:underline">
                  2. Top Tested Picks &amp; Workshop Analysis
                </a>
              </li>
            )}
            {article.sections.map((sec, idx) => (
              <li key={sec.id}>
                <a href={`#${sec.id}`} className="hover:underline">
                  {idx + (isTransactional ? 3 : 2)}. {sec.heading}
                </a>
              </li>
            ))}
            {isTransactional && article.buyersGuide && (
              <li>
                <a href="#buyers-guide" className="hover:underline">
                  {article.sections.length + 3}. {article.buyersGuide.heading}
                </a>
              </li>
            )}
            <li>
              <a href="#faqs" className="hover:underline">
                Frequently Asked Questions
              </a>
            </li>
          </ol>
        </nav>

        {/* Clean HTML Data / Quick Comparison Table */}
        <section id="data-table" className="mt-9 scroll-mt-24">
          <h2 className="text-2xl font-display font-bold text-[#16231d] mb-3">
            {article.comparisonTable.caption}
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-[#e4ddd0] bg-white">
            <table className="article-table">
              <thead>
                <tr>
                  {article.comparisonTable.headers.map((h) => (
                    <th key={h}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {article.comparisonTable.rows.map((row, rIdx) => (
                  <tr key={rIdx}>
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={cIdx === 0 ? "font-semibold text-[#16231d]" : "text-[#32423b]"}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Transactional Product Reviews */}
        {isTransactional && article.products && article.products.length > 0 && (
          <section id="top-picks" className="mt-10 scroll-mt-24">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#16231d]">
              Detailed Workshop Reviews &amp; Margin Impact
            </h2>
            <TransactionalProductCards products={article.products} />
          </section>
        )}

        {/* Main Body Sections */}
        <div className="mt-10 space-y-10">
          {article.sections.map((sec) => (
            <section key={sec.id} id={sec.id} className="scroll-mt-24 space-y-4">
              <h2 className="text-2xl sm:text-[26px] font-display font-bold text-[#16231d]">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-[15.5px] leading-[1.78] text-[#24332c]">
                  {p}
                </p>
              ))}
              {sec.bullets && sec.bullets.length > 0 && (
                <ul className="space-y-2 rounded-2xl bg-white border border-[#e4ddd0] p-5 text-sm text-[#24332c]">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5">
                      <span className="text-[#2d5a43] font-bold mt-0.5">✓</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {sec.subheading && (
                <div className="pt-2 space-y-3">
                  <h3 className="text-xl font-display font-semibold text-[#16231d]">
                    {sec.subheading}
                  </h3>
                  {(sec.subParagraphs || []).map((sp, spIdx) => (
                    <p key={spIdx} className="text-[15px] leading-[1.75] text-[#2b3b34]">
                      {sp}
                    </p>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        {/* Transactional Buyer's Guide */}
        {isTransactional && article.buyersGuide && (
          <section
            id="buyers-guide"
            className="mt-10 scroll-mt-24 rounded-3xl border border-[#dcd4c6] bg-white p-6 sm:p-8 space-y-4"
          >
            <h2 className="text-2xl font-display font-bold text-[#16231d]">
              {article.buyersGuide.heading}
            </h2>
            {article.buyersGuide.paragraphs.map((p, idx) => (
              <p key={idx} className="text-[15px] leading-[1.75] text-[#24332c]">
                {p}
              </p>
            ))}
            {article.buyersGuide.checklist.length > 0 && (
              <ul className="grid sm:grid-cols-2 gap-2.5 pt-2 text-sm text-[#1e4230]">
                {article.buyersGuide.checklist.map((item) => (
                  <li
                    key={item}
                    className="rounded-xl bg-[#f3f9f5] border border-[#d6e8dc] px-3.5 py-2.5 font-medium"
                  >
                    ✓ {item}
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* Contextual Amazon Product Recommendation Card (100% of Pages) */}
        <AmazonAffiliateBox
          heading={amazonGroup.heading}
          items={amazonGroup.items}
          customSearchQueryUS={amazonGroup.customSearchQueryUS}
          customSearchQueryES={amazonGroup.customSearchQueryES}
        />

        {/* Calculator CTA Strip */}
        <div className="my-8 rounded-2xl bg-[#16231d] text-[#faf8f3] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#9ec7b0]">
              Plug Your Own Numbers In
            </p>
            <p className="text-lg font-display font-semibold mt-0.5">
              Verify your exact batch cost per bar and wholesale vs. retail margin.
            </p>
          </div>
          <Link
            href="/#calculator"
            className="shrink-0 rounded-full bg-[#b85d3b] hover:bg-[#9a492b] text-white text-sm font-semibold px-5 py-2.5 transition text-center"
          >
            Launch Batch Calculator →
          </Link>
        </div>

        {/* FAQs */}
        <section id="faqs" className="mt-10 scroll-mt-24 space-y-4">
          <h2 className="text-2xl font-display font-bold text-[#16231d]">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {article.faqs.map((faq) => (
              <div
                key={faq.question}
                className="rounded-2xl border border-[#e4ddd0] bg-white p-5"
              >
                <h3 className="text-base font-display font-semibold text-[#16231d]">
                  {faq.question}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3a4a43]">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Internal Cluster Interlinking (Zero Orphan Pages) */}
        <section className="mt-12 pt-8 border-t border-[#e4ddd0] space-y-5">
          {targetPillar && (
            <div className="rounded-2xl border border-[#cde0d4] bg-[#f3f9f5] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#1e4230]">
                  Recommended Equipment Comparison
                </span>
                <p className="text-base font-display font-semibold text-[#16231d] mt-0.5">
                  {targetPillar.title}
                </p>
              </div>
              <Link
                href={`/${targetPillar.slug}/`}
                className="shrink-0 rounded-xl bg-[#2d5a43] hover:bg-[#1e4230] text-white text-xs font-semibold px-4 py-2.5 transition"
              >
                Compare Gear →
              </Link>
            </div>
          )}

          {relatedArticles.length > 0 && (
            <div>
              <h2 className="text-lg font-display font-bold text-[#16231d] mb-3">
                Related Guides in {clusterDef?.shortName || "This Silo"}
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {relatedArticles.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/${rel.slug}/`}
                    className="rounded-2xl border border-[#e4ddd0] bg-white p-4 hover:border-[#2d5a43] transition"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#2d5a43]">
                      {rel.type === "transactional" ? "Gear Comparison" : "Batch Guide"}
                    </span>
                    <p className="text-sm font-display font-semibold text-[#16231d] mt-1 leading-snug">
                      {rel.title}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* E-E-A-T Author & Editorial Box */}
        <aside className="mt-10 rounded-2xl border border-[#e4ddd0] bg-[#f7f3ea] p-5 text-xs text-[#4b5a53] leading-relaxed">
          <p className="font-semibold text-[#16231d] text-sm">
            About the {article.author}
          </p>
          <p className="mt-1.5">
            Every costing walkthrough and equipment comparison on {SITE_DOMAIN} is audited against real landed oil freight, cold-process cure weight loss, and US/EU wholesale margin standards. Published by {LEGAL_OWNER.name} ({LEGAL_OWNER.location}).{" "}
            <Link href="/about/" className="underline text-[#2d5a43]">
              Read our full evaluation methodology
            </Link>
            .
          </p>
        </aside>
      </article>
    </>
  );
}
