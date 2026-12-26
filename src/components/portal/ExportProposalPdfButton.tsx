'use client';

import { useState } from 'react';
import { FileDown, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import {
  buildProposalPdfHtml,
  openPrintDocument,
  type ProposalPdfInput,
} from '@/lib/document-export';

export function ExportProposalPdfButton({
  proposal,
  dark = false,
}: {
  proposal: Omit<ProposalPdfInput, 'logoUrl'>;
  dark?: boolean;
}) {
  const [busy, setBusy] = useState(false);

  async function handleExport() {
    setBusy(true);
    try {
      const logoUrl = `${window.location.origin}/images/vineb-mark.png`;
      const html = buildProposalPdfHtml({ ...proposal, logoUrl });
      await openPrintDocument({
        filename: `Proposal-${proposal.clientName}-${proposal.title}`,
        html,
      });
    } catch {
      toast.error('Could not generate proposal PDF.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      disabled={busy}
      onClick={() => void handleExport()}
      className={
        dark
          ? 'inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-[#CBD5E1] hover:border-[#22D3EE] hover:text-white disabled:opacity-60 print:hidden'
          : 'inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F172A] hover:border-[#0891B2] hover:text-[#0891B2] disabled:opacity-60 print:hidden'
      }
    >
      {busy ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <FileDown className={dark ? 'h-3.5 w-3.5 text-[#22D3EE]' : 'h-3.5 w-3.5 text-[#0891B2]'} />
      )}
      Save PDF
    </button>
  );
}
