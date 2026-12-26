'use client';

import { useState } from 'react';
import { FileDown, FileSpreadsheet, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import {
  buildLedgerReportPdfHtml,
  exportCsv,
  openPrintDocument,
} from '@/lib/document-export';

interface AdminExportButtonsProps {
  filename: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  kpis?: { label: string; value: string }[];
  headers: string[];
  rows: (string | number)[][];
  rightAlignCols?: number[];
  landscape?: boolean;
}

export function AdminExportButtons({
  filename,
  eyebrow,
  title,
  subtitle,
  kpis,
  headers,
  rows,
  rightAlignCols,
  landscape,
}: AdminExportButtonsProps) {
  const [printing, setPrinting] = useState(false);

  function handleCsv() {
    if (rows.length === 0) {
      toast.error('No rows to export.');
      return;
    }
    exportCsv(filename, headers, rows);
    toast.success(`Exported ${rows.length} row(s) to CSV.`);
  }

  async function handlePdf() {
    setPrinting(true);
    try {
      const logoUrl = `${window.location.origin}/images/vineb-mark.png`;
      const html = buildLedgerReportPdfHtml({
        logoUrl,
        eyebrow,
        title,
        subtitle,
        kpis,
        headers,
        rows,
        rightAlignCols,
        landscape,
      });
      await openPrintDocument({ filename, html });
    } catch {
      toast.error('Could not generate PDF export.');
    } finally {
      setPrinting(false);
    }
  }

  return (
    <div className="inline-flex flex-wrap items-center gap-2 print:hidden">
      <button
        type="button"
        onClick={handleCsv}
        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0B0F1A] hover:border-emerald-400/50 px-3 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors"
      >
        <FileSpreadsheet className="h-3.5 w-3.5 text-emerald-400" />
        Export CSV
      </button>
      <button
        type="button"
        disabled={printing}
        onClick={() => void handlePdf()}
        className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0B0F1A] hover:border-[#22D3EE]/60 px-3 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white transition-colors disabled:opacity-60"
      >
        {printing ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin text-[#22D3EE]" />
        ) : (
          <FileDown className="h-3.5 w-3.5 text-[#22D3EE]" />
        )}
        Export PDF
      </button>
    </div>
  );
}
