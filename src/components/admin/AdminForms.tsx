'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Plus, Send } from 'lucide-react';
import { toast } from 'sonner';

export function TeamInviteForm() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'sales' | 'developer' | 'manager'>('developer');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/admin/team', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, password, role }),
      });
      if (!res.ok) {
        toast.error('Check fields (min 8-char password).');
        return;
      }
      toast.success(`Added ${name} (${role})`);
      setName('');
      setEmail('');
      setPassword('');
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-[#0B0F1A] border border-white/10 p-5 space-y-4"
    >
      <h2 className="text-sm font-semibold text-white">Add / Update Team Member</h2>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <input
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="h-9 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs text-white"
        />
        <input
          type="email"
          placeholder="Work Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-9 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs text-white"
        />
        <input
          type="password"
          placeholder="Temp Password (8+)"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="h-9 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs text-white"
        />
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as 'sales' | 'developer' | 'manager')}
          className="h-9 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs text-white"
        >
          <option value="developer">Developer</option>
          <option value="sales">Sales</option>
          <option value="manager">Manager</option>
        </select>
      </div>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white"
      >
        {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
        Save Team Access
      </button>
    </form>
  );
}

export function AdminTicketReplyForm({ ticketId }: { ticketId: string }) {
  const router = useRouter();
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'open' | 'in-progress' | 'closed'>('in-progress');
  const [loading, setLoading] = useState(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!message.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/admin/tickets/${ticketId}/reply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: message.trim(), status }),
      });
      if (!res.ok) {
        toast.error('Reply failed');
        return;
      }
      toast.success('Reply sent');
      setMessage('');
      router.refresh();
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSend} className="flex flex-col sm:flex-row gap-2 pt-2">
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Reply to client..."
        className="flex-1 h-9 rounded-xl bg-[#06080F] border border-white/12 px-3 text-xs text-white"
      />
      <select
        value={status}
        onChange={(e) => setStatus(e.target.value as 'open' | 'in-progress' | 'closed')}
        className="h-9 rounded-xl bg-[#06080F] border border-white/12 px-2.5 text-xs text-white"
      >
        <option value="open">Open</option>
        <option value="in-progress">In Progress</option>
        <option value="closed">Closed</option>
      </select>
      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center gap-1.5 h-9 rounded-xl bg-[#22D3EE] text-[#06080F] px-3.5 text-xs font-semibold"
      >
        <Send className="w-3.5 h-3.5" />
        Send
      </button>
    </form>
  );
}
