import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/site-config';

interface LeadPayload {
  name?: string;
  phone?: string;
  email?: string;
  service?: string;
  city?: string;
  message?: string;
  website?: string;
  source?: string;
  firestoreDocId?: string;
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
  const waLink = cleanDigits ? `https://wa.me/${cleanDigits.length === 10 ? `91${cleanDigits}` : cleanDigits}` : '';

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
 * Sends lead alert email via Resend when RESEND_API_KEY is configured.
 * Uses onboarding@resend.dev -> RESEND_ALERT_TO until vinebdigital.com DNS is verified.
 */
async function notifyResend(payload: LeadPayload): Promise<void> {
  const apiKey = process.env.RESEND_API_KEY;
  const alertTo = process.env.RESEND_ALERT_TO || SITE_CONFIG.backupEmail;
  if (!apiKey || !alertTo) return;

  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: `${SITE_CONFIG.brandName} Leads <onboarding@resend.dev>`,
        to: [alertTo],
        subject: `New Inquiry: ${payload.name || 'Visitor'} (${payload.service || 'Strategy Call'})`,
        text: [
          `Name: ${payload.name || '-'}`,
          `Phone: ${payload.phone || '-'}`,
          `Email: ${payload.email || '-'}`,
          `City: ${payload.city || 'Delhi NCR'}`,
          `Service: ${payload.service || '-'}`,
          `Website: ${payload.website || '-'}`,
          `Message: ${payload.message || '-'}`,
          `Source: ${payload.source || 'website'}`,
        ].join('\n'),
      }),
    });
  } catch {
    // Non-blocking email alert
  }
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LeadPayload;
    const name = body.name?.trim() || '';
    const phone = body.phone?.trim() || '';
    const email = body.email?.trim() || '';

    if (!name && !phone && !email) {
      return NextResponse.json(
        { ok: false, error: 'Please provide at least your name and phone or email.' },
        { status: 400 }
      );
    }

    let leadId = body.firestoreDocId;
    if (!leadId) {
      leadId = await persistViaFirestoreRest(body);
    }

    await Promise.allSettled([notifyTelegram(body), notifyResend(body)]);

    return NextResponse.json({ ok: true, leadId: leadId || null });
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request body' }, { status: 400 });
  }
}
