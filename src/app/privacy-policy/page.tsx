import type { Metadata } from "next";
import Breadcrumbs from "@/components/Breadcrumbs";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy policy explaining data handling, cookies, Google AdSense, Amazon Associates, and AI chat logs on ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <h1 className="text-4xl font-display font-bold text-[#16231d]">Privacy Policy</h1>
      <div className="rounded-3xl border border-[#e4ddd0] bg-white p-7 space-y-4 text-sm leading-relaxed text-[#2b3b34]">
        <p>
          This Privacy Policy governs the website <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in <strong>{LEGAL_OWNER.location}</strong> (contact:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#2d5a43]">
            {LEGAL_OWNER.email}
          </a>
          ).
        </p>
        <h2 className="text-lg font-display font-semibold text-[#16231d] pt-2">
          1. Calculator Inputs &amp; Browser Data
        </h2>
        <p>
          All numbers entered into our Soap Batch Cost &amp; Pricing Calculator run locally in your browser and are not stored on our servers unless you voluntarily send them in the optional AI Chat widget.
        </p>
        <h2 className="text-lg font-display font-semibold text-[#16231d] pt-2">
          2. Online AI Chat Assistant
        </h2>
        <p>
          When you use the optional SoapBatchBudget AI Chat widget, your anonymous visitor identifier and conversation messages are stored in our secure Supabase database so our editorial team can review common soapmaking pricing questions and improve accuracy. Please do not enter sensitive personal or financial account details in chat messages.
        </p>
        <h2 className="text-lg font-display font-semibold text-[#16231d] pt-2">
          3. Google AdSense &amp; Amazon Affiliate Cookies
        </h2>
        <p>
          {SITE_DOMAIN} uses Google AdSense (Auto Ads) to display contextual advertisements and participates in the Amazon Associates Program (<code>soapbatchbudget-20</code> and <code>soapbatchbudget-21</code>). Third-party vendors, including Google and Amazon, may use cookies to serve ads or attribute qualifying referral purchases based on prior visits. You may manage ad personalization via Google Ad Settings or disable cookies in your browser.
        </p>
        <h2 className="text-lg font-display font-semibold text-[#16231d] pt-2">
          4. Data Rights &amp; Contact
        </h2>
        <p>
          To request access to or deletion of any inquiry or chat session associated with your browser identifier, email{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="underline text-[#2d5a43] font-semibold">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
