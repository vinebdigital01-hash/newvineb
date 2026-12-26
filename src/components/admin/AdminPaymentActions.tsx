'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Loader2, X } from 'lucide-react';
import { toast } from 'sonner';

export function VerifyPaymentButtons({ paymentId }: { paymentId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState<'approve' | 'reject' | null>(null);
  const [rejectOpen, setRejectOpen] = useState(false);
  const [reason, setReason] = useState('');

  async function handle(action: 'approve' | 'reject') {
    setLoading(action);
    try {
      const res = await fetch('/api/admin/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          paymentId,
          ...(action === 'reject' && reason.trim() ? { reason: reason.trim() } : {}),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Action failed.');
        return;
      }
      toast.success(action === 'approve' ? 'Payment verified & invoice updated!' : 'UTR marked rejected.');
      setRejectOpen(false);
      setReason('');
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setLoading(null);
    }
  }

  if (rejectOpen) {
    return (
      <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
        <input
          type="text"
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="Reason shown to client"
          className="h-7 w-40 rounded-lg bg-[#06080F] border border-red-500/40 px-2 text-[11px] text-white focus:outline-none"
        />
        <button
          type="button"
          disabled={loading !== null}
          onClick={() => handle('reject')}
          className="rounded-lg bg-red-600 px-2 py-1 text-[11px] font-semibold text-white hover:bg-red-500 disabled:opacity-50"
        >
          Confirm
        </button>
        <button
          type="button"
          disabled={loading !== null}
          onClick={() => {
            setRejectOpen(false);
            setReason('');
          }}
          className="rounded-lg border border-white/15 px-2 py-1 text-[11px] text-[#94A3B8]"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <div className="inline-flex items-center gap-1.5">
      <button
        type="button"
        disabled={loading !== null}
        onClick={() => handle('approve')}
        className="inline-flex items-center gap-1 rounded-lg bg-[#059669] px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-[#047857] disabled:opacity-50"
      >
        {loading === 'approve' ? (
          <Loader2 className="h-3 w-3 animate-spin" />
        ) : (
          <Check className="h-3 w-3" />
        )}
        Verify
      </button>
      <button
        type="button"
        disabled={loading !== null}
        onClick={() => setRejectOpen(true)}
        className="inline-flex items-center gap-1 rounded-lg border border-red-500/40 px-2.5 py-1 text-[11px] font-semibold text-red-400 hover:bg-red-500/10 disabled:opacity-50"
      >
        <X className="h-3 w-3" />
        Reject
      </button>
    </div>
  );
}

export function RecordManualPaymentForm({
  invoices,
}: {
  invoices: { id: string; number: string; total: number; paidAmount?: number; status: string }[];
}) {
  const router = useRouter();
  const openInvoices = invoices.filter((i) => i.status !== 'paid' && i.status !== 'cancelled');
  const getDue = (inv?: { total: number; paidAmount?: number }) =>
    inv ? Math.max(0, inv.total - (inv.paidAmount || 0)) || inv.total : 0;
  const [invoiceId, setInvoiceId] = useState(openInvoices[0]?.id || '');
  const [method, setMethod] = useState<'upi' | 'bank_transfer' | 'cash'>('upi');
  const [utrNumber, setUtrNumber] = useState('');
  const [amount, setAmount] = useState(openInvoices[0] ? String(getDue(openInvoices[0])) : '');
  const [submitting, setSubmitting] = useState(false);

  if (openInvoices.length === 0) return null;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const amt = Number(amount);
    if (!invoiceId || !utrNumber.trim() || !Number.isFinite(amt) || amt <= 0) {
      toast.error('Fill invoice, reference/UTR, and valid amount.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/payments/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'record_manual',
          invoiceId,
          method,
          utrNumber: utrNumber.trim(),
          amount: amt,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Failed to record payment.');
        return;
      }
      toast.success('Payment recorded & client notified!');
      setUtrNumber('');
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-4"
    >
      <div>
        <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#22D3EE]">
          Direct Entry
        </p>
        <h2 className="text-sm font-semibold text-white mt-0.5">
          Record UPI / Bank / Cash Payment
        </h2>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            Invoice
          </label>
          <select
            value={invoiceId}
            onChange={(e) => {
              const id = e.target.value;
              setInvoiceId(id);
              const found = openInvoices.find((i) => i.id === id);
              if (found) setAmount(String(getDue(found)));
            }}
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
          >
            {openInvoices.map((inv) => (
              <option key={inv.id} value={inv.id}>
                {inv.number} (Due INR {getDue(inv).toLocaleString('en-IN')})
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            Method
          </label>
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value as 'upi' | 'bank_transfer' | 'cash')}
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
          >
            <option value="upi">UPI (slice QR)</option>
            <option value="bank_transfer">Bank NEFT / IMPS</option>
            <option value="cash">Cash</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            UTR / Reference *
          </label>
          <input
            type="text"
            required
            value={utrNumber}
            onChange={(e) => setUtrNumber(e.target.value)}
            placeholder="434912345678"
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs font-mono text-white focus:border-[#22D3EE] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            Amount (INR) *
          </label>
          <input
            type="number"
            required
            min={1}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs font-mono text-white focus:border-[#22D3EE] focus:outline-none"
          />
        </div>
      </div>
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 disabled:opacity-50"
        >
          {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          Record &amp; Mark Paid
        </button>
      </div>
    </form>
  );
}
