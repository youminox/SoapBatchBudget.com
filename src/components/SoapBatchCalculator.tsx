"use client";

import { useMemo, useState } from "react";
import OpenChatButton from "./OpenChatButton";

interface Preset {
  label: string;
  desc: string;
  oilsLyeCost: number;
  fragranceCost: number;
  packagingCost: number;
  laborMinutes: number;
  hourlyRate: number;
  overheadPerBatch: number;
  totalBarsCut: number;
  sellableBars: number;
  wholesaleMult: number;
  retailMult: number;
  channelFeePct: number;
}

const PRESETS: Preset[] = [
  {
    label: "10-Bar Cold Process Loaf",
    desc: "Standard 42 oz silicone mold",
    oilsLyeCost: 11.4,
    fragranceCost: 5.2,
    packagingCost: 3.1,
    laborMinutes: 45,
    hourlyRate: 20,
    overheadPerBatch: 3.5,
    totalBarsCut: 11,
    sellableBars: 10,
    wholesaleMult: 2.2,
    retailMult: 4.2,
    channelFeePct: 2.9,
  },
  {
    label: "18-Bar Production Loaf",
    desc: "5 lb loaf mold + multi-wire cutter",
    oilsLyeCost: 18.5,
    fragranceCost: 8.6,
    packagingCost: 4.9,
    laborMinutes: 55,
    hourlyRate: 22,
    overheadPerBatch: 4.5,
    totalBarsCut: 19,
    sellableBars: 18,
    wholesaleMult: 2.2,
    retailMult: 4.0,
    channelFeePct: 2.9,
  },
  {
    label: "36-Bar Wholesale Slab",
    desc: "10 lb commercial wooden slab mold",
    oilsLyeCost: 33.0,
    fragranceCost: 14.8,
    packagingCost: 8.4,
    laborMinutes: 80,
    hourlyRate: 22,
    overheadPerBatch: 6.5,
    totalBarsCut: 38,
    sellableBars: 36,
    wholesaleMult: 2.1,
    retailMult: 4.0,
    channelFeePct: 5.0,
  },
  {
    label: "Goat Milk & Essential Oil",
    desc: "Premium botanical retail batch",
    oilsLyeCost: 16.8,
    fragranceCost: 12.4,
    packagingCost: 4.8,
    laborMinutes: 60,
    hourlyRate: 22,
    overheadPerBatch: 4.0,
    totalBarsCut: 12,
    sellableBars: 11,
    wholesaleMult: 2.3,
    retailMult: 4.4,
    channelFeePct: 9.5,
  },
];

const CHANNELS = [
  { label: "Craft Fair / Square POS (2.6%)", fee: 2.6 },
  { label: "Shopify Direct (2.9%)", fee: 2.9 },
  { label: "Etsy Marketplace (~9.5%)", fee: 9.5 },
  { label: "Faire Wholesale (15%)", fee: 15.0 },
];

export default function SoapBatchCalculator() {
  const [oilsLyeCost, setOilsLyeCost] = useState(18.5);
  const [fragranceCost, setFragranceCost] = useState(8.6);
  const [packagingCost, setPackagingCost] = useState(4.9);
  const [laborMinutes, setLaborMinutes] = useState(55);
  const [hourlyRate, setHourlyRate] = useState(22);
  const [overheadPerBatch, setOverheadPerBatch] = useState(4.5);
  const [totalBarsCut, setTotalBarsCut] = useState(19);
  const [sellableBars, setSellableBars] = useState(18);
  const [wholesaleMult, setWholesaleMult] = useState(2.2);
  const [retailMult, setRetailMult] = useState(4.0);
  const [channelFeePct, setChannelFeePct] = useState(2.9);

  const applyPreset = (p: Preset) => {
    setOilsLyeCost(p.oilsLyeCost);
    setFragranceCost(p.fragranceCost);
    setPackagingCost(p.packagingCost);
    setLaborMinutes(p.laborMinutes);
    setHourlyRate(p.hourlyRate);
    setOverheadPerBatch(p.overheadPerBatch);
    setTotalBarsCut(p.totalBarsCut);
    setSellableBars(p.sellableBars);
    setWholesaleMult(p.wholesaleMult);
    setRetailMult(p.retailMult);
    setChannelFeePct(p.channelFeePct);
  };

  const results = useMemo(() => {
    const safeSellable = Math.max(1, sellableBars);
    const safeCut = Math.max(safeSellable, totalBarsCut);
    const laborCost = (laborMinutes / 60) * hourlyRate;
    const laborAndOverhead = laborCost + overheadPerBatch;
    const totalBatchCost = oilsLyeCost + fragranceCost + packagingCost + laborAndOverhead;

    const trueUnitCost = totalBatchCost / safeSellable;
    const rawCutUnitCost = totalBatchCost / safeCut;
    const trimLossPenaltyPerBar = Math.max(0, trueUnitCost - rawCutUnitCost);

    const pctOils = totalBatchCost > 0 ? (oilsLyeCost / totalBatchCost) * 100 : 0;
    const pctFragrance = totalBatchCost > 0 ? (fragranceCost / totalBatchCost) * 100 : 0;
    const pctPackaging = totalBatchCost > 0 ? (packagingCost / totalBatchCost) * 100 : 0;
    const pctLaborOver = totalBatchCost > 0 ? (laborAndOverhead / totalBatchCost) * 100 : 0;

    const wholesalePrice = trueUnitCost * wholesaleMult;
    const wholesaleFee = wholesalePrice * (channelFeePct / 100);
    const wholesaleNetPerBar = wholesalePrice - trueUnitCost - wholesaleFee;
    const wholesaleMarginPct = wholesalePrice > 0 ? (wholesaleNetPerBar / wholesalePrice) * 100 : 0;
    const wholesaleBatchRev = wholesalePrice * safeSellable;
    const wholesaleBatchProfit = wholesaleNetPerBar * safeSellable;
    const wholesaleBreakEven =
      wholesalePrice - wholesaleFee > 0
        ? Math.ceil(totalBatchCost / (wholesalePrice - wholesaleFee))
        : safeSellable;

    const retailPrice = trueUnitCost * retailMult;
    const retailFee = retailPrice * (channelFeePct / 100);
    const retailNetPerBar = retailPrice - trueUnitCost - retailFee;
    const retailMarginPct = retailPrice > 0 ? (retailNetPerBar / retailPrice) * 100 : 0;
    const retailBatchRev = retailPrice * safeSellable;
    const retailBatchProfit = retailNetPerBar * safeSellable;
    const retailBreakEven =
      retailPrice - retailFee > 0
        ? Math.ceil(totalBatchCost / (retailPrice - retailFee))
        : safeSellable;

    return {
      laborCost,
      laborAndOverhead,
      totalBatchCost,
      trueUnitCost,
      trimLossPenaltyPerBar,
      unsellableBars: safeCut - safeSellable,
      pctOils,
      pctFragrance,
      pctPackaging,
      pctLaborOver,
      wholesalePrice,
      wholesaleFee,
      wholesaleNetPerBar,
      wholesaleMarginPct,
      wholesaleBatchRev,
      wholesaleBatchProfit,
      wholesaleBreakEven,
      retailPrice,
      retailFee,
      retailNetPerBar,
      retailMarginPct,
      retailBatchRev,
      retailBatchProfit,
      retailBreakEven,
    };
  }, [
    oilsLyeCost,
    fragranceCost,
    packagingCost,
    laborMinutes,
    hourlyRate,
    overheadPerBatch,
    totalBarsCut,
    sellableBars,
    wholesaleMult,
    retailMult,
    channelFeePct,
  ]);

  const fmt = (n: number) => `$${n.toFixed(2)}`;

  return (
    <section
      id="calculator"
      className="rounded-3xl border border-[#dcd4c6] bg-white shadow-[0_20px_60px_-24px_rgba(22,35,29,0.14)] overflow-hidden"
    >
      <div className="bg-[#16231d] px-6 py-5 text-[#faf8f3] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9ec7b0]">
            Interactive Batch Costing Engine
          </p>
          <h2 className="text-xl sm:text-2xl font-display font-semibold mt-0.5">
            Soap Batch Cost &amp; Retail vs. Wholesale Pricing Calculator
          </h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => applyPreset(p)}
              className="text-xs px-3 py-1.5 rounded-full border border-[#3a5547] bg-[#1f332a] hover:bg-[#2d5a43] text-[#eef5f0] transition cursor-pointer"
              title={p.desc}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-0">
        {/* Left Inputs */}
        <div className="lg:col-span-6 p-6 sm:p-7 border-b lg:border-b-0 lg:border-r border-[#e4ddd0] space-y-5">
          <div className="grid sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4b5a53]">
                Base Oils, Butters, Lye &amp; Clays ($)
              </span>
              <input
                type="number"
                min={0}
                step={0.1}
                value={oilsLyeCost}
                onChange={(e) => setOilsLyeCost(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1.5 w-full rounded-xl border border-[#d6cdbd] bg-[#faf8f3] px-3.5 py-2.5 text-sm font-semibold text-[#16231d] focus:outline-none focus:ring-2 focus:ring-[#2d5a43]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4b5a53]">
                Fragrance / Essential Oils ($)
              </span>
              <input
                type="number"
                min={0}
                step={0.1}
                value={fragranceCost}
                onChange={(e) => setFragranceCost(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1.5 w-full rounded-xl border border-[#d6cdbd] bg-[#faf8f3] px-3.5 py-2.5 text-sm font-semibold text-[#16231d] focus:outline-none focus:ring-2 focus:ring-[#2d5a43]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4b5a53]">
                Packaging, Boxes &amp; Labels ($)
              </span>
              <input
                type="number"
                min={0}
                step={0.1}
                value={packagingCost}
                onChange={(e) => setPackagingCost(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1.5 w-full rounded-xl border border-[#d6cdbd] bg-[#faf8f3] px-3.5 py-2.5 text-sm font-semibold text-[#16231d] focus:outline-none focus:ring-2 focus:ring-[#2d5a43]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4b5a53]">
                Studio Overhead Share / Batch ($)
              </span>
              <input
                type="number"
                min={0}
                step={0.25}
                value={overheadPerBatch}
                onChange={(e) => setOverheadPerBatch(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1.5 w-full rounded-xl border border-[#d6cdbd] bg-[#faf8f3] px-3.5 py-2.5 text-sm font-semibold text-[#16231d] focus:outline-none focus:ring-2 focus:ring-[#2d5a43]"
              />
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-1 border-t border-[#efe9dc]">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4b5a53]">
                Direct Labor (Minutes / Batch)
              </span>
              <input
                type="number"
                min={0}
                step={5}
                value={laborMinutes}
                onChange={(e) => setLaborMinutes(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1.5 w-full rounded-xl border border-[#d6cdbd] bg-[#faf8f3] px-3.5 py-2.5 text-sm font-semibold text-[#16231d] focus:outline-none focus:ring-2 focus:ring-[#2d5a43]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4b5a53]">
                Maker Hourly Rate ($/hr)
              </span>
              <input
                type="number"
                min={0}
                step={1}
                value={hourlyRate}
                onChange={(e) => setHourlyRate(Math.max(0, Number(e.target.value) || 0))}
                className="mt-1.5 w-full rounded-xl border border-[#d6cdbd] bg-[#faf8f3] px-3.5 py-2.5 text-sm font-semibold text-[#16231d] focus:outline-none focus:ring-2 focus:ring-[#2d5a43]"
              />
            </label>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 pt-1 border-t border-[#efe9dc]">
            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#4b5a53]">
                Total Bars Cut (Incl. Ends)
              </span>
              <input
                type="number"
                min={1}
                step={1}
                value={totalBarsCut}
                onChange={(e) => {
                  const v = Math.max(1, Number(e.target.value) || 1);
                  setTotalBarsCut(v);
                  if (sellableBars > v) setSellableBars(v);
                }}
                className="mt-1.5 w-full rounded-xl border border-[#d6cdbd] bg-[#faf8f3] px-3.5 py-2.5 text-sm font-semibold text-[#16231d] focus:outline-none focus:ring-2 focus:ring-[#2d5a43]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#2d5a43]">
                Sellable Cured Bars (Final Yield)
              </span>
              <input
                type="number"
                min={1}
                max={totalBarsCut}
                step={1}
                value={sellableBars}
                onChange={(e) =>
                  setSellableBars(Math.max(1, Math.min(totalBarsCut, Number(e.target.value) || 1)))
                }
                className="mt-1.5 w-full rounded-xl border-2 border-[#2d5a43] bg-[#f4faf6] px-3.5 py-2.5 text-sm font-bold text-[#16231d] focus:outline-none"
              />
            </label>
          </div>

          <div className="grid sm:grid-cols-3 gap-3 pt-2 border-t border-[#efe9dc]">
            <label className="block">
              <span className="text-xs font-semibold text-[#4b5a53]">
                Wholesale ({wholesaleMult.toFixed(1)}x)
              </span>
              <input
                type="range"
                min={1.8}
                max={3.0}
                step={0.1}
                value={wholesaleMult}
                onChange={(e) => setWholesaleMult(Number(e.target.value))}
                className="mt-2 w-full accent-[#2d5a43]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-[#4b5a53]">
                Retail ({retailMult.toFixed(1)}x)
              </span>
              <input
                type="range"
                min={3.0}
                max={5.5}
                step={0.1}
                value={retailMult}
                onChange={(e) => setRetailMult(Number(e.target.value))}
                className="mt-2 w-full accent-[#b85d3b]"
              />
            </label>

            <label className="block">
              <span className="text-xs font-semibold text-[#4b5a53]">Channel Fee</span>
              <select
                value={channelFeePct}
                onChange={(e) => setChannelFeePct(Number(e.target.value))}
                className="mt-1 w-full rounded-lg border border-[#d6cdbd] bg-[#faf8f3] px-2.5 py-1.5 text-xs font-medium text-[#16231d]"
              >
                {CHANNELS.map((c) => (
                  <option key={c.label} value={c.fee}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        {/* Right Live Output */}
        <div className="lg:col-span-6 p-6 sm:p-7 bg-[#fbf9f5] flex flex-col justify-between space-y-5">
          <div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#16231d] text-[#faf8f3] p-4">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#9ec7b0] font-semibold">
                  True Unit Cost / Sellable Bar
                </p>
                <p className="text-3xl font-display font-bold mt-1">
                  {fmt(results.trueUnitCost)}
                </p>
                <p className="text-xs text-[#c5d6cc] mt-1">
                  Total Batch COGS: {fmt(results.totalBatchCost)}
                </p>
              </div>

              <div className="rounded-2xl border border-[#e4ddd0] bg-white p-4">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#4b5a53] font-semibold">
                  Trim &amp; End-Cut Impact
                </p>
                <p className="text-2xl font-display font-bold text-[#b85d3b] mt-1">
                  +{fmt(results.trimLossPenaltyPerBar)}/bar
                </p>
                <p className="text-xs text-[#4b5a53] mt-1">
                  {results.unsellableBars} unsellable bar{results.unsellableBars === 1 ? "" : "s"} absorbed into yield
                </p>
              </div>
            </div>

            {/* Stacked Cost Share Bar */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#4b5a53] mb-1.5">
                <span>Batch Cost Composition</span>
                <span>100% of {fmt(results.totalBatchCost)}</span>
              </div>
              <div className="h-3.5 w-full rounded-full overflow-hidden flex bg-[#e9e3d7]">
                <div
                  style={{ width: `${results.pctOils}%` }}
                  className="bg-[#2d5a43]"
                  title={`Oils & Lye: ${results.pctOils.toFixed(1)}%`}
                />
                <div
                  style={{ width: `${results.pctFragrance}%` }}
                  className="bg-[#b85d3b]"
                  title={`Fragrance: ${results.pctFragrance.toFixed(1)}%`}
                />
                <div
                  style={{ width: `${results.pctPackaging}%` }}
                  className="bg-[#c89b3c]"
                  title={`Packaging: ${results.pctPackaging.toFixed(1)}%`}
                />
                <div
                  style={{ width: `${results.pctLaborOver}%` }}
                  className="bg-[#4b5a53]"
                  title={`Labor & Overhead: ${results.pctLaborOver.toFixed(1)}%`}
                />
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2 text-[11px] text-[#4b5a53]">
                <span className="flex items-center gap-1.5">
                  <i className="w-2.5 h-2.5 rounded-full bg-[#2d5a43] inline-block" />
                  Oils/Lye {results.pctOils.toFixed(0)}%
                </span>
                <span className="flex items-center gap-1.5">
                  <i className="w-2.5 h-2.5 rounded-full bg-[#b85d3b] inline-block" />
                  Scent {results.pctFragrance.toFixed(0)}%
                </span>
                <span className="flex items-center gap-1.5">
                  <i className="w-2.5 h-2.5 rounded-full bg-[#c89b3c] inline-block" />
                  Pack {results.pctPackaging.toFixed(0)}%
                </span>
                <span className="flex items-center gap-1.5">
                  <i className="w-2.5 h-2.5 rounded-full bg-[#4b5a53] inline-block" />
                  Labor {results.pctLaborOver.toFixed(0)}%
                </span>
              </div>
            </div>

            {/* Retail vs Wholesale Comparison Table */}
            <div className="mt-5 rounded-2xl border border-[#e4ddd0] bg-white overflow-hidden">
              <table className="w-full text-xs sm:text-sm">
                <thead>
                  <tr className="bg-[#f2ede2] text-[#16231d] border-b border-[#e4ddd0]">
                    <th className="py-2.5 px-3 text-left font-semibold">Pricing Metric</th>
                    <th className="py-2.5 px-3 text-right font-semibold text-[#2d5a43]">
                      Wholesale ({wholesaleMult.toFixed(1)}x)
                    </th>
                    <th className="py-2.5 px-3 text-right font-semibold text-[#b85d3b]">
                      Retail ({retailMult.toFixed(1)}x)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#efe9dc]">
                  <tr>
                    <td className="py-2 px-3 text-[#4b5a53]">Suggested Price / Bar</td>
                    <td className="py-2 px-3 text-right font-bold text-[#16231d]">
                      {fmt(results.wholesalePrice)}
                    </td>
                    <td className="py-2 px-3 text-right font-bold text-[#16231d]">
                      {fmt(results.retailPrice)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 text-[#4b5a53]">Channel Fee ({channelFeePct}%)</td>
                    <td className="py-2 px-3 text-right text-[#4b5a53]">
                      -{fmt(results.wholesaleFee)}
                    </td>
                    <td className="py-2 px-3 text-right text-[#4b5a53]">
                      -{fmt(results.retailFee)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 text-[#4b5a53]">Net Profit / Bar</td>
                    <td className="py-2 px-3 text-right font-semibold text-[#2d5a43]">
                      {fmt(results.wholesaleNetPerBar)} ({results.wholesaleMarginPct.toFixed(1)}%)
                    </td>
                    <td className="py-2 px-3 text-right font-semibold text-[#b85d3b]">
                      {fmt(results.retailNetPerBar)} ({results.retailMarginPct.toFixed(1)}%)
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 text-[#4b5a53]">Full Batch Net Profit</td>
                    <td className="py-2 px-3 text-right font-bold text-[#16231d]">
                      {fmt(results.wholesaleBatchProfit)}
                    </td>
                    <td className="py-2 px-3 text-right font-bold text-[#16231d]">
                      {fmt(results.retailBatchProfit)}
                    </td>
                  </tr>
                  <tr>
                    <td className="py-2 px-3 text-[#4b5a53]">Break-Even Bars Sold</td>
                    <td className="py-2 px-3 text-right font-medium text-[#16231d]">
                      {results.wholesaleBreakEven} of {sellableBars} bars
                    </td>
                    <td className="py-2 px-3 text-right font-medium text-[#16231d]">
                      {results.retailBreakEven} of {sellableBars} bars
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#e4ddd0]">
            <p className="text-xs text-[#4b5a53]">
              {results.wholesaleMarginPct < 35
                ? "Warning: Wholesale margin is below 35%. Trim fragrance/packaging cost or raise your wholesale floor."
                : "Healthy margin profile: both wholesale and retail tiers clear standard studio overhead hurdles."}
            </p>
            <OpenChatButton
              label="Audit My Batch With AI"
              prompt={`My soap batch costs $${results.totalBatchCost.toFixed(2)} for ${sellableBars} sellable bars ($${results.trueUnitCost.toFixed(2)}/bar). Should I price wholesale at $${results.wholesalePrice.toFixed(2)} and retail at $${results.retailPrice.toFixed(2)}?`}
              className="shrink-0 inline-flex items-center justify-center rounded-full bg-[#2d5a43] hover:bg-[#1e4230] text-white text-xs font-semibold px-4 py-2 transition cursor-pointer"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
