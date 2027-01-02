'use client';

import { useState } from 'react';
import { CheckCircle2, Loader2, Send } from 'lucide-react';
import { toast } from 'sonner';
import TurnstileWidget from '@/components/TurnstileWidget';

interface CalculatorLeadBridgeProps {
  source:
    | 'flipkart-calculator'
    | 'roi-calculator'
    | 'meesho-calculator'
    | 'amazon-calculator'
    | 'ai-website-cost-calculator'
    | 'fix-vs-rebuild-calculator'
    | 'website-renewal-checker';
  serviceTag: string;
  summaryText: string;
  heading: string;
  ctaLabel?: string;
}

export function CalculatorLeadBridge({
  source,
  serviceTag,
  summaryText,
  heading,
  ctaLabel = 'Send My Numbers for Free Review',
}: CalculatorLeadBridgeProps) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [turnstileToken, setTurnstileToken] = useState('');
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || (!phone.trim() && !email.trim())) {
      toast.error('Please enter your name and phone/WhatsApp or email.');
      return;
    }
    setSending(true);
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim() || undefined,
          email: email.trim() || undefined,
          service: serviceTag,
          source,
          message: summaryText.slice(0, 1900),
          turnstileToken: turnstileToken || undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        toast.error(data.error || 'Could not submit right now. Try WhatsApp.');
        return;
      }
      setSent(true);
      toast.success('Received! We will review your exact numbers and reply soon.');
    } catch {
      toast.error('Network error. Please retry.');
    } finally {
      setSending(false);
    }
  }

  if (sent) {
    return (
      <div className="print:hidden rounded-xl bg-emerald-500/10 border border-emerald-500/30 px-4 py-3 flex items-center gap-2.5 text-xs text-emerald-200">
        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>
          Sent! Your exact calculation is saved for review under <strong>{serviceTag}</strong>. Our team will reach out shortly.
        </span>
      </div>
    );
  }

  return (
    <div className="print:hidden">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex items-center gap-2 rounded-xl border border-[#22D3EE]/35 bg-[#22D3EE]/10 hover:bg-[#22D3EE]/20 px-4 py-2.5 text-xs font-semibold text-[#7DD3FC] transition-colors"
        >
          <Send className="w-3.5 h-3.5" />
          {ctaLabel}
        </button>
      ) : (
        <form
          onSubmit={handleSubmit}
          className="mt-2 rounded-2xl bg-[#0B0F1A] border border-white/12 p-4 space-y-3 text-left"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold text-white">{heading}</p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-[11px] text-white/50 hover:text-white"
            >
              Close
            </button>
          </div>
          <p className="text-[11px] font-mono text-[#7DD3FC] bg-white/[0.03] border border-white/8 rounded-lg px-2.5 py-1.5">
            {summaryText.slice(0, 220)}
          </p>
          <div className="flex flex-wrap gap-2.5">
            <input
              type="text"
              required
              placeholder="Your Name *"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="h-10 min-w-[175px] flex-1 rounded-lg bg-[#06080F] border border-white/15 px-3 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
            />
            <input
              type="tel"
              placeholder="WhatsApp / Phone *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="h-10 min-w-[175px] flex-1 rounded-lg bg-[#06080F] border border-white/15 px-3 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
            />
            <input
              type="email"
              placeholder="Email (optional)"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-10 min-w-[175px] flex-1 rounded-lg bg-[#06080F] border border-white/15 px-3 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
            />
          </div>
          <TurnstileWidget onToken={(tok: string) => setTurnstileToken(tok)} theme="dark" />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[10px] text-white/45">
              Tagged automatically as: {serviceTag}
            </span>
            <button
              type="submit"
              disabled={sending}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white disabled:opacity-60"
            >
              {sending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              Submit Calculation
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
