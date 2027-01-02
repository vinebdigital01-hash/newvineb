import React from 'react';
import { CalendarCheck2 } from 'lucide-react';

interface RescueBlufBoxProps {
  label?: string;
  summary: string;
  lastVerified?: string;
  note?: string;
}

export function RescueBlufBox({
  label = 'Quick Verdict (50-Word Answer)',
  summary,
  lastVerified = '2 Jan 2027',
  note,
}: RescueBlufBoxProps) {
  return (
    <div className="geo-summary rounded-r-xl border-l-2 border-[#38BDF8] bg-[#0B0E14] p-5 sm:p-7 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#38BDF8]">
          {label}
        </span>
        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] sm:text-[11px] text-white/55 border border-white/10 rounded-full px-2.5 py-0.5">
          <CalendarCheck2 className="w-3 h-3 text-[#38BDF8]" />
          Last Verified: {lastVerified}
        </span>
      </div>
      <p className="text-base sm:text-lg leading-relaxed text-[#E2E8F0] font-normal">
        {summary}
      </p>
      {note && (
        <p className="text-xs sm:text-sm text-white/55 border-t border-white/10 pt-2.5 leading-relaxed">
          {note}
        </p>
      )}
    </div>
  );
}
