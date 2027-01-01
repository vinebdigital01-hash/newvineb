import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { FieldValue } from 'firebase-admin/firestore';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';
import { createPortalNotification, sendResendEmail } from '@/lib/notifications';

const SendUpdateSchema = z.object({
  companyId: z.string().min(1),
  subject: z.string().trim().min(3).max(160),
  message: z.string().trim().min(5).max(2000),
  sendEmail: z.boolean().default(true),
});

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }
  let owner;
  try {
    owner = await requireRole(['owner']);
  } catch {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = SendUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid input.' }, { status: 400 });
    }

    const { companyId, subject, message, sendEmail } = parsed.data;
    const db = getAdminDb();
    const companySnap = await db.collection('companies').doc(companyId).get();
    if (!companySnap.exists) {
      return NextResponse.json({ error: 'Company not found.' }, { status: 404 });
    }
    const company = companySnap.data() as Record<string, unknown>;
    const email = typeof company.email === 'string' ? company.email : undefined;
    const name = String(company.name || 'Client');

    await createPortalNotification({
      companyId,
      type: 'admin_update',
      title: subject,
      body: message,
      href: '/portal/dashboard',
    });

    let emailResult: { ok: boolean; skipped?: boolean; reason?: string } = {
      ok: false,
      skipped: true,
    };

    if (sendEmail && email) {
      emailResult = await sendResendEmail({
        to: email,
        subject,
        html: `
          <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#0f172a">
            <h2 style="margin-bottom:8px">${subject}</h2>
            <p>Hi ${name},</p>
            <p style="white-space:pre-line">${message}</p>
            <p style="margin:20px 0">
              <a href="https://vinebdigital.com/portal/dashboard" style="background:#0891b2;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600">
                Open Client Portal
              </a>
            </p>
            <p style="color:#64748b;font-size:12px">Vine B Digital | Ghaziabad, Delhi NCR</p>
          </div>
        `,
      });
    }

    await db.collection('automationLogs').add({
      triggeredBy: `manual-update:${owner.email}`,
      overdueMarked: 0,
      remindersSent: emailResult.ok ? 1 : 0,
      pendingUtrsNotified: 0,
      errors: !emailResult.ok && !emailResult.skipped && emailResult.reason ? [emailResult.reason] : [],
      runAt: FieldValue.serverTimestamp(),
    });

    return NextResponse.json({ ok: true, emailSent: emailResult.ok, emailReason: emailResult.reason });
  } catch (err) {
    console.error('[api/admin/automations/send] Error:', err);
    return NextResponse.json({ error: 'Failed to send update.' }, { status: 500 });
  }
}
