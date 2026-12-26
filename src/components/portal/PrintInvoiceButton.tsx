'use client';

import { useState } from 'react';
import { FileDown, Loader2 } from 'lucide-react';
import QRCode from 'qrcode';
import { toast } from 'sonner';
import {
  buildInvoicePdfHtml,
  openPrintDocument,
  type InvoicePdfInput,
} from '@/lib/document-export';
import { buildUpiPayUri } from '@/lib/payment-config';

interface PrintInvoiceButtonProps {
  invoice?: Omit<InvoicePdfInput, 'logoUrl' | 'qrDataUrl'>;
  compact?: boolean;
  label?: string;
}

export function PrintInvoiceButton({
  invoice,
  compact = false,
  label = 'Save PDF / Print',
}: PrintInvoiceButtonProps) {
  const [busy, setBusy] = useState(false);

  async function handleExport() {
    if (!invoice) {
      window.print();
      return;
    }
    setBusy(true);
    try {
      const origin = window.location.origin;
      const logoUrl = `${origin}/images/vineb-mark.png`;
      const balanceDue = Math.max(0, invoice.total - (invoice.paidAmount || 0));
      let qrDataUrl: string | undefined;

      if (invoice.status !== 'paid' && balanceDue > 0) {
        try {
          qrDataUrl = await QRCode.toDataURL(
            buildUpiPayUri({ amountInr: balanceDue, invoiceNumber: invoice.number }),
            {
              width: 220,
              margin: 1,
              color: { dark: '#0F172A', light: '#FFFFFF' },
            }
          );
        } catch {
          qrDataUrl = undefined;
        }
      }

      const html = buildInvoicePdfHtml({ ...invoice, logoUrl, qrDataUrl });
      await openPrintDocument({
        filename: `Invoice-${invoice.number}-${invoice.clientName}`,
        html,
      });
    } catch {
      toast.error('Could not generate invoice PDF.');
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
        compact
          ? 'inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0F172A] hover:border-[#0891B2] hover:text-[#0891B2] disabled:opacity-60 print:hidden'
          : 'inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:border-[#0891B2] hover:bg-slate-50 disabled:opacity-60 print:hidden'
      }
    >
      {busy ? (
        <Loader2 className={compact ? 'h-3.5 w-3.5 animate-spin text-[#0891B2]' : 'h-4 w-4 animate-spin text-[#0891B2]'} />
      ) : (
        <FileDown className={compact ? 'h-3.5 w-3.5 text-[#0891B2]' : 'h-4 w-4 text-[#0891B2]'} />
      )}
      {compact ? 'PDF' : label}
    </button>
  );
}
