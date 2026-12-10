"use client";

import { useEffect, useState } from "react";
import {
  type AmazonStoreRegion,
  buildAmazonSearchUrl,
  detectUserAmazonRegion,
} from "@/lib/amazon";
import type { ProductReviewItem } from "@/lib/articles";

export default function TransactionalProductCards({
  products,
}: {
  products: ProductReviewItem[];
}) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const storeLabel = region === "ES" ? "Amazon.es" : "Amazon.com";

  return (
    <div className="space-y-6 my-8">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-[#4b5a53]">
          Hands-On Studio Specs &amp; Price Checks ({storeLabel})
        </p>
        <div className="inline-flex items-center gap-1 rounded-full bg-[#f2ede2] border border-[#dcd4c6] p-0.5">
          <button
            type="button"
            onClick={() => setRegion("US")}
            className={`px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer ${
              region === "US" ? "bg-[#16231d] text-white" : "text-[#4b5a53]"
            }`}
          >
            US Store
          </button>
          <button
            type="button"
            onClick={() => setRegion("ES")}
            className={`px-2.5 py-1 rounded-full text-xs font-semibold cursor-pointer ${
              region === "ES" ? "bg-[#16231d] text-white" : "text-[#4b5a53]"
            }`}
          >
            Spain Store
          </button>
        </div>
      </div>

      {products.map((p) => (
        <article
          key={p.rank}
          id={`pick-${p.rank}`}
          className="rounded-3xl border border-[#e4ddd0] bg-white p-6 sm:p-7 shadow-sm"
        >
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 pb-4 border-b border-[#efe9dc]">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-[#16231d] text-[#faf8f3] text-xs font-bold">
                  #{p.rank}
                </span>
                <span className="rounded-full bg-[#e9f2ec] text-[#1e4230] text-xs font-semibold px-3 py-0.5">
                  {p.badge}
                </span>
                <span className="rounded-full bg-[#f2ede2] text-[#4b5a53] text-xs font-medium px-3 py-0.5">
                  {p.priceTier}
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-display font-semibold text-[#16231d] mt-2.5">
                {p.name}
              </h3>
              <p className="text-sm text-[#2d5a43] font-medium mt-1">
                Best For: {p.bestFor}
              </p>
            </div>

            <a
              href={buildAmazonSearchUrl(p.amazonQueryUS, p.amazonQueryES, region)}
              target="_blank"
              rel="nofollow sponsored"
              className="shrink-0 inline-flex items-center justify-center rounded-xl bg-[#b85d3b] hover:bg-[#9a492b] text-white text-sm font-semibold px-5 py-3 transition"
            >
              Check Price on {storeLabel} →
            </a>
          </div>

          <p className="mt-4 text-[15px] leading-relaxed text-[#26352e]">
            {p.analysis}
          </p>

          <div className="mt-5 grid md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-[#faf8f3] border border-[#ebe4d7] p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#16231d] mb-2">
                Key Workshop Specs
              </h4>
              <ul className="space-y-1.5 text-xs text-[#3a4a43]">
                {p.keySpecs.map((s) => (
                  <li key={s} className="flex items-start gap-1.5">
                    <span className="text-[#2d5a43] font-bold">▪</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#f3f9f5] border border-[#d6e8dc] p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#1e4230] mb-2">
                Pros
              </h4>
              <ul className="space-y-1.5 text-xs text-[#263f31]">
                {p.pros.map((pro) => (
                  <li key={pro} className="flex items-start gap-1.5">
                    <span className="text-[#2d5a43] font-bold">+</span>
                    <span>{pro}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl bg-[#fdf5f2] border border-[#f0d8ce] p-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#9a492b] mb-2">
                Cons
              </h4>
              <ul className="space-y-1.5 text-xs text-[#5c3021]">
                {p.cons.map((con) => (
                  <li key={con} className="flex items-start gap-1.5">
                    <span className="text-[#b85d3b] font-bold">−</span>
                    <span>{con}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
