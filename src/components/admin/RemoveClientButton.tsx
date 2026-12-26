'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { AlertTriangle, Loader2, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';

export function RemoveClientButton({
  companyId,
  companyName,
  companyEmail,
}: {
  companyId: string;
  companyName: string;
  companyEmail?: string;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [confirmName, setConfirmName] = useState('');
  const [deleteAuthUsers, setDeleteAuthUsers] = useState(true);
  const [deleting, setDeleting] = useState(false);

  const isMatched =
    confirmName.trim().toLowerCase() === companyName.trim().toLowerCase();

  async function handleConfirmRemove(e: React.FormEvent) {
    e.preventDefault();
    if (!isMatched) return;
    setDeleting(true);
    try {
      const res = await fetch(`/api/admin/clients/${encodeURIComponent(companyId)}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          confirmName: confirmName.trim(),
          deleteAuthUsers,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.message || data.error || 'Could not remove client.');
        return;
      }
      toast.success(
        `Removed "${data.companyName || companyName}" (${data.recordsDeleted ?? 0} record(s), ${data.authUsersRemoved ?? 0} login(s)).`
      );
      setOpen(false);
      setConfirmName('');
      router.refresh();
    } catch {
      toast.error('Network error while removing client.');
    } finally {
      setDeleting(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setConfirmName('');
          setOpen(true);
        }}
        className="inline-flex items-center gap-1 rounded-lg border border-red-500/30 bg-red-500/10 hover:bg-red-500/20 px-2.5 py-1 text-[11px] font-medium text-red-300 transition-colors"
      >
        <Trash2 className="w-3 h-3" />
        Remove
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Remove ${companyName}`}
        >
          <form
            onSubmit={handleConfirmRemove}
            className="w-full max-w-md rounded-2xl bg-[#0B0F1A] border border-red-500/30 shadow-2xl p-6 space-y-5 text-left"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-red-500/15 border border-red-500/30 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-4 h-4 text-red-400" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-white">Remove Onboarded Client</h2>
                  <p className="text-xs text-[#94A3B8] mt-0.5">
                    {companyName}
                    {companyEmail ? ` (${companyEmail})` : ''}
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close modal"
                onClick={() => setOpen(false)}
                className="rounded-lg p-1 text-[#64748B] hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-xl bg-red-950/40 border border-red-500/25 p-3.5 text-xs text-red-200 leading-relaxed">
              This action permanently deletes <strong>{companyName}</strong> along with all linked services, projects, revisions, add-ons, proposals, invoices, payments, documents, support threads, tasks, vault credentials, and portal notifications. This cannot be undone.
            </div>

            <label className="flex items-start gap-2.5 text-xs text-[#CBD5E1] cursor-pointer">
              <input
                type="checkbox"
                checked={deleteAuthUsers}
                onChange={(e) => setDeleteAuthUsers(e.target.checked)}
                className="mt-0.5"
              />
              <span>
                Also revoke &amp; delete this client&apos;s portal login account(s) in Firebase Auth (admin/staff logins are never affected).
              </span>
            </label>

            <div className="space-y-1.5">
              <label
                htmlFor={`confirm-remove-${companyId}`}
                className="block text-[11px] font-mono text-[#94A3B8]"
              >
                Type <strong className="text-white select-all">{companyName}</strong> to confirm:
              </label>
              <input
                id={`confirm-remove-${companyId}`}
                type="text"
                autoFocus
                value={confirmName}
                onChange={(e) => setConfirmName(e.target.value)}
                placeholder={companyName}
                className="w-full h-10 rounded-xl bg-[#06080F] border border-white/15 focus:border-red-500 focus:outline-none px-3 text-xs text-white"
              />
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/8">
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-[#CBD5E1] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!isMatched || deleting}
                className="inline-flex items-center gap-1.5 rounded-xl bg-red-600 hover:bg-red-500 px-4 py-2 text-xs font-semibold text-white disabled:opacity-40 disabled:cursor-not-allowed"
              >
                {deleting ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Trash2 className="w-3.5 h-3.5" />
                )}
                Permanently Remove Client
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
