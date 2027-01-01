'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  Copy,
  MessageCircle,
  Printer,
  RotateCcw,
} from 'lucide-react';
import { CalculatorLeadBridge } from '@/components/CalculatorLeadBridge';
import { getWhatsAppUrl } from '@/lib/site-config';

const DEFAULTS = {
  productCost: 300,
  packingCost: 15,
  miscCost: 5,
  adCost: 10,
  returnCost: 120,
  shippingCost: 50,
  targetProfitPct: 25,
  commissionPct: 0,
  profitBasis: 'cost' as 'cost' | 'selling',
  gstPct: 5,
  simReturnRate: 5,
  estReturnRate: 30,
  estReturnLoss: 400,
};

function fmtInr(n: number): string {
  const rounded = Math.round(n);
  return `${rounded < 0 ? '-' : ''}₹${Math.abs(rounded).toLocaleString('en-IN')}`;
}

export function MeeshoCalculatorClient() {
  const [productCost, setProductCost] = useState(DEFAULTS.productCost);
  const [packingCost, setPackingCost] = useState(DEFAULTS.packingCost);
  const [miscCost, setMiscCost] = useState(DEFAULTS.miscCost);
  const [adCost, setAdCost] = useState(DEFAULTS.adCost);
  const [returnCost, setReturnCost] = useState(DEFAULTS.returnCost);
  const [shippingCost, setShippingCost] = useState(DEFAULTS.shippingCost);
  const [targetProfitPct, setTargetProfitPct] = useState(DEFAULTS.targetProfitPct);
  const [commissionPct, setCommissionPct] = useState(DEFAULTS.commissionPct);
  const [profitBasis, setProfitBasis] = useState<'cost' | 'selling'>(DEFAULTS.profitBasis);
  const [gstPct, setGstPct] = useState(DEFAULTS.gstPct);

  const [estReturnRate, setEstReturnRate] = useState(DEFAULTS.estReturnRate);
  const [estReturnLoss, setEstReturnLoss] = useState(DEFAULTS.estReturnLoss);
  const [simReturnRate, setSimReturnRate] = useState(DEFAULTS.simReturnRate);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const estReturnPerOrder = Math.round((estReturnRate / 100) * estReturnLoss);

  const calc = useMemo(() => {
    const baseExpenses =
      productCost + packingCost + miscCost + adCost + returnCost + shippingCost;
    const commFrac = Math.min(0.95, Math.max(0, commissionPct / 100));
    const profitFrac = Math.max(0, targetProfitPct / 100);

    let preGstPrice = 0;
    let netProfit = 0;

    if (profitBasis === 'cost') {
      netProfit = productCost * profitFrac;
      preGstPrice = (baseExpenses + netProfit) / Math.max(0.05, 1 - commFrac);
    } else {
      const denom = Math.max(0.05, 1 - commFrac - profitFrac);
      preGstPrice = baseExpenses / denom;
      netProfit = preGstPrice * profitFrac;
    }

    const gstAmount = preGstPrice * (gstPct / 100);
    const finalPrice = preGstPrice + gstAmount;
    const trueMarginPct = preGstPrice > 0 ? (netProfit / preGstPrice) * 100 : 0;
    const roiOnCostPct = productCost > 0 ? (netProfit / productCost) * 100 : 0;

    return {
      preGstPrice,
      gstAmount,
      finalPrice,
      netProfit,
      trueMarginPct,
      roiOnCostPct,
      highReturnAlert: productCost > 0 && returnCost / productCost >= 0.35,
    };
  }, [
    productCost,
    packingCost,
    miscCost,
    adCost,
    returnCost,
    shippingCost,
    targetProfitPct,
    commissionPct,
    profitBasis,
    gstPct,
  ]);

  const simulate100Orders = (retPct: number) => {
    const delivered = Math.round(100 * (1 - retPct / 100));
    const returned = 100 - delivered;
    // Per delivered unit gross contribution before return buffer = netProfit + returnCost
    const profitPerDeliveredBeforeBuffer = calc.netProfit + returnCost;
    const totalProfit =
      delivered * profitPerDeliveredBeforeBuffer - returned * Math.max(0, estReturnLoss);
    return { delivered, totalProfit };
  };

  const simCustom = simulate100Orders(simReturnRate);
  const sim10 = simulate100Orders(10);
  const sim20 = simulate100Orders(20);
  const sim30 = simulate100Orders(30);

  const breakdownRows = [
    { label: 'Product Cost', amount: productCost },
    { label: 'Packing & Misc', amount: packingCost + miscCost },
    { label: 'Return Buffer', amount: returnCost },
    { label: 'Meesho Ads', amount: adCost },
    { label: 'Shipping', amount: shippingCost },
    { label: `Product GST (${gstPct}%)`, amount: calc.gstAmount },
    { label: 'Net Profit', amount: calc.netProfit },
  ];

  const dynamicBridgeHeadline =
    calc.highReturnAlert || sim30.totalProfit < 0
      ? 'Return aur margin leakage rokni hai?'
      : 'Meesho catalog aur ads scale karne hain?';

  const whatsappAuditUrl = getWhatsAppUrl(
    `Hi Vine B Digital, mera Meesho hisaab dekhna hai. Product cost ${fmtInr(productCost)}, Return buffer ${fmtInr(returnCost)}, Final selling price ${fmtInr(calc.finalPrice)}, Net profit/order ${fmtInr(calc.netProfit)}.`
  );

  function handleReset() {
    setProductCost(DEFAULTS.productCost);
    setPackingCost(DEFAULTS.packingCost);
    setMiscCost(DEFAULTS.miscCost);
    setAdCost(DEFAULTS.adCost);
    setReturnCost(DEFAULTS.returnCost);
    setShippingCost(DEFAULTS.shippingCost);
    setTargetProfitPct(DEFAULTS.targetProfitPct);
    setCommissionPct(DEFAULTS.commissionPct);
    setProfitBasis(DEFAULTS.profitBasis);
    setGstPct(DEFAULTS.gstPct);
    setEstReturnRate(DEFAULTS.estReturnRate);
    setEstReturnLoss(DEFAULTS.estReturnLoss);
    setSimReturnRate(DEFAULTS.simReturnRate);
    setCopyError(false);
  }

  async function handleCopy() {
    const summary = [
      `Meesho Selling Price Summary (Vine B Digital)`,
      `Product Cost: ${fmtInr(productCost)} | Packing+Misc: ${fmtInr(packingCost + miscCost)}`,
      `Return Buffer: ${fmtInr(returnCost)} | Ads: ${fmtInr(adCost)} | Shipping: ${fmtInr(shippingCost)}`,
      `Pre-GST Selling Price: ${fmtInr(calc.preGstPrice)} | GST (${gstPct}%): ${fmtInr(calc.gstAmount)}`,
      `Final Selling Price (Incl. GST): ${fmtInr(calc.finalPrice)}`,
      `Net Profit / Delivered Order: ${fmtInr(calc.netProfit)} (${calc.trueMarginPct.toFixed(1)}% True Margin)`,
    ].join('\n');

    try {
      if (!navigator.clipboard || typeof navigator.clipboard.writeText !== 'function') {
        throw new Error('Clipboard unavailable');
      }
      await navigator.clipboard.writeText(summary);
      setCopyError(false);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
      setCopyError(true);
      setTimeout(() => setCopyError(false), 2600);
    }
  }

  function handlePrintPdf() {
    window.print();
  }

  const numInputCls =
    'w-full rounded-xl border border-white/[0.12] bg-[#0B0E14] px-3 py-2 text-sm font-mono text-[#F5F5F2] focus:border-white/50 focus:outline-none transition-colors';

  return (
    <div className="space-y-6 my-8">
      {/* Main Calculator Card (Restrained Obsidian Desk + Warm-Ivory Settlement Slip) */}
      <div className="print:hidden rounded-[22px] border border-white/[0.1] bg-[#101218] p-5 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/[0.08] pb-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E95A2]">
              Interactive Tool · Meesho
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#F5F5F2] tracking-[-0.02em] mt-0.5">
              Live Meesho Selling Price &amp; Profit Calculator
            </h2>
            <p className="text-xs text-[#9DA4B2] mt-1">
              Apne SKU ke exact numbers daalein aur live dekhein ki aapka selling price aur asli profit margin kitna banta hai.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5F5F2] hover:bg-white px-3 py-1.5 text-xs font-semibold text-[#0E1015] transition-colors"
            >
              {copied ? (
                <Check className="h-3.5 w-3.5 text-emerald-700" />
              ) : (
                <Copy className="h-3.5 w-3.5" />
              )}
              {copied ? 'Copied' : copyError ? 'Copy failed' : 'Copy Summary'}
            </button>
            <button
              type="button"
              onClick={handlePrintPdf}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.14] bg-white/[0.04] hover:bg-white/[0.08] px-3 py-1.5 text-xs font-medium text-[#F5F5F2] transition-colors"
            >
              <Printer className="h-3.5 w-3.5" />
              Export PDF
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.1] px-3 py-1.5 text-xs font-medium text-[#9DA4B2] hover:text-white transition-colors"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Inputs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div>
            <label className="block text-[11px] font-mono text-[#CBD5E1] mb-1">
              Product Cost Price (₹)
            </label>
            <input
              type="number"
              min={0}
              value={productCost}
              onChange={(e) => setProductCost(Number(e.target.value) || 0)}
              className={numInputCls}
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-[#CBD5E1] mb-1">
              Packing Cost (₹)
            </label>
            <input
              type="number"
              min={0}
              value={packingCost}
              onChange={(e) => setPackingCost(Number(e.target.value) || 0)}
              className={numInputCls}
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-[#CBD5E1] mb-1">
              Misc Kharche (₹)
            </label>
            <input
              type="number"
              min={0}
              value={miscCost}
              onChange={(e) => setMiscCost(Number(e.target.value) || 0)}
              className={numInputCls}
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-[#CBD5E1] mb-1">
              Ad Cost / Order (₹)
            </label>
            <input
              type="number"
              min={0}
              value={adCost}
              onChange={(e) => setAdCost(Number(e.target.value) || 0)}
              className={numInputCls}
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-[#CBD5E1] mb-1">
              Return Cost / Order (₹)
            </label>
            <input
              type="number"
              min={0}
              value={returnCost}
              onChange={(e) => setReturnCost(Number(e.target.value) || 0)}
              className={numInputCls}
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-[#CBD5E1] mb-1">
              Meesho Shipping (₹)
            </label>
            <input
              type="number"
              min={0}
              value={shippingCost}
              onChange={(e) => setShippingCost(Number(e.target.value) || 0)}
              className={numInputCls}
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-[#CBD5E1] mb-1">
              Target Profit (%)
            </label>
            <input
              type="number"
              min={0}
              max={90}
              value={targetProfitPct}
              onChange={(e) => setTargetProfitPct(Number(e.target.value) || 0)}
              className={numInputCls}
            />
          </div>
          <div>
            <label className="block text-[11px] font-mono text-[#CBD5E1] mb-1">
              Commission (%) (Meesho 0%)
            </label>
            <input
              type="number"
              min={0}
              max={50}
              value={commissionPct}
              onChange={(e) => setCommissionPct(Number(e.target.value) || 0)}
              className={numInputCls}
            />
          </div>
        </div>

        {/* Basis & GST */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
          <div>
            <p className="text-[11px] font-mono text-[#8E95A2] mb-1.5">
              Profit Calculation Basis
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setProfitBasis('cost')}
                className={`rounded-xl px-3 py-2 text-xs font-semibold border transition ${
                  profitBasis === 'cost'
                    ? 'border-[#F5F5F2] bg-[#F5F5F2] text-[#0E1015]'
                    : 'border-white/[0.1] bg-[#0B0E14] text-[#9DA4B2] hover:text-white'
                }`}
              >
                Cost Price par (Markup %)
              </button>
              <button
                type="button"
                onClick={() => setProfitBasis('selling')}
                className={`rounded-xl px-3 py-2 text-xs font-semibold border transition ${
                  profitBasis === 'selling'
                    ? 'border-[#F5F5F2] bg-[#F5F5F2] text-[#0E1015]'
                    : 'border-white/[0.1] bg-[#0B0E14] text-[#9DA4B2] hover:text-white'
                }`}
              >
                Selling Price par (Margin %)
              </button>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-mono text-[#8E95A2] mb-1.5">
              GST Rate (HSN ke hisaab se)
            </p>
            <div className="grid grid-cols-4 gap-2">
              {[0, 5, 12, 18].map((rate) => (
                <button
                  key={rate}
                  type="button"
                  onClick={() => setGstPct(rate)}
                  className={`rounded-xl py-2 text-xs font-mono font-semibold border transition ${
                    gstPct === rate
                      ? 'border-[#F5F5F2] bg-[#F5F5F2] text-[#0E1015]'
                      : 'border-white/[0.1] bg-[#0B0E14] text-[#9DA4B2] hover:text-white'
                  }`}
                >
                  {rate}%
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Return Cost Estimator */}
        <div className="rounded-xl border border-white/[0.08] bg-[#0B0E14] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-[#F5F5F2]">Return Cost Estimator</p>
              <p className="text-[11px] text-[#9DA4B2]">
                Pichhle 30 din ka return rate % aur ek return par kul nuksaan daalein:
              </p>
            </div>
            <button
              type="button"
              onClick={() => setReturnCost(estReturnPerOrder)}
              className="rounded-lg bg-[#F5F5F2] px-3 py-1.5 text-xs font-semibold text-[#0E1015] hover:bg-white transition-colors"
            >
              Apply ({fmtInr(estReturnPerOrder)})
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] font-mono text-[#8E95A2] mb-1">
                Return Rate (%)
              </label>
              <input
                type="number"
                min={0}
                max={95}
                value={estReturnRate}
                onChange={(e) => setEstReturnRate(Number(e.target.value) || 0)}
                className={numInputCls}
              />
            </div>
            <div>
              <label className="block text-[10px] font-mono text-[#8E95A2] mb-1">
                Ek Return Nuksaan (₹)
              </label>
              <input
                type="number"
                min={0}
                value={estReturnLoss}
                onChange={(e) => setEstReturnLoss(Number(e.target.value) || 0)}
                className={numInputCls}
              />
            </div>
            <div className="rounded-xl border border-white/[0.08] bg-[#13161D] px-3 py-2 flex flex-col justify-center">
              <span className="text-[10px] font-mono text-[#8E95A2]">Return Cost / Order</span>
              <span className="text-base font-bold font-mono text-[#F5F5F2]">
                {fmtInr(estReturnPerOrder)}
              </span>
            </div>
          </div>
        </div>

        {/* Warm-Ivory Settlement Slip Output (Editorial High Contrast) */}
        <div className="rounded-2xl bg-[#FAFAF7] text-[#111318] p-5 sm:p-6 space-y-5">
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 border-b border-black/[0.08] pb-5">
            <div className="col-span-2 lg:col-span-2">
              <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#646B78]">
                Final Selling Price ({gstPct}% GST Shamil)
              </p>
              <p className="text-3xl sm:text-4xl font-bold font-mono tracking-tight text-[#111318] mt-1">
                {fmtInr(calc.finalPrice)}
              </p>
              <p className="text-xs text-[#525866] mt-1">
                Pre-GST {fmtInr(calc.preGstPrice)} + GST {fmtInr(calc.gstAmount)}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#646B78]">
                Net Profit / Order
              </p>
              <p className="text-xl font-bold font-mono text-emerald-700 mt-1">
                {fmtInr(calc.netProfit)}
              </p>
              <p className="text-[11px] text-[#525866] mt-0.5">
                {calc.trueMarginPct.toFixed(1)}% True Margin
              </p>
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#646B78]">
                ROI on Cost
              </p>
              <p className="text-xl font-bold font-mono text-[#111318] mt-1">
                {calc.roiOnCostPct.toFixed(1)}%
              </p>
              <p className="text-[11px] text-[#525866] mt-0.5">
                Markup on {fmtInr(productCost)}
              </p>
            </div>
            <div>
              <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#646B78]">
                100 Orders @ {simReturnRate}% Ret
              </p>
              <p
                className={`text-xl font-bold font-mono mt-1 ${
                  simCustom.totalProfit >= 0 ? 'text-emerald-700' : 'text-red-700'
                }`}
              >
                {fmtInr(simCustom.totalProfit)}
              </p>
              <p className="text-[11px] text-[#525866] mt-0.5">
                {simCustom.delivered} delivered
              </p>
            </div>
          </div>

          {calc.highReturnAlert && (
            <div className="flex items-start gap-2.5 rounded-xl border-l-4 border-amber-600 bg-amber-50 px-4 py-3 text-xs text-amber-950">
              <AlertTriangle className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
              <span>
                <strong>High Return Alert:</strong> Aapka return cost product cost ka{' '}
                {Math.round((returnCost / Math.max(1, productCost)) * 100)}% hai. Pricing ke saath return rate kam karne par kaam karein.
              </span>
            </div>
          )}

          {/* Live Share Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-black/[0.1] font-mono text-[10px] uppercase text-[#646B78]">
                  <th className="py-2 pr-4">Cost Component (Har ₹100 Share)</th>
                  <th className="py-2 px-4 text-right">Amount (₹)</th>
                  <th className="py-2 pl-4 text-right">Share (%)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.06]">
                {breakdownRows.map((r) => {
                  const share = calc.finalPrice > 0 ? (r.amount / calc.finalPrice) * 100 : 0;
                  return (
                    <tr key={r.label}>
                      <td className="py-2 pr-4 text-[#373D47]">{r.label}</td>
                      <td className="py-2 px-4 text-right font-mono font-medium text-[#111318]">
                        {fmtInr(r.amount)}
                      </td>
                      <td className="py-2 pl-4 text-right font-mono text-[#646B78]">
                        {share.toFixed(1)}%
                      </td>
                    </tr>
                  );
                })}
                <tr className="border-t border-black/[0.14] font-semibold">
                  <td className="py-2.5 pr-4 text-[#111318]">Final Selling Price (Incl. GST)</td>
                  <td className="py-2.5 px-4 text-right font-mono text-[#111318]">
                    {fmtInr(calc.finalPrice)}
                  </td>
                  <td className="py-2.5 pl-4 text-right font-mono text-[#111318]">100.0%</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-black/[0.08] pt-3 text-xs">
            <Link
              href="/tools/flipkart-settlement-calculator"
              className="font-semibold text-[#111318] underline underline-offset-4 hover:text-emerald-800 inline-flex items-center gap-1"
            >
              Flipkart par bhi bechte ho? Flipkart Net Settlement Calculator kholo
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={whatsappAuditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-semibold text-[#111318] underline underline-offset-4 hover:text-emerald-800"
            >
              Free hisaab review on WhatsApp
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* High-Converting Services Bridge (Right Below Calculator) */}
      <section className="print:hidden rounded-[22px] bg-[#101218] border border-white/[0.09] p-5 sm:p-7">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-5 space-y-2">
            <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#8E95A2]">
              Vine B Digital · Ghaziabad
            </p>
            <h3 className="text-xl font-bold tracking-[-0.02em] text-[#F5F5F2] leading-snug">
              {dynamicBridgeHeadline}
            </h3>
            <p className="text-xs text-[#9DA4B2] leading-relaxed">
              Listing, pricing, return control aur ads ek saath sambhalne ke liye WhatsApp par apna SKU bhejo. Founding client pricing available hai.
            </p>
          </div>
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#161922] border border-white/[0.1] p-4 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                  <span className="uppercase tracking-[0.08em] text-[#8E95A2]">Founding Client</span>
                  <span className="font-bold text-[#F5F5F2]">₹9,999/mo se</span>
                </div>
                <p className="text-sm font-bold text-[#F5F5F2]">Marketplace Management</p>
                <p className="text-[11px] text-[#9DA4B2] leading-relaxed">
                  Meesho, Amazon &amp; Flipkart catalog, SEO titles, pricing bands &amp; return checks.
                </p>
              </div>
              <a
                href={whatsappAuditUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#F5F5F2] hover:bg-white px-3 py-2 text-xs font-semibold text-[#0E1015] transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Mera Meesho hisaab dekhna hai
              </a>
            </div>
            <div className="rounded-2xl bg-[#13161D] border border-white/[0.08] p-4 flex flex-col justify-between gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono">
                  <span className="uppercase tracking-[0.08em] text-[#8E95A2]">0% Commission</span>
                  <span className="font-bold text-[#F5F5F2]">₹14,999 se</span>
                </div>
                <p className="text-sm font-bold text-[#F5F5F2]">Apni Direct Website Par Becho</p>
                <p className="text-[11px] text-[#9DA4B2] leading-relaxed">
                  Customer data aur margin aapke control me. 7 to 14 din me live, 100% ownership.
                </p>
              </div>
              <Link
                href="/start/website-development"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/[0.15] hover:border-white/35 px-3 py-2 text-xs font-semibold text-[#F5F5F2] transition-colors"
              >
                Website Scope &amp; Pricing
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
        <div className="pt-2">
          <CalculatorLeadBridge
            source="meesho-calculator"
            serviceTag="Meesho Seller Growth / Website"
            heading="Apna Meesho calculation free review ke liye bhejo"
            ctaLabel="Save & Send My Numbers for Free Review"
            summaryText={`Meesho | Cost: ₹${productCost} | Packing: ₹${packingCost} | Return buf: ₹${returnCost} | Ads: ₹${adCost} | Shipping: ₹${shippingCost} | Target SP: ${fmtInr(calc.finalPrice)} | 20% Return Sim: ${fmtInr(sim20.totalProfit)}`}
          />
        </div>
      </section>

      {/* 100-Order Profit Simulator */}
      <div className="print:hidden rounded-[22px] border border-white/[0.1] bg-[#101218] p-5 sm:p-7 space-y-5">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8E95A2]">
            Interactive Profit Simulator
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-[#F5F5F2] mt-0.5">
            Return Rate Ka Asli Asar (100-Order Profit Simulator)
          </h3>
          <p className="text-xs text-[#9DA4B2] mt-1">
            Dekhiye 100 orders par return rate badalne se aapke monthly net profit me kitna bada fark padta hai.
          </p>
        </div>

        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#CBD5E1]">Apna Custom Return Rate Test Karein:</span>
            <span className="font-mono font-bold text-[#F5F5F2]">{simReturnRate}% Return Rate</span>
          </div>
          <input
            type="range"
            min={5}
            max={45}
            step={1}
            value={simReturnRate}
            onChange={(e) => setSimReturnRate(Number(e.target.value))}
            className="w-full accent-[#F5F5F2]"
          />
          <div
            className={`rounded-xl border px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs transition-colors ${
              simCustom.totalProfit >= 0
                ? 'border-white/[0.1] bg-[#0B0E14]'
                : 'border-red-500/45 bg-red-950/35'
            }`}
          >
            <span className="text-[#CBD5E1]">
              100 Orders par Estimated Net Profit ({simCustom.delivered} delivered):
            </span>
            <span
              className={`font-mono text-base font-bold ${
                simCustom.totalProfit >= 0 ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {fmtInr(simCustom.totalProfit)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-white/[0.08] bg-[#0B0E14] p-4">
            <p className="text-[#9DA4B2]">10% Low Return ({sim10.delivered} Delivered)</p>
            <p
              className={`text-lg font-bold font-mono mt-1 ${
                sim10.totalProfit >= 0 ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {fmtInr(sim10.totalProfit)}
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-[#0B0E14] p-4">
            <p className="text-[#9DA4B2]">20% Average Return ({sim20.delivered} Delivered)</p>
            <p
              className={`text-lg font-bold font-mono mt-1 ${
                sim20.totalProfit >= 0 ? 'text-amber-300' : 'text-red-400'
              }`}
            >
              {fmtInr(sim20.totalProfit)}
            </p>
          </div>
          <div className="rounded-xl border border-white/[0.08] bg-[#0B0E14] p-4">
            <p className="text-[#9DA4B2]">30% High Return ({sim30.delivered} Delivered)</p>
            <p
              className={`text-lg font-bold font-mono mt-1 ${
                sim30.totalProfit >= 0 ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {fmtInr(sim30.totalProfit)}
            </p>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @page {
          size: A4 portrait;
          margin: 12mm;
        }
        @media print {
          html,
          body {
            background: #ffffff !important;
            color: #111318 !important;
            height: auto !important;
            min-height: 0 !important;
            overflow: visible !important;
            margin: 0 !important;
            padding: 0 !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
          body > *:not(.ms-print-root) {
            display: none !important;
          }
          .ms-print-root {
            display: block !important;
            position: static !important;
            width: 100% !important;
            background: #ffffff !important;
            color: #111318 !important;
            font-family: "Inter", system-ui, sans-serif !important;
          }
        }
      `}</style>

      {/* Isolated Single-Page A4 White Print Statement */}
      {mounted &&
        createPortal(
          <div className="ms-print-root hidden">
            <div className="w-full text-[#111318] space-y-5">
              <div className="flex items-start justify-between border-b-2 border-[#111318] pb-3">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#646B78]">
                    Vine B Digital · Ghaziabad
                  </p>
                  <h1 className="text-xl font-bold tracking-tight mt-0.5">
                    Meesho Selling Price &amp; Profit Statement
                  </h1>
                </div>
                <div className="text-right text-[10px] font-mono text-[#525866] leading-relaxed">
                  <p>vinebdigital.com/tools/meesho-profit-calculator</p>
                  <p>Indicative Seller Calculation</p>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2 text-[10px] border border-[#D4D8DF] rounded-lg p-3 bg-[#F8F8F6]">
                <div>
                  <p className="text-[#646B78] uppercase font-mono">Product Cost</p>
                  <p className="font-mono font-bold text-xs">{fmtInr(productCost)}</p>
                </div>
                <div>
                  <p className="text-[#646B78] uppercase font-mono">Packing / Misc</p>
                  <p className="font-mono font-bold text-xs">
                    {fmtInr(packingCost)} / {fmtInr(miscCost)}
                  </p>
                </div>
                <div>
                  <p className="text-[#646B78] uppercase font-mono">Return Buffer</p>
                  <p className="font-mono font-bold text-xs">{fmtInr(returnCost)}</p>
                </div>
                <div>
                  <p className="text-[#646B78] uppercase font-mono">Ads / Shipping</p>
                  <p className="font-mono font-bold text-xs">
                    {fmtInr(adCost)} / {fmtInr(shippingCost)}
                  </p>
                </div>
                <div>
                  <p className="text-[#646B78] uppercase font-mono">Commission</p>
                  <p className="font-mono font-bold text-xs">{commissionPct}%</p>
                </div>
                <div>
                  <p className="text-[#646B78] uppercase font-mono">Profit Basis</p>
                  <p className="font-semibold text-xs capitalize">
                    {targetProfitPct}% on {profitBasis}
                  </p>
                </div>
                <div>
                  <p className="text-[#646B78] uppercase font-mono">Product GST</p>
                  <p className="font-mono font-bold text-xs">{gstPct}%</p>
                </div>
                <div>
                  <p className="text-[#646B78] uppercase font-mono">Return Loss / Unit</p>
                  <p className="font-mono font-bold text-xs">{fmtInr(estReturnLoss)}</p>
                </div>
              </div>

              <div className="grid grid-cols-4 border border-[#D4D8DF] rounded-lg divide-x divide-[#D4D8DF]">
                <div className="col-span-2 p-3 bg-[#F3F3EE]">
                  <p className="text-[9px] font-mono uppercase tracking-[0.1em] text-[#646B78]">
                    Final Selling Price ({gstPct}% GST Shamil)
                  </p>
                  <p className="text-2xl font-bold font-mono mt-0.5">{fmtInr(calc.finalPrice)}</p>
                  <p className="text-[10px] font-mono text-[#525866]">
                    Pre-GST: {fmtInr(calc.preGstPrice)} | GST: {fmtInr(calc.gstAmount)}
                  </p>
                </div>
                <div className="p-3">
                  <p className="text-[9px] font-mono uppercase tracking-[0.1em] text-[#646B78]">
                    Net Profit / Order
                  </p>
                  <p className="text-sm font-bold font-mono text-[#047857] mt-1">
                    {fmtInr(calc.netProfit)}
                  </p>
                  <p className="text-[9px] text-[#646B78]">
                    {calc.trueMarginPct.toFixed(1)}% True Margin
                  </p>
                </div>
                <div className="p-3">
                  <p className="text-[9px] font-mono uppercase tracking-[0.1em] text-[#646B78]">
                    ROI on Cost
                  </p>
                  <p className="text-sm font-bold font-mono mt-1">
                    {calc.roiOnCostPct.toFixed(1)}%
                  </p>
                  <p className="text-[9px] text-[#646B78]">On {fmtInr(productCost)} cost</p>
                </div>
              </div>

              <div className="border border-[#D4D8DF] rounded-lg overflow-hidden">
                <div className="bg-[#F3F3EE] px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.1em] font-semibold border-b border-[#D4D8DF]">
                  Cost Breakdown (Per Delivered Order)
                </div>
                <table className="w-full text-[11px] border-collapse">
                  <thead>
                    <tr className="border-b border-[#E5E7EB] text-[10px] font-mono text-[#646B78]">
                      <th className="px-3 py-1.5 text-left">Component</th>
                      <th className="px-3 py-1.5 text-right">Amount</th>
                      <th className="px-3 py-1.5 text-right">Share</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E7EB]">
                    {breakdownRows.map((r) => {
                      const share = calc.finalPrice > 0 ? (r.amount / calc.finalPrice) * 100 : 0;
                      return (
                        <tr key={`print-${r.label}`}>
                          <td className="px-3 py-1.5">{r.label}</td>
                          <td className="px-3 py-1.5 text-right font-mono">{fmtInr(r.amount)}</td>
                          <td className="px-3 py-1.5 text-right font-mono text-[#646B78]">
                            {share.toFixed(1)}%
                          </td>
                        </tr>
                      );
                    })}
                    <tr className="bg-[#F3F3EE] font-bold">
                      <td className="px-3 py-2">Final Selling Price (Incl. GST)</td>
                      <td className="px-3 py-2 text-right font-mono">{fmtInr(calc.finalPrice)}</td>
                      <td className="px-3 py-2 text-right font-mono">100.0%</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="border border-[#D4D8DF] rounded-lg overflow-hidden">
                <div className="bg-[#F3F3EE] px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.1em] font-semibold border-b border-[#D4D8DF]">
                  100-Order Profit Simulation (Loss / Return: {fmtInr(estReturnLoss)})
                </div>
                <div className="grid grid-cols-3 divide-x divide-[#D4D8DF] text-[11px] font-mono">
                  <div className="p-3">
                    <p className="text-[9px] text-[#646B78]">10% Return ({sim10.delivered} delivered)</p>
                    <p className={`font-bold text-sm mt-0.5 ${sim10.totalProfit >= 0 ? 'text-[#047857]' : 'text-[#B91C1C]'}`}>
                      {fmtInr(sim10.totalProfit)}
                    </p>
                  </div>
                  <div className="p-3">
                    <p className="text-[9px] text-[#646B78]">20% Return ({sim20.delivered} delivered)</p>
                    <p className={`font-bold text-sm mt-0.5 ${sim20.totalProfit >= 0 ? 'text-[#B45309]' : 'text-[#B91C1C]'}`}>
                      {fmtInr(sim20.totalProfit)}
                    </p>
                  </div>
                  <div className="p-3">
                    <p className="text-[9px] text-[#646B78]">30% Return ({sim30.delivered} delivered)</p>
                    <p className={`font-bold text-sm mt-0.5 ${sim30.totalProfit >= 0 ? 'text-[#047857]' : 'text-[#B91C1C]'}`}>
                      {fmtInr(sim30.totalProfit)}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-3 border-t border-[#D4D8DF] flex items-end justify-between gap-4 text-[9.5px] text-[#525866]">
                <p className="max-w-[68%] leading-relaxed">
                  Indicative planning calculation only. Shipping slabs, reverse logistics charges, and HSN GST rates change; verify exact deductions in your Meesho Supplier Panel and with your CA.
                </p>
                <div className="text-right font-mono leading-relaxed">
                  <p className="font-bold text-[#111318]">Vine B Digital</p>
                  <p>Patel Nagar, Ghaziabad · +91 97174 66626</p>
                  <p>hello@vinebdigital.com</p>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
