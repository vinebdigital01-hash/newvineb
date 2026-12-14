'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCheck, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

export function MarkNotificationsReadButton({ unreadCount }: { unreadCount: number }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  if (unreadCount === 0) return null;

  async function handleMarkAll() {
    setLoading(true);
    try {
      const res = await fetch('/api/portal/notifications/read', { method: 'POST' });
      if (!res.ok) {
        toast.error('Could not mark notifications read.');
        return;
      }
      toast.success('All notifications marked as read.');
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      disabled={loading}
      onClick={handleMarkAll}
      className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F172A] hover:bg-slate-50 disabled:opacity-60"
    >
      {loading ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" />
      ) : (
        <CheckCheck className="h-3.5 w-3.5 text-[#0891B2]" />
      )}
      Mark all read
    </button>
  );
}
