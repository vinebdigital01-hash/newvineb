'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { CheckSquare, MessageCircle, Square, ShieldAlert, ShieldCheck } from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/site-config';

const CHECKLIST = [
  {
    id: 'domain',
    title: 'Domain (.in / .com) mere apne GoDaddy / Hostinger / BigRock account mein hai',
    risk: 'Sabse bada lockout risk: developer ke account mein domain hone par renewals aur transfer ruk sakte hain.',
  },
  {
    id: 'registrant',
    title: 'WHOIS registrant email mera apna email hai (developer ka email nahi)',
    risk: 'OTP aur EPP/Auth transfer code registrant email par hi aata hai.',
  },
  {
    id: 'hosting',
    title: 'Hosting / Vercel / Cloudflare login mere email par registered hai',
    risk: 'Bina hosting access ke website down hone ya DNS badalne par aap dependent ho jate ho.',
  },
  {
    id: 'code',
    title: 'Source code / GitHub repository ka Owner access mere paas hai',
    risk: 'Agar kal agency chhodni ho, toh naya developer bina code ke zero se rebuild karega.',
  },
  {
    id: 'accounts',
    title: 'Google Search Console, Analytics & Razorpay primary owner main hoon',
    risk: 'Primary owner ke bina SEO history aur live payout controls dusre ke haath mein rehte hain.',
  },
  {
    id: 'invoice',
    title: 'Domain expiry date aur written IP/handover invoice save hai',
    risk: 'Domain expire hone se 30 din pehle action lena zaroori hai.',
  },
] as const;

export function OwnershipSelfCheck() {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const count = CHECKLIST.filter((item) => checked[item.id]).length;
  const isAtRisk = count < 4;
  const missingLabels = CHECKLIST.filter((item) => !checked[item.id]).map((i) => i.title);

  const waUrl = getWhatsAppUrl(
    `[REF:DOMAIN-LOCKOUT] Namaste, maine Website Ownership Self-Check kiya (${count}/6 checked). Missing assets: ${missingLabels.length}. Please run a free 5-min WHOIS/ownership triage check.`
  );

  return (
    <div className="rounded-xl border border-white/15 bg-[#0B0E14] p-5 sm:p-7 space-y-5 my-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
            Interactive 60-Second Self-Check
          </p>
          <h3 className="text-lg sm:text-xl font-bold text-white">
            Do I Actually Own My Website? ({count}/6 Confirmed)
          </h3>
        </div>
        <span
          className={`inline-flex items-center gap-1.5 font-mono text-[11px] px-3 py-1 rounded-full border ${
            count === 6
              ? 'border-emerald-500/30 bg-emerald-500/15 text-emerald-400'
              : isAtRisk
                ? 'border-rose-500/30 bg-rose-500/15 text-rose-300'
                : 'border-amber-500/30 bg-amber-500/15 text-amber-300'
          }`}
        >
          {count === 6 ? (
            <ShieldCheck className="w-3.5 h-3.5" />
          ) : (
            <ShieldAlert className="w-3.5 h-3.5" />
          )}
          {count === 6 ? 'Full Ownership' : isAtRisk ? 'High Lockout Risk' : 'Partial Control'}
        </span>
      </div>

      <div className="space-y-2.5">
        {CHECKLIST.map((item) => {
          const active = Boolean(checked[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className={`w-full text-left flex items-start gap-3 rounded-lg border p-3.5 transition-colors cursor-pointer ${
                active
                  ? 'border-emerald-500/35 bg-emerald-500/8'
                  : 'border-white/10 bg-[#06080F] hover:border-white/25'
              }`}
            >
              {active ? (
                <CheckSquare className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              ) : (
                <Square className="w-4 h-4 text-white/40 shrink-0 mt-0.5" />
              )}
              <div className="space-y-1 min-w-0">
                <p className={`text-sm font-medium leading-snug ${active ? 'text-white' : 'text-slate-200'}`}>
                  {item.title}
                </p>
                {!active && (
                  <p className="text-xs text-white/50 leading-relaxed">{item.risk}</p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-lg border border-white/10 bg-[#06080F] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1 text-xs sm:text-sm text-slate-300 leading-relaxed">
          {count === 6 ? (
            <p className="text-emerald-300 font-medium">
              Strong setup! Apne registrar aur GitHub par 2FA ON rakhein aur renewal reminders set rakhein.
            </p>
          ) : (
            <p>
              <strong className="text-white">{6 - count} missing asset(s)</strong> flagged. Rescue scope: ₹6,999 DNS/transfer takeover ya ₹9,999/₹14,999 clean ownership rebuild.
            </p>
          )}
          <p className="text-[11px] text-white/50">
            Zero data leaves your browser. Want help triaging?{' '}
            <Link href="/start/ai-website-rescue" className="text-[#38BDF8] underline underline-offset-2">
              View fixed-price Rescue Hub
            </Link>
            .
          </p>
        </div>
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-semibold px-4 py-3 shrink-0 transition-colors"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          Send Result for Free Check
        </a>
      </div>
    </div>
  );
}
