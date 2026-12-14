'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Send } from 'lucide-react';
import { toast } from 'sonner';

export function SupportTicketForm() {
  const router = useRouter();
  const [subject, setSubject] = useState('');
  const [priority, setPriority] = useState<'low' | 'normal' | 'urgent'>('normal');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (subject.trim().length < 4 || message.trim().length < 10) {
      toast.error('Please enter a subject and a detailed message.');
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/portal/tickets', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: subject.trim(),
          priority,
          message: message.trim(),
        }),
      });
      if (!res.ok) {
        toast.error('Could not create ticket.');
        return;
      }
      toast.success('Support ticket created');
      setSubject('');
      setMessage('');
      router.refresh();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-white border border-[#E2E8F0] p-6 space-y-4"
    >
      <h2 className="text-base font-semibold text-[#0F172A]">Open a New Support Ticket</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="sm:col-span-2 space-y-1">
          <label className="block text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
            Subject
          </label>
          <input
            type="text"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="e.g., Update banner copy on homepage"
            className="w-full h-10 rounded-xl bg-white border border-[#E2E8F0] px-3 text-sm text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
          />
        </div>
        <div className="space-y-1">
          <label className="block text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
            Priority
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as 'low' | 'normal' | 'urgent')}
            className="w-full h-10 rounded-xl bg-white border border-[#E2E8F0] px-3 text-sm text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
          >
            <option value="low">Low</option>
            <option value="normal">Normal</option>
            <option value="urgent">Urgent</option>
          </select>
        </div>
      </div>
      <div className="space-y-1">
        <label className="block text-[11px] font-mono uppercase tracking-[0.08em] text-[#64748B]">
          Details
        </label>
        <textarea
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Describe what needs to be updated or checked..."
          className="w-full rounded-xl bg-white border border-[#E2E8F0] p-3 text-sm text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
        />
      </div>
      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-5 py-2.5 text-xs font-semibold text-white hover:brightness-105 disabled:opacity-60"
      >
        {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
        Submit Ticket
      </button>
    </form>
  );
}
