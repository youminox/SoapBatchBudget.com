import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-24 text-center space-y-4">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#b85d3b]">404</p>
      <h1 className="text-4xl font-display font-bold text-[#16231d]">
        Page Not Found
      </h1>
      <p className="text-sm text-[#4b5a53]">
        The soap batch costing guide or gear comparison you requested has moved or does not exist.
      </p>
      <div className="pt-2">
        <Link
          href="/"
          className="inline-flex rounded-full bg-[#2d5a43] text-white text-sm font-semibold px-6 py-2.5 hover:bg-[#1e4230] transition"
        >
          Return to SoapBatchBudget Calculator
        </Link>
      </div>
    </div>
  );
}
