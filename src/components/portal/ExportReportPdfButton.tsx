'use client';

import { useState } from 'react';
import { FileDown, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import {
  buildReportPdfHtml,
  openPrintDocument,
  type ReportPdfInput,
} from '@/lib/document-export';

export function ExportReportPdfButton({
  report,
}: {
  report: Omit<ReportPdfInput, 'logoUrl'>;
}) {
  const [busy, setBusy] = useState(false);

  async function handleExport() {
    setBusy(true);
    try {
      const logoUrl = `${window.location.origin}/images/vineb-mark.png`;
      const html = buildReportPdfHtml({ ...report, logoUrl });
      await openPrintDocument({
        filename: `Report-${report.clientName}-${report.month}`,
        html,
      });
    } catch {
      toast.error('Could not generate report PDF.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      disabled={busy}
      onClick={() => void handleExport()}
      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#0891B2] hover:text-[#0891B2] disabled:opacity-60 print:hidden"
    >
      {busy ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin text-[#0891B2]" />
      ) : (
        <FileDown className="h-3.5 w-3.5 text-[#0891B2]" />
      )}
      Save Report PDF
    </button>
  );
}
