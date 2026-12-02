import React from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { getServiceSlug } from '@/lib/agency-knowledge';

export function ServiceOrderButton({
  serviceLabel,
  serviceSlug,
  demoId,
  variant = 'primary',
}: {
  serviceLabel: string;
  serviceSlug?: string;
  priceInr?: string;
  billingModel?: string;
  source?: string;
  demoId?: string;
  variant?: 'primary' | 'secondary';
}) {
  const isCustomProposal = serviceLabel.toLowerCase().includes('custom');
  const resolvedSlug = serviceSlug || getServiceSlug(serviceLabel);
  const href = demoId
    ? `/start/demo/${demoId}`
    : isCustomProposal
    ? '/start'
    : `/start/${resolvedSlug}`;

  if (variant === 'secondary') {
    return (
      <Link
        href={href}
        className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#06080F] bg-white hover:bg-slate-200 px-6 py-3.5 rounded-xl transition-colors whitespace-nowrap"
      >
        Start Guided Project Brief <ArrowRight className="w-4 h-4" />
      </Link>
    );
  }

  return (
    <Link
      href={href}
      className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-[#06080F] bg-white hover:bg-slate-200 px-5 py-2.5 rounded-xl transition-colors whitespace-nowrap"
    >
      Start This Build <ArrowRight className="w-4 h-4" />
    </Link>
  );
}
