'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  CheckCircle2,
  MessageCircle,
  Printer,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { DOMAIN_RENEWAL_BENCHMARKS, AI_PRICING_META } from '@/data/ai-builder-pricing-2027';
import { CalculatorLeadBridge } from '@/components/CalculatorLeadBridge';
import { getWhatsAppUrl } from '@/lib/site-config';

function fmtInr(n: number): string {
  return '₹' + Math.round(n).toLocaleString('en-IN');
}

export function WebsiteRenewalCheckerClient() {
  const [tld, setTld] = useState<'in' | 'com'>('in');
  const [quotedDomain, setQuotedDomain] = useState<number>(3500);
  const [quotedSsl, setQuotedSsl] = useState<number>(2500);
  const [quotedHosting, setQuotedHosting] = useState<number>(6000);
  const [siteType, setSiteType] = useState<'static' | 'dynamic'>('static');
  const [domainInOwnAccount, setDomainInOwnAccount] = useState<'yes' | 'no' | 'unsure'>('unsure');

  const calc = useMemo(() => {
    const fairDomain =
      tld === 'in'
        ? DOMAIN_RENEWAL_BENCHMARKS.inRetailTypicalInr
        : DOMAIN_RENEWAL_BENCHMARKS.comRetailTypicalInr;
    const fairSsl = DOMAIN_RENEWAL_BENCHMARKS.standardDvSslInr;
    const fairHosting = siteType === 'static' ? 0 : 3600;

    const totalQuoted =
      Math.max(0, quotedDomain) + Math.max(0, quotedSsl) + Math.max(0, quotedHosting);
    const totalFair = fairDomain + fairSsl + fairHosting;
    const overcharge = totalQuoted - totalFair;
    const markupPct = totalFair > 0 ? Math.round((overcharge / totalFair) * 100) : 0;

    const verdict =
      overcharge <= 1000
        ? 'fair'
        : overcharge <= 4000
          ? 'elevated'
          : 'high';

    return {
      fairDomain,
      fairSsl,
      fairHosting,
      totalQuoted,
      totalFair,
      overcharge,
      markupPct,
      verdict,
      threeYearSavings: Math.max(0, overcharge * 3),
    };
  }, [tld, quotedDomain, quotedSsl, quotedHosting, siteType]);

  const summaryText = `Renewal Check (.${tld}, ${siteType}): Quoted ${fmtInr(calc.totalQuoted)}/yr vs Benchmark ${fmtInr(calc.totalFair)}/yr | Diff: ${calc.overcharge >= 0 ? `Overcharge ~${fmtInr(calc.overcharge)}/yr` : 'Within benchmark'} | Own account: ${domainInOwnAccount}`;
  const waUrl = getWhatsAppUrl(
    `[REF:RENEWAL-CHECK] Namaste Vine B Digital, maine Website Renewal Reality Checker run kiya. ${summaryText}. Please advise safe transfer/rebuild step.`
  );

  const reset = () => {
    setTld('in');
    setQuotedDomain(3500);
    setQuotedSsl(2500);
    setQuotedHosting(6000);
    setSiteType('static');
    setDomainInOwnAccount('unsure');
  };

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Inputs */}
        <div className="lg:col-span-6 rounded-2xl border border-white/12 bg-[#0B0E14] p-5 sm:p-7 space-y-5 print:hidden">
          <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
            <h2 className="text-sm sm:text-base font-semibold text-white">
              Enter Developer / Agency Annual Quote (INR)
            </h2>
            <button
              type="button"
              onClick={reset}
              className="inline-flex items-center gap-1 text-xs font-mono text-white/55 hover:text-white cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => setTld('in')}
              className={`rounded-xl border py-2.5 text-xs sm:text-sm font-mono font-semibold cursor-pointer ${
                tld === 'in'
                  ? 'border-[#38BDF8] bg-[#38BDF8]/12 text-white'
                  : 'border-white/10 bg-[#06080F] text-slate-300'
              }`}
            >
              .in Domain (Typ. ₹899)
            </button>
            <button
              type="button"
              onClick={() => setTld('com')}
              className={`rounded-xl border py-2.5 text-xs sm:text-sm font-mono font-semibold cursor-pointer ${
                tld === 'com'
                  ? 'border-[#38BDF8] bg-[#38BDF8]/12 text-white'
                  : 'border-white/10 bg-[#06080F] text-slate-300'
              }`}
            >
              .com Domain (Typ. ₹1,499)
            </button>
          </div>

          <div className="space-y-4">
            <label className="block space-y-1.5">
              <span className="text-xs text-slate-300 flex justify-between">
                <span>Quoted Domain Renewal (₹ / year)</span>
                <span className="font-mono text-white/50">Benchmark: {fmtInr(calc.fairDomain)}</span>
              </span>
              <input
                type="number"
                min={0}
                max={200000}
                value={quotedDomain}
                onChange={(e) => setQuotedDomain(Number(e.target.value) || 0)}
                className="w-full h-11 rounded-xl border border-white/15 bg-[#06080F] px-3.5 text-sm font-mono text-white focus:border-[#38BDF8] focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs text-slate-300 flex justify-between">
                <span>Quoted SSL Certificate Renewal (₹ / year)</span>
                <span className="font-mono text-emerald-400">Benchmark: ₹0 (Free DV SSL)</span>
              </span>
              <input
                type="number"
                min={0}
                max={100000}
                value={quotedSsl}
                onChange={(e) => setQuotedSsl(Number(e.target.value) || 0)}
                className="w-full h-11 rounded-xl border border-white/15 bg-[#06080F] px-3.5 text-sm font-mono text-white focus:border-[#38BDF8] focus:outline-none"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs text-slate-300 flex justify-between">
                <span>Quoted Hosting / Server / AMC Fee (₹ / year)</span>
                <span className="font-mono text-white/50">Benchmark: {fmtInr(calc.fairHosting)}</span>
              </span>
              <input
                type="number"
                min={0}
                max={500000}
                value={quotedHosting}
                onChange={(e) => setQuotedHosting(Number(e.target.value) || 0)}
                className="w-full h-11 rounded-xl border border-white/15 bg-[#06080F] px-3.5 text-sm font-mono text-white focus:border-[#38BDF8] focus:outline-none"
              />
            </label>
          </div>

          <div className="space-y-2">
            <span className="block text-xs text-slate-300">Website Type</span>
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => setSiteType('static')}
                className={`rounded-xl border px-3 py-2 text-left text-xs cursor-pointer ${
                  siteType === 'static'
                    ? 'border-[#38BDF8] bg-[#38BDF8]/12 text-white'
                    : 'border-white/10 bg-[#06080F] text-slate-300'
                }`}
              >
                <span className="font-semibold block">Brochure / Static Site</span>
                <span className="text-[10px] text-white/50">₹0 Cloudflare edge possible</span>
              </button>
              <button
                type="button"
                onClick={() => setSiteType('dynamic')}
                className={`rounded-xl border px-3 py-2 text-left text-xs cursor-pointer ${
                  siteType === 'dynamic'
                    ? 'border-[#38BDF8] bg-[#38BDF8]/12 text-white'
                    : 'border-white/10 bg-[#06080F] text-slate-300'
                }`}
              >
                <span className="font-semibold block">WordPress / DB / App</span>
                <span className="text-[10px] text-white/50">Est. ₹3,600/yr hosting ref</span>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <span className="block text-xs text-slate-300">Is the domain inside your own account?</span>
            <div className="grid grid-cols-3 gap-2">
              {(['yes', 'no', 'unsure'] as const).map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setDomainInOwnAccount(opt)}
                  className={`rounded-lg border py-2 text-xs font-mono uppercase cursor-pointer ${
                    domainInOwnAccount === opt
                      ? 'border-[#38BDF8] bg-[#38BDF8]/12 text-white'
                      : 'border-white/10 bg-[#06080F] text-slate-300'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Printable Breakdown Slip */}
        <div className="lg:col-span-6 rounded-2xl border border-white/15 bg-[#0B0E14] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#38BDF8]">
                Renewal Reality Breakdown Slip
              </p>
              <h3 className="text-lg sm:text-xl font-bold text-white">
                Quoted vs Published India Benchmarks
              </h3>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 font-mono text-[10px] uppercase px-2.5 py-1 rounded-full border ${
                calc.verdict === 'fair'
                  ? 'border-emerald-500/35 bg-emerald-500/12 text-emerald-300'
                  : calc.verdict === 'elevated'
                    ? 'border-amber-400/35 bg-amber-500/12 text-amber-200'
                    : 'border-rose-500/35 bg-rose-500/12 text-rose-300'
              }`}
            >
              {calc.verdict === 'fair' ? (
                <ShieldCheck className="w-3.5 h-3.5" />
              ) : (
                <AlertTriangle className="w-3.5 h-3.5" />
              )}
              {calc.verdict === 'fair'
                ? 'Near Benchmark'
                : calc.verdict === 'elevated'
                  ? 'Elevated Markup'
                  : 'High Overcharge'}
            </span>
          </div>

          <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#06080F]">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="py-2.5 px-3 font-mono text-[10px] uppercase text-[#38BDF8]">Line Item</th>
                  <th className="py-2.5 px-3 font-mono text-[10px] uppercase text-[#38BDF8] text-right">Quoted</th>
                  <th className="py-2.5 px-3 font-mono text-[10px] uppercase text-[#38BDF8] text-right">Benchmark</th>
                  <th className="py-2.5 px-3 font-mono text-[10px] uppercase text-[#38BDF8] text-right">Gap</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/8 font-mono">
                <tr>
                  <td className="py-2.5 px-3 font-sans text-slate-200">.{tld} Domain</td>
                  <td className="py-2.5 px-3 text-right text-white">{fmtInr(quotedDomain)}</td>
                  <td className="py-2.5 px-3 text-right text-emerald-300">{fmtInr(calc.fairDomain)}</td>
                  <td className="py-2.5 px-3 text-right text-rose-300">{fmtInr(quotedDomain - calc.fairDomain)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans text-slate-200">Standard DV SSL</td>
                  <td className="py-2.5 px-3 text-right text-white">{fmtInr(quotedSsl)}</td>
                  <td className="py-2.5 px-3 text-right text-emerald-300">₹0</td>
                  <td className="py-2.5 px-3 text-right text-rose-300">{fmtInr(quotedSsl)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 font-sans text-slate-200">Hosting / Server</td>
                  <td className="py-2.5 px-3 text-right text-white">{fmtInr(quotedHosting)}</td>
                  <td className="py-2.5 px-3 text-right text-emerald-300">{fmtInr(calc.fairHosting)}</td>
                  <td className="py-2.5 px-3 text-right text-rose-300">{fmtInr(quotedHosting - calc.fairHosting)}</td>
                </tr>
                <tr className="bg-white/[0.03] font-bold">
                  <td className="py-3 px-3 font-sans text-white">Total / Year</td>
                  <td className="py-3 px-3 text-right text-white">{fmtInr(calc.totalQuoted)}</td>
                  <td className="py-3 px-3 text-right text-emerald-300">{fmtInr(calc.totalFair)}</td>
                  <td className="py-3 px-3 text-right text-rose-300">
                    {calc.overcharge >= 0 ? `+${fmtInr(calc.overcharge)}` : fmtInr(calc.overcharge)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#06080F] p-4 space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">
              3-Year Potential Markup Savings
            </p>
            <p className="text-2xl sm:text-3xl font-mono font-bold text-emerald-400">
              {fmtInr(calc.threeYearSavings)}
            </p>
            <p className="text-xs text-slate-300 leading-relaxed">
              {domainInOwnAccount !== 'yes'
                ? 'Domain control unclear! Check WHOIS before refusing renewal so your developer does not block transfer.'
                : 'Your domain is in your own account: you can move hosting/SSL anytime without losing ownership.'}
            </p>
          </div>

          <p className="text-[11px] text-white/45 leading-relaxed">
            Benchmarks verified {AI_PRICING_META.lastVerifiedLabel}: .IN Registry wholesale floor ₹500 (typical retail ₹899/yr), .com retail ₹1,499/yr, Let&apos;s Encrypt / Cloudflare DV SSL ₹0. Managed content updates, active maintenance, and EV/OV SSL certificates cost extra legitimately (optional Care AMC: ₹1,999/mo or ₹19,999/yr).
          </p>

          <div className="flex flex-wrap gap-2.5 print:hidden">
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 flex-1 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-4 py-3 transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              Share on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 hover:border-white/35 text-white text-xs sm:text-sm px-4 py-3 cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Print Slip
            </button>
          </div>

          <div className="print:hidden">
            <CalculatorLeadBridge
              source="website-renewal-checker"
              serviceTag="Renewal Overcharge / Rescue"
              summaryText={summaryText}
              heading="Send Renewal Quote for Free Review"
              ctaLabel="Check Safe Transfer / Rebuild Option"
            />
          </div>

          {domainInOwnAccount !== 'yes' && (
            <Link
              href="/blog/domain-developer-ke-naam-par-hai-wapas-kaise-lein"
              className="print:hidden flex items-center gap-2 text-xs text-[#38BDF8] hover:text-white transition-colors"
            >
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              Read: Domain Developer Ke Naam Par Hai? 5-Step Recovery Guide
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
