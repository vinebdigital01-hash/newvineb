'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, MessageCircle, Send } from 'lucide-react';
import { toast } from 'sonner';

export function AdminWhatsAppSender({ configured }: { configured: boolean }) {
  const router = useRouter();
  const [toPhone, setToPhone] = useState('');
  const [templateName, setTemplateName] = useState('hello_world');
  const [paramsText, setParamsText] = useState('');
  const [sending, setSending] = useState(false);

  async function handleSend(e: React.FormEvent) {
    e.preventDefault();
    if (!toPhone.trim() || !templateName.trim()) {
      toast.error('Enter recipient phone and template name.');
      return;
    }
    setSending(true);
    try {
      const bodyParams = paramsText
        .split('|')
        .map((s) => s.trim())
        .filter(Boolean);
      const res = await fetch('/api/admin/whatsapp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          toPhone: toPhone.trim(),
          templateName: templateName.trim(),
          bodyParams: bodyParams.length > 0 ? bodyParams : undefined,
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) {
        toast.error(data.error || 'WhatsApp template send failed.');
        router.refresh();
        return;
      }
      toast.success('WhatsApp template sent via Meta Cloud API.');
      setToPhone('');
      setParamsText('');
      router.refresh();
    } finally {
      setSending(false);
    }
  }

  return (
    <form
      onSubmit={handleSend}
      className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-3"
    >
      <div>
        <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#22D3EE] inline-flex items-center gap-1.5">
          <MessageCircle className="w-3.5 h-3.5" /> Meta WhatsApp Cloud Template Dispatch
        </p>
        <p className="text-xs text-[#64748B] mt-0.5">
          {configured
            ? 'Connected: send approved Meta templates directly (logged in whatsapp_log).'
            : 'Pending env keys: set WHATSAPP_CLOUD_TOKEN & WHATSAPP_PHONE_NUMBER_ID to dispatch live.'}
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <input
          placeholder="Phone (e.g. 919717466626)"
          value={toPhone}
          onChange={(e) => setToPhone(e.target.value)}
          className="h-9 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs text-white"
        />
        <input
          placeholder="template_name"
          value={templateName}
          onChange={(e) => setTemplateName(e.target.value)}
          className="h-9 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs font-mono text-white"
        />
        <input
          placeholder="Params separated by | (optional)"
          value={paramsText}
          onChange={(e) => setParamsText(e.target.value)}
          className="h-9 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs text-white"
        />
      </div>
      <button
        type="submit"
        disabled={sending}
        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 px-3.5 py-2 text-xs font-semibold text-white disabled:opacity-60 cursor-pointer"
      >
        {sending ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
        Send Template
      </button>
    </form>
  );
}
