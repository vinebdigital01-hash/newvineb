'use client';

import { useMemo, useState } from 'react';
import { AlertTriangle, MessageCircle, RotateCcw } from 'lucide-react';
import { CalculatorLeadBridge } from '@/components/CalculatorLeadBridge';
import { getWhatsAppUrl } from '@/lib/site-config';

type FulfillmentMode = 'easy-ship' | 'fba' | 'self-ship';

function formatInr(val: number): string {
  return `₹${Math.round(val).toLocaleString('en-IN')}`;
}

export function AmazonFeeCalculatorClient() {
  const [sellingPrice, setSellingPrice] = useState(999);
  const [productCost, setProductCost] = useState(380);
  const [packagingCost, setPackagingCost] = useState(25);
  const [adsPerUnit, setAdsPerUnit] = useState(60);
  const [returnRatePct, setReturnRatePct] = useState(12);
  const [mode, setMode] = useState<FulfillmentMode>('easy-ship');
  const [isZeroRefEligible, setIsZeroRefEligible] = useState(true);
  const [manualReferralPct, setManualReferralPct] = useState(10);
  const [closingFee, setClosingFee] = useState(25);
  const [weightHandlingFee, setWeightHandlingFee] = useState(55);
  const [claimGstItc, setClaimGstItc] = useState(true);

  const calc = useMemo(() => {
    const sp = Math.max(0, Number(sellingPrice) || 0);
    const cost = Math.max(0, Number(productCost) || 0);
    const pack = Math.max(0, Number(packagingCost) || 0);
    const ads = Math.max(0, Number(adsPerUnit) || 0);
    const retPct = Math.min(80, Math.max(0, Number(returnRatePct) || 0));

    const effectiveRefPct = sp < 1000 && isZeroRefEligible ? 0 : Math.max(0, Number(manualReferralPct) || 0);
    const referralFee = (sp * effectiveRefPct) / 100;
    const flatClosing = Math.max(0, Number(closingFee) || 0);
    const shippingFee = mode === 'self-ship' ? Math.max(0, Number(weightHandlingFee) || 0) : Math.max(0, Number(weightHandlingFee) || 0);

    const feesExclGst = referralFee + flatClosing + shippingFee;
    const gstOnFees = feesExclGst * 0.18;
    const effectiveFeeCost = claimGstItc ? feesExclGst : feesExclGst + gstOnFees;

    // Cashflow deductions (GST/TCS/TDS estimated on selling price excluding 18% GST approx if unregistered skipped)
    const tcsEst = sp * 0.005;
    const tdsEst = sp * 0.001;
    const netBankPayout = sp - feesExclGst - gstOnFees - tcsEst - tdsEst;

    // Return / RTO buffer (simple expected extra shipping + packing loss spread across delivered orders)
    const returnLossPerOrder = (retPct / 100) * (shippingFee + pack);
    const netProfitPerUnit = sp - effectiveFeeCost - cost - pack - ads - returnLossPerOrder;
    const marginPct = sp > 0 ? (netProfitPerUnit / sp) * 100 : 0;

    // Quick ₹999 vs ₹1,049 jump test warning
    const crossesThousand = sp >= 950 && sp <= 1150 && isZeroRefEligible;
    const profitAt999 = (() => {
      const f999 = flatClosing + shippingFee;
      const eff999 = claimGstItc ? f999 : f999 * 1.18;
      return 999 - eff999 - cost - pack - ads - returnLossPerOrder;
    })();
    const profitAt1049 = (() => {
      const r1049 = (1049 * Math.max(0, Number(manualReferralPct) || 0)) / 100;
      const f1049 = r1049 + flatClosing + shippingFee;
      const eff1049 = claimGstItc ? f1049 : f1049 * 1.18;
      return 1049 - eff1049 - cost - pack - ads - returnLossPerOrder;
    })();

    return {
      sp,
      effectiveRefPct,
      referralFee,
      flatClosing,
      shippingFee,
      feesExclGst,
      gstOnFees,
      effectiveFeeCost,
      tcsEst,
      tdsEst,
      netBankPayout,
      returnLossPerOrder,
      netProfitPerUnit,
      marginPct,
      crossesThousand,
      profitAt999,
      profitAt1049,
    };
  }, [
    sellingPrice,
    productCost,
    packagingCost,
    adsPerUnit,
    returnRatePct,
    mode,
    isZeroRefEligible,
    manualReferralPct,
    closingFee,
    weightHandlingFee,
    claimGstItc,
  ]);

  function resetDefaults() {
    setSellingPrice(999);
    setProductCost(380);
    setPackagingCost(25);
    setAdsPerUnit(60);
    setReturnRatePct(12);
    setMode('easy-ship');
    setIsZeroRefEligible(true);
    setManualReferralPct(10);
    setClosingFee(25);
    setWeightHandlingFee(55);
    setClaimGstItc(true);
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Inputs */}
        <div className="lg:col-span-7 min-w-0 rounded-2xl bg-[#0B0E14] border border-white/12 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
                Editable Inputs · Runs 100% in Browser
              </p>
              <h2 className="text-xl font-bold tracking-tight text-white">
                Enter your ASIN price &amp; exact Seller Central fees
              </h2>
            </div>
            <button
              type="button"
              onClick={resetDefaults}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs text-white/70 hover:text-white hover:border-white/30 transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-white/80">Selling Price (₹)</span>
              <input
                type="number"
                min={0}
                value={sellingPrice}
                onChange={(e) => setSellingPrice(Number(e.target.value))}
                className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 font-mono text-white focus:outline-none focus:border-[#38BDF8]"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-white/80">Product Cost / COGS (₹)</span>
              <input
                type="number"
                min={0}
                value={productCost}
                onChange={(e) => setProductCost(Number(e.target.value))}
                className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 font-mono text-white focus:outline-none focus:border-[#38BDF8]"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-white/80">Packaging Cost (₹)</span>
              <input
                type="number"
                min={0}
                value={packagingCost}
                onChange={(e) => setPackagingCost(Number(e.target.value))}
                className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 font-mono text-white focus:outline-none focus:border-[#38BDF8]"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-white/80">Ads Spend per Unit (₹)</span>
              <input
                type="number"
                min={0}
                value={adsPerUnit}
                onChange={(e) => setAdsPerUnit(Number(e.target.value))}
                className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 font-mono text-white focus:outline-none focus:border-[#38BDF8]"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-white/80">Fulfillment Mode</span>
              <select
                value={mode}
                onChange={(e) => setMode(e.target.value as FulfillmentMode)}
                className="w-full rounded-xl bg-[#0F141F] border border-white/15 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-[#38BDF8]"
              >
                <option value="easy-ship">Easy Ship</option>
                <option value="fba">FBA (Fulfillment by Amazon)</option>
                <option value="self-ship">Self-Ship (Own Courier)</option>
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-white/80">Return / RTO Rate (%)</span>
              <input
                type="number"
                min={0}
                max={80}
                value={returnRatePct}
                onChange={(e) => setReturnRatePct(Number(e.target.value))}
                className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 font-mono text-white focus:outline-none focus:border-[#38BDF8]"
              />
            </label>
          </div>

          <div className="rounded-xl bg-white/[0.03] border border-white/10 p-4 space-y-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-white/60">
              Amazon Fee Slabs (Override With Your Exact Seller Central Estimate)
            </p>

            <label className="flex items-start gap-2.5 text-xs text-white/80 cursor-pointer">
              <input
                type="checkbox"
                checked={isZeroRefEligible}
                onChange={(e) => setIsZeroRefEligible(e.target.checked)}
                className="mt-0.5 accent-[#38BDF8]"
              />
              <span>
                Eligible for <strong>0% referral fee under ₹1,000</strong> (applies to 1,800+
                eligible categories; uncheck if your ASIN is excluded).
              </span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
              <label className="block space-y-1">
                <span className="text-xs text-white/75">Referral % (if ≥ ₹1,000)</span>
                <input
                  type="number"
                  min={0}
                  max={40}
                  step={0.5}
                  value={manualReferralPct}
                  onChange={(e) => setManualReferralPct(Number(e.target.value))}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3 py-2 font-mono text-white focus:outline-none focus:border-[#38BDF8]"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs text-white/75">Closing Fee (₹)</span>
                <input
                  type="number"
                  min={0}
                  value={closingFee}
                  onChange={(e) => setClosingFee(Number(e.target.value))}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3 py-2 font-mono text-white focus:outline-none focus:border-[#38BDF8]"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs text-white/75">
                  {mode === 'self-ship' ? 'Courier Cost (₹)' : 'Weight Handling (₹)'}
                </span>
                <input
                  type="number"
                  min={0}
                  value={weightHandlingFee}
                  onChange={(e) => setWeightHandlingFee(Number(e.target.value))}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3 py-2 font-mono text-white focus:outline-none focus:border-[#38BDF8]"
                />
              </label>
            </div>

            <label className="flex items-start gap-2.5 text-xs text-white/75 cursor-pointer">
              <input
                type="checkbox"
                checked={claimGstItc}
                onChange={(e) => setClaimGstItc(e.target.checked)}
                className="mt-0.5 accent-[#38BDF8]"
              />
              <span>
                Claim 18% GST Input Tax Credit (ITC) on Amazon service fees (uncheck if you want
                GST treated as a cash cost).
              </span>
            </label>
          </div>
        </div>

        {/* Summary Output */}
        <div className="lg:col-span-5 min-w-0 rounded-2xl bg-[#0B0E14] border border-[#22D3EE]/35 p-5 sm:p-6 space-y-5">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
              Estimated Unit Payout &amp; Net Profit
            </p>
            <p className="text-4xl font-bold font-mono tabular-nums text-white flex items-baseline gap-0.5">
              {calc.netProfitPerUnit < 0 && <span>-</span>}
              <span className="font-sans font-semibold text-3xl text-white/90">₹</span>
              <span>{Math.abs(Math.round(calc.netProfitPerUnit)).toLocaleString('en-IN')}</span>
            </p>
            <p
              className={`text-xs font-mono font-semibold ${
                calc.netProfitPerUnit >= 0 ? 'text-emerald-300' : 'text-red-300'
              }`}
            >
              Net margin: {calc.marginPct.toFixed(1)}% per unit (after returns &amp; ads)
            </p>
          </div>

          <div className="divide-y divide-white/[0.08] text-xs sm:text-sm">
            <div className="flex justify-between py-2">
              <span className="text-white/70">Selling Price</span>
              <span className="font-mono text-white">{formatInr(calc.sp)}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-white/70">Referral Fee ({calc.effectiveRefPct}%)</span>
              <span className="font-mono text-white">-{formatInr(calc.referralFee)}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-white/70">Closing Fee</span>
              <span className="font-mono text-white">-{formatInr(calc.flatClosing)}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-white/70">
                {mode === 'self-ship' ? 'Self-Ship Courier' : 'Weight Handling Fee'}
              </span>
              <span className="font-mono text-white">-{formatInr(calc.shippingFee)}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-white/70">18% GST on Fees {claimGstItc ? '(ITC)' : '(Cost)'}</span>
              <span className="font-mono text-white/80">-{formatInr(calc.gstOnFees)}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-white/70">Est. TCS (0.5%) + TDS (0.1%)</span>
              <span className="font-mono text-white/80">
                -{formatInr(calc.tcsEst + calc.tdsEst)}
              </span>
            </div>
            <div className="flex justify-between py-2.5 font-semibold">
              <span className="text-[#38BDF8]">Est. Bank Settlement</span>
              <span className="font-mono text-[#38BDF8]">{formatInr(calc.netBankPayout)}</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-white/70">COGS + Packing + Ads</span>
              <span className="font-mono text-white">
                -{formatInr(productCost + packagingCost + adsPerUnit)}
              </span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-white/70">Expected Return Buffer ({returnRatePct}%)</span>
              <span className="font-mono text-amber-300">
                -{formatInr(calc.returnLossPerOrder)}
              </span>
            </div>
          </div>

          {calc.crossesThousand && (
            <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 p-3.5 text-xs text-amber-100 space-y-1">
              <p className="font-bold flex items-center gap-1.5 text-amber-200">
                <AlertTriangle className="w-4 h-4 shrink-0" /> ₹999 vs ₹1,049 Referral-Fee Jump
              </p>
              <p className="leading-relaxed">
                At <strong>₹999</strong> (0% referral): profit{' '}
                <strong className="font-mono">{formatInr(calc.profitAt999)}</strong>. At{' '}
                <strong>₹1,049</strong> ({manualReferralPct}% referral): profit{' '}
                <strong className="font-mono">{formatInr(calc.profitAt1049)}</strong>. Always check
                both price points inside Seller Central.
              </p>
            </div>
          )}

          <a
            href={getWhatsAppUrl(
              `Amazon seller profit check: Selling ₹${sellingPrice}, Profit est. ${formatInr(calc.netProfitPerUnit)}/unit (${calc.marginPct.toFixed(1)}%). I want to discuss Shopify / marketplace growth.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-4 py-3 text-xs font-bold text-[#06080F] transition-colors"
          >
            <MessageCircle className="w-4 h-4" /> Send Profit Check on WhatsApp
          </a>

          <CalculatorLeadBridge
            source="amazon-calculator"
            serviceTag="Amazon Seller Growth / Shopify D2C"
            heading="Get a free margin & SKU review by our marketplace pod"
            ctaLabel="Save & Send My Numbers for Free Review"
            summaryText={`Amazon India | SP: ₹${sellingPrice} | Ref: ${calc.effectiveRefPct}% | Closing: ₹${closingFee} | Ship: ₹${weightHandlingFee} | ITC: ${claimGstItc ? 'Yes' : 'No'} | Bank: ${formatInr(calc.netBankPayout)} | Est Profit: ${formatInr(calc.netProfitPerUnit)}/unit (${calc.marginPct.toFixed(1)}%)`}
          />

          <p className="text-[11px] text-white/55 leading-relaxed">
            Illustrative planning calculator only. Always confirm exact ASIN referral, closing, and
            Easy Ship/FBA weight slabs inside Amazon Seller Central Revenue Calculator before
            pricing inventory.
          </p>
        </div>
      </div>
    </div>
  );
}
