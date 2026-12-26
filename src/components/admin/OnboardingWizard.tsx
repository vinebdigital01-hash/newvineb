'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import { Check, Copy, ExternalLink, Loader2, Trash2, UploadCloud } from 'lucide-react';
import { toast } from 'sonner';
import { PUBLIC_SERVICES } from '@/lib/agency-knowledge';

function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number.isFinite(amount) ? amount : 0);
}

interface OnboardingPrefill {
  leadId?: string;
  companyName?: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
  source?: 'online-lead' | 'offline' | 'walk-in' | 'referral' | 'call';
}

interface UploadedDocItem {
  title: string;
  docType: 'welcome_kit' | 'proposal' | 'agreement' | 'onboarding' | 'other';
  storageKey?: string;
  storageUrl?: string;
  mimeType?: string;
  sizeBytes?: number;
}

interface OnboardResult {
  companyId: string;
  invNumber: string;
  invoiceTotal: number;
  paidAmount: number;
  balanceDue: number;
  docsCount: number;
  hasProposal: boolean;
  inviteUrl: string;
  emailSent: boolean;
}

export function OnboardingWizard({ prefill }: { prefill?: OnboardingPrefill }) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [submitting, setSubmitting] = useState(false);
  const [uploadingFile, setUploadingFile] = useState(false);
  const [result, setResult] = useState<OnboardResult | null>(null);

  // Step 1: Company
  const [companyName, setCompanyName] = useState(prefill?.companyName || '');
  const [contactPerson, setContactPerson] = useState(prefill?.contactPerson || '');
  const [email, setEmail] = useState(prefill?.email || '');
  const [phone, setPhone] = useState(prefill?.phone || '');
  const [city, setCity] = useState('');
  const [gstin, setGstin] = useState('');
  const [source, setSource] = useState<'online-lead' | 'offline' | 'walk-in' | 'referral' | 'call'>(
    prefill?.source || 'offline'
  );

  // Step 2: Services & Auto-Invoice
  const [serviceSlug, setServiceSlug] = useState(PUBLIC_SERVICES[0].slug);
  const [billingModel, setBillingModel] = useState<'one-time' | 'milestone' | 'retainer'>('one-time');
  const [totalInr, setTotalInr] = useState(24999);
  const [gstRate, setGstRate] = useState(0);
  const [paymentMode, setPaymentMode] = useState<
    'pending_advance' | 'full_pending' | 'partial' | 'paid'
  >('pending_advance');
  const [advancePct, setAdvancePct] = useState(50);
  const [paidNowInr, setPaidNowInr] = useState(0);
  const [dueDays, setDueDays] = useState(7);

  // Step 3: Welcome Letter, Proposal, Files & Initial Progress
  const [autoWelcomeLetter, setAutoWelcomeLetter] = useState(true);
  const [autoProposal, setAutoProposal] = useState(true);
  const [proposalNotes, setProposalNotes] = useState('');
  const [maxRevisions, setMaxRevisions] = useState(3);
  const [paymentDripEnabled, setPaymentDripEnabled] = useState(true);
  const [uploadedDocs, setUploadedDocs] = useState<UploadedDocItem[]>([]);
  const [newDocType, setNewDocType] = useState<UploadedDocItem['docType']>('welcome_kit');
  const [linkTitle, setLinkTitle] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [initialStage, setInitialStage] = useState<
    'Discovery' | 'Design' | 'Development' | 'Review' | 'Live'
  >('Discovery');
  const [initialProgressPct, setInitialProgressPct] = useState(5);
  const [initialProgressNote, setInitialProgressNote] = useState(
    'Workspace created. Welcome pack, proposal, and kickoff invoice delivered.'
  );
  const [deliverablesText, setDeliverablesText] = useState(
    'Kickoff & requirements sign-off\nDesign / architecture approval\nDevelopment & QA\nClient review & launch handover'
  );
  const [sendInviteEmail, setSendInviteEmail] = useState(true);
  const [notes, setNotes] = useState('');

  const selectedService = PUBLIC_SERVICES.find((s) => s.slug === serviceSlug) || PUBLIC_SERVICES[0];
  const scopeGrandTotal = Math.round(totalInr * (1 + gstRate / 100));
  const previewInvoiceTotal =
    paymentMode === 'pending_advance'
      ? Math.round(Math.round((totalInr * advancePct) / 100) * (1 + gstRate / 100))
      : scopeGrandTotal;
  const previewPaid =
    paymentMode === 'paid'
      ? scopeGrandTotal
      : paymentMode === 'partial'
        ? Math.min(scopeGrandTotal, Math.max(0, paidNowInr))
        : 0;
  const previewDueNow = Math.max(0, previewInvoiceTotal - previewPaid);

  async function handleFileUpload(file: File) {
    if (file.size > 25 * 1024 * 1024) {
      toast.error('File exceeds 25 MB limit.');
      return;
    }
    setUploadingFile(true);
    try {
      const contentType = file.type || 'application/octet-stream';
      const initRes = await fetch('/api/admin/files/upload-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: file.name,
          contentType,
          sizeBytes: file.size,
          companyKey: companyName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'onboarding',
        }),
      });
      const initData = await initRes.json();
      if (!initRes.ok) {
        toast.error(initData.message || initData.error || 'Upload unavailable.');
        return;
      }
      const putRes = await fetch(initData.uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': contentType },
        body: file,
      });
      if (!putRes.ok) {
        toast.error('Upload failed. Please retry or attach a link.');
        return;
      }
      setUploadedDocs((prev) => [
        ...prev,
        {
          title: initData.safeName,
          docType: newDocType,
          storageKey: initData.storageKey,
          mimeType: contentType,
          sizeBytes: file.size,
        },
      ]);
      toast.success(`Attached "${initData.safeName}"`);
    } catch {
      toast.error('Network error during file upload.');
    } finally {
      setUploadingFile(false);
    }
  }

  function addLinkDoc() {
    if (!linkTitle.trim() || !/^https?:\/\//i.test(linkUrl.trim())) {
      toast.error('Enter a document title and valid https:// URL.');
      return;
    }
    setUploadedDocs((prev) => [
      ...prev,
      { title: linkTitle.trim(), docType: newDocType, storageUrl: linkUrl.trim() },
    ]);
    setLinkTitle('');
    setLinkUrl('');
  }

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
          gstRate: Number(gstRate),
          paymentMode,
          advancePct: Number(advancePct),
          paidNowInr: Number(paidNowInr),
          dueDays: Number(dueDays),
          initialStage,
          initialProgressPct: Number(initialProgressPct),
          initialProgressNote,
          deliverablesText,
          maxRevisions: Number(maxRevisions),
          paymentDripEnabled,
          autoWelcomeLetter,
          autoProposal,
          proposalNotes,
          uploadedDocs,
          notes,
          sendInviteEmail,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; error?: string } & Partial<OnboardResult>;
      if (!res.ok || !data.ok || !data.invNumber || !data.inviteUrl) {
        toast.error(data.error || 'Please verify all required fields.');
        return;
      }
      setResult(data as OnboardResult);
      toast.success(`Client onboarded! Invoice ${data.invNumber} & welcome pack ready.`);
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div className="max-w-3xl rounded-2xl bg-[#0B0F1A] border border-emerald-500/30 p-6 sm:p-8 space-y-6">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.14em] text-emerald-400">
            Onboarding Pack Delivered
          </p>
          <h2 className="text-xl font-bold text-white mt-1">{companyName} is live in the portal</h2>
          <p className="text-xs text-[#94A3B8] mt-1">
            {result.emailSent
              ? `Activation email sent to ${email}.`
              : 'Share the activation link below with your client directly.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="rounded-xl bg-[#06080F] border border-white/10 p-4">
            <p className="font-mono text-[#64748B] uppercase text-[10px]">Auto-Invoice</p>
            <p className="text-sm font-mono font-bold text-[#22D3EE] mt-1">{result.invNumber}</p>
            <p className="text-[#CBD5E1] mt-0.5">Payable: {formatInr(result.balanceDue)}</p>
          </div>
          <div className="rounded-xl bg-[#06080F] border border-white/10 p-4">
            <p className="font-mono text-[#64748B] uppercase text-[10px]">Documents Sent</p>
            <p className="text-sm font-bold text-white mt-1">{result.docsCount} file(s)</p>
            <p className="text-[#CBD5E1] mt-0.5">
              {result.hasProposal ? 'Proposal ready for e-sign' : 'No auto-proposal'}
            </p>
          </div>
          <div className="rounded-xl bg-[#06080F] border border-white/10 p-4">
            <p className="font-mono text-[#64748B] uppercase text-[10px]">Project Progress</p>
            <p className="text-sm font-bold text-white mt-1">{initialProgressPct}% done</p>
            <p className="text-[#CBD5E1] mt-0.5">{100 - initialProgressPct}% remaining</p>
          </div>
        </div>

        <div className="rounded-xl bg-[#06080F] border border-white/10 p-4 space-y-2">
          <p className="text-[11px] font-mono uppercase text-[#64748B]">Portal Activation Link</p>
          <div className="flex flex-wrap items-center gap-2">
            <input
              readOnly
              value={result.inviteUrl}
              className="flex-1 min-w-[200px] h-9 rounded-lg bg-[#0B0F1A] border border-white/10 px-3 text-xs font-mono text-[#CBD5E1]"
            />
            <button
              type="button"
              onClick={async () => {
                await navigator.clipboard.writeText(result.inviteUrl);
                toast.success('Invite link copied!');
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#22D3EE] px-3.5 py-2 text-xs font-semibold text-[#06080F]"
            >
              <Copy className="w-3.5 h-3.5" /> Copy
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/projects"
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white"
          >
            Update Project Progress <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <Link
            href="/admin/clients"
            className="rounded-xl border border-white/12 px-4 py-2 text-xs text-white"
          >
            Go to Clients
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl rounded-2xl bg-[#0B0F1A] border border-white/10 p-6 sm:p-8 space-y-8">
      {/* Stepper */}
      <div className="grid grid-cols-4 gap-2">
        {[
          { n: 1, label: 'Company' },
          { n: 2, label: 'Billing & Advance' },
          { n: 3, label: 'Docs & Progress' },
          { n: 4, label: 'Launch' },
        ].map((item) => (
          <div key={item.n} className="space-y-1.5">
            <div className={`h-1 rounded-full ${step >= item.n ? 'bg-[#22D3EE]' : 'bg-white/10'}`} />
            <p className={`text-[11px] font-mono ${step === item.n ? 'text-[#22D3EE]' : 'text-[#64748B]'}`}>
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
              <input value={companyName} onChange={(e) => setCompanyName(e.target.value)} className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white" />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Contact Person *</label>
              <input value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white" />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Email *</label>
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white" />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Phone / WhatsApp *</label>
              <input value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white" />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">City</label>
              <input value={city} onChange={(e) => setCity(e.target.value)} placeholder="Ghaziabad / Noida / Delhi" className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white" />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Source</label>
              <select value={source} onChange={(e) => setSource(e.target.value as 'online-lead' | 'offline' | 'walk-in' | 'referral' | 'call')} className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white">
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
              Next: Billing &amp; Advance
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <h2 className="text-lg font-bold text-white">2. Service &amp; Auto-Invoice Rules</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1 sm:col-span-2">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Primary Service</label>
              <select value={serviceSlug} onChange={(e) => setServiceSlug(e.target.value)} className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white">
                {PUBLIC_SERVICES.map((s) => (
                  <option key={s.slug} value={s.slug}>
                    {s.name} ({s.startingPriceInr})
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Billing Model</label>
              <select value={billingModel} onChange={(e) => setBillingModel(e.target.value as 'one-time' | 'milestone' | 'retainer')} className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white">
                <option value="one-time">One-Time</option>
                <option value="milestone">Milestone</option>
                <option value="retainer">Monthly Retainer</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Total Scope Fee (INR)</label>
              <input type="number" value={totalInr} onChange={(e) => setTotalInr(Number(e.target.value))} className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm font-mono text-white" />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">GST %</label>
              <select value={gstRate} onChange={(e) => setGstRate(Number(e.target.value))} className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm font-mono text-white">
                <option value={0}>0% (No GST)</option>
                <option value={18}>18% GST</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Invoice Payment Mode</label>
              <select value={paymentMode} onChange={(e) => setPaymentMode(e.target.value as 'pending_advance' | 'full_pending' | 'partial' | 'paid')} className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white">
                <option value="pending_advance">Pending - Advance Due Now</option>
                <option value="full_pending">Pending - Full Amount Due</option>
                <option value="partial">Partially Paid (Balance Due)</option>
                <option value="paid">Already Paid in Full</option>
              </select>
            </div>

            {paymentMode === 'pending_advance' && (
              <div className="space-y-1">
                <label className="text-[11px] font-mono uppercase text-[#64748B]">Advance % Due Now</label>
                <input type="number" min={1} max={100} value={advancePct} onChange={(e) => setAdvancePct(Number(e.target.value))} className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm font-mono text-white" />
              </div>
            )}

            {paymentMode === 'partial' && (
              <div className="space-y-1">
                <label className="text-[11px] font-mono uppercase text-[#64748B]">Amount Already Received (INR)</label>
                <input type="number" min={0} max={scopeGrandTotal} value={paidNowInr} onChange={(e) => setPaidNowInr(Number(e.target.value))} className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm font-mono text-white" />
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Due In (Days)</label>
              <input type="number" min={0} max={90} value={dueDays} onChange={(e) => setDueDays(Number(e.target.value))} className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm font-mono text-white" />
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Client GSTIN (Optional)</label>
              <input value={gstin} onChange={(e) => setGstin(e.target.value.toUpperCase())} className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm font-mono text-white" />
            </div>
            <div className="sm:col-span-2">
              <label className="flex items-start gap-2.5 rounded-xl bg-[#06080F] border border-white/10 p-3 text-xs text-[#E2E8F0] cursor-pointer">
                <input
                  type="checkbox"
                  checked={paymentDripEnabled}
                  onChange={(e) => setPaymentDripEnabled(e.target.checked)}
                  className="mt-0.5"
                />
                <span>
                  <strong className="block text-white">Auto Payment Reminder Drip (ON upon confirm)</strong>
                  <span className="text-[#64748B]">Sends branded reminders at Day 3, 7 &amp; 14 whenever a remaining balance is pending. Stops immediately once paid.</span>
                </span>
              </label>
            </div>
          </div>

          <div className="rounded-xl bg-[#06080F] border border-[#22D3EE]/25 p-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <p className="text-[#64748B] font-mono uppercase text-[10px]">Full Scope Total</p>
              <p className="text-base font-mono font-bold text-white mt-0.5">{formatInr(scopeGrandTotal)}</p>
            </div>
            <div>
              <p className="text-[#64748B] font-mono uppercase text-[10px]">Auto-Invoice Total</p>
              <p className="text-base font-mono font-bold text-[#22D3EE] mt-0.5">{formatInr(previewInvoiceTotal)}</p>
            </div>
            <div>
              <p className="text-[#64748B] font-mono uppercase text-[10px]">Payable Now (After Paid)</p>
              <p className="text-base font-mono font-bold text-amber-300 mt-0.5">{formatInr(previewDueNow)}</p>
            </div>
          </div>

          <div className="flex justify-between pt-2">
            <button type="button" onClick={() => setStep(1)} className="rounded-xl border border-white/12 px-4 py-2 text-xs text-white">Back</button>
            <button type="button" onClick={() => setStep(3)} className="rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-5 py-2.5 text-xs font-semibold text-white">Next: Docs &amp; Progress</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-5">
          <h2 className="text-lg font-bold text-white">3. Welcome Letter, Proposal, Files &amp; Progress</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="flex items-start gap-2.5 rounded-xl bg-[#06080F] border border-white/10 p-3.5 text-xs text-[#E2E8F0] cursor-pointer">
              <input type="checkbox" checked={autoWelcomeLetter} onChange={(e) => setAutoWelcomeLetter(e.target.checked)} className="mt-0.5" />
              <span>
                <strong className="block text-white">Auto-Send Welcome Letter</strong>
                <span className="text-[#64748B]">Delivers branded welcome letter inside portal Documents immediately.</span>
              </span>
            </label>
            <label className="flex items-start gap-2.5 rounded-xl bg-[#06080F] border border-white/10 p-3.5 text-xs text-[#E2E8F0] cursor-pointer">
              <input type="checkbox" checked={autoProposal} onChange={(e) => setAutoProposal(e.target.checked)} className="mt-0.5" />
              <span>
                <strong className="block text-white">Auto-Send Proposal (e-Sign)</strong>
                <span className="text-[#64748B]">Creates scope proposal ready for client signature inside Proposals.</span>
              </span>
            </label>
          </div>

          {autoProposal && (
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Custom Proposal Scope (Optional)</label>
              <textarea rows={2} value={proposalNotes} onChange={(e) => setProposalNotes(e.target.value)} placeholder="Leave blank to auto-fill from deliverables below..." className="w-full rounded-xl bg-[#06080F] border border-white/12 p-3 text-xs text-white" />
            </div>
          )}

          {/* Upload real PDFs / Welcome pack files OR attach links */}
          <div className="rounded-xl bg-[#06080F] border border-white/10 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-white">Upload Files to Client Portal (PDF, DOCX, Images, ZIP)</p>
              <select value={newDocType} onChange={(e) => setNewDocType(e.target.value as UploadedDocItem['docType'])} className="h-8 rounded-lg bg-[#0B0F1A] border border-white/12 px-2.5 text-[11px] text-white">
                <option value="welcome_kit">Welcome Letter / Kit</option>
                <option value="proposal">Proposal PDF</option>
                <option value="agreement">Agreement / Contract</option>
                <option value="onboarding">Onboarding Asset</option>
                <option value="other">Other</option>
              </select>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              accept=".pdf,.png,.jpg,.jpeg,.webp,.docx,.xlsx,.csv,.txt,.zip"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) void handleFileUpload(f);
                e.target.value = '';
              }}
            />

            <button
              type="button"
              disabled={uploadingFile}
              onClick={() => fileInputRef.current?.click()}
              className="w-full rounded-xl border border-dashed border-white/20 hover:border-[#22D3EE] py-3.5 px-4 flex items-center justify-center gap-2 text-xs text-[#CBD5E1] disabled:opacity-60"
            >
              {uploadingFile ? <Loader2 className="w-4 h-4 animate-spin text-[#22D3EE]" /> : <UploadCloud className="w-4 h-4 text-[#22D3EE]" />}
              {uploadingFile ? 'Uploading file...' : 'Click to Upload File from Computer'}
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1">
              <input value={linkTitle} onChange={(e) => setLinkTitle(e.target.value)} placeholder="Or doc title..." className="h-8 rounded-lg bg-[#0B0F1A] border border-white/12 px-2.5 text-xs text-white" />
              <input value={linkUrl} onChange={(e) => setLinkUrl(e.target.value)} placeholder="https://... file URL" className="h-8 rounded-lg bg-[#0B0F1A] border border-white/12 px-2.5 text-xs text-white" />
              <button type="button" onClick={addLinkDoc} className="h-8 rounded-lg border border-white/15 text-xs text-[#22D3EE] hover:bg-white/5">
                + Attach Link
              </button>
            </div>

            {uploadedDocs.length > 0 && (
              <div className="space-y-1.5 pt-2 border-t border-white/10">
                {uploadedDocs.map((doc, idx) => (
                  <div key={`${doc.title}-${idx}`} className="flex items-center justify-between gap-2 rounded-lg bg-[#0B0F1A] px-3 py-1.5 text-xs text-[#CBD5E1]">
                    <span className="truncate">
                      <span className="font-mono text-[#22D3EE] uppercase text-[10px] mr-2">{doc.docType}</span>
                      {doc.title}
                    </span>
                    <button type="button" onClick={() => setUploadedDocs((prev) => prev.filter((_, i) => i !== idx))} aria-label={`Remove ${doc.title}`} className="text-[#64748B] hover:text-red-400">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Initial Progress */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Initial Stage</label>
              <select value={initialStage} onChange={(e) => setInitialStage(e.target.value as 'Discovery' | 'Design' | 'Development' | 'Review' | 'Live')} className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm text-white">
                <option value="Discovery">Discovery</option>
                <option value="Design">Design</option>
                <option value="Development">Development</option>
                <option value="Review">Review</option>
                <option value="Live">Live</option>
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Initial Progress ({initialProgressPct}% done / {100 - initialProgressPct}% left)</label>
              <input type="range" min={0} max={100} value={initialProgressPct} onChange={(e) => setInitialProgressPct(Number(e.target.value))} className="w-full accent-[#22D3EE] mt-2" />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Included Revision Rounds (Client Quota)</label>
              <input
                type="number"
                min={0}
                max={50}
                value={maxRevisions}
                onChange={(e) => setMaxRevisions(Math.max(0, Math.min(50, Number(e.target.value) || 0)))}
                className="w-full sm:w-40 h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-sm font-mono text-white"
              />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Remaining Milestones (1 per line)</label>
              <textarea rows={3} value={deliverablesText} onChange={(e) => setDeliverablesText(e.target.value)} className="w-full rounded-xl bg-[#06080F] border border-white/12 p-3 text-xs text-white" />
            </div>
            <div className="space-y-1 sm:col-span-2">
              <label className="text-[11px] font-mono uppercase text-[#64748B]">Initial Client Status Note</label>
              <input value={initialProgressNote} onChange={(e) => setInitialProgressNote(e.target.value)} className="w-full h-10 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs text-white" />
            </div>
          </div>

          <label className="flex items-center gap-2 text-xs text-[#E2E8F0] cursor-pointer">
            <input type="checkbox" checked={sendInviteEmail} onChange={(e) => setSendInviteEmail(e.target.checked)} />
            <span>Send welcome &amp; portal activation email immediately via Resend</span>
          </label>

          <div className="space-y-1">
            <label className="text-[11px] font-mono uppercase text-[#64748B]">Internal Admin Notes</label>
            <textarea rows={2} value={notes} onChange={(e) => setNotes(e.target.value)} className="w-full rounded-xl bg-[#06080F] border border-white/12 p-3 text-xs text-white" />
          </div>

          <div className="flex justify-between pt-2">
            <button type="button" onClick={() => setStep(2)} className="rounded-xl border border-white/12 px-4 py-2 text-xs text-white">Back</button>
            <button type="button" onClick={() => setStep(4)} className="rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-5 py-2.5 text-xs font-semibold text-white">Next: Review &amp; Launch</button>
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-5">
          <h2 className="text-lg font-bold text-white">4. Review &amp; Send Full Onboarding Pack</h2>
          <div className="rounded-xl bg-[#06080F] border border-white/10 p-5 space-y-2 text-sm text-[#CBD5E1]">
            <p><span className="text-[#64748B]">Company:</span> <strong className="text-white">{companyName}</strong> ({contactPerson} · {email})</p>
            <p><span className="text-[#64748B]">Service:</span> {selectedService.name} ({billingModel})</p>
            <p><span className="text-[#64748B]">Auto-Invoice:</span> <span className="font-mono text-[#22D3EE]">{formatInr(previewInvoiceTotal)}</span> · Paid: {formatInr(previewPaid)} · Due Now: <strong className="text-amber-300">{formatInr(previewDueNow)}</strong> ({paymentMode.replace('_', ' ')})</p>
            <p><span className="text-[#64748B]">Welcome Pack:</span> {autoWelcomeLetter ? 'Auto Welcome Letter ON' : 'No auto letter'} · {autoProposal ? 'Auto Proposal (e-Sign) ON' : 'No auto proposal'} · {uploadedDocs.length} attached file(s)</p>
            <p><span className="text-[#64748B]">Initial Progress:</span> {initialStage} · {initialProgressPct}% done ({100 - initialProgressPct}% remaining) · {maxRevisions} revision round(s)</p>
            <p><span className="text-[#64748B]">Auto Payment Drip:</span> {paymentDripEnabled && previewDueNow > 0 ? 'Enabled (Day 3 / 7 / 14 until paid)' : 'Off'}</p>
          </div>
          <div className="flex justify-between pt-2">
            <button type="button" onClick={() => setStep(3)} className="rounded-xl border border-white/12 px-4 py-2 text-xs text-white">Back</button>
            <button
              type="button"
              disabled={submitting}
              onClick={handleConfirm}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-6 py-2.5 text-xs font-semibold text-white disabled:opacity-60"
            >
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
              Onboard &amp; Deliver Everything
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
