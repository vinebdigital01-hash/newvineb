import React from 'react';
import { cn } from '@/lib/utils';

export type StatusKind =
  | 'paid'
  | 'active'
  | 'signed'
  | 'done'
  | 'pending'
  | 'in-progress'
  | 'sent'
  | 'viewed'
  | 'overdue'
  | 'rejected'
  | 'cancelled'
  | 'draft'
  | 'open'
  | 'closed'
  | 'requested'
  | 'approved'
  | 'completed'
  | 'declined'
  | 'changes-requested'
  | 'partial'
  | 'partially_paid'
  | 'scheduled';

const STATUS_STYLES: Record<StatusKind, { bg: string; dot: string; text: string; label: string }> = {
  paid: {
    bg: 'bg-emerald-50 border-emerald-200',
    dot: 'bg-emerald-600',
    text: 'text-emerald-700',
    label: 'Paid',
  },
  active: {
    bg: 'bg-emerald-50 border-emerald-200',
    dot: 'bg-emerald-600',
    text: 'text-emerald-700',
    label: 'Active',
  },
  signed: {
    bg: 'bg-emerald-50 border-emerald-200',
    dot: 'bg-emerald-600',
    text: 'text-emerald-700',
    label: 'Signed',
  },
  done: {
    bg: 'bg-emerald-50 border-emerald-200',
    dot: 'bg-emerald-600',
    text: 'text-emerald-700',
    label: 'Done',
  },
  pending: {
    bg: 'bg-amber-50 border-amber-200',
    dot: 'bg-amber-600',
    text: 'text-amber-700',
    label: 'Pending',
  },
  'in-progress': {
    bg: 'bg-cyan-50 border-cyan-200',
    dot: 'bg-cyan-600',
    text: 'text-cyan-800',
    label: 'In Progress',
  },
  sent: {
    bg: 'bg-sky-50 border-sky-200',
    dot: 'bg-sky-600',
    text: 'text-sky-700',
    label: 'Sent',
  },
  viewed: {
    bg: 'bg-sky-50 border-sky-200',
    dot: 'bg-sky-600',
    text: 'text-sky-700',
    label: 'Viewed',
  },
  open: {
    bg: 'bg-amber-50 border-amber-200',
    dot: 'bg-amber-600',
    text: 'text-amber-700',
    label: 'Open',
  },
  overdue: {
    bg: 'bg-red-50 border-red-200',
    dot: 'bg-red-600',
    text: 'text-red-700',
    label: 'Overdue',
  },
  rejected: {
    bg: 'bg-red-50 border-red-200',
    dot: 'bg-red-600',
    text: 'text-red-700',
    label: 'Rejected',
  },
  cancelled: {
    bg: 'bg-slate-100 border-slate-200',
    dot: 'bg-slate-500',
    text: 'text-slate-600',
    label: 'Cancelled',
  },
  closed: {
    bg: 'bg-slate-100 border-slate-200',
    dot: 'bg-slate-500',
    text: 'text-slate-600',
    label: 'Closed',
  },
  draft: {
    bg: 'bg-slate-100 border-slate-200',
    dot: 'bg-slate-400',
    text: 'text-slate-600',
    label: 'Draft',
  },
  requested: {
    bg: 'bg-amber-50 border-amber-200',
    dot: 'bg-amber-500',
    text: 'text-amber-800',
    label: 'Requested',
  },
  approved: {
    bg: 'bg-emerald-50 border-emerald-200',
    dot: 'bg-emerald-600',
    text: 'text-emerald-700',
    label: 'Approved',
  },
  completed: {
    bg: 'bg-sky-50 border-sky-200',
    dot: 'bg-sky-600',
    text: 'text-sky-700',
    label: 'Completed',
  },
  declined: {
    bg: 'bg-red-50 border-red-200',
    dot: 'bg-red-500',
    text: 'text-red-700',
    label: 'Declined',
  },
  'changes-requested': {
    bg: 'bg-orange-50 border-orange-200',
    dot: 'bg-orange-500',
    text: 'text-orange-800',
    label: 'Changes Requested',
  },
  partial: {
    bg: 'bg-amber-50 border-amber-200',
    dot: 'bg-amber-500',
    text: 'text-amber-800',
    label: 'Partially Paid',
  },
  partially_paid: {
    bg: 'bg-amber-50 border-amber-200',
    dot: 'bg-amber-500',
    text: 'text-amber-800',
    label: 'Partially Paid',
  },
  scheduled: {
    bg: 'bg-sky-50 border-sky-200',
    dot: 'bg-sky-600',
    text: 'text-sky-700',
    label: 'Scheduled',
  },
};

export function StatusPill({
  status,
  className,
}: {
  status: string;
  className?: string;
}) {
  const key = (status?.toLowerCase() || 'draft') as StatusKind;
  const style = STATUS_STYLES[key] || STATUS_STYLES.draft;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap',
        style.bg,
        style.text,
        className
      )}
    >
      <span className={cn('w-1.5 h-1.5 rounded-full', style.dot)} aria-hidden="true" />
      <span>{style.label}</span>
    </span>
  );
}
