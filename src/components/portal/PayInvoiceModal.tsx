'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import QRCode from 'qrcode';
import {
  Building2,
  Check,
  Copy,
  ExternalLink,
  Loader2,
  QrCode,
  X,
} from 'lucide-react';
import { toast } from 'sonner';
import { AGENCY_BANK_DETAILS, buildUpiPayUri } from '@/lib/payment-config';
import type { PortalInvoice } from '@/lib/portal-data';

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function CopyRow({ label, value }: { label: string; value: string }) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      toast.success(`${label} copied`);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error('Copy failed');
    }
  }

  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3.5 py-2.5">
      <div className="min-w-0">
        <p className="text-[10px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
          {label}
        </p>
        <p className="text-xs font-semibold text-[#0F172A] font-mono truncate mt-0.5">
          {value}
        </p>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="shrink-0 inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-[11px] font-medium text-[#0F172A] hover:bg-slate-50"
      >
        {copied ? <Check className="h-3.5 w-3.5 text-[#059669]" /> : <Copy className="h-3.5 w-3.5" />}
        {copied ? 'Copied' : 'Copy'}
      </button>
    </div>
  );
}

export function PayInvoiceButton({
  invoice,
  variant = 'compact',
}: {
  invoice: PortalInvoice;
  variant?: 'compact' | 'primary';
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<'upi' | 'bank'>('upi');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const balanceDue = Math.max(0, invoice.total - (invoice.paidAmount || 0));

  const [utrNumber, setUtrNumber] = useState('');
  const [paidAmount, setPaidAmount] = useState(String(balanceDue || invoice.total));
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const upiUri = buildUpiPayUri({
    amountInr: balanceDue || invoice.total,
    invoiceNumber: invoice.number,
  });

  useEffect(() => {
    if (!open) return;
    let active = true;
    QRCode.toDataURL(upiUri, {
      width: 240,
      margin: 2,
      color: { dark: '#0F172A', light: '#FFFFFF' },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [open, upiUri]);

  async function handleSubmitUtr(e: React.FormEvent) {
    e.preventDefault();
    if (utrNumber.trim().length < 6) {
      toast.error('Please enter a valid UTR or Transaction ID (min 6 chars).');
      return;
    }
    const amt = Number(paidAmount);
    if (!Number.isFinite(amt) || amt <= 0) {
      toast.error('Enter a valid paid amount.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/portal/payments/submit-utr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          invoiceId: invoice.id,
          method: tab === 'upi' ? 'upi' : 'bank_transfer',
          utrNumber: utrNumber.trim(),
          paidAmount: amt,
          notes: notes.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not submit UTR.');
        return;
      }
      toast.success('Payment proof submitted! Verification takes under 2 business hours.');
      setOpen(false);
      router.refresh();
    } catch {
      toast.error('Network error while submitting payment proof.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={
          variant === 'primary'
            ? 'inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:opacity-95'
            : 'inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-3 py-1.5 text-xs font-semibold text-white hover:opacity-95'
        }
      >
        {invoice.paymentVerificationStatus === 'pending_verification'
          ? 'View / Update UTR'
          : 'Pay Now'}
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto rounded-2xl bg-white border border-[#E2E8F0] shadow-2xl p-6 text-left">
            <div className="flex items-start justify-between gap-4 border-b border-[#E2E8F0] pb-4">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.1em] text-[#0891B2]">
                  {invoice.number}
                </p>
                <h2 className="text-lg font-bold text-[#0F172A] mt-0.5">
                  Pay {formatInr(balanceDue || invoice.total)}
                </h2>
                <p className="text-xs text-[#64748B] mt-0.5">
                  Zero gateway fee via direct UPI QR or NEFT / IMPS bank transfer.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1.5 text-[#64748B] hover:bg-slate-100"
                aria-label="Close payment modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {invoice.paymentVerificationStatus === 'pending_verification' && (
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-900">
                UTR <span className="font-mono font-semibold">{invoice.lastPaymentUtr}</span> is
                currently under verification by our accounts team.
              </div>
            )}

            {invoice.paymentVerificationStatus === 'rejected' && (
              <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-900">
                Previous UTR was not matched
                {invoice.lastPaymentRejectReason
                  ? `: ${invoice.lastPaymentRejectReason}`
                  : '.'}{' '}
                Please double-check and resubmit.
              </div>
            )}

            {/* Tabs */}
            <div className="mt-4 grid grid-cols-2 gap-1.5 rounded-xl bg-[#F1F5F9] p-1">
              <button
                type="button"
                onClick={() => setTab('upi')}
                className={`inline-flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition ${
                  tab === 'upi'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                <QrCode className="h-4 w-4 text-[#0891B2]" />
                UPI QR / App
              </button>
              <button
                type="button"
                onClick={() => setTab('bank')}
                className={`inline-flex items-center justify-center gap-2 rounded-lg py-2 text-xs font-semibold transition ${
                  tab === 'bank'
                    ? 'bg-white text-[#0F172A] shadow-sm'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
              >
                <Building2 className="h-4 w-4 text-[#2563EB]" />
                Bank Transfer
              </button>
            </div>

            {tab === 'upi' ? (
              <div className="mt-4 space-y-3">
                <div className="flex flex-col items-center rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={`UPI QR code for ${invoice.number}`}
                      className="h-48 w-48 rounded-xl border border-[#E2E8F0] bg-white p-2"
                    />
                  ) : (
                    <div className="h-48 w-48 rounded-xl border border-[#E2E8F0] bg-white flex items-center justify-center text-xs text-[#64748B]">
                      Generating QR...
                    </div>
                  )}
                  <p className="text-xs font-semibold text-[#0F172A] mt-3">
                    Scan with GPay, PhonePe, Paytm, or BHIM
                  </p>
                  <p className="text-[11px] text-[#64748B] mt-0.5">
                    Amount pre-filled: {formatInr(balanceDue || invoice.total)}
                  </p>
                  <a
                    href={upiUri}
                    className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#0891B2]/30 bg-cyan-50 px-3.5 py-2 text-xs font-semibold text-[#0891B2] hover:bg-cyan-100"
                  >
                    Open in UPI App
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
                <CopyRow label="Official UPI ID" value={AGENCY_BANK_DETAILS.upiId} />
              </div>
            ) : (
              <div className="mt-4 space-y-2.5">
                <CopyRow
                  label="Account Holder Name"
                  value={AGENCY_BANK_DETAILS.accountHolderName}
                />
                <CopyRow label="Account Number" value={AGENCY_BANK_DETAILS.accountNumber} />
                <CopyRow label="IFSC Code" value={AGENCY_BANK_DETAILS.ifsc} />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <CopyRow label="Bank" value={AGENCY_BANK_DETAILS.bankName} />
                  <CopyRow label="Branch" value={AGENCY_BANK_DETAILS.branch} />
                </div>
              </div>
            )}

            {/* UTR Submission Form */}
            <form onSubmit={handleSubmitUtr} className="mt-5 border-t border-[#E2E8F0] pt-4 space-y-3">
              <div>
                <p className="text-xs font-semibold text-[#0F172A]">
                  Already paid? Submit your UTR / Reference ID
                </p>
                <p className="text-[11px] text-[#64748B]">
                  Find the 12-digit UTR in your UPI app or bank transfer receipt.
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.08em] text-[#64748B] mb-1">
                    UTR / Reference Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={utrNumber}
                    onChange={(e) => setUtrNumber(e.target.value)}
                    placeholder="e.g. 434912345678"
                    className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs font-mono text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono uppercase tracking-[0.08em] text-[#64748B] mb-1">
                    Amount Paid (INR) *
                  </label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={paidAmount}
                    onChange={(e) => setPaidAmount(e.target.value)}
                    className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs font-mono text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-mono uppercase tracking-[0.08em] text-[#64748B] mb-1">
                  Note (Optional)
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Sender name or bank name"
                  className="w-full rounded-xl border border-[#E2E8F0] px-3 py-2 text-xs text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
                />
              </div>
              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-[#E2E8F0] px-4 py-2 text-xs font-semibold text-[#64748B] hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 disabled:opacity-60"
                >
                  {submitting && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  Submit Payment Proof
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
