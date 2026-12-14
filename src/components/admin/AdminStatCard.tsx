'use client';

import NumberFlow from '@number-flow/react';

export function AdminStatCard({
  label,
  value,
  isCurrency = false,
  hint,
}: {
  label: string;
  value: number;
  isCurrency?: boolean;
  hint?: string;
}) {
  return (
    <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-1.5">
      <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">{label}</p>
      <div className="text-2xl font-bold font-mono tabular-nums text-white">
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
