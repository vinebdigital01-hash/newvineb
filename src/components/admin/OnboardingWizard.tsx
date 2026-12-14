'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { PUBLIC_SERVICES } from '@/lib/agency-knowledge';

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

interface OnboardingPrefill {
  leadId?: string;
  companyName?: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  source?: 'online-lead' | 'offline' | 'walk-in' | 'referral' | 'call';
}

export function OnboardingWizard({ prefill }: { prefill?: OnboardingPrefill }) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [submitting, setSubmitting] = useState(false);

  const [companyName, setCompanyName] = useState(prefill?.companyName || '');
  const [contactPerson, setContactPerson] = useState(prefill?.contactPerson || '');
  const [email, setEmail] = useState(prefill?.email || '');
  const [phone, setPhone] = useState(prefill?.phone || '');
  const [city, setCity] = useState('');
  const [gstin, setGstin] = useState('');
  const [source, setSource] = useState<'online-lead' | 'offline' | 'walk-in' | 'referral' | 'call'>(
    prefill?.source || 'offline'
  );

  const [serviceSlug, setServiceSlug] = useState(PUBLIC_SERVICES[0].slug);
  const [billingModel, setBillingModel] = useState<'one-time' | 'milestone' | 'retainer'>('one-time');
  const [totalInr, setTotalInr] = useState(24999);
  const [advancePct, setAdvancePct] = useState(50);
  const [notes, setNotes] = useState('');
  const [sendInviteEmail, setSendInviteEmail] = useState(true);

  const selectedService = PUBLIC_SERVICES.find((s) => s.slug === serviceSlug) || PUBLIC_SERVICES[0];
  const advanceAmount = Math.round((totalInr * advancePct) / 100);

  const handleConfirm = async () => {
    setSubmitting(true);
    try {
      const res = await fetch('/api/admin/clients/onboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyName,
          contactPerson,
          email,
          phone,
          city,
          gstin,
          source,
          leadId: prefill?.leadId,
          serviceSlug: selectedService.slug,
          serviceName: selectedService.name,
          billingModel,
          totalInr: Number(totalInr),
          advancePct: Number(advancePct),
          notes,
          sendInviteEmail,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; invNumber?: string; error?: string };
      if (!res.ok || !data.ok) {
        toast.error('Please verify all required fields.');
        return;
      }
      toast.success(`Client onboarded (${data.invNumber})`);
      router.push('/admin/clients');
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl rounded-2xl bg-[#0B0F1A] border border-white/10 p-6 sm:p-8 space-y-8">
      {/* Stepper */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { n: 1, label: 'Company' },
          { n: 2, label: 'Services & Fee' },
          { n: 3, label: 'Invoice & Invite' },
          { n: 4, label: 'Confirm' },
        ].map((item) => (
          <div key={item.n} className="space-y-1.5">
            <div
              className={`h-1 rounded-full ${
                step >= item.n ? 'bg-[#22D3EE]' : 'bg-white/10'
              }`}
            />
            <p
              className={`text-[11px] font-mono ${
                step === item.n ? 'text-[#22D3EE]' : 'text-[#64748B]'
              }`}
            >
              0{item.n}. {item.label}
            </p>
          </div>
        ))}
      </div>

      {step === 1 && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white">1. Company &amp; Primary Contact</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Company Name *</label>
              <input
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Contact Person *</label>
              <input
                value={contactPerson}
                onChange={(e) => setContactPerson(e.target.value)}
                className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Email *</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Phone / WhatsApp *</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">City</label>
              <input
                value={city}
                onChange={(e) => setCity(e.target.value)}
                placeholder="Ghaziabad / Noida / Delhi"
                className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Source</label>
              <select
                value={source}
                onChange={(e) =>
                  setSource(e.target.value as 'online-lead' | 'offline' | 'walk-in' | 'referral' | 'call')
                }
                className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white"
              >
                <option value="offline">Offline / Direct</option>
                <option value="online-lead">Online Lead</option>
                <option value="walk-in">Walk-in</option>
                <option value="referral">Referral</option>
                <option value="call">Phone Call</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <button
              type="button"
              onClick={() => {
                if (!companyName.trim() || !contactPerson.trim() || !email.trim() || !phone.trim()) {
                  toast.error('Fill required company and contact fields.');
                  return;
                }
                setStep(2);
              }}
              className="rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-5 py-2.5 text-xs font-semibold text-white"
            >
              Next: Services &amp; Fee
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white">2. Service &amp; Fee Schedule</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1 sm:col-span-2">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Primary Service</label>
              <select
                value={serviceSlug}
                onChange={(e) => setServiceSlug(e.target.value)}
                className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white"
              >
                {PUBLIC_SERVICES.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name} ({s.startingPriceInr})
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Billing Model</label>
              <select
                value={billingModel}
                onChange={(e) => setBillingModel(e.target.value as 'one-time' | 'milestone' | 'retainer')}
                className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white"
              >
                <option value="one-time">One-Time</option>
                <option value="milestone">Milestone</option>
                <option value="retainer">Monthly Retainer</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Total Scope Value (INR)</label>
              <input
                type="number"
                value={totalInr}
                onChange={(e) => setTotalInr(Number(e.target.value))}
                className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm font-mono text-white"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Advance %</label>
              <input
                type="number"
                min={10}
                max={100}
                value={advancePct}
                onChange={(e) => setAdvancePct(Number(e.target.value))}
                className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm font-mono text-white"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">GSTIN (Optional)</label>
              <input
                value={gstin}
                onChange={(e) => setGstin(e.target.value)}
                className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm font-mono text-white"
              />
            </div>
          </div>
          <div className="flex justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="rounded-xl border border-white/12 px-4 py-2 text-xs text-white"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-5 py-2.5 text-xs font-semibold text-white"
            >
              Next: Invoice &amp; Invite
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white">3. First Invoice &amp; Portal Invite</h2>
          <div className="rounded-xl bg-[#06080F] border border-white/10 p-4 space-y-2 text-sm">
            <p className="text-[#94A3B8]">
              First invoice amount ({advancePct}% advance):{' '}
              <strong className="font-mono text-[#22D3EE]">{formatInr(advanceAmount)}</strong>
            </p>
            <p className="text-xs text-[#64748B]">
              Portal activation invite will be generated for <strong className="text-white">{email}</strong>.
            </p>
          </div>
          <label className="flex items-center gap-2 text-xs text-[#E2E8F0] cursor-pointer">
            <input
              type="checkbox"
              checked={sendInviteEmail}
              onChange={(e) => setSendInviteEmail(e.target.checked)}
            />
            <span>Send portal activation email immediately via Resend</span>
          </label>
          <div className="space-y-1">
            <label className="text-[11px] font-mono uppercase text-[#64748B]">Internal Notes</label>
            <textarea
              rows={2}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full rounded-xl bg-[#06080F] border border-white/12 p-3 text-sm text-white"
            />
          </div>
          <div className="flex justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="rounded-xl border border-white/12 px-4 py-2 text-xs text-white"
            >
              Back
            </button>
            <button
              type="button"
              onClick={() => setStep(4)}
              className="rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-5 py-2.5 text-xs font-semibold text-white"
            >
              Next: Review &amp; Confirm
            </button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-5">
          <h2 className="text-lg font-bold text-white">4. Confirm Client Onboarding</h2>
          <div className="rounded-xl bg-[#06080F] border border-white/10 p-5 space-y-2 text-sm">
            <p><span className="text-[#64748B]">Company:</span> <strong className="text-white">{companyName}</strong></p>
            <p><span className="text-[#64748B]">Contact:</span> {contactPerson} ({email})</p>
            <p><span className="text-[#64748B]">Service:</span> {selectedService.name} ({billingModel})</p>
            <p><span className="text-[#64748B]">Total Scope:</span> <span className="font-mono">{formatInr(totalInr)}</span></p>
            <p><span className="text-[#64748B]">First Invoice:</span> <span className="font-mono text-[#22D3EE]">{formatInr(advanceAmount)}</span></p>
          </div>
          <div className="flex justify-between pt-2">
            <button
              type="button"
              onClick={() => setStep(3)}
              className="rounded-xl border border-white/12 px-4 py-2 text-xs text-white"
            >
              Back
            </button>
            <button
              type="button"
              disabled={submitting}
              onClick={handleConfirm}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-6 py-2.5 text-xs font-semibold text-white disabled:opacity-60"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
              Create Client, Project &amp; Invoice
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
