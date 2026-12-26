'use client';

import { useState } from 'react';
import { AlertTriangle, Download, FileSpreadsheet, Upload } from 'lucide-react';
import { toast } from 'sonner';
import {
  parseMarketplaceCsv,
  SAMPLE_MARKETPLACE_CSV,
  type MarketplaceReconcileSummary,
} from '@/lib/marketplace-reconcile';

function fmtInr(n: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(n);
}

function csvCell(val: string | number): string {
  const s = String(val);
  const safe = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function MarketplaceTrackerClient() {
  const [summary, setSummary] = useState<MarketplaceReconcileSummary | null>(null);
  const [fileName, setFileName] = useState<string>('');

  function processText(text: string, label: string) {
    const parsed = parseMarketplaceCsv(text);
    if (parsed.totalOrders === 0) {
      toast.error('No valid order rows found in CSV. Try the sample CSV format.');
      return;
    }
    setFileName(label);
    setSummary(parsed);
    toast.success(`Reconciled ${parsed.totalOrders} order row(s).`);
  }

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error('CSV must be under 5 MB.');
      return;
    }
    const text = await file.text();
    processText(text, file.name);
    e.target.value = '';
  }

  function downloadSample() {
    const blob = new Blob([SAMPLE_MARKETPLACE_CSV], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'sample-marketplace-payout.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  function exportSummaryCsv() {
    if (!summary) return;
    const header = ['SKU', 'Orders', 'Delivered', 'Returns', 'RTO', 'Return+RTO %', 'Gross Sale', 'Bank Settlement'];
    const lines = [
      header.map(csvCell).join(','),
      ...summary.skuBreakdown.map((s) =>
        [s.sku, s.orders, s.delivered, s.returns, s.rto, `${s.returnRatePct}%`, s.grossSale, s.bankSettlement]
          .map(csvCell)
          .join(',')
      ),
    ];
    const blob = new Blob(['\uFEFF' + lines.join('\r\n')], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'SKU-Profit-Reconciliation.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="space-y-6">
      {/* Upload Card */}
      <div className="rounded-2xl bg-white border border-dashed border-[#0891B2]/50 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#0F172A] inline-flex items-center gap-2">
            <FileSpreadsheet className="w-4 h-4 text-[#0891B2]" />
            Upload Weekly Payout CSV (Flipkart, Meesho, Amazon)
          </p>
          <p className="text-xs text-[#64748B]">
            Processed 100% locally in your browser for privacy. Your payout sheet is not uploaded to any server.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={downloadSample}
            className="rounded-xl border border-[#E2E8F0] hover:border-[#0891B2] px-3 py-2 text-xs font-medium text-[#334155] cursor-pointer"
          >
            Sample CSV
          </button>
          <button
            type="button"
            onClick={() => processText(SAMPLE_MARKETPLACE_CSV, 'sample-marketplace-payout.csv')}
            className="rounded-xl border border-cyan-200 bg-cyan-50 hover:bg-cyan-100 px-3 py-2 text-xs font-semibold text-[#0891B2] cursor-pointer"
          >
            Try Sample
          </button>
          <label className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] px-4 py-2 text-xs font-semibold text-white cursor-pointer">
            <Upload className="w-3.5 h-3.5" /> Choose CSV
            <input
              type="file"
              accept=".csv,text/csv"
              className="hidden"
              onChange={(e) => void handleFileChange(e)}
            />
          </label>
        </div>
      </div>

      {summary && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-mono text-[#64748B]">
              Showing <strong className="text-[#0F172A]">{fileName}</strong> ({summary.totalOrders} orders)
            </p>
            <button
              type="button"
              onClick={exportSummaryCsv}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white hover:border-[#0891B2] px-3 py-1.5 text-xs font-semibold text-[#0F172A] cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#0891B2]" /> Export SKU Report
            </button>
          </div>

          {summary.logisticsWarning && (
            <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 flex items-start gap-2.5 text-xs text-red-800">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
              <span>
                <strong>High Logistics Fee Leak ({summary.logisticsPct}% of delivered sales):</strong>{' '}
                Price badhao ya combo pack banao. Jab Customer Logistics Fee 30% cross kare, low-ticket SKUs par profit wipe out ho jata hai.
              </span>
            </div>
          )}

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4">
              <p className="text-[10px] font-mono uppercase text-[#64748B]">Delivered Sales</p>
              <p className="text-xl font-bold font-mono text-[#0F172A] mt-1 tabular-nums">
                {fmtInr(summary.grossSales)}
              </p>
              <p className="text-[11px] text-[#64748B] mt-0.5">
                {summary.deliveredCount} delivered · {summary.returnCount} ret · {summary.rtoCount} RTO
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4">
              <p className="text-[10px] font-mono uppercase text-[#0891B2]">Net Bank Payout</p>
              <p className="text-xl font-bold font-mono text-[#0891B2] mt-1 tabular-nums">
                {fmtInr(summary.netBankSettlement)}
              </p>
              <p className="text-[11px] text-[#64748B] mt-0.5">
                {summary.settlementPct}% of delivered sales
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4">
              <p className="text-[10px] font-mono uppercase text-amber-700">Fees + Logistics</p>
              <p className="text-xl font-bold font-mono text-amber-700 mt-1 tabular-nums">
                {fmtInr(summary.totalMarketplaceFees + summary.totalLogisticsFees)}
              </p>
              <p className="text-[11px] text-[#64748B] mt-0.5">
                Logistics {summary.logisticsPct}% of sales
              </p>
            </div>
            <div className="rounded-2xl bg-white border border-[#E2E8F0] p-4">
              <p className="text-[10px] font-mono uppercase text-emerald-700">Recoverable TCS/TDS</p>
              <p className="text-xl font-bold font-mono text-emerald-700 mt-1 tabular-nums">
                {fmtInr(summary.totalRecoverableTaxes)}
              </p>
              <p className="text-[11px] text-[#64748B] mt-0.5">
                Claimable in GST / ITR
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#E2E8F0] overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#E2E8F0] font-mono uppercase text-[10px] text-[#64748B]">
                  <th className="py-3 px-4">SKU</th>
                  <th className="py-3 px-4 text-right">Orders</th>
                  <th className="py-3 px-4 text-right">Delivered</th>
                  <th className="py-3 px-4 text-right">Returns</th>
                  <th className="py-3 px-4 text-right">RTO</th>
                  <th className="py-3 px-4 text-right">Return+RTO %</th>
                  <th className="py-3 px-4 text-right">Bank Payout</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0]">
                {summary.skuBreakdown.map((sku) => (
                  <tr key={sku.sku} className="hover:bg-slate-50">
                    <td className="py-2.5 px-4 font-mono font-semibold text-[#0F172A]">{sku.sku}</td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums">{sku.orders}</td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums">{sku.delivered}</td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-red-600">{sku.returns}</td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-amber-700">{sku.rto}</td>
                    <td
                      className={`py-2.5 px-4 text-right font-mono font-bold tabular-nums ${
                        sku.returnRatePct >= 25 ? 'text-red-600' : 'text-[#0F172A]'
                      }`}
                    >
                      {sku.returnRatePct}%
                    </td>
                    <td
                      className={`py-2.5 px-4 text-right font-mono font-bold tabular-nums ${
                        sku.bankSettlement < 0 ? 'text-red-600' : 'text-emerald-700'
                      }`}
                    >
                      {fmtInr(sku.bankSettlement)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
