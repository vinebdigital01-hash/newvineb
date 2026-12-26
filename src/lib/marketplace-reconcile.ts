export interface ReconciledOrderRow {
  orderId: string;
  sku: string;
  status: 'delivered' | 'return' | 'rto' | 'other';
  grossSale: number;
  marketplaceFee: number;
  logisticsFee: number;
  taxesRecoverable: number;
  bankSettlement: number;
}

export interface SkuSummaryRow {
  sku: string;
  orders: number;
  delivered: number;
  returns: number;
  rto: number;
  returnRatePct: number;
  grossSale: number;
  bankSettlement: number;
}

export interface MarketplaceReconcileSummary {
  totalOrders: number;
  deliveredCount: number;
  returnCount: number;
  rtoCount: number;
  grossSales: number;
  totalMarketplaceFees: number;
  totalLogisticsFees: number;
  totalRecoverableTaxes: number;
  netBankSettlement: number;
  settlementPct: number;
  logisticsPct: number;
  logisticsWarning: boolean;
  skuBreakdown: SkuSummaryRow[];
  rows: ReconciledOrderRow[];
}

export const SAMPLE_MARKETPLACE_CSV = [
  'Order ID,SKU,Status,Sale Amount,Marketplace Fee,Customer Logistics Fee,TCS/TDS,Bank Settlement',
  'OD1001,KURTA-BLK-M,Delivered,599,18,53,3.43,524.57',
  'OD1002,KURTA-BLK-M,Customer Return,599,0,182,0,-182',
  'OD1003,MUG-WHT-01,Delivered,1049,170,68,6.01,804.99',
  'OD1004,MUG-WHT-01,RTO,1049,0,0,0,0',
  'OD1005,MINI-CLIP-01,Delivered,80,10,53,1,16',
].join('\n');

function parseCsvLine(line: string): string[] {
  const out: string[] = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i += 1) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        cur += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      out.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  out.push(cur.trim());
  return out;
}

function parseMoney(raw: string | undefined): number {
  if (!raw) return 0;
  const cleaned = raw.replace(/[₹,INR\s]/gi, '');
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : 0;
}

function findCol(headers: string[], candidates: string[]): number {
  const norm = headers.map((h) => h.toLowerCase().replace(/[^a-z0-9]/g, ''));
  for (const cand of candidates) {
    const idx = norm.findIndex((h) => h.includes(cand));
    if (idx >= 0) return idx;
  }
  return -1;
}

function normalizeStatus(raw: string): ReconciledOrderRow['status'] {
  const s = raw.toLowerCase();
  if (s.includes('rto') || s.includes('undeliver') || s.includes('courier return')) return 'rto';
  if (s.includes('return') || s.includes('refund') || s.includes('cancelled')) return 'return';
  if (s.includes('deliver') || s.includes('settle') || s.includes('complete')) return 'delivered';
  return 'other';
}

function round2(n: number): number {
  return Math.round((Number.isFinite(n) ? n : 0) * 100) / 100;
}

export function parseMarketplaceCsv(csvText: string): MarketplaceReconcileSummary {
  const cleanText = csvText.replace(/^\uFEFF/, '');
  const lines = cleanText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return {
      totalOrders: 0,
      deliveredCount: 0,
      returnCount: 0,
      rtoCount: 0,
      grossSales: 0,
      totalMarketplaceFees: 0,
      totalLogisticsFees: 0,
      totalRecoverableTaxes: 0,
      netBankSettlement: 0,
      settlementPct: 0,
      logisticsPct: 0,
      logisticsWarning: false,
      skuBreakdown: [],
      rows: [],
    };
  }

  const headers = parseCsvLine(lines[0]);
  const iOrder = findCol(headers, ['orderid', 'suborderno', 'orderno', 'order']);
  const iSku = findCol(headers, ['sku', 'product', 'fsn', 'asin', 'item']);
  const iStatus = findCol(headers, ['status', 'orderstatus', 'type', 'event']);
  const iSale = findCol(headers, ['saleamount', 'sellingprice', 'ordervalue', 'gross', 'principal', 'price']);
  const iMktFee = findCol(headers, ['marketplacefee', 'commission', 'platformfee', 'totalfee', 'fees']);
  const iLogFee = findCol(headers, ['logistics', 'shipping', 'freight', 'deliveryfee', 'reverseshipping']);
  const iTax = findCol(headers, ['tcstds', 'tcs', 'tds', 'tax', 'gst']);
  const iSettle = findCol(headers, ['banksettlement', 'netsettlement', 'settlement', 'payout', 'netamount']);

  const rows: ReconciledOrderRow[] = [];
  let deliveredCount = 0;
  let returnCount = 0;
  let rtoCount = 0;
  let grossSales = 0;
  let totalMarketplaceFees = 0;
  let totalLogisticsFees = 0;
  let totalRecoverableTaxes = 0;
  let netBankSettlement = 0;

  const skuMap = new Map<string, SkuSummaryRow>();

  for (let r = 1; r < lines.length; r += 1) {
    const cols = parseCsvLine(lines[r]);
    if (cols.length < 2) continue;

    const orderId = (iOrder >= 0 ? cols[iOrder] : `ROW-${r}`) || `ROW-${r}`;
    const sku = (iSku >= 0 ? cols[iSku] : 'UNSPECIFIED-SKU') || 'UNSPECIFIED-SKU';
    const status = iStatus >= 0 ? normalizeStatus(cols[iStatus] || '') : 'delivered';
    const grossSale = iSale >= 0 ? Math.abs(parseMoney(cols[iSale])) : 0;
    const marketplaceFee = iMktFee >= 0 ? Math.abs(parseMoney(cols[iMktFee])) : 0;
    const logisticsFee = iLogFee >= 0 ? Math.abs(parseMoney(cols[iLogFee])) : 0;
    const taxesRecoverable = iTax >= 0 ? Math.abs(parseMoney(cols[iTax])) : 0;
    const bankSettlement =
      iSettle >= 0
        ? parseMoney(cols[iSettle])
        : round2(
            (status === 'delivered' ? grossSale : 0) -
              marketplaceFee -
              logisticsFee -
              taxesRecoverable
          );

    if (status === 'delivered') deliveredCount += 1;
    else if (status === 'return') returnCount += 1;
    else if (status === 'rto') rtoCount += 1;

    grossSales += status === 'delivered' ? grossSale : 0;
    totalMarketplaceFees += marketplaceFee;
    totalLogisticsFees += logisticsFee;
    totalRecoverableTaxes += taxesRecoverable;
    netBankSettlement += bankSettlement;

    rows.push({
      orderId,
      sku,
      status,
      grossSale: round2(grossSale),
      marketplaceFee: round2(marketplaceFee),
      logisticsFee: round2(logisticsFee),
      taxesRecoverable: round2(taxesRecoverable),
      bankSettlement: round2(bankSettlement),
    });

    const agg = skuMap.get(sku) || {
      sku,
      orders: 0,
      delivered: 0,
      returns: 0,
      rto: 0,
      returnRatePct: 0,
      grossSale: 0,
      bankSettlement: 0,
    };
    agg.orders += 1;
    if (status === 'delivered') {
      agg.delivered += 1;
      agg.grossSale += grossSale;
    } else if (status === 'return') {
      agg.returns += 1;
    } else if (status === 'rto') {
      agg.rto += 1;
    }
    agg.bankSettlement += bankSettlement;
    skuMap.set(sku, agg);
  }

  const skuBreakdown = Array.from(skuMap.values())
    .map((s) => ({
      ...s,
      grossSale: round2(s.grossSale),
      bankSettlement: round2(s.bankSettlement),
      returnRatePct: s.orders > 0 ? round2(((s.returns + s.rto) / s.orders) * 100) : 0,
    }))
    .sort((a, b) => b.returnRatePct - a.returnRatePct || a.bankSettlement - b.bankSettlement);

  const settlementPct = grossSales > 0 ? round2((netBankSettlement / grossSales) * 100) : 0;
  const logisticsPct = grossSales > 0 ? round2((totalLogisticsFees / grossSales) * 100) : 0;

  return {
    totalOrders: rows.length,
    deliveredCount,
    returnCount,
    rtoCount,
    grossSales: round2(grossSales),
    totalMarketplaceFees: round2(totalMarketplaceFees),
    totalLogisticsFees: round2(totalLogisticsFees),
    totalRecoverableTaxes: round2(totalRecoverableTaxes),
    netBankSettlement: round2(netBankSettlement),
    settlementPct,
    logisticsPct,
    logisticsWarning: logisticsPct > 30,
    skuBreakdown,
    rows,
  };
}
