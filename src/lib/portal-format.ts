import { format, formatDistanceToNow } from 'date-fns';

export function formatIstDate(isoOrMs?: string | number | null): string {
  if (!isoOrMs) return 'TBD';
  const d = new Date(isoOrMs);
  if (Number.isNaN(d.getTime())) return 'TBD';
  return format(d, 'dd MMM yyyy');
}

export function formatRelativeTime(isoOrMs?: string | number | null): string {
  if (!isoOrMs) return '';
  const d = new Date(isoOrMs);
  if (Number.isNaN(d.getTime())) return '';
  return formatDistanceToNow(d, { addSuffix: true });
}
