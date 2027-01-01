'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Check, Copy, Loader2, Save, ShieldCheck, UserPlus } from 'lucide-react';
import { toast } from 'sonner';

interface PortalSettingsClientProps {
  userName: string;
  userEmail: string;
  companyName: string;
  initialContactPerson?: string;
  initialPhone?: string;
  initialWhatsapp?: string;
  initialCity?: string;
  initialGstin?: string;
}

export function PortalSettingsClient({
  userName,
  userEmail,
  companyName,
  initialContactPerson = '',
  initialPhone = '',
  initialWhatsapp = '',
  initialCity = '',
  initialGstin = '',
}: PortalSettingsClientProps) {
  const router = useRouter();
  const [contactPerson, setContactPerson] = useState(initialContactPerson);
  const [phone, setPhone] = useState(initialPhone);
  const [whatsapp, setWhatsapp] = useState(initialWhatsapp);
  const [city, setCity] = useState(initialCity);
  const [gstin, setGstin] = useState(initialGstin);
  const [saving, setSaving] = useState(false);

  const [dpdpType, setDpdpType] = useState<'export' | 'deletion'>('export');
  const [dpdpReason, setDpdpReason] = useState('');
  const [dpdpBusy, setDpdpBusy] = useState(false);

  const [inviteEmail, setInviteEmail] = useState('');
  const [inviteName, setInviteName] = useState('');
  const [inviteBusy, setInviteBusy] = useState(false);
  const [inviteResultUrl, setInviteResultUrl] = useState('');
  const [copiedInvite, setCopiedInvite] = useState(false);

  async function handleInviteTeamMember(e: React.FormEvent) {
    e.preventDefault();
    if (!inviteEmail.trim()) return;
    setInviteBusy(true);
    setInviteResultUrl('');
    try {
      const res = await fetch('/api/portal/team/invite', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: inviteEmail.trim(),
          name: inviteName.trim() || undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        emailed?: boolean;
        inviteUrl?: string;
        error?: string;
      };
      if (!res.ok || !data.ok) {
        toast.error(data.error || 'Could not create invite.');
        return;
      }
      setInviteResultUrl(data.inviteUrl || '');
      toast.success(
        data.emailed
          ? 'Invitation emailed to your colleague.'
          : 'Invite link created! Copy and share it securely.'
      );
      setInviteEmail('');
      setInviteName('');
    } catch {
      toast.error('Network error.');
    } finally {
      setInviteBusy(false);
    }
  }

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch('/api/portal/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contactPerson: contactPerson.trim() || undefined,
          phone: phone.trim(),
          whatsapp: whatsapp.trim(),
          city: city.trim(),
          gstin: gstin.trim().toUpperCase(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not save changes.');
        return;
      }
      toast.success('Profile updated inside your portal.');
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setSaving(false);
    }
  }

  async function handleDataRequest(e: React.FormEvent) {
    e.preventDefault();
    setDpdpBusy(true);
    try {
      const res = await fetch('/api/portal/settings/data-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          requestType: dpdpType,
          reason: dpdpReason.trim() || undefined,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not submit request.');
        return;
      }
      toast.success('Compliance request logged. Track updates in Support.');
      setDpdpReason('');
      router.push(`/portal/support/${data.ticketId}`);
    } catch {
      toast.error('Network error.');
    } finally {
      setDpdpBusy(false);
    }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <form
        onSubmit={handleSaveProfile}
        className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-5"
      >
        <div>
          <h2 className="text-base font-semibold text-[#0F172A]">Account &amp; Billing Details</h2>
          <p className="text-xs text-[#64748B] mt-0.5">
            Signed in as <span className="font-medium text-[#0F172A]">{userName}</span> ({userEmail}) ·{' '}
            {companyName}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="settings-contact" className="block text-[11px] font-mono uppercase text-[#64748B]">
              Contact Person
            </label>
            <input
              id="settings-contact"
              type="text"
              value={contactPerson}
              onChange={(e) => setContactPerson(e.target.value)}
              className="w-full h-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-[#0F172A] focus:border-[#0891B2] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="settings-phone" className="block text-[11px] font-mono uppercase text-[#64748B]">
              Phone
            </label>
            <input
              id="settings-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full h-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-[#0F172A] focus:border-[#0891B2] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="settings-whatsapp" className="block text-[11px] font-mono uppercase text-[#64748B]">
              WhatsApp Alert Number
            </label>
            <input
              id="settings-whatsapp"
              type="tel"
              value={whatsapp}
              onChange={(e) => setWhatsapp(e.target.value)}
              className="w-full h-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-[#0F172A] focus:border-[#0891B2] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="settings-city" className="block text-[11px] font-mono uppercase text-[#64748B]">
              City
            </label>
            <input
              id="settings-city"
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full h-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm text-[#0F172A] focus:border-[#0891B2] focus:bg-white focus:outline-none"
            />
          </div>
          <div className="space-y-1 sm:col-span-2">
            <label htmlFor="settings-gstin" className="block text-[11px] font-mono uppercase text-[#64748B]">
              GSTIN (for Tax Invoices)
            </label>
            <input
              id="settings-gstin"
              type="text"
              value={gstin}
              maxLength={15}
              onChange={(e) => setGstin(e.target.value.toUpperCase())}
              placeholder="e.g., 09ABCDE1234F1Z5"
              className="w-full h-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-sm font-mono text-[#0F172A] focus:border-[#0891B2] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-5 py-2.5 text-xs font-semibold text-white hover:brightness-105 disabled:opacity-60"
        >
          {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Save className="w-3.5 h-3.5" />}
          Save Profile Changes
        </button>
      </form>

      {/* Invite Client Team Member */}
      <form
        onSubmit={handleInviteTeamMember}
        className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4"
      >
        <div className="flex items-start gap-3">
          <UserPlus className="w-5 h-5 text-[#0891B2] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">Invite Team Member</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Give your manager or accountant their own scoped login to this company workspace instead of forwarding screenshots.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input
            type="text"
            value={inviteName}
            onChange={(e) => setInviteName(e.target.value)}
            placeholder="Colleague Name (optional)"
            className="h-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs text-[#0F172A] focus:border-[#0891B2] focus:bg-white focus:outline-none"
          />
          <input
            type="email"
            required
            value={inviteEmail}
            onChange={(e) => setInviteEmail(e.target.value)}
            placeholder="colleague@company.com *"
            className="h-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs text-[#0F172A] focus:border-[#0891B2] focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={inviteBusy}
          className="inline-flex items-center gap-2 rounded-xl bg-[#0F172A] hover:bg-slate-800 px-4 py-2 text-xs font-semibold text-white disabled:opacity-60"
        >
          {inviteBusy ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <UserPlus className="w-3.5 h-3.5" />}
          Generate 7-Day Invite Link
        </button>

        {inviteResultUrl && (
          <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono text-[#334155] truncate max-w-full sm:max-w-[75%]">
              {inviteResultUrl}
            </span>
            <button
              type="button"
              onClick={() => {
                void navigator.clipboard.writeText(inviteResultUrl);
                setCopiedInvite(true);
                setTimeout(() => setCopiedInvite(false), 2000);
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F172A] hover:border-[#0891B2]"
            >
              {copiedInvite ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedInvite ? 'Copied' : 'Copy'}
            </button>
          </div>
        )}
      </form>

      {/* In-Portal DPDP Data Export / Deletion Request (replaces mailto exit) */}
      <form
        onSubmit={handleDataRequest}
        className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4"
      >
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-[#0891B2] shrink-0 mt-0.5" />
          <div>
            <h2 className="text-base font-semibold text-[#0F172A]">DPDP Data &amp; Privacy Request</h2>
            <p className="text-xs text-[#64748B] mt-0.5">
              Submit an export or account-deletion request directly inside the portal. A tracked compliance ticket opens immediately.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <select
            value={dpdpType}
            aria-label="DPDP request type"
            onChange={(e) => setDpdpType(e.target.value as 'export' | 'deletion')}
            className="h-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs font-medium text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
          >
            <option value="export">Request Data Export</option>
            <option value="deletion">Request Account Deletion</option>
          </select>
          <input
            type="text"
            value={dpdpReason}
            onChange={(e) => setDpdpReason(e.target.value)}
            placeholder="Optional note or scope..."
            className="sm:col-span-2 h-10 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs text-[#0F172A] focus:border-[#0891B2] focus:bg-white focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={dpdpBusy}
          className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] bg-white hover:border-[#0891B2] px-4 py-2 text-xs font-semibold text-[#0F172A] disabled:opacity-60"
        >
          {dpdpBusy && <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0891B2]" />}
          Submit In-Portal Request
        </button>
      </form>
    </div>
  );
}
