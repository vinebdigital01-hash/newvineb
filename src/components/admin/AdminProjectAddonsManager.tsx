'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Loader2, Play, Trash2, X } from 'lucide-react';
import { toast } from 'sonner';
import type { AdminServiceAddon } from '@/lib/admin-data';

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);
}

function formatIstDate(iso?: string): string {
  if (!iso) return 'TBD';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return 'TBD';
  return new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(d);
}

type FilterTab = 'all' | 'requested' | 'active' | 'completed' | 'declined';

const STATUS_BADGE: Record<AdminServiceAddon['status'], string> = {
  requested: 'bg-amber-500/15 border-amber-400/30 text-amber-300',
  approved: 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300',
  'in-progress': 'bg-cyan-500/15 border-cyan-400/30 text-[#22D3EE]',
  completed: 'bg-sky-500/15 border-sky-400/30 text-sky-300',
  declined: 'bg-red-500/15 border-red-400/30 text-red-300',
};

function AddonRowCard({
  addon,
  canEditPrice,
  canDelete,
  canManage,
}: {
  addon: AdminServiceAddon;
  canEditPrice: boolean;
  canDelete: boolean;
  canManage: boolean;
}) {
  const router = useRouter();
  const [price, setPrice] = useState(String(addon.quotedPriceInr));
  const [adminNote, setAdminNote] = useState(addon.adminNote || '');
  const [syncToServices, setSyncToServices] = useState(!addon.linkedServiceId);
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState(false);

  async function updateAddon(nextStatus?: AdminServiceAddon['status'], label?: string) {
    setBusyAction(label || nextStatus || 'save');
    try {
      const payload: {
        status?: AdminServiceAddon['status'];
        quotedPriceInr?: number;
        adminNote?: string;
        syncToServices?: boolean;
      } = {
        adminNote: adminNote.trim(),
        syncToServices:
          syncToServices && (nextStatus === 'approved' || nextStatus === 'in-progress'),
      };
      if (nextStatus) payload.status = nextStatus;
      if (canEditPrice) {
        const numeric = Math.round(Number(price));
        if (!Number.isFinite(numeric) || numeric < 0) {
          toast.error('Enter a valid INR price.');
          return;
        }
        payload.quotedPriceInr = numeric;
      }

      const res = await fetch(`/api/admin/addons/${addon.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.message || data.error || 'Could not update add-on.');
        return;
      }
      toast.success(nextStatus ? `Add-on marked ${nextStatus}` : 'Add-on updated');
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setBusyAction(null);
    }
  }

  async function handleDelete() {
    setBusyAction('delete');
    try {
      const res = await fetch(`/api/admin/addons/${addon.id}`, {
        method: 'DELETE',
      });
      if (!res.ok) {
        toast.error('Could not delete request.');
        return;
      }
      toast.success('Add-on request removed');
      setConfirmDelete(false);
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setBusyAction(null);
    }
  }

  return (
    <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-mono uppercase tracking-wider ${STATUS_BADGE[addon.status]}`}
            >
              {addon.status}
            </span>
            {addon.linkedServiceId && (
              <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-mono text-emerald-300">
                Synced to Services
              </span>
            )}
            <span className="text-[11px] font-mono text-[#64748B]">
              {formatIstDate(addon.createdAt)}
            </span>
          </div>
          <h3 className="text-sm font-semibold text-white">{addon.serviceName}</h3>
          <p className="text-xs text-[#94A3B8]">
            <span className="text-white font-medium">{addon.companyName || 'Client'}</span>
            {' · '}
            <span>{addon.projectName || addon.projectId}</span>
            {' · '}
            <span className="font-mono text-[#64748B]">{addon.billingModel}</span>
          </p>
        </div>

        <div className="text-right shrink-0">
          <p className="font-mono text-sm font-bold text-white tabular-nums">
            {formatInr(addon.quotedPriceInr)}
          </p>
          {addon.requestedByName && (
            <p className="text-[11px] text-[#64748B]">By {addon.requestedByName}</p>
          )}
        </div>
      </div>

      {addon.notes && (
        <div className="rounded-xl bg-white/[0.03] border border-white/8 px-3.5 py-2.5 text-xs text-[#CBD5E1]">
          <span className="font-mono uppercase text-[10px] text-[#64748B] mr-2">Client Note:</span>
          {addon.notes}
        </div>
      )}

      {canManage && (
        <div className="pt-3 border-t border-white/8 space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1">
              <label className="block text-[10px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
                Quote (INR)
              </label>
              <input
                type="number"
                min={0}
                step={1}
                disabled={!canEditPrice}
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full h-9 rounded-xl bg-[#06080F] border border-white/10 px-3 text-xs font-mono text-white focus:border-[#22D3EE] focus:outline-none disabled:opacity-50"
              />
            </div>
            <div className="sm:col-span-2 space-y-1">
              <label className="block text-[10px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
                Note to Client (Optional)
              </label>
              <input
                type="text"
                maxLength={500}
                value={adminNote}
                onChange={(e) => setAdminNote(e.target.value)}
                placeholder="Timeline, final scope, or next step..."
                className="w-full h-9 rounded-xl bg-[#06080F] border border-white/10 px-3 text-xs text-white placeholder:text-[#475569] focus:border-[#22D3EE] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            {!addon.linkedServiceId ? (
              <label className="inline-flex items-center gap-2 text-xs text-[#94A3B8] cursor-pointer">
                <input
                  type="checkbox"
                  checked={syncToServices}
                  onChange={(e) => setSyncToServices(e.target.checked)}
                  className="rounded border-white/20 bg-[#06080F] accent-[#22D3EE]"
                />
                Add to client&apos;s Active Services on approve/start
              </label>
            ) : (
              <span className="text-[11px] font-mono text-emerald-400">
                Linked in client&apos;s My Services
              </span>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={busyAction !== null}
                onClick={() => updateAddon(undefined, 'save')}
                className="rounded-lg border border-white/12 px-3 py-1.5 text-[11px] font-medium text-[#CBD5E1] hover:bg-white/[0.06] disabled:opacity-50"
              >
                {busyAction === 'save' ? 'Saving...' : 'Save Note/Quote'}
              </button>

              {addon.status !== 'approved' && addon.status !== 'in-progress' && addon.status !== 'completed' && (
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() => updateAddon('approved', 'approved')}
                  className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 text-[11px] font-semibold text-white disabled:opacity-50"
                >
                  {busyAction === 'approved' ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Check className="w-3 h-3" />
                  )}
                  Approve
                </button>
              )}

              {addon.status !== 'in-progress' && addon.status !== 'completed' && (
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() => updateAddon('in-progress', 'in-progress')}
                  className="inline-flex items-center gap-1 rounded-lg bg-[#0891B2] hover:bg-[#06B6D4] px-3 py-1.5 text-[11px] font-semibold text-white disabled:opacity-50"
                >
                  {busyAction === 'in-progress' ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <Play className="w-3 h-3" />
                  )}
                  Start
                </button>
              )}

              {addon.status !== 'completed' && addon.status !== 'declined' && (
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() => updateAddon('completed', 'completed')}
                  className="rounded-lg border border-sky-400/35 px-3 py-1.5 text-[11px] font-semibold text-sky-300 hover:bg-sky-500/10 disabled:opacity-50"
                >
                  Complete
                </button>
              )}

              {addon.status !== 'declined' && addon.status !== 'completed' && (
                <button
                  type="button"
                  disabled={busyAction !== null}
                  onClick={() => updateAddon('declined', 'declined')}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-500/35 px-3 py-1.5 text-[11px] font-semibold text-red-400 hover:bg-red-500/10 disabled:opacity-50"
                >
                  <X className="w-3 h-3" /> Decline
                </button>
              )}

              {canDelete && (
                confirmDelete ? (
                  <div className="inline-flex items-center gap-1">
                    <button
                      type="button"
                      disabled={busyAction !== null}
                      onClick={handleDelete}
                      className="rounded-lg bg-red-600 px-2.5 py-1 text-[10px] font-semibold text-white hover:bg-red-500 disabled:opacity-50"
                    >
                      Confirm Delete
                    </button>
                    <button
                      type="button"
                      disabled={busyAction !== null}
                      onClick={() => setConfirmDelete(false)}
                      className="rounded-lg border border-white/15 px-2 py-1 text-[10px] text-[#94A3B8]"
                    >
                      Cancel
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={busyAction !== null}
                    onClick={() => setConfirmDelete(true)}
                    aria-label="Delete add-on request"
                    className="inline-flex items-center justify-center rounded-lg border border-white/10 p-1.5 text-[#64748B] hover:text-red-400 hover:border-red-500/30 disabled:opacity-50"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function AdminProjectAddonsManager({
  addons,
  canEditPrice,
  canDelete,
  canManage,
}: {
  addons: AdminServiceAddon[];
  canEditPrice: boolean;
  canDelete: boolean;
  canManage: boolean;
}) {
  const [tab, setTab] = useState<FilterTab>('all');

  const counts = useMemo(() => {
    const requested = addons.filter((a) => a.status === 'requested').length;
    const active = addons.filter((a) => a.status === 'approved' || a.status === 'in-progress').length;
    const completed = addons.filter((a) => a.status === 'completed').length;
    const declined = addons.filter((a) => a.status === 'declined').length;
    return { all: addons.length, requested, active, completed, declined };
  }, [addons]);

  const filtered = useMemo(() => {
    if (tab === 'all') return addons;
    if (tab === 'active') return addons.filter((a) => a.status === 'approved' || a.status === 'in-progress');
    return addons.filter((a) => a.status === tab);
  }, [addons, tab]);

  const tabs: { id: FilterTab; label: string; count: number }[] = [
    { id: 'all', label: 'All', count: counts.all },
    { id: 'requested', label: 'Pending', count: counts.requested },
    { id: 'active', label: 'Active', count: counts.active },
    { id: 'completed', label: 'Completed', count: counts.completed },
    { id: 'declined', label: 'Declined', count: counts.declined },
  ];

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#22D3EE]">
            Client Upsells &amp; Scope Expansions
          </p>
          <h2 className="text-lg font-bold text-white mt-0.5">
            Project Add-On Requests
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`rounded-full border px-3 py-1 text-[11px] font-mono transition-colors ${
                tab === t.id
                  ? 'border-[#22D3EE]/60 bg-[#22D3EE]/15 text-white'
                  : 'border-white/10 bg-white/[0.03] text-[#94A3B8] hover:text-white'
              }`}
            >
              {t.label} <span className="text-[#64748B]">({t.count})</span>
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-8 text-center text-xs text-[#64748B]">
          No add-on service requests in this view yet. Clients can request add-ons right from their ongoing project cards in the portal.
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((addon) => (
            <AddonRowCard
              key={addon.id}
              addon={addon}
              canEditPrice={canEditPrice}
              canDelete={canDelete}
              canManage={canManage}
            />
          ))}
        </div>
      )}
    </section>
  );
}
