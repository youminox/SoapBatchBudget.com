import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates affiliate disclosure for ${SITE_DOMAIN} (US: soapbatchbudget-20, Spain: soapbatchbudget-21).`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Affiliate Disclosure" }]} />
      <h1 className="text-4xl font-display font-bold text-[#16231d]">
        Amazon Affiliate Disclosure
      </h1>
      <div className="rounded-3xl border border-[#e4ddd0] bg-white p-7 space-y-4 text-sm leading-relaxed text-[#2b3b34]">
        <p>
          <strong>As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.</strong>
        </p>
        <p>
          {SITE_DOMAIN}, owned and operated by <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}), participates in the Amazon Services LLC Associates Program (United States, tracking ID <code>soapbatchbudget-20</code>) and the Amazon EU Associates Programme for Spain (<code>amazon.es</code>, tracking ID <code>soapbatchbudget-21</code>).
        </p>
        <p>
          When you click a product comparison link or equipment recommendation card on {SITE_DOMAIN} and complete a qualifying purchase on Amazon, we may receive a small referral commission at zero additional cost to you. All affiliate links are clearly marked with <code>rel=&quot;nofollow sponsored&quot;</code> in accordance with FTC and Google Search Essentials guidelines.
        </p>
        <p>
          Product prices, stock availability, and specifications on Amazon can change at any time. Always verify final dimensions, electrical voltage, and capacity directly on the Amazon product listing before purchasing.
        </p>
        <p>
          For disclosure inquiries, contact{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#2d5a43] font-semibold">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
