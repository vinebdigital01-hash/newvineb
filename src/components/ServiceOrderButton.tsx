'use client';

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useBookingModal } from '@/components/BookingModalContext';

export function ServiceOrderButton({
  serviceLabel,
  priceInr,
  billingModel,
  source,
  variant = 'primary',
}: {
  serviceLabel: string;
  priceInr: string;
  billingModel: string;
  source: string;
  variant?: 'primary' | 'secondary';
}) {
  const { openBooking } = useBookingModal();

  const labelWithPrice = `${serviceLabel} (${priceInr} · ${billingModel})`;

  if (variant === 'secondary') {
    return (
      <button
        type="button"
        onClick={() => openBooking({ service: labelWithPrice, mode: 'calendar', source })}
        className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-gradient-to-r from-[#2563EB] to-[#0891B2] hover:brightness-110 px-6 py-3 rounded-full transition-all cursor-pointer shadow-[0_8px_24px_rgba(37,99,235,0.3)]"
      >
        Book Strategy Call &amp; Custom Quote <ArrowRight className="w-4 h-4" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={() => openBooking({ service: labelWithPrice, mode: 'brief', source })}
      className="inline-flex items-center justify-center gap-2 text-sm font-semibold text-white bg-gradient-to-r from-[#2563EB] to-[#0891B2] hover:brightness-110 px-5 py-2.5 rounded-full transition-all cursor-pointer whitespace-nowrap shadow-[0_6px_20px_rgba(37,99,235,0.3)]"
    >
      Get Proposal &amp; Pay Link <ArrowRight className="w-4 h-4" />
    </button>
  );
}
