import Link from "next/link";
import { CLUSTERS, SITE_NAME } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[#e4ddd0] bg-[#faf8f3]/95 backdrop-blur">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-xl bg-[#16231d] text-[#faf8f3] flex items-center justify-center font-display font-bold text-lg group-hover:bg-[#2d5a43] transition">
            S
          </span>
          <div className="leading-tight">
            <span className="font-display font-bold text-lg text-[#16231d] block">
              {SITE_NAME}
              <span className="text-[#b85d3b]">.com</span>
            </span>
            <span className="text-[10px] uppercase tracking-[0.14em] text-[#4b5a53] hidden sm:block">
              Batch COGS &amp; Soap Pricing
            </span>
          </div>
        </Link>

        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-5 text-sm font-medium text-[#2c3b34]">
          <Link href="/#calculator" className="hover:text-[#b85d3b] transition">
            Batch Calculator
          </Link>
          <Link href="/#equipment-guides" className="hover:text-[#b85d3b] transition">
            Gear Reviews (50)
          </Link>
          {CLUSTERS.slice(0, 4).map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}/`}
              className="hover:text-[#2d5a43] transition"
            >
              {c.shortName}
            </Link>
          ))}
          <Link href="/about/" className="hover:text-[#2d5a43] transition">
            Methodology
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href="/#calculator"
            className="rounded-full bg-[#2d5a43] hover:bg-[#1e4230] text-white text-xs sm:text-sm font-semibold px-4 py-2 transition"
          >
            Calculate Batch
          </Link>
        </div>
      </div>
    </header>
  );
}
