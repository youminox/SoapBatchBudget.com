import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const CANONICAL_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
  description: `Official ownership and publisher profile for ${SITE_DOMAIN}: meet CARLOS EDEN LINGAN BORJA (Charlie Lingan), editorial director behind our soap batch cost calculator and maker gear guides.`,
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    type: "profile",
    url: CANONICAL_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    description: `Publisher identity, entrepreneurial background, and direct contact details for ${SITE_DOMAIN}.`,
  },
};

export default function OwnerProfilePage() {
  const profileSchema = {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `Carlos Eden Lingan Borja — Official Owner of ${SITE_DOMAIN}`,
    url: CANONICAL_URL,
    dateModified: "2026-12-23",
    mainEntity: {
      "@type": "Person",
      name: "Carlos Eden Lingan Borja",
      alternateName: "Charlie Lingan",
      email: "info@charlielingan.com",
      url: "https://charlielingan.com",
      sameAs: ["https://charlielingan.com"],
      jobTitle: `Founder & Editorial Director of ${SITE_DOMAIN}`,
      knowsAbout: [
        "Soap batch unit economics",
        "Wholesale and retail artisan pricing",
        "Small-batch workshop equipment analysis",
        "Digital publishing and independent media",
      ],
    },
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema) }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Carlos Eden Lingan Borja" },
        ]}
      />

      {/* Layout Variant 2: Asymmetric Editorial Split Hero */}
      <section className="grid lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 rounded-3xl border border-[#e4ddd0] bg-white p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <span className="inline-flex items-center rounded-full bg-[#f2ede2] px-3.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#2d5a43]">
              Official Publisher &amp; Ownership Statement
            </span>
            <h1 className="text-3xl sm:text-4xl font-display font-bold text-[#16231d] leading-tight">
              CARLOS EDEN LINGAN BORJA — Owner of {SITE_DOMAIN}
            </h1>
            <p className="text-base text-[#2b3b34] leading-relaxed">
              <strong>{SITE_DOMAIN}</strong> is independently owned, funded, and
              editorially directed by{" "}
              <strong>
                CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
              </strong>
              . Every batch costing worksheet, margin breakdown, and workshop
              tool comparison published under {SITE_NAME} operates under his
              direct legal accountability as founder and responsible publisher.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 pt-2 text-xs font-medium text-[#4b5a53]">
            <span className="rounded-xl bg-[#faf8f3] border border-[#e4ddd0] px-3 py-1.5">
              Google E-E-A-T Transparency
            </span>
            <span className="rounded-xl bg-[#faf8f3] border border-[#e4ddd0] px-3 py-1.5">
              Google AdSense Compliant Publisher
            </span>
            <span className="rounded-xl bg-[#faf8f3] border border-[#e4ddd0] px-3 py-1.5">
              Amazon Associates Operating Agreement
            </span>
          </div>
        </div>

        <aside className="lg:col-span-5 rounded-3xl bg-[#16231d] text-[#faf8f3] p-8 flex flex-col justify-between space-y-6 border border-[#263a30]">
          <div className="space-y-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#9ec7b0]">
              Verified Publisher Record
            </p>
            <h2 className="text-2xl font-display font-bold text-[#faf8f3]">
              Who Owns and Directs SoapBatchBudget.com
            </h2>
            <p className="text-sm text-[#c9d9cf] leading-relaxed">
              Publishing clear ownership records ensures soapmakers, readers,
              advertising networks, and affiliate partners know exactly who
              stands behind our batch math and equipment recommendations.
            </p>
          </div>
          <dl className="space-y-3 text-sm border-t border-[#263a30] pt-5">
            <div className="flex justify-between gap-4">
              <dt className="text-[#9ec7b0]">Legal Owner</dt>
              <dd className="font-semibold text-right text-white">
                CARLOS EDEN LINGAN BORJA
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#9ec7b0]">Public Name</dt>
              <dd className="font-semibold text-right text-white">
                Charlie Lingan
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#9ec7b0]">Role</dt>
              <dd className="text-right text-[#e5eee8]">
                Founder &amp; Editorial Director
              </dd>
            </div>
            <div className="flex justify-between gap-4">
              <dt className="text-[#9ec7b0]">Official Email</dt>
              <dd className="text-right">
                <a
                  href="mailto:info@charlielingan.com"
                  className="text-[#e7a285] hover:text-white underline underline-offset-2 font-medium"
                >
                  info@charlielingan.com
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      {/* Two-column Bento: Niche Purpose & Entrepreneurial Credentials */}
      <section className="grid md:grid-cols-12 gap-6">
        <article className="md:col-span-7 rounded-3xl border border-[#e4ddd0] bg-white p-8 space-y-4">
          <h2 className="text-2xl font-display font-bold text-[#16231d]">
            Why SoapBatchBudget.com Exists for Small-Batch Soapmakers
          </h2>
          <p className="text-sm sm:text-base text-[#2b3b34] leading-relaxed">
            Small-batch cold-process, hot-process, and melt-and-pour makers
            frequently misprice finished bars because recipe spreadsheets count
            olive oil and lye while overlooking shipping surcharges, essential
            oil evaporation, curing weight loss, end-cut trim waste, studio
            utilities, and packing sleeves. {SITE_DOMAIN} was created to replace
            guesswork with transparent per-bar cost calculators and honest
            wholesale-versus-retail margin benchmarks.
          </p>
          <p className="text-sm sm:text-base text-[#2b3b34] leading-relaxed">
            When reviewing loaf molds, multi-bar wire cutters, 0.01g fragrance
            scales, immersion stick blenders, and kraft boxes, our editorial
            criteria prioritize studio durability, yield consistency, and
            amortized cost over hundreds of pours. This approach complies strictly
            with Google E-E-A-T standards, Google AdSense publisher policies,
            and the Amazon Associates Operating Agreement—keeping every
            recommendation grounded in real maker economics rather than paid
            placements.
          </p>
          <div className="pt-2 flex flex-wrap gap-3 text-sm">
            <Link
              href="/about/"
              className="inline-flex items-center rounded-xl bg-[#f2ede2] px-4 py-2 font-semibold text-[#16231d] hover:bg-[#e4ddd0] transition"
            >
              Read Editorial Methodology
            </Link>
            <Link
              href="/affiliate-disclosure/"
              className="inline-flex items-center rounded-xl border border-[#e4ddd0] px-4 py-2 font-semibold text-[#2d5a43] hover:bg-[#faf8f3] transition"
            >
              View Affiliate Disclosure
            </Link>
          </div>
        </article>

        <article className="md:col-span-5 rounded-3xl border border-[#e4ddd0] bg-[#f7f3ea] p-8 space-y-5">
          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.15em] text-[#b85d3b]">
              Entrepreneurial Track Record
            </span>
            <h2 className="text-2xl font-display font-bold text-[#16231d]">
              Independent Venture Track Record Backing SoapBatchBudget.com
            </h2>
          </div>
          <p className="text-sm text-[#2b3b34] leading-relaxed">
            Beyond running niche costing tools for handmade studios, Charlie
            Lingan is a seasoned digital entrepreneur and brand builder with a
            documented history of launching and scaling commercial ventures. His
            hands-on operational experience spans three established brands:
          </p>
          <ul className="space-y-3 text-sm">
            <li className="rounded-2xl bg-white border border-[#e4ddd0] p-4">
              <span className="block font-display font-bold text-[#16231d]">
                You Minox
              </span>
              <span className="text-[#4b5a53]">
                Specialized personal-care and digital commerce brand built on
                disciplined unit-cost control and direct-to-consumer education.
              </span>
            </li>
            <li className="rounded-2xl bg-white border border-[#e4ddd0] p-4">
              <span className="block font-display font-bold text-[#16231d]">
                Venzzio
              </span>
              <span className="text-[#4b5a53]">
                Consumer-focused commercial venture applying structured pricing
                architecture, supplier sourcing, and sustainable retail margins.
              </span>
            </li>
            <li className="rounded-2xl bg-white border border-[#e4ddd0] p-4">
              <span className="block font-display font-bold text-[#16231d]">
                Proflimsa
              </span>
              <span className="text-[#4b5a53]">
                Operational enterprise focused on formulation standards, supply
                efficiency, and consistent batch-level quality assurance.
              </span>
            </li>
          </ul>
        </article>
      </section>

      {/* Contextual Founder Reference + Direct Contact Band */}
      <section className="grid md:grid-cols-12 gap-6">
        <div className="md:col-span-6 rounded-3xl border border-[#e4ddd0] bg-white p-8 space-y-4">
          <h2 className="text-2xl font-display font-bold text-[#16231d]">
            Founder Portfolio Beyond Soap Batch Economics
          </h2>
          <p className="text-sm sm:text-base text-[#2b3b34] leading-relaxed">
            Makers, partners, and readers interested in the broader network of
            digital publications, unit-economics tools, and e-commerce projects
            led by our founder can explore the official personal hub of{" "}
            <a
              href="https://charlielingan.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#2d5a43] underline decoration-[#b85d3b] decoration-2 underline-offset-4 hover:text-[#1e4230] transition"
            >
              Charlie Lingan
            </a>
            , where his ongoing publishing work and entrepreneurial background
            are documented directly.
          </p>
        </div>

        <div className="md:col-span-6 rounded-3xl border border-[#d6cbb8] bg-[#f2ede2] p-8 space-y-4">
          <h2 className="text-2xl font-display font-bold text-[#16231d]">
            Reach the SoapBatchBudget.com Publisher Directly
          </h2>
          <p className="text-sm sm:text-base text-[#2b3b34] leading-relaxed">
            Whether you spotted a costing formula adjustment, want us to test a
            specific silicone loaf mold or 0.01g scale, have a privacy or legal
            request, or would like to discuss commercial collaboration on{" "}
            {SITE_DOMAIN}, write directly to our official publisher inbox:
          </p>
          <div className="pt-1">
            <a
              href="mailto:info@charlielingan.com"
              className="inline-flex items-center rounded-xl bg-[#b85d3b] px-5 py-3 text-sm font-semibold text-white hover:bg-[#9a492b] transition"
            >
              info@charlielingan.com
            </a>
          </div>
          <p className="text-xs text-[#4b5a53]">
            Review our{" "}
            <Link
              href="/legal-notice/"
              className="underline text-[#2d5a43] font-medium"
            >
              Legal Notice
            </Link>{" "}
            and{" "}
            <Link
              href="/privacy-policy/"
              className="underline text-[#2d5a43] font-medium"
            >
              Privacy Policy
            </Link>{" "}
            for full compliance details.
          </p>
        </div>
      </section>
    </div>
  );
}
