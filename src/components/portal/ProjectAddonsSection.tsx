'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Loader2, Plus, Sparkles, X } from 'lucide-react';
import { toast } from 'sonner';
import type { PortalServiceAddon } from '@/lib/portal-data';
import { StatusPill } from '@/components/ui/StatusPill';

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);
}

export interface AddonCatalogItem {
  slug: string;
  name: string;
  startingPriceInr: string;
  billingModel: string;
  deliveryTimeline: string;
  summary: string;
}

interface ProjectAddonsSectionProps {
  projectId: string;
  projectName: string;
  primaryServiceRef: string;
  addons: PortalServiceAddon[];
  catalog: AddonCatalogItem[];
}

export function ProjectAddonsSection({
  projectId,
  projectName,
  primaryServiceRef,
  addons,
  catalog: allServices,
}: ProjectAddonsSectionProps) {
  const router = useRouter();
  const [pickerOpen, setPickerOpen] = useState(false);
  const [selectedSlug, setSelectedSlug] = useState<string>('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const activeSlugs = useMemo(() => {
    const set = new Set<string>();
    for (const a of addons) {
      if (a.status === 'requested' || a.status === 'approved' || a.status === 'in-progress') {
        set.add(a.serviceRef);
      }
    }
    return set;
  }, [addons]);

  const catalog = useMemo(
    () => allServices.filter((s) => s.slug !== primaryServiceRef),
    [allServices, primaryServiceRef]
  );

  const selectedService = useMemo(
    () => catalog.find((s) => s.slug === selectedSlug) || null,
    [catalog, selectedSlug]
  );

  async function handleRequest(e: React.FormEvent) {
    e.preventDefault();
    if (!selectedSlug) {
      toast.error('Please select an add-on service first.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/portal/addons', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          projectId,
          serviceRef: selectedSlug,
          notes: notes.trim() || undefined,
        }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast.error(data.message || 'Could not submit add-on request.');
        return;
      }
      toast.success('Add-on request sent! Our team will review and confirm shortly.');
      setSelectedSlug('');
      setNotes('');
      setPickerOpen(false);
      router.refresh();
    } catch {
      toast.error('Network error while submitting request.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="pt-5 border-t border-[#E2E8F0] space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[#0891B2]" strokeWidth={1.75} />
          <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
            Add-On Services ({addons.length})
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPickerOpen((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBD5E1] bg-white hover:border-[#0891B2] hover:text-[#0891B2] px-3.5 py-2 text-xs font-semibold text-[#0F172A] transition-colors"
        >
          {pickerOpen ? (
            <>
              <X className="w-3.5 h-3.5" /> Close Catalog
            </>
          ) : (
            <>
              <Plus className="w-3.5 h-3.5 text-[#0891B2]" /> Add-On Service
            </>
          )}
        </button>
      </div>

      {/* Existing Add-Ons showcased right inside this ongoing project */}
      {addons.length === 0 ? (
        <div className="rounded-xl bg-[#F8FAFC] border border-dashed border-[#CBD5E1] px-4 py-3 text-xs text-[#64748B]">
          Need SEO, Google Maps, Meta Ads, CRM, or extra features on <span className="font-semibold text-[#0F172A]">{projectName}</span>? Add them directly to this project.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {addons.map((addon) => (
            <div
              key={addon.id}
              className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-4 space-y-2"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#0F172A] leading-snug">
                    {addon.serviceName}
                  </p>
                  <p className="text-[11px] font-mono text-[#64748B] mt-0.5">
                    {addon.billingModel}
                  </p>
                </div>
                <StatusPill status={addon.status} />
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0] text-xs">
                <span className="font-mono font-semibold tabular-nums text-[#0F172A]">
                  {formatInr(addon.quotedPriceInr)}
                </span>
                {addon.linkedServiceId && (
                  <span className="text-[10px] font-mono uppercase tracking-wide text-emerald-700">
                    Active in My Services
                  </span>
                )}
              </div>

              {addon.notes && (
                <p className="text-xs text-[#475569] leading-relaxed">
                  <span className="font-medium text-[#334155]">Your note:</span> {addon.notes}
                </p>
              )}

              {addon.adminNote && (
                <p className="rounded-lg bg-cyan-50/70 border border-cyan-100 px-3 py-2 text-xs text-cyan-900">
                  <span className="font-semibold">Team update:</span> {addon.adminNote}
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Expandable Add-On Service Catalog Picker */}
      {pickerOpen && (
        <form
          onSubmit={handleRequest}
          className="rounded-2xl bg-[#F8FAFC] border border-[#CBD5E1] p-4 sm:p-5 space-y-4"
        >
          <div>
            <h3 className="text-sm font-bold text-[#0F172A]">
              Choose an Add-On for {projectName}
            </h3>
            <p className="text-xs text-[#64748B] mt-0.5">
              Starting prices shown below. Our team reviews scope and confirms the final quote before billing.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {catalog.map((srv) => {
              const alreadyActive = activeSlugs.has(srv.slug);
              const isSelected = selectedSlug === srv.slug;
              return (
                <button
                  key={srv.slug}
                  type="button"
                  disabled={alreadyActive}
                  onClick={() => setSelectedSlug(srv.slug)}
                  className={`text-left rounded-xl border p-3.5 transition-all space-y-1.5 ${
                    alreadyActive
                      ? 'bg-slate-100 border-slate-200 opacity-60 cursor-not-allowed'
                      : isSelected
                        ? 'bg-white border-[#0891B2] ring-2 ring-[#0891B2]/20'
                        : 'bg-white border-[#E2E8F0] hover:border-[#0891B2]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs font-semibold text-[#0F172A] leading-snug">
                      {srv.name}
                    </span>
                    {alreadyActive ? (
                      <span className="shrink-0 inline-flex items-center gap-0.5 rounded-full bg-slate-200 px-2 py-0.5 text-[10px] font-mono text-slate-700">
                        <Check className="w-2.5 h-2.5" /> Added
                      </span>
                    ) : isSelected ? (
                      <span className="shrink-0 inline-flex items-center justify-center w-4 h-4 rounded-full bg-[#0891B2] text-white">
                        <Check className="w-2.5 h-2.5" />
                      </span>
                    ) : null}
                  </div>
                  <p className="text-[11px] font-mono font-semibold text-[#0891B2]">
                    From {srv.startingPriceInr}
                  </p>
                  <p className="text-[11px] text-[#64748B] line-clamp-2">
                    {srv.billingModel} · {srv.deliveryTimeline}
                  </p>
                </button>
              );
            })}
          </div>

          {selectedService && (
            <div className="rounded-xl bg-white border border-[#E2E8F0] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold text-[#0F172A]">{selectedService.name}</p>
                  <p className="text-[11px] text-[#64748B] mt-0.5">
                    {selectedService.summary}
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-[#0F172A]">
                  From {selectedService.startingPriceInr}
                </span>
              </div>

              <div className="space-y-1">
                <label className="block text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
                  Notes / Requirement (Optional)
                </label>
                <textarea
                  rows={2}
                  maxLength={500}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Share goals, target locations, or timeline..."
                  className="w-full rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 text-xs text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPickerOpen(false);
                    setSelectedSlug('');
                    setNotes('');
                  }}
                  className="rounded-xl border border-[#E2E8F0] px-4 py-2 text-xs font-medium text-[#475569] hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white hover:brightness-105 disabled:opacity-60"
                >
                  {submitting && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                  Request Add-On
                </button>
              </div>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
