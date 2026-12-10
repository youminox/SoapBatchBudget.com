import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: `Legal ownership details and official contact information for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Legal Notice & Contact" }]} />
      <h1 className="text-4xl font-display font-bold text-[#16231d]">
        Legal Notice &amp; Contact
      </h1>
      <div className="rounded-3xl border border-[#e4ddd0] bg-white p-7 space-y-4 text-sm leading-relaxed text-[#2b3b34]">
        <p>
          In compliance with international digital publishing transparency standards, the ownership details of <strong>{SITE_DOMAIN}</strong> are stated below:
        </p>
        <ul className="space-y-2 rounded-2xl bg-[#faf8f3] border border-[#e4ddd0] p-5">
          <li>
            <strong>Website:</strong> {SITE_DOMAIN} ({SITE_URL})
          </li>
          <li>
            <strong>Owner &amp; Responsible Publisher:</strong> {LEGAL_OWNER.name}
          </li>
          <li>
            <strong>Domicile:</strong> {LEGAL_OWNER.location}
          </li>
          <li>
            <strong>Official Contact Email:</strong>{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#2d5a43] font-semibold">
              {LEGAL_OWNER.email}
            </a>
          </li>
        </ul>
        <p>
          For editorial corrections, partnership inquiries, privacy requests, or equipment review suggestions, please email{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#2d5a43] font-semibold">
            {LEGAL_OWNER.email}
          </a>
          . We typically respond within 2 business days.
        </p>
      </div>
    </div>
  );
}
