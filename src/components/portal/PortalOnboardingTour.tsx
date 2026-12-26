'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, Check, HelpCircle, X } from 'lucide-react';

interface TourStep {
  target: string;
  title: string;
  tabLabel: string;
  description: string;
}

const TOUR_STEPS: TourStep[] = [
  {
    target: 'dashboard',
    tabLabel: 'Dashboard',
    title: 'Aapka Account Overview',
    description:
      'Yeh tab aapka home base hai. Yahan pending invoices, proposals, tasks, active projects aur amount due ek nazar me dikhte hain.',
  },
  {
    target: 'services',
    tabLabel: 'Services',
    title: 'Active Services & Scope',
    description:
      'Yahan aapki saari active services (Website, SEO, Ads, CRM, ya Marketplace) aur unke renewal dates dikhte hain.',
  },
  {
    target: 'projects',
    tabLabel: 'Projects',
    title: 'Live Work Progress, Chat & Revisions',
    description:
      'Is tab se dekhein kitna kaam complete hua hai aur kitna baki hai. Yahi se voice ya text me revisions daal sakte ho, project chat kar sakte ho, staging preview dekh sakte ho aur add-on services add kar sakte ho.',
  },
  {
    target: 'invoices',
    tabLabel: 'Invoices',
    title: 'Bills, UPI QR & PDF Receipts',
    description:
      'Saare invoices yahan hain. Scan UPI QR karke seedha pay karo, 12-digit UTR submit karo, aur professional A4 PDF invoice/receipt download karo.',
  },
  {
    target: 'more',
    tabLabel: 'More Menu',
    title: 'Proposals, Docs, Calls, Support & Vault',
    description:
      'Is menu ke andar Proposals (e-sign + PDF), Tasks & Approvals, Documents & Welcome Letters, Review Call Booking, Support Threads, Password Vault, SEO Reports aur Settings milenge.',
  },
  {
    target: 'notifications',
    tabLabel: 'Notifications Bell',
    title: 'Instant Updates & Reminders',
    description:
      'Jab bhi koi naya document, invoice, revision status ya team reply aayega, yahan blue dot blink karega.',
  },
  {
    target: 'tour-replay',
    tabLabel: 'Guide (?) Button',
    title: 'Everything Ready Hai!',
    description:
      'Kahi bhi confusion ho toh upar "?" button dabakar yeh guide dubara dekh sakte ho, ya Support tab me seedha message kar do.',
  },
];

const STORAGE_KEY = 'vineb_portal_tour_v1';

interface SpotlightRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

function findVisibleTarget(targetName: string): HTMLElement | null {
  const nodes = Array.from(
    document.querySelectorAll<HTMLElement>(`[data-tour="${targetName}"]`)
  );
  for (const el of nodes) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) return el;
  }
  return null;
}

export function PortalOnboardingTour() {
  const [open, setOpen] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [spot, setSpot] = useState<SpotlightRect | null>(null);

  const measureTarget = useCallback((idx: number) => {
    const step = TOUR_STEPS[idx];
    if (!step) {
      setSpot(null);
      return;
    }
    const el = findVisibleTarget(step.target);
    if (!el) {
      setSpot(null);
      return;
    }
    const r = el.getBoundingClientRect();
    setSpot({
      top: Math.max(4, r.top - 6),
      left: Math.max(4, r.left - 6),
      width: r.width + 12,
      height: r.height + 12,
    });
  }, []);

  // Auto-launch once on first login (synced via localStorage + Firestore user flag)
  useEffect(() => {
    let active = true;
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === 'done') {
        return undefined;
      }
    } catch {
      return undefined;
    }

    fetch('/api/portal/tour')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active) return;
        if (data?.completed) {
          try {
            window.localStorage.setItem(STORAGE_KEY, 'done');
          } catch {
            // ignore storage errors
          }
          return;
        }
        setStepIdx(0);
        setOpen(true);
      })
      .catch(() => {
        if (active) {
          setStepIdx(0);
          setOpen(true);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!open) return undefined;
    const raf = window.requestAnimationFrame(() => measureTarget(stepIdx));
    const onResize = () => measureTarget(stepIdx);
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onResize, true);
    return () => {
      window.cancelAnimationFrame(raf);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onResize, true);
    };
  }, [open, stepIdx, measureTarget]);

  const finishTour = useCallback(() => {
    setOpen(false);
    setSpot(null);
    try {
      window.localStorage.setItem(STORAGE_KEY, 'done');
    } catch {
      // ignore storage errors
    }
    void fetch('/api/portal/tour', { method: 'POST' }).catch(() => {});
  }, []);

  const replayTour = () => {
    setStepIdx(0);
    setOpen(true);
  };

  const step = TOUR_STEPS[stepIdx];
  const isFirst = stepIdx === 0;
  const isLast = stepIdx === TOUR_STEPS.length - 1;

  // Smart positioning so popover never clips off-screen on desktop or mobile
  const getCardStyle = (): React.CSSProperties => {
    if (!spot || typeof window === 'undefined') {
      return {
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
      };
    }
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardWidth = Math.min(340, vw - 32);
    const showAbove = spot.top > vh * 0.62;
    const left = Math.max(16, Math.min(spot.left + spot.width / 2 - cardWidth / 2, vw - cardWidth - 16));

    if (showAbove) {
      return {
        bottom: Math.max(16, vh - spot.top + 14),
        left,
        width: cardWidth,
      };
    }
    return {
      top: Math.min(vh - 230, spot.top + spot.height + 14),
      left,
      width: cardWidth,
    };
  };

  return (
    <>
      <button
        type="button"
        data-tour="tour-replay"
        onClick={replayTour}
        title="Portal Guide / Tour"
        aria-label="Start portal guide tour"
        className="w-10 h-10 rounded-xl border border-[#E2E8F0] hover:border-[#0891B2] flex items-center justify-center text-[#475569] hover:text-[#0891B2] transition-colors shrink-0 print:hidden"
      >
        <HelpCircle className="w-4 h-4" strokeWidth={1.6} />
      </button>

      {open && step && typeof document !== 'undefined' && createPortal(
        <div
          className="fixed inset-0 z-[70] print:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={`Portal Tour Step ${stepIdx + 1}: ${step.tabLabel}`}
        >
          {/* Dim backdrop (no click-through except buttons) */}
          <div
            className="fixed inset-0 bg-slate-950/55 transition-opacity"
            onClick={finishTour}
          />

          {/* Highlight Spotlight Ring */}
          {spot && (
            <div
              className="fixed rounded-xl ring-4 ring-[#22D3EE] shadow-[0_0_0_9999px_rgba(2,6,23,0.45)] pointer-events-none transition-all duration-200"
              style={{
                top: spot.top,
                left: spot.left,
                width: spot.width,
                height: spot.height,
              }}
            />
          )}

          {/* Floating Instruction Card */}
          <div
            className="fixed z-[75] rounded-2xl bg-white border border-[#CBD5E1] shadow-2xl p-5 space-y-3.5 text-left"
            style={getCardStyle()}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[10px] font-mono uppercase tracking-[0.12em] text-[#0891B2] font-semibold">
                  Step {stepIdx + 1} of {TOUR_STEPS.length} · {step.tabLabel}
                </p>
                <h3 className="text-base font-bold text-[#0F172A] mt-0.5 leading-snug">
                  {step.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Skip portal tour"
                onClick={finishTour}
                className="rounded-lg p-1 text-[#64748B] hover:bg-slate-100 hover:text-[#0F172A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs leading-relaxed text-[#334155]">{step.description}</p>

            {/* Progress Dots */}
            <div className="flex items-center gap-1.5 pt-0.5">
              {TOUR_STEPS.map((s, i) => (
                <span
                  key={s.target}
                  className={`h-1.5 rounded-full transition-all ${
                    i === stepIdx
                      ? 'w-5 bg-[#0891B2]'
                      : i < stepIdx
                        ? 'w-2 bg-cyan-300'
                        : 'w-2 bg-slate-200'
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0]">
              <button
                type="button"
                onClick={finishTour}
                className="text-xs font-medium text-[#64748B] hover:text-[#0F172A]"
              >
                Skip tour
              </button>
              <div className="flex items-center gap-2">
                {!isFirst && (
                  <button
                    type="button"
                    onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
                    className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] px-2.5 py-1.5 text-xs font-semibold text-[#0F172A] hover:bg-slate-50"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" /> Back
                  </button>
                )}
                {isLast ? (
                  <button
                    type="button"
                    onClick={finishTour}
                    className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-3.5 py-1.5 text-xs font-semibold text-white"
                  >
                    <Check className="w-3.5 h-3.5" /> Finish
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setStepIdx((i) => Math.min(TOUR_STEPS.length - 1, i + 1))}
                    className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-3.5 py-1.5 text-xs font-semibold text-white"
                  >
                    Next <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
