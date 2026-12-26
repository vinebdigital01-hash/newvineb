import { FieldValue } from 'firebase-admin/firestore';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';

export interface DeliveryResult {
  ok: boolean;
  skipped?: boolean;
  reason?: string;
}

export async function sendResendEmail(params: {
  to: string;
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
  logMeta?: {
    template: string;
    companyId?: string;
    leadId?: string;
  };
}): Promise<DeliveryResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const logEmail = async (status: 'sent' | 'failed' | 'skipped', error?: string) => {
    if (!hasFirebaseAdminConfig()) return;
    try {
      await getAdminDb().collection('email_log').add({
        to: params.to,
        subject: params.subject,
        template: params.logMeta?.template || 'general',
        companyId: params.logMeta?.companyId || null,
        leadId: params.logMeta?.leadId || null,
        status,
        error: error || null,
        createdAt: FieldValue.serverTimestamp(),
      });
    } catch {
      // Non-blocking log
    }
  };

  if (!apiKey) {
    await logEmail('skipped', 'RESEND_API_KEY not configured');
    return { ok: false, skipped: true, reason: 'RESEND_API_KEY not configured' };
  }
  const from = process.env.RESEND_FROM_EMAIL || 'Vine B Digital <hello@vinebdigital.com>';
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        subject: params.subject,
        html: params.html,
        ...(params.text ? { text: params.text } : {}),
        reply_to: params.replyTo || 'hello@vinebdigital.com',
      }),
    });
    if (!res.ok) {
      const txt = await res.text();
      const reason = `Resend HTTP ${res.status}: ${txt.slice(0, 120)}`;
      await logEmail('failed', reason);
      return { ok: false, reason };
    }
    await logEmail('sent');
    return { ok: true };
  } catch (err) {
    const reason = err instanceof Error ? err.message : 'Resend fetch failed';
    await logEmail('failed', reason);
    return { ok: false, reason };
  }
}

export async function sendTelegramAlert(text: string): Promise<DeliveryResult> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return { ok: false, skipped: true, reason: 'TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID missing' };
  }
  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    });
    if (!res.ok) {
      return { ok: false, reason: `Telegram HTTP ${res.status}` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: err instanceof Error ? err.message : 'Telegram error' };
  }
}

export async function sendWhatsAppCloudTemplate(params: {
  toPhone: string;
  templateName: string;
  bodyParams?: string[];
}): Promise<DeliveryResult> {
  const token = process.env.WHATSAPP_CLOUD_TOKEN;
  const phoneNumberId = process.env.WHATSAPP_PHONE_NUMBER_ID;
  if (!token || !phoneNumberId) {
    return {
      ok: false,
      skipped: true,
      reason: 'Meta WhatsApp Cloud API credentials not configured',
    };
  }
  const cleanPhone = params.toPhone.replace(/[^\d]/g, '');
  try {
    const res = await fetch(
      `https://graph.facebook.com/v21.0/${phoneNumberId}/messages`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: cleanPhone,
          type: 'template',
          template: {
            name: params.templateName,
            language: { code: 'en' },
            ...(params.bodyParams && params.bodyParams.length > 0
              ? {
                  components: [
                    {
                      type: 'body',
                      parameters: params.bodyParams.map((text) => ({ type: 'text', text })),
                    },
                  ],
                }
              : {}),
          },
        }),
      }
    );
    if (!res.ok) {
      const txt = await res.text();
      return { ok: false, reason: `WhatsApp HTTP ${res.status}: ${txt.slice(0, 120)}` };
    }
    return { ok: true };
  } catch (err) {
    return { ok: false, reason: err instanceof Error ? err.message : 'WhatsApp error' };
  }
}

export async function createPortalNotification(params: {
  companyId: string;
  userId?: string;
  type: string;
  title: string;
  body: string;
  href?: string;
}): Promise<void> {
  if (!hasFirebaseAdminConfig()) return;
  await getAdminDb().collection('notifications').add({
    companyId: params.companyId,
    userId: params.userId || null,
    type: params.type,
    title: params.title,
    body: params.body,
    href: params.href || null,
    read: false,
    createdAt: FieldValue.serverTimestamp(),
  });
}
