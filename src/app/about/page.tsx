import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us & Editorial Methodology",
  description: `Learn how ${SITE_DOMAIN} calculates soap batch COGS, audits wholesale and retail pricing margins, and evaluates soapmaking molds, cutters, scales, and packaging.`,
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About & Methodology" }]} />

      <header className="space-y-3">
        <h1 className="text-4xl font-display font-bold text-[#16231d]">
          About {SITE_DOMAIN} &amp; How We Research Products
        </h1>
        <p className="text-base text-[#4b5a53] leading-relaxed">
          {SITE_DOMAIN} was built to solve one recurring problem in handmade soap businesses: underpricing bars because makers only add up raw oils and forget freight, fragrance drift, curing shrinkage, end-cut waste, labor minutes, and studio overhead.
        </p>
      </header>

      <section className="rounded-3xl border border-[#e4ddd0] bg-white p-7 space-y-4">
        <h2 className="text-2xl font-display font-bold text-[#16231d]">
          How We Research &amp; Evaluate Soapmaking Equipment
        </h2>
        <p className="text-sm leading-relaxed text-[#2b3b34]">
          Every transactional comparison on {SITE_NAME} evaluates soap molds, multi-bar wire cutters, digital scales, immersion blenders, curing racks, and packaging supplies through a studio unit-economics lens:
        </p>
        <ul className="space-y-2 text-sm text-[#2b3b34] list-disc pl-5">
          <li>
            <strong>Yield &amp; Waste Impact:</strong> Does a rigid wood-framed silicone loaf mold or calibrated multi-wire cutter reduce uneven bars and trim shavings per 10-to-36-bar batch?
          </li>
          <li>
            <strong>Precision &amp; Ingredient Savings:</strong> Does a 0.01g fragrance scale stop costly 0.15 oz over-pours on essential oils and fragrance oils?
          </li>
          <li>
            <strong>Amortized Cost per 100 Batches:</strong> We divide upfront gear prices by realistic studio lifespans (e.g., 100–300 pours) rather than chasing the cheapest disposable tool.
          </li>
          <li>
            <strong>Chemical &amp; Thermal Safety:</strong> We verify lye-resistant polypropylene, 304 stainless steel, non-aluminum curing surfaces, and food-grade silicone specifications.
          </li>
        </ul>
      </section>

      <section className="rounded-3xl border border-[#e4ddd0] bg-[#f7f3ea] p-7 space-y-3 text-sm text-[#2b3b34]">
        <h2 className="text-xl font-display font-bold text-[#16231d]">
          Publisher &amp; Editorial Independence
        </h2>
        <p>
          {SITE_DOMAIN} is owned and operated by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
          <strong>{LEGAL_OWNER.location}</strong>. We do not accept paid placements or manufacturer fees to rank products higher. Our operating costs are supported through display advertising and Amazon Associates affiliate links (US: <code>soapbatchbudget-20</code>, Spain: <code>soapbatchbudget-21</code>).
        </p>
        <p>
          Questions, formula corrections, or supplier feedback? Contact us at{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#2d5a43] underline">
            {LEGAL_OWNER.email}
          </a>{" "}
          or review our{" "}
          <Link href="/affiliate-disclosure/" className="font-semibold text-[#2d5a43] underline">
            Amazon Affiliate Disclosure
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
