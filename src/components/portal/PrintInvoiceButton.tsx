'use client';

import { Printer } from 'lucide-react';

export function PrintInvoiceButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-50 print:hidden"
    >
      <Printer className="h-4 w-4 text-[#0891B2]" />
      Print / Save PDF
    </button>
  );
}
