"use client";

import { useEffect, useState } from "react";
import {
  type AmazonProductRecommendation,
  type AmazonStoreRegion,
  AMAZON_TAG_ES,
  AMAZON_TAG_US,
  buildAmazonSearchUrl,
  buildAmazonUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";

interface AmazonAffiliateBoxProps {
  heading: string;
  items: AmazonProductRecommendation[];
  customSearchQueryUS?: string;
  customSearchQueryES?: string;
}

export default function AmazonAffiliateBox({
  heading,
  items,
  customSearchQueryUS,
  customSearchQueryES,
}: AmazonAffiliateBoxProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const activeTag = region === "ES" ? AMAZON_TAG_ES : AMAZON_TAG_US;
  const storeName = region === "ES" ? "Amazon.es" : "Amazon.com";

  return (
    <aside className="my-10 rounded-3xl border border-[#dcd4c6] bg-[#f7f3ea] p-6 sm:p-7">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-4 border-b border-[#e4ddd0]">
        <div>
          <span className="inline-block text-[11px] font-bold uppercase tracking-[0.14em] text-[#b85d3b]">
            Workshop Equipment Picks · {storeName}
          </span>
          <h3 className="text-xl font-display font-semibold text-[#16231d] mt-1">
            {heading}
          </h3>
        </div>

        <div className="inline-flex items-center gap-1 rounded-full bg-white border border-[#dcd4c6] p-1 self-start">
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
              region === "US"
                ? "bg-[#16231d] text-[#faf8f3]"
                : "text-[#4b5a53] hover:text-[#16231d]"
            }`}
          >
            Amazon US
          </button>
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`px-3 py-1 rounded-full text-xs font-semibold transition cursor-pointer ${
              region === "ES"
                ? "bg-[#16231d] text-[#faf8f3]"
                : "text-[#4b5a53] hover:text-[#16231d]"
            }`}
          >
            Amazon ES
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-4 mt-5">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-2xl border border-[#e4ddd0] bg-white p-5 flex flex-col justify-between shadow-sm"
          >
            <div>
              <span className="inline-block rounded-full bg-[#e9f2ec] text-[#1e4230] text-[11px] font-semibold px-2.5 py-0.5">
                {item.badge}
              </span>
              <h4 className="font-display font-semibold text-base text-[#16231d] mt-2.5 leading-snug">
                {item.title}
              </h4>
              <p className="text-xs text-[#4b5a53] mt-1.5 leading-relaxed">
                {item.subtitle}
              </p>
              <ul className="mt-3 space-y-1.5 text-xs text-[#2b3b34]">
                {item.features.map((f) => (
                  <li key={f} className="flex items-start gap-1.5">
                    <span className="text-[#2d5a43] font-bold">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={buildAmazonUrl(item, region)}
              target="_blank"
              rel="nofollow sponsored"
              className="mt-5 inline-flex items-center justify-center w-full rounded-xl bg-[#b85d3b] hover:bg-[#9a492b] text-white text-xs font-semibold px-4 py-2.5 transition"
            >
              {item.ctaLabel} →
            </a>
          </div>
        ))}
      </div>

      {customSearchQueryUS && customSearchQueryES && (
        <div className="mt-4 pt-3 border-t border-[#e4ddd0] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#4b5a53]">
          <span>
            Affiliate Disclosure: As an Amazon Associate ({activeTag}), SoapBatchBudget.com earns from qualifying purchases at no extra cost to you.
          </span>
          <a
            href={buildAmazonSearchUrl(customSearchQueryUS, customSearchQueryES, region)}
            target="_blank"
            rel="nofollow sponsored"
            className="font-semibold text-[#2d5a43] hover:underline shrink-0"
          >
            Browse more on {storeName} →
          </a>
        </div>
      )}
    </aside>
  );
}
