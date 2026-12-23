import Link from "next/link";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-[#16231d] text-[#d9e3dd] border-t border-[#263a30] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid md:grid-cols-12 gap-10">
        <div className="md:col-span-4 space-y-3">
          <Link href="/" className="font-display font-bold text-2xl text-[#faf8f3]">
            SoapBatchBudget<span className="text-[#d98462]">.com</span>
          </Link>
          <p className="text-sm text-[#a9bdb2] leading-relaxed">
            Independent batch costing calculator, wholesale vs. retail margin math, and workshop equipment comparisons built for small-batch cold-process, hot-process, and melt-and-pour soapmakers.
          </p>
          <p className="text-xs text-[#839b8e] pt-2">
            As an Amazon Associate (soapbatchbudget-20 / soapbatchbudget-21), {SITE_DOMAIN} earns from qualifying purchases at no additional cost to you.
          </p>
        </div>

        <div className="md:col-span-5">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#9ec7b0] mb-3">
            Topic Silos &amp; Costing Hubs
          </h3>
          <ul className="grid sm:grid-cols-2 gap-2 text-sm">
            {CLUSTERS.map((c) => (
              <li key={c.id}>
                <Link
                  href={`/category/${c.id}/`}
                  className="text-[#c9d9cf] hover:text-white transition"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-xs font-bold uppercase tracking-[0.16em] text-[#9ec7b0] mb-3">
            Trust, Methodology &amp; Legal
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/about/" className="text-[#c9d9cf] hover:text-white transition">
                About Us &amp; Editorial Methodology
              </Link>
            </li>
            <li>
              <Link href="/affiliate-disclosure/" className="text-[#c9d9cf] hover:text-white transition">
                Amazon Affiliate Disclosure
              </Link>
            </li>
            <li>
              <Link href="/privacy-policy/" className="text-[#c9d9cf] hover:text-white transition">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms-of-service/" className="text-[#c9d9cf] hover:text-white transition">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="/legal-notice/" className="text-[#c9d9cf] hover:text-white transition">
                Legal Notice &amp; Contact
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#24382f] py-5 px-4 text-center text-xs text-[#8da397] space-y-1">
        <p>
          © {new Date().getFullYear()} {SITE_DOMAIN}. This website is owned by{" "}
          <Link
            href="/carlos-eden-lingan-borja/"
            className="text-[#c9d9cf] hover:text-white underline underline-offset-2 font-medium transition"
          >
            CARLOS EDEN LINGAN BORJA
          </Link>
          . All rights reserved.
        </p>
      </div>
    </footer>
  );
}
