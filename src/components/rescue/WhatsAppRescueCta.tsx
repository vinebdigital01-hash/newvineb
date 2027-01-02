import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/site-config';

interface WhatsAppRescueCtaProps {
  refTag: string;
  tierHint?: string;
  heading?: string;
  description?: string;
  buttonLabel?: string;
  compact?: boolean;
}

export function WhatsAppRescueCta({
  refTag,
  tierHint = '₹6,999 sprint / ₹9,999 starter / ₹14,999 rebuild',
  heading = 'Free 5-Minute Website Triage on WhatsApp',
  description = 'Share your website URL or screenshot (hide PAN/bank/passwords). You get an honest 3-bullet Fix vs Rebuild verdict within 4 working hours.',
  buttonLabel = 'Send Free 5-Min Check on WhatsApp',
  compact = false,
}: WhatsAppRescueCtaProps) {
  const prefill = `[REF:${refTag}] Namaste Vine B Digital, I want a free 5-minute website triage check. URL / Issue: `;
  const href = getWhatsAppUrl(prefill);

  if (compact) {
    return (
      <div className="space-y-2">
        <p className="font-mono text-[11px] text-white/60">
          Transparent Rescue Scope: {tierHint} (100% client ownership)
        </p>
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-5 py-3 transition-colors"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          {buttonLabel}
        </a>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-emerald-500/25 bg-[#0B1214] p-5 sm:p-7 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-emerald-400">
          Tier 0 Triage · ₹0 (15 Min Max)
        </span>
        <span className="font-mono text-[10px] sm:text-[11px] text-white/50">
          Tag: [REF:{refTag}]
        </span>
      </div>
      <div className="space-y-1.5">
        <h3 className="text-lg sm:text-xl font-bold text-white leading-snug">{heading}</h3>
        <p className="text-sm sm:text-[15px] text-slate-300 leading-relaxed">{description}</p>
      </div>
      <div className="rounded-lg border border-white/10 bg-[#06080F]/70 px-3.5 py-2.5 text-xs sm:text-[13px] text-slate-300">
        <strong className="text-white font-semibold">Paid scope anchor:</strong> {tierHint}. We send an honest written quote only if you want us to proceed. Zero free debugging calls.
      </div>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-semibold px-6 py-3.5 transition-colors"
      >
        <MessageCircle className="w-4 h-4 shrink-0" />
        {buttonLabel}
      </a>
    </div>
  );
}
