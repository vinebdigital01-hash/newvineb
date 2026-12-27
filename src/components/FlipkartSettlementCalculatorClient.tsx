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
import { toast } from 'sonner';
import { CalculatorLeadBridge } from '@/components/CalculatorLeadBridge';
import { getWhatsAppUrl } from '@/lib/site-config';
import {
  DEFAULT_FLIPKART_INPUTS,
  buildSensitivityMatrix,
  buildWhatsAppSummary,
  calculateFlipkartSettlement,
  formatInrExact,
  formatInrWhole,
  getDefaultCollectionFeePercent,
  solveReversePricing,
  type CategoryType,
  type FlipkartInputs,
  type FulfilmentType,
  type PaymentMode,
  type ProductGstSlab,
  type ReverseMode,
  type SellerTier,
  type ShippingZone,
} from '@/lib/flipkart-calc';

type PresetKey = 'fashion599' | 'nonfashion999' | 'jump1049' | 'trap80';
type InputTab = 'basic' | 'advanced';
type OutputTab = 'statement' | 'reverse' | 'matrix';

const PRESETS: { id: PresetKey; label: string; sub: string; patch: Partial<FlipkartInputs> }[] = [
  {
    id: 'fashion599',
    label: '₹599 Fashion',
    sub: '0% comm · 5% GST',
    patch: {
      sellingPrice: 599,
      mrp: 1299,
      productCost: 220,
      packagingCost: 18,
      productGstRate: 5,
      categoryType: 'fashion',
      commissionPercent: 0,
      commissionManualOverride: false,
      nonFashionCommissionAbove1000: 10,
      paymentMode: 'cod',
      collectionFeePercent: 2,
      sellerTier: 'silver',
      fulfilment: 'self-ship',
      fixedFeeOverride: null,
      actualWeightGrams: 350,
      lengthCm: 24,
      breadthCm: 18,
      heightCm: 4,
      zone: 'national',
      shippingFeeOverride: null,
      returnPercent: 12,
      rtoPercent: 8,
      reverseShippingFee: 175,
      rtoFee: 0,
      damagePercentOnReturns: 0,
      adSpendPerOrder: 0,
      gstRegistered: true,
    },
  },
  {
    id: 'nonfashion999',
    label: '₹999 Limit',
    sub: '0% comm · < ₹1k',
    patch: {
      sellingPrice: 999,
      mrp: 1999,
      productCost: 420,
      packagingCost: 22,
      productGstRate: 18,
      categoryType: 'non-fashion',
      commissionPercent: 0,
      commissionManualOverride: false,
      nonFashionCommissionAbove1000: 10,
      paymentMode: 'prepaid',
      collectionFeePercent: 0,
      sellerTier: 'silver',
      fulfilment: 'self-ship',
      fixedFeeOverride: null,
      actualWeightGrams: 450,
      lengthCm: 20,
      breadthCm: 15,
      heightCm: 8,
      zone: 'national',
      shippingFeeOverride: null,
      returnPercent: 8,
      rtoPercent: 4,
      reverseShippingFee: 175,
      rtoFee: 0,
      damagePercentOnReturns: 0,
      adSpendPerOrder: 0,
      gstRegistered: true,
    },
  },
  {
    id: 'jump1049',
    label: '₹1,049 Jump',
    sub: '10% comm starts',
    patch: {
      sellingPrice: 1049,
      mrp: 1999,
      productCost: 420,
      packagingCost: 22,
      productGstRate: 18,
      categoryType: 'non-fashion',
      commissionPercent: 10,
      commissionManualOverride: false,
      nonFashionCommissionAbove1000: 10,
      paymentMode: 'prepaid',
      collectionFeePercent: 0,
      sellerTier: 'silver',
      fulfilment: 'self-ship',
      fixedFeeOverride: null,
      actualWeightGrams: 450,
      lengthCm: 20,
      breadthCm: 15,
      heightCm: 8,
      zone: 'national',
      shippingFeeOverride: null,
      returnPercent: 8,
      rtoPercent: 4,
      reverseShippingFee: 175,
      rtoFee: 0,
      damagePercentOnReturns: 0,
      adSpendPerOrder: 0,
      gstRegistered: true,
    },
  },
  {
    id: 'trap80',
    label: '₹80 Trap',
    sub: 'Seller Hub case',
    patch: {
      sellingPrice: 80,
      mrp: 199,
      productCost: 25,
      packagingCost: 8,
      productGstRate: 5,
      categoryType: 'non-fashion',
      commissionPercent: 0,
      commissionManualOverride: false,
      nonFashionCommissionAbove1000: 10,
      paymentMode: 'prepaid',
      collectionFeePercent: 0,
      sellerTier: 'silver',
      fulfilment: 'self-ship',
      fixedFeeOverride: 10,
      actualWeightGrams: 180,
      lengthCm: 15,
      breadthCm: 12,
      heightCm: 4,
      zone: 'national',
      shippingFeeOverride: 53,
      returnPercent: 5,
      rtoPercent: 5,
      reverseShippingFee: 175,
      rtoFee: 0,
      damagePercentOnReturns: 0,
      adSpendPerOrder: 0,
      gstRegistered: true,
    },
  },
];

function numInput(val: string, fallback = 0): number {
  if (val.trim() === '') return fallback;
  const n = Number(val);
  return Number.isFinite(n) ? n : fallback;
}

const DARK_INPUT =
  'w-full h-11 rounded-xl bg-[#15181F] border border-white/[0.09] px-3.5 text-sm font-mono tabular-nums text-[#F4F5F7] placeholder:text-[#5E6573] focus:border-white/40 focus:outline-none transition-colors';

const DARK_LABEL = 'block text-xs font-medium text-[#B8BEC9]';

const DARK_HINT = 'text-[11px] text-[#7A818F] leading-snug';

export default function FlipkartSettlementCalculatorClient() {
  const [inputs, setInputs] = useState<FlipkartInputs>(DEFAULT_FLIPKART_INPUTS);
  const [activePreset, setActivePreset] = useState<PresetKey | null>('fashion599');
  const [inputTab, setInputTab] = useState<InputTab>('basic');
  const [outputTab, setOutputTab] = useState<OutputTab>('statement');
  const [reverseMode, setReverseMode] = useState<ReverseMode>('profit');
  const [reverseTarget, setReverseTarget] = useState<number>(100);
  const [copied, setCopied] = useState(false);
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const out = useMemo(() => calculateFlipkartSettlement(inputs), [inputs]);
  const reverse = useMemo(
    () => solveReversePricing(inputs, reverseMode, reverseTarget),
    [inputs, reverseMode, reverseTarget]
  );
  const sensitivity = useMemo(() => buildSensitivityMatrix(inputs), [inputs]);
  const whatsappAuditUrl = getWhatsAppUrl('Mera Flipkart hisaab dekhna hai');

  const errorMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const err of out.errors) {
      map[err.field] = err.message;
    }
    return map;
  }, [out.errors]);

  const update = <K extends keyof FlipkartInputs>(key: K, value: FlipkartInputs[K]) => {
    setActivePreset(null);
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const handleCategoryChange = (categoryType: CategoryType) => {
    setActivePreset(null);
    setInputs((prev) => {
      const nextComm =
        categoryType === 'fashion' || prev.sellingPrice < 1000
          ? 0
          : prev.nonFashionCommissionAbove1000;
      return {
        ...prev,
        categoryType,
        commissionPercent: nextComm,
        commissionManualOverride: false,
      };
    });
  };

  const handlePriceChange = (rawPrice: number) => {
    setActivePreset(null);
    setInputs((prev) => {
      if (prev.commissionManualOverride) {
        return { ...prev, sellingPrice: rawPrice };
      }
      const nextComm =
        prev.categoryType === 'fashion' || rawPrice < 1000
          ? 0
          : prev.nonFashionCommissionAbove1000;
      return {
        ...prev,
        sellingPrice: rawPrice,
        commissionPercent: nextComm,
      };
    });
  };

  const handleCommissionChange = (rawPct: number) => {
    setActivePreset(null);
    setInputs((prev) => ({
      ...prev,
      commissionPercent: rawPct,
      commissionManualOverride: false,
      nonFashionCommissionAbove1000:
        rawPct > 0 || prev.sellingPrice >= 1000 ? rawPct : prev.nonFashionCommissionAbove1000,
    }));
  };

  const handlePaymentModeChange = (mode: PaymentMode) => {
    setActivePreset(null);
    setInputs((prev) => ({
      ...prev,
      paymentMode: mode,
      collectionFeePercent: getDefaultCollectionFeePercent(mode),
    }));
  };

  const applyPreset = (preset: (typeof PRESETS)[number]) => {
    setActivePreset(preset.id);
    setInputs({ ...DEFAULT_FLIPKART_INPUTS, ...preset.patch });
  };

  const handleCopySummary = async () => {
    const text = buildWhatsAppSummary(inputs, out);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('WhatsApp summary copy ho gaya');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Clipboard blocked. Manually select karke copy karo.');
    }
  };

  const handlePrintPdf = () => {
    const prevTitle = document.title;
    const priceTag = Math.round(out.sellingPrice);
    document.title = `Flipkart-Settlement-Rs${priceTag}`;
    const restore = () => {
      document.title = prevTitle;
      window.removeEventListener('afterprint', restore);
    };
    window.addEventListener('afterprint', restore);
    window.print();
    window.setTimeout(restore, 1500);
  };

  const verdictStyle =
    out.verdict === 'profit'
      ? {
          pill: 'bg-emerald-50 border-emerald-200 text-emerald-800',
          ink: 'text-emerald-700',
          label: 'Fayda hai',
        }
      : out.verdict === 'loss'
        ? {
            pill: 'bg-red-50 border-red-200 text-red-700',
            ink: 'text-red-700',
            label: 'Ghata hai',
          }
        : {
            pill: 'bg-amber-50 border-amber-200 text-amber-800',
            ink: 'text-amber-700',
            label: 'Kinare par hai',
          };

  const dynamicBridgeHeadline = out.lowPriceLogisticsWarning
    ? `Logistics fee (${formatInrWhole(out.shippingFee)}) price ka ${out.logisticsPctOfPrice.toFixed(0)}% kha rahi hai.`
    : out.verdict === 'loss'
      ? `Is price par ${formatInrExact(Math.abs(out.profitPerShippedOrder))}/order ghata ja raha hai.`
      : `Margin ${out.marginPctOnPrice.toFixed(1)}% hai. Ab returns ghata kar profit badhana hai?`;

  const sensitivityRows = [0, 10, 20, 30];

  return (
    <div className="space-y-10">
      {/* Main Workbench: Obsidian Controls (5) + Warm Ivory Settlement Slip (7) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 xl:gap-10 items-start">
        {/* LEFT: Clean Tactile Control Desk */}
        <div className="lg:col-span-5 space-y-5 print:hidden">
          {/* Quick Scenarios */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2">
            {PRESETS.map((p) => {
              const active = activePreset === p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => applyPreset(p)}
                  aria-pressed={active}
                  className={`rounded-xl border px-3.5 py-2.5 text-left transition-all active:scale-[0.98] ${
                    active
                      ? 'bg-[#F5F5F2] border-[#F5F5F2] text-[#0E1015]'
                      : 'bg-[#111319] border-white/[0.08] text-[#D8DCE3] hover:border-white/25'
                  }`}
                >
                  <span className="block text-xs font-semibold leading-tight">{p.label}</span>
                  <span
                    className={`block text-[10px] font-mono leading-tight mt-0.5 ${
                      active ? 'text-[#4B5260]' : 'text-[#7C8391]'
                    }`}
                  >
                    {p.sub}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Control Card */}
          <div className="rounded-2xl bg-[#101218] border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] overflow-hidden">
            {/* Clean 2-tab mode switch */}
            <div className="grid grid-cols-2 border-b border-white/[0.08] bg-[#0D0F14] p-1.5 gap-1">
              <button
                type="button"
                aria-pressed={inputTab === 'basic'}
                onClick={() => setInputTab('basic')}
                className={`h-9 rounded-lg text-xs font-semibold transition-colors ${
                  inputTab === 'basic'
                    ? 'bg-[#1B1F28] text-[#F5F5F2]'
                    : 'text-[#848B99] hover:text-[#D8DCE3]'
                }`}
              >
                Quick Inputs
              </button>
              <button
                type="button"
                aria-pressed={inputTab === 'advanced'}
                onClick={() => setInputTab('advanced')}
                className={`h-9 rounded-lg text-xs font-semibold transition-colors ${
                  inputTab === 'advanced'
                    ? 'bg-[#1B1F28] text-[#F5F5F2]'
                    : 'text-[#848B99] hover:text-[#D8DCE3]'
                }`}
              >
                All Seller Hub Fees
              </button>
            </div>

            {inputTab === 'basic' ? (
              <div className="p-5 sm:p-6 space-y-6">
                {/* Hero Price Input + Hairline Slider */}
                <div className="space-y-3">
                  <div className="flex items-end justify-between gap-3">
                    <label htmlFor="fk-price" className="text-xs font-medium text-[#B8BEC9]">
                      Selling Price (₹, GST incl.)
                    </label>
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-mono text-[#7C8391]">₹</span>
                      <input
                        id="fk-price"
                        type="number"
                        min={1}
                        step="any"
                        inputMode="decimal"
                        value={inputs.sellingPrice}
                        onChange={(e) => handlePriceChange(numInput(e.target.value, 0))}
                        className="w-28 h-10 rounded-lg bg-[#15181F] border border-white/[0.12] px-3 text-right text-lg font-bold font-mono tabular-nums text-[#F5F5F2] focus:border-white/50 focus:outline-none"
                      />
                    </div>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={3000}
                    step={10}
                    aria-label="Selling price slider"
                    value={Math.min(3000, Math.max(50, inputs.sellingPrice || 50))}
                    onChange={(e) => handlePriceChange(Number(e.target.value))}
                    className="fk-slider w-full"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-[#6E7583]">
                    <span>₹50</span>
                    <span>₹999 (0% limit)</span>
                    <span>₹3,000</span>
                  </div>
                  {errorMap.sellingPrice && (
                    <p className="text-[11px] text-red-400">{errorMap.sellingPrice}</p>
                  )}
                </div>

                {/* Product Cost & Packaging */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <label htmlFor="fk-cost" className={DARK_LABEL}>
                      Product Cost (₹)
                    </label>
                    <input
                      id="fk-cost"
                      type="number"
                      min={0}
                      step="any"
                      inputMode="decimal"
                      value={inputs.productCost}
                      onChange={(e) => update('productCost', Math.max(0, numInput(e.target.value, 0)))}
                      className={DARK_INPUT}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="fk-pack" className={DARK_LABEL}>
                      Packaging (₹)
                    </label>
                    <input
                      id="fk-pack"
                      type="number"
                      min={0}
                      step="any"
                      inputMode="decimal"
                      value={inputs.packagingCost}
                      onChange={(e) => update('packagingCost', Math.max(0, numInput(e.target.value, 0)))}
                      className={DARK_INPUT}
                    />
                  </div>
                </div>

                {/* Category & Payment */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <span className={DARK_LABEL}>Category</span>
                    <div className="grid grid-cols-2 gap-1 bg-[#15181F] border border-white/[0.08] rounded-xl p-1">
                      {(['fashion', 'non-fashion'] as CategoryType[]).map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          aria-pressed={inputs.categoryType === cat}
                          onClick={() => handleCategoryChange(cat)}
                          className={`h-9 rounded-lg text-[11px] font-semibold transition-colors ${
                            inputs.categoryType === cat
                              ? 'bg-[#F5F5F2] text-[#0E1015]'
                              : 'text-[#8F96A4] hover:text-white'
                          }`}
                        >
                          {cat === 'fashion' ? 'Fashion' : 'Other'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className={DARK_LABEL}>Order Type</span>
                    <div className="grid grid-cols-2 gap-1 bg-[#15181F] border border-white/[0.08] rounded-xl p-1">
                      {(['prepaid', 'cod'] as PaymentMode[]).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          aria-pressed={inputs.paymentMode === mode}
                          onClick={() => handlePaymentModeChange(mode)}
                          className={`h-9 rounded-lg text-[11px] font-semibold uppercase tracking-wide transition-colors ${
                            inputs.paymentMode === mode
                              ? 'bg-[#F5F5F2] text-[#0E1015]'
                              : 'text-[#8F96A4] hover:text-white'
                          }`}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* GST Slab */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className={DARK_LABEL}>Product GST Slab</span>
                    <span className="text-[11px] font-mono text-[#7C8391]">
                      Taxable: {formatInrExact(out.taxableValue)}
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-1.5">
                    {([0, 5, 18, 40] as ProductGstSlab[]).map((slab) => (
                      <button
                        key={slab}
                        type="button"
                        aria-pressed={inputs.productGstRate === slab}
                        onClick={() => update('productGstRate', slab)}
                        className={`h-10 rounded-lg border text-xs font-mono font-medium transition-colors ${
                          inputs.productGstRate === slab
                            ? 'bg-[#F5F5F2] border-[#F5F5F2] text-[#0E1015]'
                            : 'bg-[#15181F] border-white/[0.08] text-[#B8BEC9] hover:border-white/25'
                        }`}
                      >
                        {slab}%
                      </button>
                    ))}
                  </div>
                </div>

                {/* Customer Return Slider */}
                <div className="space-y-2.5 pt-1">
                  <div className="flex items-center justify-between">
                    <label htmlFor="fk-ret-quick" className={DARK_LABEL}>
                      Customer Return %
                    </label>
                    <span className="font-mono text-sm font-bold text-[#F5F5F2] tabular-nums">
                      {inputs.returnPercent}%
                      <span className="text-[11px] font-normal text-[#7C8391] ml-1.5">
                        (RTO {inputs.rtoPercent}%)
                      </span>
                    </span>
                  </div>
                  <input
                    id="fk-ret-quick"
                    type="range"
                    min={0}
                    max={45}
                    step={1}
                    value={Math.min(45, Math.max(0, inputs.returnPercent))}
                    onChange={(e) => update('returnPercent', Number(e.target.value))}
                    className="fk-slider w-full"
                  />
                  {errorMap.returnPercent && (
                    <p className="text-[11px] text-red-400">{errorMap.returnPercent}</p>
                  )}
                </div>

                <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between gap-3">
                  <div className="text-[11px] text-[#7C8391]">
                    Comm: <span className="font-mono text-[#D8DCE3]">{out.effectiveCommissionPercent}%</span>
                    {' · '}Fixed: <span className="font-mono text-[#D8DCE3]">{formatInrWhole(out.fixedFee)}</span>
                    {' · '}Ship: <span className="font-mono text-[#D8DCE3]">{formatInrWhole(out.shippingFee)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setInputTab('advanced')}
                    className="shrink-0 text-[11px] font-semibold text-[#F5F5F2] underline underline-offset-4 hover:opacity-80"
                  >
                    Edit fees
                  </button>
                </div>
              </div>
            ) : (
              <div className="p-5 sm:p-6 space-y-5 max-h-[680px] overflow-y-auto">
                {/* Commission & MRP */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between gap-1">
                      <label htmlFor="fk-comm" className={DARK_LABEL}>
                        Commission %
                      </label>
                      {inputs.commissionManualOverride && (
                        <button
                          type="button"
                          onClick={() =>
                            setInputs((prev) => ({
                              ...prev,
                              commissionManualOverride: false,
                              commissionPercent:
                                prev.categoryType === 'fashion' || prev.sellingPrice < 1000
                                  ? 0
                                  : prev.nonFashionCommissionAbove1000,
                            }))
                          }
                          className="text-[10px] font-mono text-[#A3ABB9] underline"
                        >
                          Auto
                        </button>
                      )}
                    </div>
                    <input
                      id="fk-comm"
                      type="number"
                      min={0}
                      max={100}
                      step="0.1"
                      inputMode="decimal"
                      value={inputs.commissionPercent}
                      onChange={(e) => handleCommissionChange(numInput(e.target.value, 0))}
                      className={DARK_INPUT}
                    />
                    <p className="text-[10px] text-[#7C8391]">
                      Auto 0% below ₹1,000 &amp; on Fashion
                    </p>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="fk-mrp" className={DARK_LABEL}>
                      MRP (Optional ₹)
                    </label>
                    <input
                      id="fk-mrp"
                      type="number"
                      min={0}
                      step="any"
                      inputMode="decimal"
                      value={inputs.mrp ?? ''}
                      onChange={(e) =>
                        update('mrp', e.target.value === '' ? undefined : numInput(e.target.value, 0))
                      }
                      placeholder="1299"
                      className={DARK_INPUT}
                    />
                  </div>
                </div>
                <p className={DARK_HINT}>
                  Fashion aur ₹1,000 se neeche 0% commission. Exact rate Seller Hub login ke baad dikhta hai.
                </p>

                {/* Tier, Fulfilment, Fixed, Collection */}
                <div className="pt-4 border-t border-white/[0.07] space-y-3.5">
                  <span className={DARK_LABEL}>Seller Tier &amp; Fulfilment</span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {(['bronze', 'silver', 'gold', 'platinum'] as SellerTier[]).map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        aria-pressed={inputs.sellerTier === tier}
                        onClick={() => update('sellerTier', tier)}
                        className={`h-9 rounded-lg border text-[11px] font-medium capitalize transition-colors ${
                          inputs.sellerTier === tier
                            ? 'bg-[#F5F5F2] border-[#F5F5F2] text-[#0E1015]'
                            : 'bg-[#15181F] border-white/[0.08] text-[#B8BEC9]'
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-3 gap-2.5 items-end">
                    <div className="space-y-1.5">
                      <span className={DARK_LABEL}>Mode</span>
                      <div className="grid grid-cols-2 gap-1 bg-[#15181F] border border-white/[0.08] rounded-xl p-1">
                        {(['self-ship', 'fbf'] as FulfilmentType[]).map((f) => (
                          <button
                            key={f}
                            type="button"
                            aria-pressed={inputs.fulfilment === f}
                            onClick={() => update('fulfilment', f)}
                            className={`h-9 rounded-lg text-[10px] font-semibold transition-colors ${
                              inputs.fulfilment === f ? 'bg-[#F5F5F2] text-[#0E1015]' : 'text-[#8F96A4]'
                            }`}
                          >
                            {f === 'fbf' ? 'FBF' : 'Self'}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-1">
                        <label htmlFor="fk-fixed" className={DARK_LABEL}>
                          Fixed (₹)
                        </label>
                        {inputs.fixedFeeOverride !== null && (
                          <button
                            type="button"
                            onClick={() => update('fixedFeeOverride', null)}
                            className="text-[10px] font-mono text-[#A3ABB9] underline"
                          >
                            Auto
                          </button>
                        )}
                      </div>
                      <input
                        id="fk-fixed"
                        type="number"
                        min={0}
                        step="any"
                        inputMode="decimal"
                        value={inputs.fixedFeeOverride !== null ? inputs.fixedFeeOverride : out.autoFixedFee}
                        onChange={(e) =>
                          update(
                            'fixedFeeOverride',
                            e.target.value === '' ? null : Math.max(0, numInput(e.target.value, 0))
                          )
                        }
                        className={DARK_INPUT}
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="fk-coll" className={DARK_LABEL}>
                        Coll. Fee %
                      </label>
                      <input
                        id="fk-coll"
                        type="number"
                        min={0}
                        max={100}
                        step="0.1"
                        inputMode="decimal"
                        value={inputs.collectionFeePercent}
                        onChange={(e) => update('collectionFeePercent', numInput(e.target.value, 0))}
                        className={DARK_INPUT}
                      />
                    </div>
                  </div>
                </div>

                {/* Weight, Zone & Shipping */}
                <div className="pt-4 border-t border-white/[0.07] space-y-3">
                  <div className="flex items-center justify-between">
                    <span className={DARK_LABEL}>Weight &amp; Zone</span>
                    <span className="text-[10px] font-mono text-[#8F96A4]">
                      Vol: {Math.round(out.volumetricWeightGrams)}g · Chg: {out.chargeableWeightGrams}g
                    </span>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    <div className="space-y-1">
                      <label htmlFor="fk-wt" className="block text-[10px] font-mono text-[#8F96A4]">Wt (g)</label>
                      <input id="fk-wt" type="number" min={0} value={inputs.actualWeightGrams} onChange={(e) => update('actualWeightGrams', Math.max(0, numInput(e.target.value, 0)))} className={DARK_INPUT} />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="fk-len" className="block text-[10px] font-mono text-[#8F96A4]">L cm</label>
                      <input id="fk-len" type="number" min={0} value={inputs.lengthCm} onChange={(e) => update('lengthCm', Math.max(0, numInput(e.target.value, 0)))} className={DARK_INPUT} />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="fk-br" className="block text-[10px] font-mono text-[#8F96A4]">B cm</label>
                      <input id="fk-br" type="number" min={0} value={inputs.breadthCm} onChange={(e) => update('breadthCm', Math.max(0, numInput(e.target.value, 0)))} className={DARK_INPUT} />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="fk-ht" className="block text-[10px] font-mono text-[#8F96A4]">H cm</label>
                      <input id="fk-ht" type="number" min={0} value={inputs.heightCm} onChange={(e) => update('heightCm', Math.max(0, numInput(e.target.value, 0)))} className={DARK_INPUT} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3 items-end">
                    <div className="grid grid-cols-3 gap-1 bg-[#15181F] border border-white/[0.08] rounded-xl p-1">
                      {(['local', 'zonal', 'national'] as ShippingZone[]).map((z) => (
                        <button
                          key={z}
                          type="button"
                          aria-pressed={inputs.zone === z}
                          onClick={() => update('zone', z)}
                          className={`h-9 rounded-lg text-[10px] font-semibold capitalize transition-colors ${
                            inputs.zone === z ? 'bg-[#F5F5F2] text-[#0E1015]' : 'text-[#8F96A4]'
                          }`}
                        >
                          {z}
                        </button>
                      ))}
                    </div>
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <label htmlFor="fk-ship" className="block text-[10px] font-mono text-[#8F96A4]">
                          Logistics Fee (₹)
                        </label>
                        {inputs.shippingFeeOverride !== null && (
                          <button
                            type="button"
                            onClick={() => update('shippingFeeOverride', null)}
                            className="text-[10px] font-mono text-[#A3ABB9] underline"
                          >
                            Auto
                          </button>
                        )}
                      </div>
                      <input
                        id="fk-ship"
                        type="number"
                        min={0}
                        value={inputs.shippingFeeOverride !== null ? inputs.shippingFeeOverride : out.autoShippingFee}
                        onChange={(e) =>
                          update(
                            'shippingFeeOverride',
                            e.target.value === '' ? null : Math.max(0, numInput(e.target.value, 0))
                          )
                        }
                        className={DARK_INPUT}
                      />
                    </div>
                  </div>
                </div>

                {/* Returns, RTO, Damage, Ads */}
                <div className="pt-4 border-t border-white/[0.07] space-y-3">
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="space-y-1">
                      <label htmlFor="fk-ret" className="block text-[10px] font-mono text-[#8F96A4]">Return %</label>
                      <input id="fk-ret" type="number" min={0} max={99} value={inputs.returnPercent} onChange={(e) => update('returnPercent', numInput(e.target.value, 0))} className={DARK_INPUT} />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="fk-rto" className="block text-[10px] font-mono text-[#8F96A4]">RTO %</label>
                      <input id="fk-rto" type="number" min={0} max={99} value={inputs.rtoPercent} onChange={(e) => update('rtoPercent', numInput(e.target.value, 0))} className={DARK_INPUT} />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="fk-dmg" className="block text-[10px] font-mono text-[#8F96A4]">Damage %</label>
                      <input id="fk-dmg" type="number" min={0} max={100} value={inputs.damagePercentOnReturns} onChange={(e) => update('damagePercentOnReturns', numInput(e.target.value, 0))} className={DARK_INPUT} />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="space-y-1">
                      <label htmlFor="fk-revship" className="block text-[10px] font-mono text-[#8F96A4]">Rev. Ship ₹</label>
                      <input id="fk-revship" type="number" min={0} value={inputs.reverseShippingFee} onChange={(e) => update('reverseShippingFee', Math.max(0, numInput(e.target.value, 0)))} className={DARK_INPUT} />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="fk-rtofee" className="block text-[10px] font-mono text-[#8F96A4]">RTO Fee ₹</label>
                      <input id="fk-rtofee" type="number" min={0} value={inputs.rtoFee} onChange={(e) => update('rtoFee', Math.max(0, numInput(e.target.value, 0)))} className={DARK_INPUT} />
                    </div>
                    <div className="space-y-1">
                      <label htmlFor="fk-ads" className="block text-[10px] font-mono text-[#8F96A4]">Ad/Order ₹</label>
                      <input id="fk-ads" type="number" min={0} value={inputs.adSpendPerOrder} onChange={(e) => update('adSpendPerOrder', Math.max(0, numInput(e.target.value, 0)))} className={DARK_INPUT} />
                    </div>
                  </div>
                  {errorMap.returnPercent && (
                    <p className="text-[11px] text-red-400">{errorMap.returnPercent}</p>
                  )}
                </div>

                {/* GST Registered Toggle */}
                <div className="pt-4 border-t border-white/[0.07] space-y-2">
                  <span className={DARK_LABEL}>GST Registration (ITC Credit)</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      type="button"
                      aria-pressed={inputs.gstRegistered}
                      onClick={() => update('gstRegistered', true)}
                      className={`h-9 rounded-lg border text-xs font-medium ${
                        inputs.gstRegistered
                          ? 'bg-[#F5F5F2] border-[#F5F5F2] text-[#0E1015]'
                          : 'bg-[#15181F] border-white/[0.08] text-[#B8BEC9]'
                      }`}
                    >
                      Registered (ITC Yes)
                    </button>
                    <button
                      type="button"
                      aria-pressed={!inputs.gstRegistered}
                      onClick={() => update('gstRegistered', false)}
                      className={`h-9 rounded-lg border text-xs font-medium ${
                        !inputs.gstRegistered
                          ? 'bg-[#F5F5F2] border-[#F5F5F2] text-[#0E1015]'
                          : 'bg-[#15181F] border-white/[0.08] text-[#B8BEC9]'
                      }`}
                    >
                      Unregistered (No ITC)
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          <p className="text-[11px] text-[#7A818F] leading-relaxed px-1">
            Rates checked <strong className="text-[#B8BEC9]">26 Dec 2026</strong>. Flipkart rate card Seller Hub login ke baad dikhta hai, apna rate wahan se mila kar daalo. Fees badal sakti hain.
          </p>
        </div>

        {/* RIGHT: High-Contrast Tactile Warm-Ivory Bank Settlement Statement */}
        <div className="lg:col-span-7 lg:sticky lg:top-24 space-y-4">
          <div className="rounded-[24px] bg-[#FAFAF7] text-[#111318] border border-black/[0.08] shadow-[0_32px_80px_-24px_rgba(0,0,0,0.65)] overflow-hidden print:shadow-none print:border-black/20">
            {/* Hero Payout Slip Band */}
            <div className="p-6 sm:p-8 lg:p-9 space-y-6 border-b border-black/[0.08]">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] sm:text-[11px] font-mono uppercase tracking-[0.14em] text-[#646B78]">
                    Estimated Bank Settlement · Per Delivered Order
                  </p>
                  <div className="flex flex-wrap items-baseline gap-3 mt-2">
                    <span className="text-5xl sm:text-7xl font-bold font-mono tabular-nums tracking-[-0.045em] text-[#111318] leading-none">
                      {formatInrWhole(out.bankSettlement)}
                    </span>
                    <span className="text-sm font-mono tabular-nums font-medium text-[#525866]">
                      {out.bankSettlementSharePct.toFixed(1)}% of price
                    </span>
                  </div>
                  <p className="text-xs font-mono text-[#6E7583] mt-2">
                    Exact cash: {formatInrExact(out.bankSettlement)} · Payout ~7 din dispatch ke baad
                  </p>
                </div>

                <div className="flex flex-col items-start sm:items-end gap-1.5">
                  <span
                    className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold ${verdictStyle.pill}`}
                  >
                    {verdictStyle.label}
                  </span>
                  <span className="text-xs font-mono tabular-nums text-[#525866]">
                    {out.marginPctOnPrice.toFixed(1)}% net margin
                  </span>
                </div>
              </div>

              {/* Clean Architectural Waterfall Share Bar */}
              <div className="space-y-2.5">
                <div className="h-3 w-full rounded-full bg-[#ECECE7] overflow-hidden flex">
                  <div
                    className="h-full bg-[#111318] transition-all duration-300"
                    style={{ width: `${out.priceShares.bankPct}%` }}
                    title={`Bank ${out.priceShares.bankPct.toFixed(1)}%`}
                  />
                  <div
                    className="h-full bg-[#8D95A5] transition-all duration-300"
                    style={{ width: `${out.priceShares.marketplaceFeePct}%` }}
                    title={`Marketplace ${out.priceShares.marketplaceFeePct.toFixed(1)}%`}
                  />
                  <div
                    className="h-full bg-[#DC2626] transition-all duration-300"
                    style={{ width: `${out.priceShares.logisticsPct}%` }}
                    title={`Logistics ${out.priceShares.logisticsPct.toFixed(1)}%`}
                  />
                  <div
                    className="h-full bg-[#D97706] transition-all duration-300"
                    style={{ width: `${out.priceShares.gstAndTaxPct}%` }}
                    title={`GST + TCS/TDS ${out.priceShares.gstAndTaxPct.toFixed(1)}%`}
                  />
                </div>
                <div className="flex flex-wrap gap-x-5 gap-y-1 text-[11px] font-mono text-[#525866]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#111318]" />
                    Bank {out.priceShares.bankPct.toFixed(0)}%
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#8D95A5]" />
                    Marketplace {out.priceShares.marketplaceFeePct.toFixed(0)}%
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#DC2626]" />
                    Logistics {out.priceShares.logisticsPct.toFixed(0)}%
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#D97706]" />
                    GST + TCS/TDS {out.priceShares.gstAndTaxPct.toFixed(0)}%
                  </span>
                </div>
              </div>
            </div>

            {/* Dynamic Warnings (Editorial Left-Rule Style) */}
            {out.lowPriceLogisticsWarning && (
              <div className="px-6 sm:px-8 py-3.5 bg-red-50 border-b border-red-200/80 border-l-4 border-l-red-600 flex items-start gap-3 text-xs text-red-900">
                <AlertTriangle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" strokeWidth={1.75} />
                <p className="leading-relaxed">
                  <strong>Logistics Fee {out.logisticsPctOfPrice.toFixed(1)}% hai:</strong> Customer Logistics Fee ({formatInrExact(out.shippingFee)}) price ka 30% cross kar gayi. <strong>Price badhao ya combo banao, is price par ghata pakka hai.</strong>
                </p>
              </div>
            )}

            {out.jumpTrapWarning && out.profitAt999 !== null && out.profitAt1000 !== null && (
              <div className="px-6 sm:px-8 py-3.5 bg-amber-50 border-b border-amber-200/80 border-l-4 border-l-amber-600 flex items-start gap-3 text-xs text-amber-950">
                <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" strokeWidth={1.75} />
                <p className="leading-relaxed">
                  <strong>₹1,000 Commission Jump:</strong> ₹999 par profit{' '}
                  <span className="font-mono font-semibold">{formatInrExact(out.profitAt999)}/order</span>{' '}
                  hai, par ₹1,000 par commission start hone se{' '}
                  <span className="font-mono font-semibold">{formatInrExact(out.profitAt1000)}/order</span>{' '}
                  reh jata hai.
                </p>
              </div>
            )}

            {/* 3-Column High-Impact Profit Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-black/[0.08] border-b border-black/[0.08] bg-[#F3F3EE]">
              <div className="px-6 py-4">
                <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#646B78]">
                  True Profit / Delivered
                </p>
                <p
                  className={`text-2xl font-bold font-mono tabular-nums mt-1 ${
                    out.profitDelivered >= 0 ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  {formatInrExact(out.profitDelivered)}
                </p>
                <p className="text-[11px] text-[#646B78] mt-0.5">
                  {inputs.gstRegistered ? 'ITC wapas jod kar' : 'No ITC applied'}
                </p>
              </div>

              <div className="px-6 py-4">
                <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#646B78]">
                  After Return &amp; RTO
                </p>
                <p
                  className={`text-2xl font-bold font-mono tabular-nums mt-1 ${
                    out.profitPerShippedOrder >= 0 ? 'text-emerald-700' : 'text-red-700'
                  }`}
                >
                  {formatInrExact(out.profitPerShippedOrder)}
                </p>
                <p className="text-[11px] font-mono text-[#646B78] mt-0.5">
                  {formatInrWhole(out.profitPer100Orders)} / 100 orders
                </p>
              </div>

              <div className="px-6 py-4">
                <p className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#646B78]">
                  Break-Even Price
                </p>
                <p className="text-2xl font-bold font-mono tabular-nums mt-1 text-[#111318]">
                  {out.breakEvenPrice !== null ? formatInrWhole(out.breakEvenPrice) : 'N/A'}
                </p>
                <p className="text-[11px] text-[#646B78] mt-0.5">
                  {out.breakEvenCrosses1000 ? 'Crosses ₹1,000 jump' : `${out.keptOrdersPer100}/100 kept`}
                </p>
              </div>
            </div>

            {/* Clean Output Tabs: Statement | Reverse Price | Return Matrix */}
            <div className="px-6 sm:px-8 pt-5 pb-7 space-y-5">
              <div className="print:hidden flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex rounded-xl bg-[#ECECE7] p-1 gap-0.5">
                  {(
                    [
                      ['statement', 'Deduction Ledger'],
                      ['reverse', 'Reverse Price'],
                      ['matrix', 'Return Matrix'],
                    ] as [OutputTab, string][]
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={outputTab === id}
                      onClick={() => setOutputTab(id)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        outputTab === id
                          ? 'bg-white text-[#111318] shadow-sm'
                          : 'text-[#5C6370] hover:text-[#111318]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#6E7583]">
                  {inputs.categoryType === 'fashion' ? 'Fashion' : 'Non-Fashion'} · {inputs.paymentMode.toUpperCase()}
                </span>
              </div>

              {outputTab === 'statement' && (
                <div className="space-y-4">
                  <table className="w-full text-xs sm:text-[13px] border-collapse">
                    <tbody className="divide-y divide-black/[0.07]">
                      <tr>
                        <td className="py-2.5 text-[#373D47]">Selling Price (GST inclusive)</td>
                        <td className="py-2.5 text-right font-mono tabular-nums font-semibold text-[#111318]">
                          {formatInrExact(out.sellingPrice)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 text-[#525866]">
                          Marketplace Fee: Commission ({out.effectiveCommissionPercent}%)
                        </td>
                        <td className="py-2.5 text-right font-mono tabular-nums text-[#373D47]">
                          -{formatInrExact(out.commissionFee)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 text-[#525866]">
                          Marketplace Fee: Fixed / Closing ({inputs.sellerTier}, {inputs.fulfilment === 'fbf' ? 'FBF' : 'Self-Ship'})
                        </td>
                        <td className="py-2.5 text-right font-mono tabular-nums text-[#373D47]">
                          -{formatInrExact(out.fixedFee)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 text-[#525866]">
                          Marketplace Fee: Collection ({out.collectionFeePercent}%)
                        </td>
                        <td className="py-2.5 text-right font-mono tabular-nums text-[#373D47]">
                          -{formatInrExact(out.collectionFee)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 text-[#525866]">
                          Customer Logistics Fee ({inputs.zone}, {out.chargeableWeightGrams}g)
                        </td>
                        <td className="py-2.5 text-right font-mono tabular-nums text-[#373D47]">
                          -{formatInrExact(out.shippingFee)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 text-[#525866]">
                          GST 18% on Fees{' '}
                          <span className="text-[11px] text-[#7A818F]">
                            ({inputs.gstRegistered ? 'ITC claimable' : 'cost, no GSTIN'})
                          </span>
                        </td>
                        <td className="py-2.5 text-right font-mono tabular-nums text-[#373D47]">
                          -{formatInrExact(out.gstOnFees)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 text-[#525866]">
                          TCS 0.5%{' '}
                          <span className="text-[11px] font-medium text-emerald-700">
                            (wapas milega · GST ledger)
                          </span>
                        </td>
                        <td className="py-2.5 text-right font-mono tabular-nums text-amber-800">
                          -{formatInrExact(out.tcs)}
                        </td>
                      </tr>
                      <tr>
                        <td className="py-2.5 text-[#525866]">
                          TDS 0.1% Sec 194-O{' '}
                          <span className="text-[11px] font-medium text-emerald-700">
                            (wapas milega · ITR credit)
                          </span>
                        </td>
                        <td className="py-2.5 text-right font-mono tabular-nums text-amber-800">
                          -{formatInrExact(out.tds)}
                        </td>
                      </tr>
                      <tr className="border-t-2 border-[#111318]">
                        <td className="py-3 font-bold text-[#111318]">Net Bank Settlement</td>
                        <td className="py-3 text-right font-mono tabular-nums font-bold text-[#111318]">
                          {formatInrExact(out.bankSettlement)}
                        </td>
                      </tr>
                    </tbody>
                  </table>

                  <div className="rounded-xl bg-[#F2F2ED] border border-black/[0.06] px-4 py-3 text-xs space-y-1.5 text-[#4B5260]">
                    <div className="flex justify-between">
                      <span>Return loss ({inputs.returnPercent}% orders · rev. ship + pack)</span>
                      <span className="font-mono tabular-nums text-red-700">
                        -{formatInrExact(out.lossPerCustomerReturn)} / return
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>RTO loss ({inputs.rtoPercent}% orders · fee + pack + ads)</span>
                      <span className="font-mono tabular-nums text-red-700">
                        -{formatInrExact(out.lossPerRto)} / RTO
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {outputTab === 'reverse' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs text-[#525866]">
                      Kitna profit ya margin chahiye? Required Flipkart selling price turant dekho.
                    </p>
                    <div className="inline-flex rounded-lg bg-[#ECECE7] p-0.5 text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => {
                          setReverseMode('profit');
                          setReverseTarget(100);
                        }}
                        className={`rounded-md px-3 py-1 ${
                          reverseMode === 'profit' ? 'bg-white text-[#111318] shadow-sm' : 'text-[#646B78]'
                        }`}
                      >
                        Profit ₹
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setReverseMode('margin');
                          setReverseTarget(15);
                        }}
                        className={`rounded-md px-3 py-1 ${
                          reverseMode === 'margin' ? 'bg-white text-[#111318] shadow-sm' : 'text-[#646B78]'
                        }`}
                      >
                        Margin %
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                    <div className="space-y-1.5">
                      <label htmlFor="fk-revtarget" className="block text-xs font-medium text-[#373D47]">
                        {reverseMode === 'profit' ? 'Target Profit / Shipped Order (₹)' : 'Target Net Margin (%)'}
                      </label>
                      <input
                        id="fk-revtarget"
                        type="number"
                        min={0}
                        value={reverseTarget}
                        onChange={(e) => setReverseTarget(Math.max(0, numInput(e.target.value, 0)))}
                        className="w-full h-11 rounded-xl bg-white border border-black/[0.15] px-3.5 text-sm font-mono tabular-nums text-[#111318] focus:border-[#111318] focus:outline-none"
                      />
                    </div>
                    <div className="rounded-xl bg-[#111318] text-[#FAFAF7] p-4 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#9AA2AF]">
                          Required Price
                        </p>
                        <p className="text-3xl font-bold font-mono tabular-nums">
                          {reverse.requiredPrice !== null
                            ? formatInrWhole(reverse.requiredPrice)
                            : 'N/A'}
                        </p>
                      </div>
                      {reverse.achievedMarginPct !== null && (
                        <span className="text-xs font-mono text-emerald-400">
                          {reverse.achievedMarginPct.toFixed(1)}%
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {outputTab === 'matrix' && (
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse font-mono tabular-nums">
                    <thead>
                      <tr className="border-b border-black/[0.1] text-[#646B78]">
                        <th className="py-2 pr-3 text-left font-medium">Return %</th>
                        <th className="py-2 px-3 text-right font-medium">
                          -10% ({formatInrWhole(Math.max(1, Math.round(inputs.sellingPrice * 0.9)))})
                        </th>
                        <th className="py-2 px-3 text-right font-semibold text-[#111318]">
                          Now ({formatInrWhole(inputs.sellingPrice)})
                        </th>
                        <th className="py-2 pl-3 text-right font-medium">
                          +10% ({formatInrWhole(Math.max(1, Math.round(inputs.sellingPrice * 1.1)))})
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.06]">
                      {sensitivityRows.map((ret) => {
                        const rowCells = sensitivity.filter((c) => c.returnPercent === ret);
                        return (
                          <tr key={ret}>
                            <td className="py-2.5 pr-3 text-[#373D47]">{ret}% return</td>
                            {rowCells.map((cell) => (
                              <td
                                key={`${ret}-${cell.priceDeltaLabel}`}
                                className={`py-2.5 px-3 text-right font-semibold ${
                                  cell.invalid || cell.profitPerShippedOrder === null
                                    ? 'text-[#9AA2AF]'
                                    : cell.profitPerShippedOrder > 0
                                      ? 'text-emerald-700'
                                      : cell.profitPerShippedOrder < 0
                                        ? 'text-red-700'
                                        : 'text-[#373D47]'
                                }`}
                              >
                                {cell.invalid || cell.profitPerShippedOrder === null
                                  ? 'N/A'
                                  : formatInrExact(cell.profitPerShippedOrder)}
                              </td>
                            ))}
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Slip Actions + Direct Audit Conversion Trigger */}
              <div className="print:hidden pt-4 border-t border-black/[0.08] flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#111318] hover:bg-[#1E222B] px-4 py-2.5 text-xs font-semibold text-white transition-colors active:scale-[0.98]"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'WhatsApp Copy'}
                  </button>
                  <button
                    type="button"
                    onClick={handlePrintPdf}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-black/[0.12] bg-white hover:bg-[#F3F3EE] px-3.5 py-2.5 text-xs font-medium text-[#373D47] transition-colors"
                  >
                    <Printer className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Export PDF
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActivePreset('fashion599');
                      setInputs(DEFAULT_FLIPKART_INPUTS);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-2 text-xs font-medium text-[#646B78] hover:text-[#111318]"
                  >
                    <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.5} />
                    Reset
                  </button>
                </div>

                <a
                  href={whatsappAuditUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#111318] underline underline-offset-4 hover:text-emerald-800"
                >
                  Free hisaab review on WhatsApp
                  <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* HIGH-CONVERTING SERVICE BRIDGE (IMMEDIATELY BELOW CALCULATOR, NOT BURIED!) */}
      <section className="print:hidden rounded-[24px] bg-[#101218] border border-white/[0.09] p-6 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#8E95A2]">
              Vine B Digital · Ghaziabad
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.025em] text-[#F5F5F2] leading-[1.15]">
              {dynamicBridgeHeadline}
            </h2>
            <p className="text-sm text-[#9DA4B2] leading-relaxed">
              Listing, pricing, return leakage aur ads ek saath sambhalne ke liye direct WhatsApp par apna product bhejo. Founding client pricing available hai.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Primary Conversion: Marketplace Management */}
            <div className="rounded-2xl bg-[#161922] border border-white/[0.1] p-5 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#8E95A2]">
                    Founding Client
                  </span>
                  <span className="text-xs font-mono font-bold text-[#F5F5F2]">₹9,999/mo se</span>
                </div>
                <h3 className="text-base font-bold text-[#F5F5F2]">
                  Amazon, Flipkart &amp; Meesho Management
                </h3>
                <p className="text-xs text-[#9DA4B2] leading-relaxed">
                  Catalog optimization, keyword ranking, pricing bands, ads aur return-control workflow.
                </p>
              </div>
              <div className="space-y-2">
                <a
                  href={whatsappAuditUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#F5F5F2] hover:bg-white px-4 py-2.5 text-xs font-semibold text-[#0E1015] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
                  Mera Flipkart hisaab dekhna hai
                </a>
                <a
                  href={getWhatsAppUrl('Flipkart SKU sheet margin check: I want to send my SKU sheet.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.14] hover:border-white/35 bg-transparent px-4 py-2 text-[11px] font-semibold text-[#E5E7EB] transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
                  Send your SKU sheet (Free check)
                </a>
                <Link
                  href="/start/marketplace-management"
                  className="block text-center text-[11px] font-medium text-[#A3ABB9] hover:text-white transition-colors"
                >
                  View service scope →
                </Link>
              </div>
            </div>

            {/* Secondary Conversion: Own Zero-Commission Website */}
            <div className="rounded-2xl bg-[#13161D] border border-white/[0.08] p-5 flex flex-col justify-between gap-5">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-[0.1em] text-[#8E95A2]">
                    0% Commission
                  </span>
                  <span className="text-xs font-mono font-bold text-[#F5F5F2]">₹14,999 se</span>
                </div>
                <h3 className="text-base font-bold text-[#F5F5F2]">
                  Apni Direct Website Par Becho
                </h3>
                <p className="text-xs text-[#9DA4B2] leading-relaxed">
                  Commission aur logistics aapke control me. 7 to 14 din me live, 100% domain aur code aapke naam.
                </p>
              </div>
              <Link
                href="/start/website-development"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.15] hover:border-white/35 px-4 py-2.5 text-xs font-semibold text-[#F5F5F2] transition-colors"
              >
                Website Scope &amp; Pricing
                <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-5 border-t border-white/[0.08]">
          <CalculatorLeadBridge
            source="flipkart-calculator"
            serviceTag="Amazon & Flipkart Seller Management"
            heading="Save your Flipkart payout numbers for a free pricing & return audit"
            ctaLabel="Send My Flipkart Numbers for Free Review"
            summaryText={`Flipkart Calculator: Price ${formatInrExact(out.sellingPrice)} (${inputs.categoryType}) | Bank Settlement ${formatInrExact(out.bankSettlement)} | Profit/Shipped ${formatInrExact(out.profitPerShippedOrder)} | Break-Even ${out.breakEvenPrice !== null ? formatInrWhole(out.breakEvenPrice) : 'N/A'} | Logistics ${out.logisticsPctOfPrice.toFixed(1)}% | Ret ${inputs.returnPercent}% | RTO ${inputs.rtoPercent}%`}
          />
        </div>
      </section>

      <style jsx global>{`
        .fk-slider {
          -webkit-appearance: none;
          appearance: none;
          height: 3px;
          background: rgba(255, 255, 255, 0.16);
          border-radius: 9999px;
          outline: none;
          cursor: pointer;
        }
        .fk-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 9999px;
          background: #f5f5f2;
          border: 3px solid #101218;
          box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.4);
          cursor: grab;
          transition: transform 0.12s ease;
        }
        .fk-slider::-webkit-slider-thumb:active {
          transform: scale(1.12);
          cursor: grabbing;
        }
        .fk-slider::-moz-range-thumb {
          width: 18px;
          height: 18px;
          border-radius: 9999px;
          background: #f5f5f2;
          border: 3px solid #101218;
          box-shadow: 0 0 0 1px rgba(255, 255, 255, 0.4);
          cursor: grab;
        }
        @page {
          size: A4 portrait;
          margin: 10mm;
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
          body > *:not(.fk-print-root) {
            display: none !important;
          }
          .fk-print-root {
            display: block !important;
            position: static !important;
            width: 100% !important;
            background: #ffffff !important;
            color: #111318 !important;
            font-family: "Inter", system-ui, sans-serif !important;
          }
        }
      `}</style>

      {/* Dedicated Single-Page A4 Print / PDF Statement (Invisible on screen, isolated on print) */}
      {mounted &&
        createPortal(
          <div className="fk-print-root hidden">
            <div className="w-full text-[#111318] space-y-5">
              {/* Letterhead */}
              <div className="flex items-start justify-between border-b-2 border-[#111318] pb-3">
                <div>
                  <p className="text-[10px] font-mono uppercase tracking-[0.14em] text-[#646B78]">
                    Vine B Digital · Ghaziabad
                  </p>
                  <h1 className="text-xl font-bold tracking-tight mt-0.5">
                    Flipkart Net Settlement Statement
                  </h1>
                </div>
                <div className="text-right text-[10px] font-mono text-[#525866] leading-relaxed">
                  <p>Checked: 26 Dec 2026</p>
                  <p>vinebdigital.com/tools/flipkart-settlement-calculator</p>
                </div>
              </div>

              {/* Inputs Summary */}
              <div className="grid grid-cols-4 gap-2 text-[10px] border border-[#D4D8DF] rounded-lg p-3 bg-[#F8F8F6]">
                <div>
                  <p className="text-[#646B78] uppercase font-mono">Selling Price</p>
                  <p className="font-mono font-bold text-xs">{formatInrExact(out.sellingPrice)}</p>
                </div>
                <div>
                  <p className="text-[#646B78] uppercase font-mono">Product / Pack</p>
                  <p className="font-mono font-bold text-xs">
                    {formatInrWhole(inputs.productCost)} / {formatInrWhole(inputs.packagingCost)}
                  </p>
                </div>
                <div>
                  <p className="text-[#646B78] uppercase font-mono">Category / Mode</p>
                  <p className="font-semibold text-xs">
                    {inputs.categoryType === 'fashion' ? 'Fashion' : 'Non-Fashion'} · {inputs.paymentMode.toUpperCase()}
                  </p>
                </div>
                <div>
                  <p className="text-[#646B78] uppercase font-mono">GST / ITC</p>
                  <p className="font-mono font-bold text-xs">
                    {inputs.productGstRate}% · {inputs.gstRegistered ? 'Reg. (ITC)' : 'Unreg.'}
                  </p>
                </div>
                <div>
                  <p className="text-[#646B78] uppercase font-mono">Tier / Fulfilment</p>
                  <p className="font-semibold text-xs capitalize">
                    {inputs.sellerTier} · {inputs.fulfilment === 'fbf' ? 'FBF' : 'Self-Ship'}
                  </p>
                </div>
                <div>
                  <p className="text-[#646B78] uppercase font-mono">Weight / Zone</p>
                  <p className="font-mono font-bold text-xs capitalize">
                    {out.chargeableWeightGrams}g · {inputs.zone}
                  </p>
                </div>
                <div>
                  <p className="text-[#646B78] uppercase font-mono">Return / RTO</p>
                  <p className="font-mono font-bold text-xs">
                    {inputs.returnPercent}% / {inputs.rtoPercent}%
                  </p>
                </div>
                <div>
                  <p className="text-[#646B78] uppercase font-mono">Rev. Ship / Ads</p>
                  <p className="font-mono font-bold text-xs">
                    {formatInrWhole(inputs.reverseShippingFee)} / {formatInrWhole(inputs.adSpendPerOrder)}
                  </p>
                </div>
              </div>

              {/* Hero KPI Row */}
              <div className="grid grid-cols-5 border border-[#D4D8DF] rounded-lg divide-x divide-[#D4D8DF]">
                <div className="col-span-2 p-3 bg-[#F3F3EE]">
                  <p className="text-[9px] font-mono uppercase tracking-[0.1em] text-[#646B78]">
                    Bank Settlement / Delivered
                  </p>
                  <p className="text-2xl font-bold font-mono mt-0.5">
                    {formatInrWhole(out.bankSettlement)}
                  </p>
                  <p className="text-[10px] font-mono text-[#525866]">
                    Exact: {formatInrExact(out.bankSettlement)} ({out.bankSettlementSharePct.toFixed(1)}%)
                  </p>
                </div>
                <div className="p-3">
                  <p className="text-[9px] font-mono uppercase tracking-[0.1em] text-[#646B78]">
                    Delivered Profit
                  </p>
                  <p className={`text-sm font-bold font-mono mt-1 ${out.profitDelivered >= 0 ? 'text-[#047857]' : 'text-[#B91C1C]'}`}>
                    {formatInrExact(out.profitDelivered)}
                  </p>
                  <p className="text-[9px] text-[#646B78]">{inputs.gstRegistered ? 'ITC back' : 'No ITC'}</p>
                </div>
                <div className="p-3">
                  <p className="text-[9px] font-mono uppercase tracking-[0.1em] text-[#646B78]">
                    After Ret &amp; RTO
                  </p>
                  <p className={`text-sm font-bold font-mono mt-1 ${out.profitPerShippedOrder >= 0 ? 'text-[#047857]' : 'text-[#B91C1C]'}`}>
                    {formatInrExact(out.profitPerShippedOrder)}
                  </p>
                  <p className="text-[9px] font-mono text-[#646B78]">
                    {formatInrWhole(out.profitPer100Orders)} / 100
                  </p>
                </div>
                <div className="p-3">
                  <p className="text-[9px] font-mono uppercase tracking-[0.1em] text-[#646B78]">
                    Break-Even
                  </p>
                  <p className="text-sm font-bold font-mono mt-1">
                    {out.breakEvenPrice !== null ? formatInrWhole(out.breakEvenPrice) : 'N/A'}
                  </p>
                  <p className={`text-[9px] font-semibold ${out.verdict === 'profit' ? 'text-[#047857]' : out.verdict === 'loss' ? 'text-[#B91C1C]' : 'text-[#B45309]'}`}>
                    {verdictStyle.label} ({out.marginPctOnPrice.toFixed(1)}%)
                  </p>
                </div>
              </div>

              {/* Warnings */}
              {(out.lowPriceLogisticsWarning || (out.jumpTrapWarning && out.profitAt999 !== null && out.profitAt1000 !== null)) && (
                <div className="space-y-1.5 text-[10px]">
                  {out.lowPriceLogisticsWarning && (
                    <p className="border-l-4 border-[#DC2626] bg-[#FEF2F2] px-3 py-1.5 text-[#7F1D1D]">
                      <strong>Logistics Warning ({out.logisticsPctOfPrice.toFixed(1)}%):</strong> Price badhao ya combo banao, is price par ghata pakka hai.
                    </p>
                  )}
                  {out.jumpTrapWarning && out.profitAt999 !== null && out.profitAt1000 !== null && (
                    <p className="border-l-4 border-[#D97706] bg-[#FFFBEB] px-3 py-1.5 text-[#78350F]">
                      <strong>Rs 1,000 Jump Alert:</strong> Rs 999 profit {formatInrExact(out.profitAt999)} vs Rs 1,000 profit {formatInrExact(out.profitAt1000)} per shipped order.
                    </p>
                  )}
                </div>
              )}

              {/* Deduction Ledger + Reconciliation */}
              <div className="grid grid-cols-12 gap-4">
                <div className="col-span-7 border border-[#D4D8DF] rounded-lg overflow-hidden">
                  <div className="bg-[#F3F3EE] px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.1em] font-semibold border-b border-[#D4D8DF]">
                    Deduction Ledger (Per Delivered Order)
                  </div>
                  <table className="w-full text-[11px] border-collapse">
                    <tbody className="divide-y divide-[#E5E7EB]">
                      <tr><td className="px-3 py-1.5">Selling Price (GST inclusive)</td><td className="px-3 py-1.5 text-right font-mono font-semibold">{formatInrExact(out.sellingPrice)}</td></tr>
                      <tr><td className="px-3 py-1.5">Marketplace Fee: Commission ({out.effectiveCommissionPercent}%)</td><td className="px-3 py-1.5 text-right font-mono">-{formatInrExact(out.commissionFee)}</td></tr>
                      <tr><td className="px-3 py-1.5">Marketplace Fee: Fixed / Closing Fee</td><td className="px-3 py-1.5 text-right font-mono">-{formatInrExact(out.fixedFee)}</td></tr>
                      <tr><td className="px-3 py-1.5">Marketplace Fee: Collection ({out.collectionFeePercent}%)</td><td className="px-3 py-1.5 text-right font-mono">-{formatInrExact(out.collectionFee)}</td></tr>
                      <tr><td className="px-3 py-1.5">Customer Logistics Fee (Shipping)</td><td className="px-3 py-1.5 text-right font-mono">-{formatInrExact(out.shippingFee)}</td></tr>
                      <tr><td className="px-3 py-1.5">GST 18% on Fees ({inputs.gstRegistered ? 'ITC claimable' : 'cost'})</td><td className="px-3 py-1.5 text-right font-mono">-{formatInrExact(out.gstOnFees)}</td></tr>
                      <tr><td className="px-3 py-1.5">TCS 0.5% (wapas milega, GST ledger)</td><td className="px-3 py-1.5 text-right font-mono">-{formatInrExact(out.tcs)}</td></tr>
                      <tr><td className="px-3 py-1.5">TDS 0.1% Sec 194-O (wapas milega, ITR)</td><td className="px-3 py-1.5 text-right font-mono">-{formatInrExact(out.tds)}</td></tr>
                      <tr className="bg-[#F3F3EE] font-bold"><td className="px-3 py-2">Net Bank Settlement (~7 din)</td><td className="px-3 py-2 text-right font-mono">{formatInrExact(out.bankSettlement)}</td></tr>
                    </tbody>
                  </table>
                </div>

                <div className="col-span-5 space-y-3">
                  <div className="border border-[#D4D8DF] rounded-lg overflow-hidden">
                    <div className="bg-[#F3F3EE] px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.1em] font-semibold border-b border-[#D4D8DF]">
                      True Profit Reconciliation
                    </div>
                    <div className="p-3 space-y-1.5 text-[10.5px]">
                      <div className="flex justify-between"><span>{inputs.gstRegistered ? 'Taxable Value' : 'Selling Price'}</span><span className="font-mono">{formatInrExact(inputs.gstRegistered ? out.taxableValue : out.sellingPrice)}</span></div>
                      <div className="flex justify-between"><span>{inputs.gstRegistered ? 'Fees (ex-GST)' : 'Fees + 18% GST'}</span><span className="font-mono">-{formatInrExact(inputs.gstRegistered ? out.totalFeesExGst : out.totalFeesExGst + out.gstOnFees)}</span></div>
                      <div className="flex justify-between"><span>Product + Pack + Ads</span><span className="font-mono">-{formatInrExact(inputs.productCost + inputs.packagingCost + inputs.adSpendPerOrder)}</span></div>
                      <div className="flex justify-between pt-1.5 border-t border-[#D4D8DF] font-bold"><span>Profit / Delivered</span><span className="font-mono">{formatInrExact(out.profitDelivered)}</span></div>
                      <div className="flex justify-between text-[#525866]"><span>Loss / Customer Return</span><span className="font-mono">-{formatInrExact(out.lossPerCustomerReturn)}</span></div>
                      <div className="flex justify-between text-[#525866]"><span>Loss / RTO</span><span className="font-mono">-{formatInrExact(out.lossPerRto)}</span></div>
                      <div className="flex justify-between pt-1.5 border-t border-[#D4D8DF] font-bold">
                        <span>Net / 100 Orders</span>
                        <span className={`font-mono ${out.profitPer100Orders >= 0 ? 'text-[#047857]' : 'text-[#B91C1C]'}`}>{formatInrWhole(out.profitPer100Orders)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Compact Sensitivity Table */}
                  <div className="border border-[#D4D8DF] rounded-lg overflow-hidden">
                    <div className="bg-[#F3F3EE] px-3 py-1.5 text-[10px] font-mono uppercase tracking-[0.1em] font-semibold border-b border-[#D4D8DF]">
                      Return vs Price Matrix
                    </div>
                    <table className="w-full text-[10px] font-mono">
                      <thead>
                        <tr className="border-b border-[#E5E7EB] text-[#646B78]">
                          <th className="px-2 py-1 text-left">Ret %</th>
                          <th className="px-2 py-1 text-right">-10%</th>
                          <th className="px-2 py-1 text-right text-[#111318]">Now</th>
                          <th className="px-2 py-1 text-right">+10%</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E5E7EB]">
                        {sensitivityRows.map((ret) => {
                          const rowCells = sensitivity.filter((c) => c.returnPercent === ret);
                          return (
                            <tr key={`print-${ret}`}>
                              <td className="px-2 py-1">{ret}%</td>
                              {rowCells.map((cell) => (
                                <td
                                  key={`print-${ret}-${cell.priceDeltaLabel}`}
                                  className={`px-2 py-1 text-right font-semibold ${
                                    cell.invalid || cell.profitPerShippedOrder === null
                                      ? 'text-[#9AA2AF]'
                                      : cell.profitPerShippedOrder >= 0
                                        ? 'text-[#047857]'
                                        : 'text-[#B91C1C]'
                                  }`}
                                >
                                  {cell.invalid || cell.profitPerShippedOrder === null
                                    ? 'N/A'
                                    : formatInrWhole(cell.profitPerShippedOrder)}
                                </td>
                              ))}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* Footer Disclaimer & Contact */}
              <div className="pt-3 border-t border-[#D4D8DF] flex items-end justify-between gap-4 text-[9.5px] text-[#525866]">
                <p className="max-w-[70%] leading-relaxed">
                  Rates checked 26 Dec 2026. Flipkart rate card Seller Hub me login ke baad dikhta hai, apna exact rate wahan se mila kar verify karein. Fees badal sakti hain. Indicative estimate only.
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
