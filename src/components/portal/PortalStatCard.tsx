'use client';

import NumberFlow from '@number-flow/react';

interface PortalStatCardProps {
  label: string;
  value: number;
  isCurrency?: boolean;
  hint?: string;
}

export function PortalStatCard({ label, value, isCurrency = false, hint }: PortalStatCardProps) {
  return (
    <div className="rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_1px_2px_rgba(2,6,23,0.05)] p-5 space-y-1.5">
      <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">{label}</p>
      <div className="text-2xl sm:text-[28px] font-bold font-mono tabular-nums text-[#0F172A] tracking-tight">
        <NumberFlow
          value={value}
          locales="en-IN"
          format={
            isCurrency
              ? { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }
              : { maximumFractionDigits: 0 }
          }
        />
      </div>
      {hint && <p className="text-xs text-[#64748B]">{hint}</p>}
    </div>
  );
}
