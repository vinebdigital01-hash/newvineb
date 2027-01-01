import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { SITE_CONFIG, getWhatsAppUrl } from '@/lib/site-config';
import { checkRateLimit } from '@/lib/rate-limit';
import { getClientIp, verifySameOrigin } from '@/lib/validate';

const leadSchema = z
  .object({
    name: z.string().trim().max(120).optional(),
    phone: z.string().trim().max(32).optional(),
    email: z.string().trim().email().max(160).or(z.literal('')).optional(),
    service: z.string().trim().max(120).optional(),
    city: z.string().trim().max(80).optional(),
    message: z.string().trim().max(2000).optional(),
    website: z.string().trim().max(240).optional(),
    source: z.string().trim().max(80).optional(),
    consentAccepted: z.boolean().optional(),
    consentTimestamp: z.string().trim().max(40).optional(),
    firestoreDocId: z
      .string()
      .trim()
      .regex(/^[A-Za-z0-9_-]{1,64}$/)
      .optional(),
    turnstileToken: z.string().max(4096).optional(),
  })
  .strict()
  .refine((d) => Boolean(d.name || d.phone || d.email), {
    message: 'Please provide at least your name and phone or email.',
  });

type LeadPayload = z.infer<typeof leadSchema>;

function stripHeaderBreaks(str: string): string {
  return str.replace(/[\r\n]+/g, ' ').trim();
}

/**
 * Verifies Cloudflare Turnstile response token server-side.
 * Returns { ok, verified } so callers can fail closed on open email auto-replies when secret is unset.
 */
async function verifyTurnstileToken(
  token?: string
): Promise<{ ok: boolean; verified: boolean }> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return { ok: true, verified: false };
  if (!token) return { ok: false, verified: false };

  try {
    const formData = new URLSearchParams();
    formData.append('secret', secret);
    formData.append('response', token);

    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: formData.toString(),
    });

    if (!res.ok) return { ok: false, verified: false };
    const data = (await res.json()) as { success?: boolean };
    const success = Boolean(data.success);
    return { ok: success, verified: success };
  } catch {
    return { ok: false, verified: false };
  }
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Writes a lead document to Firestore via REST API when the client SDK did not already write it.
 */
async function persistViaFirestoreRest(payload: LeadPayload): Promise<string | undefined> {
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID;
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY;
  if (!projectId || !apiKey) return undefined;

  const endpoint = `https://firestore.googleapis.com/v1/projects/${projectId}/databases/(default)/documents/leads?key=${apiKey}`;
  const toStringField = (value?: string) => ({ stringValue: (value || '').trim() });

  const body = {
    fields: {
      name: toStringField(payload.name),
      phone: toStringField(payload.phone),
      email: toStringField(payload.email),
      service: toStringField(payload.service || 'General Inquiry'),
      city: toStringField(payload.city || 'Delhi NCR'),
      message: toStringField(payload.message),
      website: toStringField(payload.website),
      source: toStringField(payload.source || 'website'),
      consentAccepted: { booleanValue: Boolean(payload.consentAccepted) },
      consentTimestamp: toStringField(payload.consentTimestamp || ''),
      status: { stringValue: 'new' },
      clientTimestamp: { stringValue: new Date().toISOString() },
    },
  };

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) return undefined;
    const data = (await res.json()) as { name?: string };
    return data.name?.split('/').pop();
  } catch {
    return undefined;
  }
}

/**
 * Sends instant Telegram lead notification when TELEGRAM_BOT_TOKEN & TELEGRAM_CHAT_ID are configured.
 */
async function notifyTelegram(payload: LeadPayload): Promise<void> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) return;

  const cleanDigits = (payload.phone || '').replace(/\D/g, '');
  const waLink = cleanDigits
    ? `https://wa.me/${cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits}`
    : '';

  const text = [
    `New Lead - ${SITE_CONFIG.brandName}`,
    `Name: ${payload.name || 'N/A'}`,
    `Phone: ${payload.phone || 'N/A'}`,
    `Email: ${payload.email || 'N/A'}`,
    `City: ${payload.city || 'Delhi NCR'}`,
    `Service: ${payload.service || 'General'}`,
    payload.website ? `Website: ${payload.website}` : null,
    payload.message ? `Brief: ${payload.message}` : null,
    `Source: ${payload.source || 'website'}`,
    waLink ? `WhatsApp: ${waLink}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
  } catch {
    // Non-blocking notification
  }
}

/**
 * Dispatches internal HTML lead alert (always active via onboarding@resend.dev or verified domain)
 * and branded client auto-reply email once RESEND_DOMAIN_VERIFIED=true.
 */
async function notifyResend(payload: LeadPayload, turnstileVerified: boolean): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return;

  const isDomainVerified = process.env.RESEND_DOMAIN_VERIFIED !== 'false';
  const fromAddress = isDomainVerified
    ? process.env.RESEND_FROM_EMAIL || `${SITE_CONFIG.brandName} <hello@vinebdigital.com>`
    : `${SITE_CONFIG.brandName} <onboarding@resend.dev>`;

  const alertTo = process.env.RESEND_ALERT_TO || SITE_CONFIG.backupEmail;
  const cleanDigits = (payload.phone || '').replace(/\D/g, '');
  const clientWaHref = cleanDigits
    ? `https://wa.me/${cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits}`
    : '';

  const safeName = escapeHtml(payload.name || 'Visitor');
  const safePhone = escapeHtml(payload.phone || '-');
  const safeEmail = escapeHtml(payload.email || '-');
  const safeCity = escapeHtml(payload.city || 'Delhi NCR');
  const safeService = escapeHtml(payload.service || 'Strategy Call');
  const safeWebsite = escapeHtml(payload.website || '-');
  const safeMessage = escapeHtml(payload.message || '-');
  const safeSource = escapeHtml(payload.source || 'website');

  const requests: Promise<Response>[] = [];

  if (alertTo) {
    requests.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [alertTo],
          reply_to: payload.email?.trim() || undefined,
          subject: stripHeaderBreaks(
            `New Lead: ${payload.name || 'Visitor'} - ${payload.service || 'Inquiry'}`
          ),
          html: `
            <div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;padding:24px;background:#06080F;color:#ffffff;border-radius:12px;border:1px solid #1E293B;">
              <p style="color:#22D3EE;font-size:11px;letter-spacing:2px;text-transform:uppercase;margin:0 0 8px;">Vine B Digital · New Lead</p>
              <h2 style="margin:0 0 18px;font-size:22px;">${safeName} (${safeCity})</h2>
              <table style="width:100%;border-collapse:collapse;font-size:14px;color:#cbd5e1;">
                <tr><td style="padding:6px 0;color:#64748b;">Phone</td><td style="padding:6px 0;">${safePhone}</td></tr>
                <tr><td style="padding:6px 0;color:#64748b;">Email</td><td style="padding:6px 0;">${safeEmail}</td></tr>
                <tr><td style="padding:6px 0;color:#64748b;">Service</td><td style="padding:6px 0;">${safeService}</td></tr>
                <tr><td style="padding:6px 0;color:#64748b;">Website</td><td style="padding:6px 0;">${safeWebsite}</td></tr>
                <tr><td style="padding:6px 0;color:#64748b;">Source</td><td style="padding:6px 0;">${safeSource}</td></tr>
                <tr><td style="padding:6px 0;color:#64748b;">Brief</td><td style="padding:6px 0;">${safeMessage}</td></tr>
              </table>
              ${
                clientWaHref
                  ? `<div style="margin-top:20px;"><a href="${clientWaHref}" style="display:inline-block;background:linear-gradient(135deg,#2563EB,#0891B2);color:#ffffff;font-weight:700;text-decoration:none;padding:10px 18px;border-radius:999px;font-size:13px;">Reply on WhatsApp →</a></div>`
                  : ''
              }
            </div>
          `,
        }),
      })
    );
  }

  // Branded client auto-reply (only when domain is verified AND Turnstile passed, preventing open email-relay abuse)
  if (isDomainVerified && turnstileVerified && payload.email?.trim()) {
    requests.push(
      fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromAddress,
          to: [payload.email.trim()],
          reply_to: SITE_CONFIG.email,
          subject: stripHeaderBreaks(
            `We received your brief, ${payload.name?.trim() || 'there'} - Vine B Digital`
          ),
          html: `
            <div style="font-family:Arial,sans-serif;max-width:580px;margin:0 auto;padding:28px;background:#06080F;color:#ffffff;border-radius:12px;border:1px solid #1E293B;">
              <p style="color:#22D3EE;font-size:11px;letter-spacing:2px;text-transform:uppercase;margin:0 0 10px;">Vine B Digital · Delhi NCR</p>
              <h2 style="margin:0 0 14px;font-size:22px;">Thanks for reaching out, ${safeName}.</h2>
              <p style="color:#cbd5e1;font-size:14px;line-height:1.6;margin:0 0 18px;">
                We&apos;ve received your inquiry for <strong>${safeService}</strong>. Our team reviews every brief personally and usually responds within a few working hours.
              </p>
              <div style="margin:22px 0;">
                <a href="${SITE_CONFIG.calBookingUrl}" style="display:inline-block;background:linear-gradient(135deg,#2563EB,#0891B2);color:#ffffff;font-weight:700;text-decoration:none;padding:12px 22px;border-radius:999px;font-size:14px;margin-right:10px;">Book 45-Min Strategy Call →</a>
                <a href="${getWhatsAppUrl(`Hi Vine B Digital, I am ${payload.name || ''} following up on my inquiry.`)}" style="display:inline-block;border:1px solid #334155;color:#ffffff;text-decoration:none;padding:11px 18px;border-radius:999px;font-size:13px;">Chat on WhatsApp</a>
              </div>
              <p style="color:#64748b;font-size:12px;border-top:1px solid #1E293B;padding-top:14px;margin-top:22px;">
                ${SITE_CONFIG.brandName} · ${SITE_CONFIG.address.full} · ${SITE_CONFIG.phoneDisplay}
              </p>
            </div>
          `,
        }),
      })
    );
  }

  try {
    await Promise.allSettled(requests);
  } catch {
    // Non-blocking email dispatch
  }
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ ok: false, error: 'Invalid request origin' }, { status: 403 });
  }

  const ip = getClientIp(request);
  const rl = await checkRateLimit(`public:lead:${ip}`, 8, 300);
  if (!rl.allowed) {
    return NextResponse.json(
      { ok: false, error: 'Too many submissions. Please try again in a few minutes.' },
      { status: 429 }
    );
  }

  try {
    const raw = await request.json();
    const parsed = leadSchema.safeParse(raw);
    if (!parsed.success) {
      return NextResponse.json(
        { ok: false, error: 'Please provide valid contact details (name and phone or email).' },
        { status: 400 }
      );
    }
    const body = parsed.data;

    const turnstile = await verifyTurnstileToken(body.turnstileToken);
    if (!turnstile.ok) {
      return NextResponse.json(
        { ok: false, error: 'Please complete the security check before submitting.' },
        { status: 403 }
      );
    }

    let leadId = body.firestoreDocId;
    if (!leadId) {
      leadId = await persistViaFirestoreRest(body);
    }

    await Promise.allSettled([notifyTelegram(body), notifyResend(body, turnstile.verified)]);

    return NextResponse.json({ ok: true, leadId: leadId || null });
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body' }, { status: 400 });
  }
}
