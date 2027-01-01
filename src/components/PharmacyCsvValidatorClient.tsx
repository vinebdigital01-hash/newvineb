'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  MessageCircle,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/site-config';

const SAMPLE_MARG_CSV = `Item Name,Pack,Company,Batch,Expiry,MRP,PTR,Closing Stock,Availability,Last Updated
Paracetamol 500mg Tablet,Strip of 15,Sample Pharma Co,PC2601,2028-03-31,32.50,21.00,120,Available,2026-12-30
Paracetamol 500mg Tablet,Strip of 15,Sample Pharma Co,PC2601,2028-03-31,32.50,21.00,45,Available,2026-12-30
Pantoprazole 40mg Tablet,Strip of 15,Sample Care Labs,PT2511,2027-02-20,145.00,98.00,65,Available,2026-12-30
Cetirizine 10mg Tablet,Strip of 10,Sample Bio India,CZ2508,2026-11-30,22.00,14.50,8,Low Stock,2026-12-30
ORS Powder WHO Formula,21.8g Sachet,Sample Health Pvt Ltd,OR2604,2027-10-15,23.00,15.00,90,Available,2026-12-30
Amoxicillin 500mg + Clavulanic Acid 125mg,Strip of 10,Sample Pharma Co,AM2602,2027-09-30,201.00,142.00,42,Available,2026-12-30
Insulin Glargine 100 IU/mL (2-8C),3mL Cartridge,Sample Cold Chain Ltd,IN2610,2027-08-31,645.00,510.00,12,Available,2026-12-30
Cotton Bandage Roll 10cm x 4m,1 Roll,Sample Med Supplies,CB2603,2029-01-31,45.00,28.00,0,Out of Stock,2026-12-30
Azithromycin 500mg Tablet,Strip of 5,Sample Care Labs,AZ2607,2027-06-30,118.00,130.00,35,Available,2026-12-30`;

type ErpPreset = 'auto' | 'marg' | 'vyapar' | 'busy';

interface ColumnMapping {
  name: string;
  pack: string;
  company: string;
  batch: string;
  expiry: string;
  mrp: string;
  ptr: string;
  ptc: string;
  qty: string;
  salt: string;
}

interface ParsedRow {
  name: string;
  pack: string;
  company: string;
  batch: string;
  expiry: string;
  mrp: number | null;
  ptr: number | null;
  ptc: number | null;
  qty: number;
  salt: string;
  status: 'Available' | 'Low Stock' | 'Out of Stock';
  warnings: string[];
  mergedCount: number;
}

const ALIASES: Record<keyof ColumnMapping, string[]> = {
  name: ['item name', 'item_name', 'medicine', 'product name', 'product', 'drug name', 'item', 'name', 'particulars'],
  pack: ['pack', 'packing', 'pack size', 'unit', 'uom'],
  company: ['company', 'manufacturer', 'mfr', 'mfg', 'brand', 'comp'],
  batch: ['batch', 'batch no', 'batch_no', 'batchno', 'lot'],
  expiry: ['expiry', 'exp', 'exp date', 'expiry date', 'exp_date'],
  mrp: ['mrp', 'm.r.p', 'max retail price'],
  ptr: ['ptr', 'p.t.r', 'purchase rate', 'cost price', 'buy rate', 'rate'],
  ptc: ['ptc', 'p.t.c', 'sale rate', 'selling price', 'patient price', 'charged price'],
  qty: ['closing stock', 'closing_stock', 'stock', 'qty', 'quantity', 'balance', 'cl qty', 'closing qty'],
  salt: ['salt', 'composition', 'generic', 'molecule', 'formula'],
};

function parseDelimitedText(raw: string): { headers: string[]; rows: Record<string, string>[] } {
  const cleaned = raw.replace(/^\uFEFF/, '').trim();
  if (!cleaned) return { headers: [], rows: [] };

  const firstLine = cleaned.split(/\r?\n/, 1)[0] || '';
  const tabCount = (firstLine.match(/\t/g) || []).length;
  const commaCount = (firstLine.match(/,/g) || []).length;
  const semiCount = (firstLine.match(/;/g) || []).length;
  const delimiter = tabCount > commaCount ? '\t' : semiCount > commaCount ? ';' : ',';

  const matrix: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    const next = cleaned[i + 1];
    if (ch === '"') {
      if (inQuotes && next === '"') {
        cell += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === delimiter && !inQuotes) {
      row.push(cell.trim());
      cell = '';
    } else if ((ch === '\n' || ch === '\r') && !inQuotes) {
      if (ch === '\r' && next === '\n') i++;
      row.push(cell.trim());
      if (row.some((c) => c.length > 0)) matrix.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  row.push(cell.trim());
  if (row.some((c) => c.length > 0)) matrix.push(row);

  if (matrix.length < 2) return { headers: matrix[0] || [], rows: [] };

  const headers = matrix[0].map((h, idx) => h || `Column ${idx + 1}`);
  const rows = matrix.slice(1).map((cols) => {
    const obj: Record<string, string> = {};
    headers.forEach((h, idx) => {
      obj[h] = (cols[idx] ?? '').trim();
    });
    return obj;
  });

  return { headers, rows };
}

function autoMapHeaders(headers: string[]): ColumnMapping {
  const norm = headers.map((h) => ({ raw: h, clean: h.toLowerCase().replace(/[^a-z0-9. ]/g, ' ').replace(/\s+/g, ' ').trim() }));
  const findCol = (key: keyof ColumnMapping) => {
    for (const alias of ALIASES[key]) {
      const exact = norm.find((h) => h.clean === alias);
      if (exact) return exact.raw;
    }
    for (const alias of ALIASES[key]) {
      const partial = norm.find((h) => h.clean.includes(alias));
      if (partial) return partial.raw;
    }
    return '';
  };

  return {
    name: findCol('name'),
    pack: findCol('pack'),
    company: findCol('company'),
    batch: findCol('batch'),
    expiry: findCol('expiry'),
    mrp: findCol('mrp'),
    ptr: findCol('ptr'),
    ptc: findCol('ptc'),
    qty: findCol('qty'),
    salt: findCol('salt'),
  };
}

function parseNum(value: string): number | null {
  if (!value) return null;
  const cleaned = value.replace(/[₹,\s]/g, '');
  const n = Number(cleaned);
  return Number.isFinite(n) ? n : null;
}

function escapeCsvCell(value: string | number | null): string {
  const s = value === null ? '' : String(value);
  if (/[",\n\r]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function downloadBlob(content: string, mime: string, filename: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

const REFERENCE_DATE = new Date('2027-01-01T00:00:00Z');
const NEAR_EXPIRY_DAYS = 90;

export default function PharmacyCsvValidatorClient() {
  const [rawText, setRawText] = useState<string>(SAMPLE_MARG_CSV);
  const [preset, setPreset] = useState<ErpPreset>('auto');
  const [mergeDuplicates, setMergeDuplicates] = useState(true);
  const [hideOutOfStock, setHideOutOfStock] = useState(false);
  const [manualMap, setManualMap] = useState<Partial<ColumnMapping>>({});
  const [fileError, setFileError] = useState('');
  const [fileName, setFileName] = useState('sample-marg-demo.csv');

  const parsed = useMemo(() => parseDelimitedText(rawText), [rawText]);

  const effectiveMap = useMemo<ColumnMapping>(() => {
    const auto = autoMapHeaders(parsed.headers);
    return {
      name: manualMap.name ?? auto.name,
      pack: manualMap.pack ?? auto.pack,
      company: manualMap.company ?? auto.company,
      batch: manualMap.batch ?? auto.batch,
      expiry: manualMap.expiry ?? auto.expiry,
      mrp: manualMap.mrp ?? auto.mrp,
      ptr: manualMap.ptr ?? auto.ptr,
      ptc: manualMap.ptc ?? auto.ptc,
      qty: manualMap.qty ?? auto.qty,
      salt: manualMap.salt ?? auto.salt,
    };
  }, [parsed.headers, manualMap]);

  const result = useMemo(() => {
    const bucket = new Map<string, ParsedRow>();
    const unmerged: ParsedRow[] = [];
    let duplicateCount = 0;

    for (const rawRow of parsed.rows) {
      const name = (effectiveMap.name ? rawRow[effectiveMap.name] : '') || '';
      if (!name) continue;
      const pack = (effectiveMap.pack ? rawRow[effectiveMap.pack] : '') || '';
      const company = (effectiveMap.company ? rawRow[effectiveMap.company] : '') || '';
      const batch = (effectiveMap.batch ? rawRow[effectiveMap.batch] : '') || '';
      const expiry = (effectiveMap.expiry ? rawRow[effectiveMap.expiry] : '') || '';
      const mrp = parseNum(effectiveMap.mrp ? rawRow[effectiveMap.mrp] : '');
      const ptr = parseNum(effectiveMap.ptr ? rawRow[effectiveMap.ptr] : '');
      const ptc = parseNum(effectiveMap.ptc ? rawRow[effectiveMap.ptc] : '');
      const qtyRaw = parseNum(effectiveMap.qty ? rawRow[effectiveMap.qty] : '');
      const qty = qtyRaw === null ? 0 : Math.max(0, Math.round(qtyRaw));
      const salt = (effectiveMap.salt ? rawRow[effectiveMap.salt] : '') || '';

      const warnings: string[] = [];
      if (effectiveMap.mrp && mrp === null) warnings.push('Missing MRP');
      if (mrp !== null && ptr !== null && ptr > mrp) warnings.push('PTR > MRP anomaly');
      if (mrp !== null && ptc !== null && ptc > mrp) warnings.push('PTC > MRP anomaly');

      if (expiry) {
        const dt = new Date(expiry);
        if (!Number.isNaN(dt.getTime())) {
          const diffDays = (dt.getTime() - REFERENCE_DATE.getTime()) / (1000 * 60 * 60 * 24);
          if (diffDays < 0) warnings.push('Expired');
          else if (diffDays <= NEAR_EXPIRY_DAYS) warnings.push('Near expiry (<90d)');
        }
      }

      const status: ParsedRow['status'] =
        qty === 0 ? 'Out of Stock' : qty <= 10 ? 'Low Stock' : 'Available';

      const key = `${name.toLowerCase()}||${batch.toLowerCase()}`;
      if (mergeDuplicates && bucket.has(key)) {
        const existing = bucket.get(key)!;
        existing.qty += qty;
        existing.mergedCount += 1;
        existing.status =
          existing.qty === 0 ? 'Out of Stock' : existing.qty <= 10 ? 'Low Stock' : 'Available';
        if (mrp !== null && existing.mrp !== null && mrp !== existing.mrp) {
          existing.warnings.push(`MRP mismatch (${existing.mrp} vs ${mrp})`);
        }
        duplicateCount += 1;
      } else {
        const entry: ParsedRow = {
          name,
          pack,
          company,
          batch,
          expiry,
          mrp,
          ptr,
          ptc,
          qty,
          salt,
          status,
          warnings,
          mergedCount: 1,
        };
        if (mergeDuplicates) bucket.set(key, entry);
        else unmerged.push(entry);
      }
    }

    const allRows = mergeDuplicates ? Array.from(bucket.values()) : unmerged;
    const finalRows = hideOutOfStock ? allRows.filter((r) => r.qty > 0) : allRows;

    const expiredCount = allRows.filter((r) => r.warnings.includes('Expired')).length;
    const nearExpiryCount = allRows.filter((r) => r.warnings.includes('Near expiry (<90d)')).length;
    const anomalyCount = allRows.filter((r) =>
      r.warnings.some((w) => w.includes('anomaly') || w.includes('mismatch') || w.includes('Missing'))
    ).length;
    const outOfStockCount = allRows.filter((r) => r.qty === 0).length;

    return {
      rows: finalRows,
      totalClean: allRows.length,
      duplicateCount,
      expiredCount,
      nearExpiryCount,
      anomalyCount,
      outOfStockCount,
    };
  }, [parsed.rows, effectiveMap, mergeDuplicates, hideOutOfStock]);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setFileError('Please keep CSV files under 5 MB for smooth browser processing.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const content = String(reader.result || '');
      setRawText(content);
      setManualMap({});
      setFileName(file.name);
    };
    reader.onerror = () => setFileError('Could not read file locally. Try pasting the CSV text instead.');
    reader.readAsText(file, 'utf-8');
  };

  const handleExportCsv = () => {
    const headers = [
      'Item Name',
      'Pack',
      'Company',
      'Salt / Composition',
      'Batch',
      'Expiry',
      'MRP',
      'PTR',
      'PTC',
      'Closing Stock',
      'Availability',
      'Flags',
    ];
    const lines = [
      headers.join(','),
      ...result.rows.map((r) =>
        [
          r.name,
          r.pack,
          r.company,
          r.salt,
          r.batch,
          r.expiry,
          r.mrp,
          r.ptr,
          r.ptc,
          r.qty,
          r.status,
          r.warnings.join('; '),
        ]
          .map(escapeCsvCell)
          .join(',')
      ),
    ];
    downloadBlob(lines.join('\n'), 'text/csv;charset=utf-8;', 'clean-pharmacy-stock.csv');
  };

  const handleExportJson = () => {
    const payload = {
      generatedAt: '2027-01-01',
      sourceFile: fileName,
      erpPreset: preset,
      totalRecords: result.rows.length,
      items: result.rows,
    };
    downloadBlob(JSON.stringify(payload, null, 2), 'application/json', 'clean-pharmacy-stock.json');
  };

  const MAPPING_FIELDS: { key: keyof ColumnMapping; label: string }[] = [
    { key: 'name', label: 'Medicine / Item Name *' },
    { key: 'pack', label: 'Pack Size' },
    { key: 'company', label: 'Company / Mfr' },
    { key: 'batch', label: 'Batch No.' },
    { key: 'expiry', label: 'Expiry Date' },
    { key: 'mrp', label: 'MRP (₹)' },
    { key: 'ptr', label: 'PTR (Purchase Rate)' },
    { key: 'ptc', label: 'PTC / Sale Rate' },
    { key: 'qty', label: 'Closing Stock / Qty' },
    { key: 'salt', label: 'Salt / Composition' },
  ];

  return (
    <div className="space-y-8 min-w-0 w-full">
      {/* Controls & Input */}
      <div className="rounded-2xl bg-[#0B0E14] border border-white/12 p-5 sm:p-6 space-y-5 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8] inline-flex items-center gap-1.5">
              <FileSpreadsheet className="w-4 h-4" /> Step 1: Load ERP Export
            </span>
            <span className="rounded-full bg-emerald-500/10 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-mono text-emerald-300">
              100% Browser-Only · Zero Server Upload
            </span>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['auto', 'marg', 'vyapar', 'busy'] as const).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => setPreset(p)}
                className={`rounded-lg px-3 py-1.5 text-xs font-mono uppercase transition-colors cursor-pointer ${
                  preset === p
                    ? 'bg-[#38BDF8] text-[#06080F] font-semibold'
                    : 'bg-white/[0.04] border border-white/12 text-white/75 hover:border-[#38BDF8]/50'
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-slate-200 text-[#06080F] font-semibold text-xs px-4 py-2.5 cursor-pointer transition-colors">
            <Upload className="w-4 h-4" /> Upload CSV / TSV
            <input
              type="file"
              accept=".csv,.tsv,.txt"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
          <button
            type="button"
            onClick={() => {
              setRawText(SAMPLE_MARG_CSV);
              setManualMap({});
              setFileName('sample-marg-demo.csv');
              setFileError('');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-4 py-2.5 text-xs font-semibold text-white cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5 text-[#38BDF8]" /> Load Sample Marg CSV
          </button>
          <a
            href="/downloads/sample-pharmacy-stock-marg.csv"
            download
            className="inline-flex items-center gap-1.5 text-xs text-[#38BDF8] hover:underline"
          >
            <Download className="w-3.5 h-3.5" /> Download Sample File
          </a>
        </div>

        {fileError && (
          <p className="text-xs text-red-300 font-medium">{fileError}</p>
        )}

        <label className="block space-y-1.5">
          <span className="text-xs text-white/65">
            Or paste CSV / Excel tab-separated rows directly ({fileName}):
          </span>
          <textarea
            rows={6}
            value={rawText}
            onChange={(e) => {
              setRawText(e.target.value);
              setManualMap({});
            }}
            className="w-full rounded-xl bg-[#06080F] border border-white/15 p-3 font-mono text-xs text-white/90 focus:outline-none focus:border-[#38BDF8]"
            placeholder="Item Name,Batch,Expiry,MRP,PTR,Closing Stock"
          />
        </label>

        {/* Column Mapper */}
        {parsed.headers.length > 0 && (
          <div className="space-y-3 border-t border-white/10 pt-5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
              Step 2: Verify Auto-Mapped Columns
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
              {MAPPING_FIELDS.map(({ key, label }) => (
                <label key={key} className="block space-y-1 min-w-0">
                  <span className="text-[11px] text-white/65 block truncate">{label}</span>
                  <select
                    value={effectiveMap[key]}
                    onChange={(e) => setManualMap((prev) => ({ ...prev, [key]: e.target.value }))}
                    className="w-full rounded-lg bg-[#06080F] border border-white/15 px-2.5 py-2 text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                  >
                    <option value="">(Not mapped)</option>
                    {parsed.headers.map((h) => (
                      <option key={h} value={h}>
                        {h}
                      </option>
                    ))}
                  </select>
                </label>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center gap-5 border-t border-white/10 pt-4 text-xs text-white/80">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={mergeDuplicates}
              onChange={(e) => setMergeDuplicates(e.target.checked)}
              className="accent-[#38BDF8]"
            />
            <span>Combine duplicate Item + Batch rows (sum qty)</span>
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={hideOutOfStock}
              onChange={(e) => setHideOutOfStock(e.target.checked)}
              className="accent-[#38BDF8]"
            />
            <span>Hide zero-stock rows in export</span>
          </label>
        </div>
      </div>

      {/* Diagnostic Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
        {[
          { label: 'Clean Rows', val: result.totalClean, tone: 'text-white' },
          { label: 'Duplicates Merged', val: result.duplicateCount, tone: 'text-[#38BDF8]' },
          { label: 'Expired Flagged', val: result.expiredCount, tone: result.expiredCount > 0 ? 'text-red-300' : 'text-emerald-300' },
          { label: 'Near Expiry (<90d)', val: result.nearExpiryCount, tone: result.nearExpiryCount > 0 ? 'text-amber-300' : 'text-emerald-300' },
          { label: 'Price / Data Alerts', val: result.anomalyCount, tone: result.anomalyCount > 0 ? 'text-amber-300' : 'text-emerald-300' },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl bg-[#0B0E14] border border-white/10 p-4 space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-wider text-white/55">{stat.label}</p>
            <p className={`text-2xl font-bold font-mono tabular-nums ${stat.tone}`}>{stat.val}</p>
          </div>
        ))}
      </div>

      {/* Export Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0B0E14] border border-[#22D3EE]/30 p-5">
        <div className="space-y-1">
          <p className="text-sm font-bold text-white">Ready to publish on your pharmacy website</p>
          <p className="text-xs text-white/65">
            {result.rows.length} clean items prepared locally ({result.outOfStockCount} out-of-stock detected).
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            disabled={result.rows.length === 0}
            onClick={handleExportCsv}
            className="inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] hover:bg-[#7DD3FC] disabled:opacity-40 text-[#06080F] font-semibold text-xs px-4 py-2.5 cursor-pointer transition-colors"
          >
            <Download className="w-4 h-4" /> Export Clean CSV
          </button>
          <button
            type="button"
            disabled={result.rows.length === 0}
            onClick={handleExportJson}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 disabled:opacity-40 text-white font-semibold text-xs px-4 py-2.5 cursor-pointer transition-colors"
          >
            <Download className="w-4 h-4 text-[#38BDF8]" /> Export JSON
          </button>
        </div>
      </div>

      {/* Preview Table */}
      <div className="rounded-2xl border border-white/12 bg-[#0B0E14] overflow-hidden min-w-0">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left text-xs">
            <thead className="border-b border-white/10 font-mono text-[10px] uppercase text-white/60">
              <tr>
                <th className="px-4 py-3">Medicine / Item</th>
                <th className="px-4 py-3">Batch</th>
                <th className="px-4 py-3">Expiry</th>
                <th className="px-4 py-3">MRP</th>
                <th className="px-4 py-3">PTR</th>
                <th className="px-4 py-3">Qty</th>
                <th className="px-4 py-3">Status &amp; Flags</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07] text-white/85">
              {result.rows.slice(0, 50).map((r, i) => (
                <tr key={`${r.name}-${r.batch}-${i}`}>
                  <td className="px-4 py-3">
                    <p className="font-semibold text-white">{r.name}</p>
                    {(r.pack || r.company) && (
                      <p className="text-[11px] text-white/50">
                        {[r.pack, r.company].filter(Boolean).join(' · ')}
                      </p>
                    )}
                  </td>
                  <td className="px-4 py-3 font-mono">{r.batch || '-'}</td>
                  <td className="px-4 py-3 font-mono">{r.expiry || '-'}</td>
                  <td className="px-4 py-3 font-mono">{r.mrp !== null ? `₹${r.mrp.toFixed(2)}` : '-'}</td>
                  <td className="px-4 py-3 font-mono">{r.ptr !== null ? `₹${r.ptr.toFixed(2)}` : '-'}</td>
                  <td className="px-4 py-3 font-mono">
                    {r.qty}
                    {r.mergedCount > 1 && (
                      <span className="ml-1.5 rounded bg-[#38BDF8]/15 px-1.5 py-0.5 text-[10px] text-[#38BDF8]">
                        x{r.mergedCount}
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3 space-y-1">
                    {r.warnings.length === 0 ? (
                      <span className="inline-flex items-center gap-1 text-emerald-300">
                        <CheckCircle2 className="w-3.5 h-3.5" /> {r.status}
                      </span>
                    ) : (
                      <div className="flex flex-wrap gap-1">
                        {r.warnings.map((w) => (
                          <span
                            key={w}
                            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-[10px] font-mono ${
                              w === 'Expired'
                                ? 'bg-red-500/15 text-red-300 border border-red-400/30'
                                : 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                            }`}
                          >
                            <AlertTriangle className="w-3 h-3" /> {w}
                          </span>
                        ))}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
              {result.rows.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-white/50">
                    No rows mapped yet. Load the sample Marg CSV or map the &quot;Medicine / Item Name&quot; column above.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {result.rows.length > 50 && (
          <p className="px-4 py-2.5 text-[11px] font-mono text-white/50 border-t border-white/10">
            Showing first 50 of {result.rows.length} rows in preview. Exports include all rows.
          </p>
        )}
      </div>

      {/* Conversion Bridge */}
      <div className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1 max-w-xl">
          <p className="text-sm font-bold text-white">
            Need this clean CSV synced onto your own pharmacy `.in` website?
          </p>
          <p className="text-xs text-white/70">
            Retail medical stores from ₹4,999 or hospital PTR/PTC/MRP portals from ₹9,999, with
            domain in your own name and zero vendor subdomain lock-in.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <a
            href={getWhatsAppUrl('Hi Vine B Digital, I cleaned my pharmacy stock CSV and need a website quote.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-4 py-2.5 text-xs font-bold text-[#06080F] transition-colors"
          >
            <MessageCircle className="w-4 h-4" /> WhatsApp Setup Help
          </a>
          <Link
            href="/start/hospital-pharmacy-website"
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-4 py-2.5 text-xs font-semibold text-white transition-colors"
          >
            Hospital Portal Preview
          </Link>
        </div>
      </div>
    </div>
  );
}
