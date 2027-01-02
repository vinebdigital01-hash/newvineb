'use client';

import React, { useMemo, useState } from 'react';
import { Calculator, MessageCircle, RotateCcw, ShieldCheck } from 'lucide-react';
import {
  AI_BUILDER_PLATFORMS_2027,
  AI_PRICING_META,
  OWNED_NEXTJS_BASELINE,
} from '@/data/ai-builder-pricing-2027';
import { CalculatorLeadBridge } from '@/components/CalculatorLeadBridge';
import { getWhatsAppUrl } from '@/lib/site-config';

function fmtInr(n: number): string {
  return '₹' + Math.round(n).toLocaleString('en-IN');
}

export function AiWebsiteCostCalculatorClient() {
  const [selectedId, setSelectedId] = useState<string>('lovable');
  const [years, setYears] = useState<number>(3);
  const [includeGst, setIncludeGst] = useState<boolean>(true);
  const [extraTopupsMonthlyUsd, setExtraTopupsMonthlyUsd] = useState<number>(0);
  const [includeOptionalVps, setIncludeOptionalVps] = useState<boolean>(false);
  const [ownedTier, setOwnedTier] = useState<'full' | 'starter'>('full');

  const platform = useMemo(
    () =>
      AI_BUILDER_PLATFORMS_2027.find((p) => p.id === selectedId) ??
      AI_BUILDER_PLATFORMS_2027[0],
    [selectedId]
  );

  const calc = useMemo(() => {
    const gstMultiplier = includeGst ? 1 : 1 / 1.18;
    const annualSub = platform.annualInrWithGst * gstMultiplier;
    const yr1Extra = platform.year1DomainHostingInr * gstMultiplier;
    const yr2PlusExtra = platform.yr2PlusRenewalInr * gstMultiplier;

    let aiBuilderTotal = 0;
    for (let y = 1; y <= years; y++) {
      let yearlyCost = annualSub;
      // Hostinger AI promo cliff: Year 4+ jumps to Rs 449/mo + GST (Rs 6,358/yr)
      if (platform.id === 'hostinger-ai' && y >= 4) {
        yearlyCost = 6358 * gstMultiplier;
      }
      const dom = y === 1 ? yr1Extra : yr2PlusExtra;
      aiBuilderTotal += yearlyCost + dom;
    }

    const topupTotal =
      extraTopupsMonthlyUsd *
      12 *
      years *
      AI_PRICING_META.fxUsdToInr *
      (includeGst ? 1.18 : 1);
    const totalPlatformCost = aiBuilderTotal + topupTotal;

    const buildCost =
      ownedTier === 'full'
        ? OWNED_NEXTJS_BASELINE.buildOneTimeInr
        : OWNED_NEXTJS_BASELINE.starterOneTimeInr;
    const domainCost = OWNED_NEXTJS_BASELINE.annualDomainInr * years;
    const vpsCost = includeOptionalVps
      ? OWNED_NEXTJS_BASELINE.optionalBackendVpsYearlyInr * years
      : 0;
    const ownedTotal = buildCost + domainCost + vpsCost;

    const savings = totalPlatformCost - ownedTotal;
    const savingsPct =
      totalPlatformCost > 0 ? Math.round((savings / totalPlatformCost) * 100) : 0;

    return {
      totalPlatformCost,
      aiBuilderSubOnly: aiBuilderTotal,
      topupTotal,
      ownedTotal,
      savings,
      savingsPct,
      avgMonthlyPlatform: totalPlatformCost / (years * 12),
      avgMonthlyOwned: ownedTotal / (years * 12),
    };
  }, [platform, years, includeGst, extraTopupsMonthlyUsd, includeOptionalVps, ownedTier]);

  const maxBar = Math.max(calc.totalPlatformCost, calc.ownedTotal, 1);
  const platformPctWidth = Math.max(8, Math.round((calc.totalPlatformCost / maxBar) * 100));
  const ownedPctWidth = Math.max(8, Math.round((calc.ownedTotal / maxBar) * 100));

  const summaryText = `${platform.shortName} (${years} yr, ${includeGst ? 'w/ 18% GST' : 'ex-GST'}${extraTopupsMonthlyUsd > 0 ? `, +$${extraTopupsMonthlyUsd}/mo topups` : ''}): ${fmtInr(calc.totalPlatformCost)} vs Owned Next.js (${ownedTier === 'full' ? '₹14,999' : '₹9,999'}): ${fmtInr(calc.ownedTotal)} | Diff: ${calc.savings >= 0 ? `Save ${fmtInr(calc.savings)} (${calc.savingsPct}%)` : `${fmtInr(Math.abs(calc.savings))} lower on builder`}`;

  const waUrl = getWhatsAppUrl(
    `[REF:AI-COST] Namaste Vine B Digital, maine AI Website Cost Calculator run kiya. ${summaryText}. Please review whether ₹6,999 finish sprint ya clean Next.js rebuild best hai.`
  );

  const resetAll = () => {
    setSelectedId('lovable');
    setYears(3);
    setIncludeGst(true);
    setExtraTopupsMonthlyUsd(0);
    setIncludeOptionalVps(false);
    setOwnedTier('full');
  };

  return (
    <div className="space-y-8">
      {/* Main Interactive Calculator Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Controls */}
        <div className="lg:col-span-7 rounded-2xl border border-white/12 bg-[#0B0E14] p-5 sm:p-7 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
            <div className="flex items-center gap-2 text-white font-semibold text-sm sm:text-base">
              <Calculator className="w-4 h-4 text-[#38BDF8]" />
              Configure Your AI Website Stack
            </div>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-1 text-xs font-mono text-white/55 hover:text-white transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>

          {/* Platform Picker */}
          <div className="space-y-2.5">
            <label className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
              1. Select AI Builder / Platform
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {AI_BUILDER_PLATFORMS_2027.map((p) => {
                const active = p.id === platform.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setSelectedId(p.id)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#38BDF8] bg-[#38BDF8]/12 text-white'
                        : 'border-white/10 bg-[#06080F] text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <span className="block text-xs sm:text-sm font-semibold leading-tight">
                      {p.shortName}
                    </span>
                    <span className="block font-mono text-[10px] text-white/50 mt-0.5">
                      {fmtInr(p.monthlyInrWithGst)}/mo
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Years Horizon */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs">
              <label className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
                2. Ownership Horizon
              </label>
              <span className="font-mono text-white font-semibold">{years} Year{years > 1 ? 's' : ''}</span>
            </div>
            <div className="flex gap-2">
              {[1, 2, 3, 4, 5].map((y) => (
                <button
                  key={y}
                  type="button"
                  onClick={() => setYears(y)}
                  className={`flex-1 rounded-lg border py-2 text-xs font-mono font-semibold transition-colors cursor-pointer ${
                    years === y
                      ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-white'
                      : 'border-white/10 bg-[#06080F] text-slate-400 hover:border-white/25'
                  }`}
                >
                  {y}Y
                </button>
              ))}
            </div>
          </div>

          {/* Extra Credit Top-ups Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <label
                htmlFor="topup-slider"
                className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]"
              >
                3. Extra Credit Top-Ups (USD / Month)
              </label>
              <span className="font-mono text-white font-semibold">
                ${extraTopupsMonthlyUsd}/mo
              </span>
            </div>
            <input
              id="topup-slider"
              type="range"
              min={0}
              max={60}
              step={5}
              value={extraTopupsMonthlyUsd}
              onChange={(e) => setExtraTopupsMonthlyUsd(Number(e.target.value))}
              className="w-full accent-[#38BDF8] cursor-pointer"
            />
            <p className="text-[11px] text-white/50">
              Covers debug-loop credit packs (e.g. Lovable charges $15 per 50 top-up credits).
            </p>
          </div>

          {/* Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <label className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#06080F] p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeGst}
                onChange={(e) => setIncludeGst(e.target.checked)}
                className="mt-0.5 accent-[#38BDF8]"
              />
              <span className="text-xs text-slate-300 leading-snug">
                <strong className="text-white block">Include 18% GST</strong>
                FX baseline: ₹{AI_PRICING_META.fxUsdToInr}/USD
              </span>
            </label>

            <label className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#06080F] p-3 cursor-pointer">
              <input
                type="checkbox"
                checked={includeOptionalVps}
                onChange={(e) => setIncludeOptionalVps(e.target.checked)}
                className="mt-0.5 accent-[#38BDF8]"
              />
              <span className="text-xs text-slate-300 leading-snug">
                <strong className="text-white block">Add Backend VPS (+₹3,600/yr)</strong>
                Leave OFF for ₹0 static edge hosting
              </span>
            </label>
          </div>

          {/* Owned Tier Comparison */}
          <div className="space-y-2">
            <span className="block font-mono text-[11px] uppercase tracking-[0.14em] text-[#38BDF8]">
              4. Compare Against Vine B Owned Next.js Tier
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setOwnedTier('full')}
                className={`rounded-xl border px-3 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                  ownedTier === 'full'
                    ? 'border-emerald-400/60 bg-emerald-500/12 text-white'
                    : 'border-white/10 bg-[#06080F] text-slate-300'
                }`}
              >
                <span className="font-semibold block">Full Business Site</span>
                <span className="font-mono text-[10px] text-emerald-400">₹14,999 one-time (5-8 pgs)</span>
              </button>
              <button
                type="button"
                onClick={() => setOwnedTier('starter')}
                className={`rounded-xl border px-3 py-2.5 text-left text-xs transition-colors cursor-pointer ${
                  ownedTier === 'starter'
                    ? 'border-emerald-400/60 bg-emerald-500/12 text-white'
                    : 'border-white/10 bg-[#06080F] text-slate-300'
                }`}
              >
                <span className="font-semibold block">Rescue Starter Site</span>
                <span className="font-mono text-[10px] text-emerald-400">₹9,999 one-time (3 pgs)</span>
              </button>
            </div>
          </div>
        </div>

        {/* Live Result Panel */}
        <div className="lg:col-span-5 rounded-2xl border border-white/15 bg-[#0B0E14] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
              {years}-Year Total Cost Verdict
            </span>
            <span className="font-mono text-[10px] text-white/50">
              Lock-In: {platform.lockInLevel}
            </span>
          </div>

          {/* Visual Bar Comparison */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs sm:text-sm font-medium text-slate-300">
                  {platform.name}
                </span>
                <span className="font-mono text-lg sm:text-xl font-bold text-rose-300 tabular-nums">
                  {fmtInr(calc.totalPlatformCost)}
                </span>
              </div>
              <div className="h-3 rounded-full bg-white/8 overflow-hidden">
                <div
                  className="h-full rounded-full bg-rose-400/80 transition-all duration-300"
                  style={{ width: `${platformPctWidth}%` }}
                />
              </div>
              <p className="font-mono text-[10px] text-white/50">
                Avg {fmtInr(calc.avgMonthlyPlatform)}/month
                {extraTopupsMonthlyUsd > 0 ? ` (incl. ${fmtInr(calc.topupTotal)} top-ups)` : ''}
              </p>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-xs sm:text-sm font-medium text-white">
                  Owned Next.js ({ownedTier === 'full' ? '5-8 pgs' : '3 pgs'})
                </span>
                <span className="font-mono text-lg sm:text-xl font-bold text-emerald-400 tabular-nums">
                  {fmtInr(calc.ownedTotal)}
                </span>
              </div>
              <div className="h-3 rounded-full bg-white/8 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-400/90 transition-all duration-300"
                  style={{ width: `${ownedPctWidth}%` }}
                />
              </div>
              <p className="font-mono text-[10px] text-white/50">
                Avg {fmtInr(calc.avgMonthlyOwned)}/month (incl. ₹1,000/yr .in domain)
              </p>
            </div>
          </div>

          {/* Savings Callout */}
          <div
            className={`rounded-xl border p-4 space-y-1 ${
              calc.savings >= 0
                ? 'border-emerald-500/30 bg-emerald-500/10'
                : 'border-amber-500/30 bg-amber-500/10'
            }`}
          >
            <p className="font-mono text-[10px] uppercase tracking-wider text-white/70">
              {calc.savings >= 0 ? `Estimated ${years}-Year Savings` : `Estimated ${years}-Year Difference`}
            </p>
            <p
              className={`text-2xl sm:text-3xl font-bold font-mono tabular-nums ${
                calc.savings >= 0 ? 'text-emerald-300' : 'text-amber-200'
              }`}
            >
              {calc.savings >= 0
                ? `${fmtInr(calc.savings)} (${calc.savingsPct}% Less)`
                : `${fmtInr(Math.abs(calc.savings))} Lower on Promo`}
            </p>
            <p className="text-[11px] text-slate-300 leading-relaxed">
              {platform.id === 'hostinger-ai' && years <= 3
                ? 'Initial 48-mo promo looks cheaper upfront, though Year 4+ jumps 3.2x (₹449/mo + GST) and DB records cannot export.'
                : calc.savings >= 0
                  ? 'With 100% client GitHub, domain, and commercial hosting ownership.'
                  : 'Compare lock-in, SEO controls, and Year 2+ renewal terms alongside subscription cost.'}
            </p>
          </div>

          {/* Key Platform Reality Notes */}
          <div className="rounded-xl border border-white/10 bg-[#06080F] p-4 space-y-2 text-xs text-slate-300 leading-relaxed">
            <p className="font-mono text-[10px] uppercase tracking-wider text-[#38BDF8] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> {platform.shortName} Platform Reality Check
            </p>
            <p><strong className="text-white">Hosting Rule:</strong> {platform.commercialHostingRule}</p>
            <p><strong className="text-white">SEO / Redirects:</strong> {platform.seoAndRedirects}</p>
            <p><strong className="text-white">Export:</strong> {platform.exportReality}</p>
            {platform.notes && <p className="text-amber-200/90">{platform.notes}</p>}
          </div>

          {/* WhatsApp + Lead Bridge */}
          <div className="space-y-3 pt-1">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-5 py-3.5 transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              Share Calculation for Free 5-Min Review
            </a>
            <CalculatorLeadBridge
              source="ai-website-cost-calculator"
              serviceTag="AI Website Cost / Rescue"
              summaryText={summaryText}
              heading="Email / Save This 3-Year Cost Comparison"
              ctaLabel="Save Numbers & Request Fixed Quote"
            />
          </div>
        </div>
      </div>

      {/* Full 9-Platform Comparison Matrix */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            All 9 AI Website Builders: 2027 INR 3-Year Matrix
          </h2>
          <span className="font-mono text-[11px] text-white/55">
            Checked: {AI_PRICING_META.lastVerifiedLabel} · ₹{AI_PRICING_META.fxUsdToInr}/USD + 18% GST
          </span>
        </div>
        <div className="overflow-x-auto rounded-xl border border-white/12 bg-[#0B0E14]">
          <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[760px]">
            <thead>
              <tr className="border-b border-white/12 bg-[#0F141F]">
                <th className="py-3 px-4 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">Platform</th>
                <th className="py-3 px-4 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">Monthly (w/ GST)</th>
                <th className="py-3 px-4 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">3-Yr Total</th>
                <th className="py-3 px-4 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">Lock-In</th>
                <th className="py-3 px-4 font-mono text-[11px] uppercase tracking-wider text-[#38BDF8]">Key SEO / Export Caveat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              <tr className="bg-emerald-500/8">
                <td className="py-3 px-4 font-semibold text-emerald-300">Owned Next.js (Vine B)</td>
                <td className="py-3 px-4 font-mono text-emerald-300">₹14,999 once</td>
                <td className="py-3 px-4 font-mono font-bold text-emerald-300">₹17,999</td>
                <td className="py-3 px-4 font-mono text-emerald-300">Zero</td>
                <td className="py-3 px-4 text-slate-200">100% GitHub + domain ownership, static edge hosting ₹0.</td>
              </tr>
              {AI_BUILDER_PLATFORMS_2027.map((p) => (
                <tr key={p.id} className="hover:bg-white/[0.02] transition-colors">
                  <td className="py-3 px-4 font-semibold text-white">{p.name}</td>
                  <td className="py-3 px-4 font-mono text-slate-300">{fmtInr(p.monthlyInrWithGst)}/mo</td>
                  <td className="py-3 px-4 font-mono font-semibold text-rose-200">{fmtInr(p.threeYearTotalInr)}</td>
                  <td className="py-3 px-4 font-mono text-slate-300">{p.lockInLevel}</td>
                  <td className="py-3 px-4 text-slate-400">{p.exportReality}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-white/45 leading-relaxed">
          {AI_PRICING_META.disclaimer}
        </p>
      </div>
    </div>
  );
}
