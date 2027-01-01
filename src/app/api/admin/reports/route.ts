import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';
import { FieldValue } from 'firebase-admin/firestore';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';
import { createPortalNotification, sendResendEmail } from '@/lib/notifications';

const CreateReportSchema = z.object({
  companyId: z.string().min(1),
  month: z.string().trim().min(3).max(40),
  source: z.string().trim().min(2).max(60).default('GSC + GA4'),
  clicks: z.number().int().nonnegative(),
  impressions: z.number().int().nonnegative(),
  sessions: z.number().int().nonnegative().optional(),
  summary: z.string().trim().max(2000).optional(),
  topQueries: z
    .array(
      z.object({
        query: z.string().trim().min(1),
        clicks: z.number().int().nonnegative(),
        position: z.number().nonnegative(),
      })
    )
    .optional(),
});

export async function POST(req: NextRequest) {
  if (!verifySameOrigin(req)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }
  let user;
  try {
    user = await requireRole(['owner', 'manager']);
  } catch {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  try {
    const body = await req.json();
    const parsed = CreateReportSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: 'Invalid report data.' }, { status: 400 });
    }

    const db = getAdminDb();
    const { companyId, month, source, clicks, impressions, sessions, summary, topQueries } =
      parsed.data;

    const compSnap = await db.collection('companies').doc(companyId).get();
    const comp = compSnap.exists ? (compSnap.data() as Record<string, unknown>) : {};
    const compName = String(comp.name || 'Client');
    const compEmail = typeof comp.email === 'string' ? comp.email : undefined;

    const ref = await db.collection('reports').add({
      companyId,
      month,
      source,
      clicks,
      impressions,
      sessions: typeof sessions === 'number' ? sessions : null,
      summary: summary || null,
      topQueries: topQueries || [],
      publishedBy: user.email,
      createdAt: FieldValue.serverTimestamp(),
    });

    await createPortalNotification({
      companyId,
      type: 'report_published',
      title: `Monthly Report Ready: ${month}`,
      body: `${clicks.toLocaleString('en-IN')} clicks and ${impressions.toLocaleString(
        'en-IN'
      )} impressions published in your portal.`,
      href: '/portal/reports',
    });

    if (compEmail) {
      await sendResendEmail({
        to: compEmail,
        subject: `Monthly Performance Report (${month}) - ${compName}`,
        logMeta: { template: 'monthly_report_ready', companyId },
        html: `
          <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#0f172a">
            <h2>${month} Performance Report Ready</h2>
            <p>Hi ${compName},</p>
            <p>Your ${source} report for <strong>${month}</strong> is now live in your Client Portal:</p>
            <ul>
              <li>Organic Clicks: <strong>${clicks.toLocaleString('en-IN')}</strong></li>
              <li>Impressions: <strong>${impressions.toLocaleString('en-IN')}</strong></li>
              ${
                typeof sessions === 'number'
                  ? `<li>GA4 Sessions: <strong>${sessions.toLocaleString('en-IN')}</strong></li>`
                  : ''
              }
            </ul>
            ${summary ? `<p>${summary}</p>` : ''}
            <p style="margin:20px 0">
              <a href="https://vinebdigital.com/portal/reports" style="background:#0891b2;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600">
                View Full Report
              </a>
            </p>
          </div>
        `,
      });
    }

    return NextResponse.json({ ok: true, id: ref.id });
  } catch (err) {
    console.error('[api/admin/reports] Error:', err);
    return NextResponse.json({ error: 'Failed to publish report.' }, { status: 500 });
  }
}
