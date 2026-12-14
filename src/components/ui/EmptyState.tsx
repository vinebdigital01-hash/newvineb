import React from 'react';
import Link from 'next/link';
import type { LucideIcon } from 'lucide-react';

interface EmptyStateProps {
  icon: LucideIcon;
  title: string;
  description: string;
  ctaLabel?: string;
  ctaHref?: string;
}

export function EmptyState({
  icon: Icon,
  title,
  description,
  ctaLabel,
  ctaHref,
}: EmptyStateProps) {
  return (
    <div className="rounded-2xl bg-white border border-[#E2E8F0] p-10 text-center flex flex-col items-center justify-center space-y-3">
      <div className="w-12 h-12 rounded-2xl bg-cyan-50 border border-cyan-100 flex items-center justify-center text-[#0891B2]">
        <Icon className="w-6 h-6" strokeWidth={1.5} />
      </div>
      <div className="space-y-1 max-w-md">
        <h3 className="text-base font-semibold text-[#0F172A]">{title}</h3>
        <p className="text-[13px] text-[#64748B] leading-relaxed">{description}</p>
      </div>
      {ctaLabel && ctaHref && (
        <Link
          href={ctaHref}
          className="mt-2 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white hover:brightness-105 transition-all"
        >
          {ctaLabel}
        </Link>
      )}
    </div>
  );
}
