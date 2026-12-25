export type ProductGstSlab = 0 | 5 | 18 | 40;
export type CategoryType = 'fashion' | 'non-fashion';
export type PaymentMode = 'prepaid' | 'cod';
export type SellerTier = 'bronze' | 'silver' | 'gold' | 'platinum';
export type FulfilmentType = 'self-ship' | 'fbf';
export type ShippingZone = 'local' | 'zonal' | 'national';
export type ReverseMode = 'profit' | 'margin';

export interface FlipkartInputs {
  sellingPrice: number;
  mrp?: number;
  productCost: number;
  packagingCost: number;
  productGstRate: ProductGstSlab;
  categoryType: CategoryType;
  /** Editable commission rate (%) used when price >= 1000 on non-fashion (or manually overridden). */
  commissionPercent: number;
  /** If true, user manually pinned commissionPercent even below Rs 1,000 or in Fashion. */
  commissionManualOverride: boolean;
  /** Commission rate (%) assumed if break-even or reverse solver crosses Rs 1,000 on non-fashion. */
  nonFashionCommissionAbove1000: number;
  paymentMode: PaymentMode;
  collectionFeePercent: number;
  sellerTier: SellerTier;
  fulfilment: FulfilmentType;
  /** Null means auto indicative default from slab/tier/fulfilment. */
  fixedFeeOverride: number | null;
  actualWeightGrams: number;
  lengthCm: number;
  breadthCm: number;
  heightCm: number;
  zone: ShippingZone;
  /** Null means auto indicative default from chargeable weight & zone. */
  shippingFeeOverride: number | null;
  returnPercent: number;
  rtoPercent: number;
  reverseShippingFee: number;
  rtoFee: number;
  damagePercentOnReturns: number;
  adSpendPerOrder: number;
  gstRegistered: boolean;
}

export interface FlipkartValidationError {
  field: string;
  message: string;
}

export interface FlipkartBreakdown {
  valid: boolean;
  errors: FlipkartValidationError[];
  sellingPrice: number;
  discountVsMrpPct: number | null;
  taxableValue: number;
  productGstAmount: number;
  effectiveCommissionPercent: number;
  commissionFee: number;
  autoFixedFee: number;
  fixedFee: number;
  collectionFeePercent: number;
  collectionFee: number;
  volumetricWeightGrams: number;
  chargeableWeightGrams: number;
  weightSlabs500g: number;
  autoShippingFee: number;
  shippingFee: number;
  logisticsPctOfPrice: number;
  lowPriceLogisticsWarning: boolean;
  marketplaceFeesExGst: number;
  totalFeesExGst: number;
  gstOnFees: number;
  tcs: number;
  tds: number;
  recoverableTaxTotal: number;
  totalCashDeducted: number;
  bankSettlement: number;
  bankSettlementSharePct: number;
  profitDelivered: number;
  deliveredMarginPct: number;
  keptOrdersPer100: number;
  returnOrdersPer100: number;
  rtoOrdersPer100: number;
  reverseShippingGst: number;
  reverseShippingCashTotal: number;
  reverseShippingCostUsed: number;
  damageCostPerReturn: number;
  lossPerCustomerReturn: number;
  lossPerRto: number;
  profitPer100Orders: number;
  profitPerShippedOrder: number;
  marginPctOnPrice: number;
  verdict: 'profit' | 'breakeven' | 'loss';
  verdictLabel: string;
  breakEvenPrice: number | null;
  breakEvenCrosses1000: boolean;
  profitAt999: number | null;
  profitAt1000: number | null;
  jumpTrapWarning: boolean;
  priceShares: {
    bankPct: number;
    marketplaceFeePct: number;
    logisticsPct: number;
    gstAndTaxPct: number;
  };
}

export interface SensitivityCell {
  price: number;
  priceDeltaLabel: '-10%' | 'Current' | '+10%';
  returnPercent: number;
  profitPerShippedOrder: number | null;
  marginPct: number | null;
  invalid: boolean;
}

export interface ReversePricingResult {
  requiredPrice: number | null;
  crosses1000: boolean;
  achievedProfitPerShipped: number | null;
  achievedMarginPct: number | null;
  jumpTrapWarning: boolean;
}

export const DEFAULT_FLIPKART_INPUTS: FlipkartInputs = {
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
};

/**
 * Indicative fixed (closing) fee slabs per delivered order, updated 26 Dec 2026.
 * Platinum: base - 20 (range -15 to -30), Gold/Silver: base, Bronze: base + 10.
 */
export function getIndicativeFixedFee(
  price: number,
  fulfilment: FulfilmentType,
  tier: SellerTier
): number {
  const safePrice = Math.max(0, price);
  let base = 0;

  if (fulfilment === 'fbf') {
    if (safePrice <= 250) base = 9;
    else if (safePrice <= 500) base = 14;
    else if (safePrice <= 1000) base = 24;
    else if (safePrice <= 5000) base = 50;
    else base = 70;
  } else {
    if (safePrice <= 250) base = 11;
    else if (safePrice <= 500) base = 18;
    else if (safePrice <= 1000) base = 30;
    else if (safePrice <= 5000) base = 65;
    else base = 90;
  }

  if (tier === 'platinum') return Math.max(0, base - 20);
  if (tier === 'bronze') return base + 10;
  return base;
}

export function getVolumetricWeightGrams(
  lengthCm: number,
  breadthCm: number,
  heightCm: number
): number {
  if (lengthCm <= 0 || breadthCm <= 0 || heightCm <= 0) return 0;
  // Standard courier divisor: (L * B * H cm) / 5000 kg => / 5 grams
  return (lengthCm * breadthCm * heightCm) / 5;
}

export function getChargeableWeightInfo(
  actualWeightGrams: number,
  lengthCm: number,
  breadthCm: number,
  heightCm: number
): { volumetricWeightGrams: number; chargeableWeightGrams: number; weightSlabs500g: number } {
  const volumetricWeightGrams = getVolumetricWeightGrams(lengthCm, breadthCm, heightCm);
  const rawMax = Math.max(Math.max(0, actualWeightGrams), volumetricWeightGrams, 1);
  const weightSlabs500g = Math.max(1, Math.ceil(rawMax / 500));
  const chargeableWeightGrams = weightSlabs500g * 500;
  return { volumetricWeightGrams, chargeableWeightGrams, weightSlabs500g };
}

/**
 * Indicative forward Customer Logistics Fee (shipping) by chargeable 500g slab and zone.
 * Local and zonal under 500g reported free; national under 500g midpoint of Rs 16-40 = Rs 30.
 */
export function getIndicativeShippingFee(
  zone: ShippingZone,
  weightSlabs500g: number
): number {
  const extraSlabs = Math.max(0, weightSlabs500g - 1);
  if (zone === 'local') return 0 + extraSlabs * 12;
  if (zone === 'zonal') return 0 + extraSlabs * 22;
  return 30 + extraSlabs * 30;
}

export function getDefaultCollectionFeePercent(mode: PaymentMode): number {
  return mode === 'cod' ? 2 : 0;
}

export function getEffectiveCommissionPercent(
  price: number,
  inputs: Pick<
    FlipkartInputs,
    'categoryType' | 'commissionPercent' | 'commissionManualOverride' | 'nonFashionCommissionAbove1000'
  >,
  useSolverRule = false
): number {
  if (inputs.commissionManualOverride && !useSolverRule) {
    return clampPercent(inputs.commissionPercent);
  }
  if (inputs.categoryType === 'fashion') return 0;
  if (price < 1000) {
    return inputs.commissionManualOverride ? clampPercent(inputs.commissionPercent) : 0;
  }
  // Price >= 1000 on Non-Fashion
  if (useSolverRule) {
    return clampPercent(
      inputs.commissionPercent > 0 ? inputs.commissionPercent : inputs.nonFashionCommissionAbove1000
    );
  }
  return clampPercent(inputs.commissionPercent);
}

function clampPercent(val: number): number {
  if (!Number.isFinite(val)) return 0;
  return Math.max(0, Math.min(100, val));
}

function round2(val: number): number {
  return Math.round((val + Number.EPSILON) * 100) / 100;
}

export function validateFlipkartInputs(inputs: FlipkartInputs): FlipkartValidationError[] {
  const errors: FlipkartValidationError[] = [];
  if (!Number.isFinite(inputs.sellingPrice) || inputs.sellingPrice <= 0) {
    errors.push({ field: 'sellingPrice', message: 'Selling price Rs 0 se zyada hona chahiye.' });
  }
  const pctFields: [string, number, string][] = [
    ['commissionPercent', inputs.commissionPercent, 'Commission %'],
    ['collectionFeePercent', inputs.collectionFeePercent, 'Collection fee %'],
    ['returnPercent', inputs.returnPercent, 'Customer return %'],
    ['rtoPercent', inputs.rtoPercent, 'RTO %'],
    ['damagePercentOnReturns', inputs.damagePercentOnReturns, 'Damage % on returns'],
  ];
  for (const [field, val, label] of pctFields) {
    if (!Number.isFinite(val) || val < 0 || val > 100) {
      errors.push({ field, message: `${label} 0 se 100 ke beech hona chahiye.` });
    }
  }
  if (
    Number.isFinite(inputs.returnPercent) &&
    Number.isFinite(inputs.rtoPercent) &&
    inputs.returnPercent + inputs.rtoPercent >= 100
  ) {
    errors.push({
      field: 'returnPercent',
      message: 'Customer return + RTO milakar 100% se kam hona chahiye.',
    });
  }
  return errors;
}

function evalProfitAtPrice(
  price: number,
  inputs: FlipkartInputs,
  returnPctOverride?: number
): {
  profitDelivered: number;
  profitPerShippedOrder: number;
  profitPer100Orders: number;
  marginPctOnPrice: number;
} {
  const returnPct = returnPctOverride !== undefined ? returnPctOverride : inputs.returnPercent;
  const rtoPct = inputs.rtoPercent;
  const keptOrders = Math.max(0, 100 - returnPct - rtoPct);

  const taxableValue = price / (1 + inputs.productGstRate / 100);
  const effectiveCommPct = getEffectiveCommissionPercent(price, inputs, true);
  const commissionFee = price * (effectiveCommPct / 100);
  const fixedFee =
    inputs.fixedFeeOverride !== null
      ? Math.max(0, inputs.fixedFeeOverride)
      : getIndicativeFixedFee(price, inputs.fulfilment, inputs.sellerTier);
  const collectionFee = price * (clampPercent(inputs.collectionFeePercent) / 100);

  const { weightSlabs500g } = getChargeableWeightInfo(
    inputs.actualWeightGrams,
    inputs.lengthCm,
    inputs.breadthCm,
    inputs.heightCm
  );
  const shippingFee =
    inputs.shippingFeeOverride !== null
      ? Math.max(0, inputs.shippingFeeOverride)
      : getIndicativeShippingFee(inputs.zone, weightSlabs500g);

  const totalFeesExGst = commissionFee + fixedFee + collectionFee + shippingFee;
  const gstOnFees = totalFeesExGst * 0.18;

  const profitDelivered = inputs.gstRegistered
    ? taxableValue - totalFeesExGst - inputs.productCost - inputs.packagingCost - inputs.adSpendPerOrder
    : price - totalFeesExGst - gstOnFees - inputs.productCost - inputs.packagingCost - inputs.adSpendPerOrder;

  const reverseShippingCostUsed = inputs.gstRegistered
    ? inputs.reverseShippingFee
    : inputs.reverseShippingFee * 1.18;
  const damageCostPerReturn = inputs.productCost * (clampPercent(inputs.damagePercentOnReturns) / 100);
  const lossPerCustomerReturn = reverseShippingCostUsed + inputs.packagingCost + damageCostPerReturn;

  const rtoFeeCost = inputs.gstRegistered ? inputs.rtoFee : inputs.rtoFee * 1.18;
  const lossPerRto = rtoFeeCost + inputs.packagingCost + inputs.adSpendPerOrder;

  const profitPer100Orders =
    keptOrders * profitDelivered - returnPct * lossPerCustomerReturn - rtoPct * lossPerRto;
  const profitPerShippedOrder = profitPer100Orders / 100;
  const marginPctOnPrice = price > 0 ? (profitPerShippedOrder / price) * 100 : 0;

  return {
    profitDelivered,
    profitPerShippedOrder,
    profitPer100Orders,
    marginPctOnPrice,
  };
}

/**
 * Piecewise segment solver that respects fixed-fee slab jumps (250/500/1000/5000)
 * and the Rs 1,000 non-fashion commission start jump.
 */
function solvePriceForTarget(
  inputs: FlipkartInputs,
  predicate: (price: number) => boolean
): { price: number | null; crosses1000: boolean; jumpTrapWarning: boolean } {
  if (inputs.returnPercent + inputs.rtoPercent >= 100) {
    return { price: null, crosses1000: false, jumpTrapWarning: false };
  }

  const segments: [number, number][] =
    inputs.fixedFeeOverride !== null
      ? [
          [1, 999.99],
          [1000, 100000],
        ]
      : [
          [1, 250],
          [250.01, 500],
          [500.01, 999.99],
          [1000, 5000],
          [5000.01, 100000],
        ];

  let foundPrice: number | null = null;
  for (const [lo, hi] of segments) {
    if (!predicate(hi)) continue;
    if (predicate(lo)) {
      foundPrice = lo;
      break;
    }
    let left = lo;
    let right = hi;
    for (let i = 0; i < 48; i++) {
      const mid = (left + right) / 2;
      if (predicate(mid)) {
        right = mid;
      } else {
        left = mid;
      }
    }
    foundPrice = right;
    break;
  }

  if (foundPrice !== null) {
    foundPrice = Math.ceil(foundPrice);
    // Double-check rounded integer price still meets the target (avoids rounding shortfall at slab edges)
    if (!predicate(foundPrice) && predicate(foundPrice + 1)) {
      foundPrice = foundPrice + 1;
    }
  }

  const crosses1000 =
    inputs.categoryType === 'non-fashion' && foundPrice !== null && foundPrice >= 1000;
  const p999 = evalProfitAtPrice(999, inputs).profitPerShippedOrder;
  const p1000 = evalProfitAtPrice(1000, inputs).profitPerShippedOrder;
  const jumpTrapWarning =
    inputs.categoryType === 'non-fashion' &&
    (inputs.commissionPercent > 0 || inputs.nonFashionCommissionAbove1000 > 0) &&
    p1000 < p999;

  return { price: foundPrice, crosses1000, jumpTrapWarning };
}

export function calculateFlipkartSettlement(inputs: FlipkartInputs): FlipkartBreakdown {
  const errors = validateFlipkartInputs(inputs);
  const price = Math.max(0.01, Number.isFinite(inputs.sellingPrice) ? inputs.sellingPrice : 0);

  const taxableValue = price / (1 + inputs.productGstRate / 100);
  const productGstAmount = price - taxableValue;

  const effectiveCommissionPercent = getEffectiveCommissionPercent(price, inputs, false);
  const commissionFee = price * (effectiveCommissionPercent / 100);

  const autoFixedFee = getIndicativeFixedFee(price, inputs.fulfilment, inputs.sellerTier);
  const fixedFee =
    inputs.fixedFeeOverride !== null ? Math.max(0, inputs.fixedFeeOverride) : autoFixedFee;

  const collectionFeePercent = clampPercent(inputs.collectionFeePercent);
  const collectionFee = price * (collectionFeePercent / 100);

  const { volumetricWeightGrams, chargeableWeightGrams, weightSlabs500g } = getChargeableWeightInfo(
    inputs.actualWeightGrams,
    inputs.lengthCm,
    inputs.breadthCm,
    inputs.heightCm
  );
  const autoShippingFee = getIndicativeShippingFee(inputs.zone, weightSlabs500g);
  const shippingFee =
    inputs.shippingFeeOverride !== null ? Math.max(0, inputs.shippingFeeOverride) : autoShippingFee;

  const marketplaceFeesExGst = commissionFee + fixedFee + collectionFee;
  const totalFeesExGst = marketplaceFeesExGst + shippingFee;
  const gstOnFees = totalFeesExGst * 0.18;

  const tcs = taxableValue * 0.005;
  const tds = taxableValue * 0.001;
  const recoverableTaxTotal = tcs + tds;

  const totalCashDeducted = totalFeesExGst + gstOnFees + recoverableTaxTotal;
  const bankSettlement = price - totalCashDeducted;
  const bankSettlementSharePct = (bankSettlement / price) * 100;

  const logisticsPctOfPrice = (shippingFee / price) * 100;
  const lowPriceLogisticsWarning = logisticsPctOfPrice > 30;

  const profitDelivered = inputs.gstRegistered
    ? taxableValue - totalFeesExGst - inputs.productCost - inputs.packagingCost - inputs.adSpendPerOrder
    : price - totalFeesExGst - gstOnFees - inputs.productCost - inputs.packagingCost - inputs.adSpendPerOrder;
  const deliveredMarginPct = (profitDelivered / price) * 100;

  const returnPct = clampPercent(inputs.returnPercent);
  const rtoPct = clampPercent(inputs.rtoPercent);
  const keptOrdersPer100 = Math.max(0, 100 - returnPct - rtoPct);

  const reverseShippingGst = inputs.reverseShippingFee * 0.18;
  const reverseShippingCashTotal = inputs.reverseShippingFee + reverseShippingGst;
  const reverseShippingCostUsed = inputs.gstRegistered
    ? inputs.reverseShippingFee
    : reverseShippingCashTotal;
  const damageCostPerReturn =
    inputs.productCost * (clampPercent(inputs.damagePercentOnReturns) / 100);
  const lossPerCustomerReturn =
    reverseShippingCostUsed + inputs.packagingCost + damageCostPerReturn;

  const rtoFeeCostUsed = inputs.gstRegistered ? inputs.rtoFee : inputs.rtoFee * 1.18;
  const lossPerRto = rtoFeeCostUsed + inputs.packagingCost + inputs.adSpendPerOrder;

  const profitPer100Orders =
    keptOrdersPer100 * profitDelivered - returnPct * lossPerCustomerReturn - rtoPct * lossPerRto;
  const profitPerShippedOrder = profitPer100Orders / 100;
  const marginPctOnPrice = (profitPerShippedOrder / price) * 100;

  let verdict: 'profit' | 'breakeven' | 'loss' = 'breakeven';
  let verdictLabel = 'Kinare par hai';
  if (marginPctOnPrice < 0) {
    verdict = 'loss';
    verdictLabel = 'Ghata hai';
  } else if (marginPctOnPrice >= 5) {
    verdict = 'profit';
    verdictLabel = 'Fayda hai';
  }

  const breakEvenSolve = solvePriceForTarget(
    inputs,
    (candidatePrice) => evalProfitAtPrice(candidatePrice, inputs).profitPerShippedOrder >= 0
  );

  const profitAt999 =
    inputs.categoryType === 'non-fashion'
      ? round2(evalProfitAtPrice(999, inputs).profitPerShippedOrder)
      : null;
  const profitAt1000 =
    inputs.categoryType === 'non-fashion'
      ? round2(evalProfitAtPrice(1000, inputs).profitPerShippedOrder)
      : null;

  const discountVsMrpPct =
    inputs.mrp && inputs.mrp > price ? ((inputs.mrp - price) / inputs.mrp) * 100 : null;

  const positiveBank = Math.max(0, bankSettlement);
  const denom = Math.max(price, 0.01);
  const priceShares = {
    bankPct: Math.min(100, Math.max(0, (positiveBank / denom) * 100)),
    marketplaceFeePct: Math.min(100, Math.max(0, (marketplaceFeesExGst / denom) * 100)),
    logisticsPct: Math.min(100, Math.max(0, (shippingFee / denom) * 100)),
    gstAndTaxPct: Math.min(100, Math.max(0, ((gstOnFees + recoverableTaxTotal) / denom) * 100)),
  };

  return {
    valid: errors.length === 0,
    errors,
    sellingPrice: round2(price),
    discountVsMrpPct: discountVsMrpPct !== null ? round2(discountVsMrpPct) : null,
    taxableValue: round2(taxableValue),
    productGstAmount: round2(productGstAmount),
    effectiveCommissionPercent: round2(effectiveCommissionPercent),
    commissionFee: round2(commissionFee),
    autoFixedFee: round2(autoFixedFee),
    fixedFee: round2(fixedFee),
    collectionFeePercent: round2(collectionFeePercent),
    collectionFee: round2(collectionFee),
    volumetricWeightGrams: round2(volumetricWeightGrams),
    chargeableWeightGrams: round2(chargeableWeightGrams),
    weightSlabs500g,
    autoShippingFee: round2(autoShippingFee),
    shippingFee: round2(shippingFee),
    logisticsPctOfPrice: round2(logisticsPctOfPrice),
    lowPriceLogisticsWarning,
    marketplaceFeesExGst: round2(marketplaceFeesExGst),
    totalFeesExGst: round2(totalFeesExGst),
    gstOnFees: round2(gstOnFees),
    tcs: round2(tcs),
    tds: round2(tds),
    recoverableTaxTotal: round2(recoverableTaxTotal),
    totalCashDeducted: round2(totalCashDeducted),
    bankSettlement: round2(bankSettlement),
    bankSettlementSharePct: round2(bankSettlementSharePct),
    profitDelivered: round2(profitDelivered),
    deliveredMarginPct: round2(deliveredMarginPct),
    keptOrdersPer100: round2(keptOrdersPer100),
    returnOrdersPer100: round2(returnPct),
    rtoOrdersPer100: round2(rtoPct),
    reverseShippingGst: round2(reverseShippingGst),
    reverseShippingCashTotal: round2(reverseShippingCashTotal),
    reverseShippingCostUsed: round2(reverseShippingCostUsed),
    damageCostPerReturn: round2(damageCostPerReturn),
    lossPerCustomerReturn: round2(lossPerCustomerReturn),
    lossPerRto: round2(lossPerRto),
    profitPer100Orders: round2(profitPer100Orders),
    profitPerShippedOrder: round2(profitPerShippedOrder),
    marginPctOnPrice: round2(marginPctOnPrice),
    verdict,
    verdictLabel,
    breakEvenPrice: breakEvenSolve.price,
    breakEvenCrosses1000: breakEvenSolve.crosses1000,
    profitAt999,
    profitAt1000,
    jumpTrapWarning: breakEvenSolve.jumpTrapWarning,
    priceShares,
  };
}

export function solveReversePricing(
  inputs: FlipkartInputs,
  mode: ReverseMode,
  targetValue: number
): ReversePricingResult {
  const safeTarget = Number.isFinite(targetValue) ? Math.max(0, targetValue) : 0;
  const solved = solvePriceForTarget(inputs, (candidatePrice) => {
    const res = evalProfitAtPrice(candidatePrice, inputs);
    return mode === 'profit'
      ? res.profitPerShippedOrder >= safeTarget
      : res.marginPctOnPrice >= safeTarget;
  });

  if (solved.price === null) {
    return {
      requiredPrice: null,
      crosses1000: false,
      achievedProfitPerShipped: null,
      achievedMarginPct: null,
      jumpTrapWarning: solved.jumpTrapWarning,
    };
  }

  const achieved = evalProfitAtPrice(solved.price, inputs);
  return {
    requiredPrice: solved.price,
    crosses1000: solved.crosses1000,
    achievedProfitPerShipped: round2(achieved.profitPerShippedOrder),
    achievedMarginPct: round2(achieved.marginPctOnPrice),
    jumpTrapWarning: solved.jumpTrapWarning,
  };
}

export function buildSensitivityMatrix(inputs: FlipkartInputs): SensitivityCell[] {
  const returnRates = [0, 10, 20, 30];
  const priceMultipliers: { label: '-10%' | 'Current' | '+10%'; mult: number }[] = [
    { label: '-10%', mult: 0.9 },
    { label: 'Current', mult: 1.0 },
    { label: '+10%', mult: 1.1 },
  ];

  const cells: SensitivityCell[] = [];
  for (const ret of returnRates) {
    for (const pm of priceMultipliers) {
      const price = Math.max(1, Math.round(inputs.sellingPrice * pm.mult));
      if (ret + inputs.rtoPercent >= 100) {
        cells.push({
          price,
          priceDeltaLabel: pm.label,
          returnPercent: ret,
          profitPerShippedOrder: null,
          marginPct: null,
          invalid: true,
        });
      } else {
        const res = evalProfitAtPrice(price, inputs, ret);
        cells.push({
          price,
          priceDeltaLabel: pm.label,
          returnPercent: ret,
          profitPerShippedOrder: round2(res.profitPerShippedOrder),
          marginPct: round2(res.marginPctOnPrice),
          invalid: false,
        });
      }
    }
  }
  return cells;
}

export function formatInrExact(amount: number): string {
  const sign = amount < 0 ? '-' : '';
  return `${sign}₹${new Intl.NumberFormat('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(Number.isFinite(amount) ? amount : 0))}`;
}

export function formatInrWhole(amount: number): string {
  const rounded = Math.round(Number.isFinite(amount) ? amount : 0);
  const sign = rounded < 0 ? '-' : '';
  return `${sign}₹${new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: 0,
  }).format(Math.abs(rounded))}`;
}

export function buildWhatsAppSummary(inputs: FlipkartInputs, out: FlipkartBreakdown): string {
  const modeLabel = inputs.paymentMode === 'cod' ? 'COD' : 'Prepaid';
  const catLabel = inputs.categoryType === 'fashion' ? 'Fashion' : 'Non-Fashion';
  return [
    `Flipkart Net Settlement Hisaab (${catLabel}, ${modeLabel})`,
    `Selling Price: ${formatInrWhole(out.sellingPrice)} (GST ${inputs.productGstRate}%)`,
    `Commission (${out.effectiveCommissionPercent}%): ${formatInrExact(out.commissionFee)}`,
    `Fixed Fee: ${formatInrExact(out.fixedFee)} | Collection (${out.collectionFeePercent}%): ${formatInrExact(out.collectionFee)}`,
    `Customer Logistics (${inputs.zone}, ${out.chargeableWeightGrams}g): ${formatInrExact(out.shippingFee)}`,
    `GST 18% on Fees: ${formatInrExact(out.gstOnFees)}`,
    `TCS 0.5%: ${formatInrExact(out.tcs)} | TDS 0.1%: ${formatInrExact(out.tds)} (wapas milega)`,
    `Bank Settlement / Delivered: ${formatInrWhole(out.bankSettlement)} (${out.bankSettlementSharePct.toFixed(1)}%)`,
    `True Profit / Delivered: ${formatInrExact(out.profitDelivered)}`,
    `After ${inputs.returnPercent}% Return & ${inputs.rtoPercent}% RTO: ${formatInrExact(out.profitPerShippedOrder)}/order (${formatInrWhole(out.profitPer100Orders)} / 100 orders)`,
    `Break-even Price: ${out.breakEvenPrice !== null ? formatInrWhole(out.breakEvenPrice) : 'N/A'}`,
    `Verdict: ${out.verdictLabel} (${out.marginPctOnPrice.toFixed(1)}% margin)`,
    `Calculator: https://vinebdigital.com/tools/flipkart-settlement-calculator`,
  ].join('\n');
}
