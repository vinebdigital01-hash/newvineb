'use client';

import React, { useState } from 'react';
import { Calendar, ExternalLink, X } from 'lucide-react';

export function EmbeddedBookingPanel({
  calBookingUrl,
  userName,
  userEmail,
  companyId,
}: {
  calBookingUrl: string;
  userName?: string;
  userEmail?: string;
  companyId?: string;
}) {
  const [open, setOpen] = useState(false);

  const embedUrl = (() => {
    try {
      const url = new URL(calBookingUrl);
      url.searchParams.set('embed', 'true');
      url.searchParams.set('theme', 'light');
      if (userName) url.searchParams.set('name', userName);
      if (userEmail) url.searchParams.set('email', userEmail);
      if (companyId) url.searchParams.set('metadata[companyId]', companyId);
      return url.toString();
    } catch {
      return /^https?:\/\//i.test(calBookingUrl) ? calBookingUrl : '';
    }
  })();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2.5 text-xs font-semibold text-white hover:brightness-105"
        >
          {open ? <X className="w-3.5 h-3.5" /> : <Calendar className="w-3.5 h-3.5" />}
          {open ? 'Close Scheduler' : 'Book Review Call Inside Portal'}
        </button>
      </div>

      {open && embedUrl && (
        <div className="rounded-2xl bg-white border border-[#E2E8F0] overflow-hidden shadow-sm">
          <div className="px-5 py-3 border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2 bg-[#F8FAFC]">
            <p className="text-xs font-semibold text-[#0F172A]">
              Pick a Sprint Review or Strategy Slot (stays inside your portal)
            </p>
            <a
              href={calBookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[#64748B] hover:text-[#0891B2]"
            >
              Fallback external link <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <iframe
            src={embedUrl}
            title="Schedule Review Call"
            className="w-full h-[640px] border-0 bg-white"
            loading="lazy"
          />
        </div>
      )}
    </div>
  );
}
