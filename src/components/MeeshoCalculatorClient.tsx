'use client';

import { useMemo, useState } from 'react';
import { AlertTriangle, Check, Copy, RotateCcw } from 'lucide-react';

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
  return `₹${Math.round(n).toLocaleString('en-IN')}`;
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
    await navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  const numInputCls =
    'w-full rounded-xl border border-white/12 bg-[#06080F] px-3 py-2 text-sm font-mono text-white focus:border-[#38BDF8] focus:outline-none';

  return (
    <div className="space-y-8 my-8">
      {/* Main Calculator Card */}
      <div className="rounded-2xl border border-white/15 bg-[#0B0E14] p-5 sm:p-7 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
              Interactive Tool
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-white mt-0.5">
              Live Meesho Selling Price &amp; Profit Calculator
            </h2>
            <p className="text-xs text-[#94A3B8] mt-1">
              Apne SKU ke exact numbers daalein aur live dekhein ki aapka selling price aur asli profit margin kitna banta hai.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10"
            >
              {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? 'Copied' : 'Copy Summary'}
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-[#94A3B8] hover:text-white"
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
            <p className="text-[11px] font-mono text-[#94A3B8] mb-1.5">
              Profit Calculation Basis
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setProfitBasis('cost')}
                className={`rounded-xl px-3 py-2 text-xs font-semibold border transition ${
                  profitBasis === 'cost'
                    ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-white'
                    : 'border-white/10 text-[#94A3B8] hover:text-white'
                }`}
              >
                Cost Price par (Markup %)
              </button>
              <button
                type="button"
                onClick={() => setProfitBasis('selling')}
                className={`rounded-xl px-3 py-2 text-xs font-semibold border transition ${
                  profitBasis === 'selling'
                    ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-white'
                    : 'border-white/10 text-[#94A3B8] hover:text-white'
                }`}
              >
                Selling Price par (Margin %)
              </button>
            </div>
          </div>

          <div>
            <p className="text-[11px] font-mono text-[#94A3B8] mb-1.5">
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
                      ? 'border-[#38BDF8] bg-[#38BDF8]/15 text-white'
                      : 'border-white/10 text-[#94A3B8] hover:text-white'
                  }`}
                >
                  {rate}%
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Return Cost Estimator */}
        <div className="rounded-xl border border-white/10 bg-[#06080F] p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="text-xs font-semibold text-white">Return Cost Estimator</p>
              <p className="text-[11px] text-[#94A3B8]">
                Pichhle 30 din ka return rate % aur ek return par kul nuksaan daalein:
              </p>
            </div>
            <button
              type="button"
              onClick={() => setReturnCost(estReturnPerOrder)}
              className="rounded-lg bg-[#0891B2] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#0e7490]"
            >
              Calculator me Apply Karein ({fmtInr(estReturnPerOrder)})
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-[10px] font-mono text-[#94A3B8] mb-1">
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
              <label className="block text-[10px] font-mono text-[#94A3B8] mb-1">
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
            <div className="rounded-xl border border-white/10 bg-[#0B0E14] px-3 py-2 flex flex-col justify-center">
              <span className="text-[10px] font-mono text-[#94A3B8]">Return Cost / Order</span>
              <span className="text-base font-bold font-mono text-[#38BDF8]">
                {fmtInr(estReturnPerOrder)}
              </span>
            </div>
          </div>
        </div>

        {/* Live Output Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="col-span-2 lg:col-span-1 rounded-xl border border-[#38BDF8]/40 bg-[#38BDF8]/10 p-4">
            <p className="text-[10px] font-mono uppercase text-[#38BDF8]">
              Final Selling Price
            </p>
            <p className="text-2xl font-bold font-mono text-white mt-1">
              {fmtInr(calc.finalPrice)}
            </p>
            <p className="text-[11px] text-[#CBD5E1] mt-0.5">{gstPct}% GST shamil</p>
          </div>
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
            <p className="text-[10px] font-mono uppercase text-emerald-300">
              Net Profit / Order
            </p>
            <p className="text-xl font-bold font-mono text-white mt-1">
              {fmtInr(calc.netProfit)}
            </p>
            <p className="text-[11px] text-emerald-200 mt-0.5">
              {calc.trueMarginPct.toFixed(1)}% True Margin
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#06080F] p-4">
            <p className="text-[10px] font-mono uppercase text-[#94A3B8]">Pre-GST Price</p>
            <p className="text-xl font-bold font-mono text-white mt-1">
              {fmtInr(calc.preGstPrice)}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#06080F] p-4">
            <p className="text-[10px] font-mono uppercase text-[#94A3B8]">GST Amount</p>
            <p className="text-xl font-bold font-mono text-white mt-1">
              {fmtInr(calc.gstAmount)}
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-[#06080F] p-4">
            <p className="text-[10px] font-mono uppercase text-[#94A3B8]">ROI on Cost</p>
            <p className="text-xl font-bold font-mono text-white mt-1">
              {calc.roiOnCostPct.toFixed(1)}%
            </p>
          </div>
        </div>

        {calc.highReturnAlert && (
          <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/35 bg-amber-500/10 px-4 py-3 text-xs text-amber-200">
            <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>High Return Alert:</strong> Aapka return cost product cost ka{' '}
              {Math.round((returnCost / Math.max(1, productCost)) * 100)}% hai. Pricing ke saath return rate kam karne par kaam karein.
            </span>
          </div>
        )}

        {/* Live Share Table */}
        <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#06080F]">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-white/10 font-mono text-[10px] uppercase text-[#38BDF8]">
                <th className="py-2.5 px-4">Cost Component (Har ₹100 Share)</th>
                <th className="py-2.5 px-4 text-right">Amount (₹)</th>
                <th className="py-2.5 px-4 text-right">Share (%)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/8">
              {breakdownRows.map((r) => {
                const share = calc.finalPrice > 0 ? (r.amount / calc.finalPrice) * 100 : 0;
                return (
                  <tr key={r.label}>
                    <td className="py-2.5 px-4 text-[#CBD5E1]">{r.label}</td>
                    <td className="py-2.5 px-4 text-right font-mono text-white">
                      {fmtInr(r.amount)}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono text-[#94A3B8]">
                      {share.toFixed(1)}%
                    </td>
                  </tr>
                );
              })}
              <tr className="bg-white/[0.03] font-semibold">
                <td className="py-2.5 px-4 text-white">Final Selling Price (Incl. GST)</td>
                <td className="py-2.5 px-4 text-right font-mono text-[#38BDF8]">
                  {fmtInr(calc.finalPrice)}
                </td>
                <td className="py-2.5 px-4 text-right font-mono text-white">100.0%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* 100-Order Profit Simulator */}
      <div className="rounded-2xl border border-white/15 bg-[#0B0E14] p-5 sm:p-7 space-y-5">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#38BDF8]">
            Interactive Profit Simulator
          </span>
          <h3 className="text-lg sm:text-xl font-bold text-white mt-0.5">
            Return Rate Ka Asli Asar (100-Order Profit Simulator)
          </h3>
          <p className="text-xs text-[#94A3B8] mt-1">
            Dekhiye 100 orders par return rate badalne se aapke monthly net profit me kitna bada fark padta hai.
          </p>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[#CBD5E1]">Apna Custom Return Rate Test Karein:</span>
            <span className="font-mono font-bold text-[#38BDF8]">{simReturnRate}% Return Rate</span>
          </div>
          <input
            type="range"
            min={5}
            max={45}
            step={1}
            value={simReturnRate}
            onChange={(e) => setSimReturnRate(Number(e.target.value))}
            className="w-full accent-[#38BDF8]"
          />
          <div className="rounded-xl border border-[#38BDF8]/30 bg-[#38BDF8]/10 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-white">
              100 Orders par Estimated Net Profit ({simCustom.delivered} delivered):
            </span>
            <span className="font-mono text-base font-bold text-white">
              {fmtInr(simCustom.totalProfit)}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl border border-emerald-500/25 bg-[#06080F] p-4">
            <p className="text-[#94A3B8]">10% Low Return ({sim10.delivered} Delivered)</p>
            <p className="text-lg font-bold font-mono text-emerald-400 mt-1">
              {fmtInr(sim10.totalProfit)}
            </p>
          </div>
          <div className="rounded-xl border border-amber-500/25 bg-[#06080F] p-4">
            <p className="text-[#94A3B8]">20% Average Return ({sim20.delivered} Delivered)</p>
            <p className="text-lg font-bold font-mono text-amber-300 mt-1">
              {fmtInr(sim20.totalProfit)}
            </p>
          </div>
          <div className="rounded-xl border border-red-500/25 bg-[#06080F] p-4">
            <p className="text-[#94A3B8]">30% High Return ({sim30.delivered} Delivered)</p>
            <p className="text-lg font-bold font-mono text-red-400 mt-1">
              {fmtInr(sim30.totalProfit)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
