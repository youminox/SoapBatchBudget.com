import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service for using the batch costing calculator, pricing guides, and AI advisor on ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]} />
      <h1 className="text-4xl font-display font-bold text-[#16231d]">Terms of Service</h1>
      <div className="rounded-3xl border border-[#e4ddd0] bg-white p-7 space-y-4 text-sm leading-relaxed text-[#2b3b34]">
        <p>
          By accessing <strong>{SITE_DOMAIN}</strong>, operated by <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}), you agree to the following Terms of Service.
        </p>
        <h2 className="text-lg font-display font-semibold text-[#16231d] pt-2">
          1. Educational &amp; Estimating Purpose Only
        </h2>
        <p>
          Our Soap Batch Cost Calculator, wholesale/retail margin benchmarks, and informational articles are provided strictly for educational and business-planning purposes. They do not constitute certified accounting, tax, legal, or cosmetic regulatory advice. Soapmakers remain solely responsible for verifying SAP values, lye safety procedures, IFRA fragrance usage rates, and local cosmetic labeling laws (FDA/MoCRA, EU Cosmetics Regulation, etc.).
        </p>
        <h2 className="text-lg font-display font-semibold text-[#16231d] pt-2">
          2. Intellectual Property
        </h2>
        <p>
          All original articles, calculators, tables, and visual assets published on {SITE_DOMAIN} are the property of {LEGAL_OWNER.name} and may not be republished or scraped for competing commercial sites without prior written consent.
        </p>
        <h2 className="text-lg font-display font-semibold text-[#16231d] pt-2">
          3. External Links &amp; Limitation of Liability
        </h2>
        <p>
          {SITE_DOMAIN} links to third-party merchants including Amazon.com and Amazon.es. We are not responsible for third-party fulfillment, warranties, or pricing changes. For legal questions, contact{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#2d5a43] font-semibold">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
