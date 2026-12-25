import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import {
  createPortalNotification,
  sendResendEmail,
  sendTelegramAlert,
} from '@/lib/notifications';

function toMillis(val: unknown): number | null {
  if (!val) return null;
  if (typeof val === 'string') {
    const ms = Date.parse(val);
    return Number.isNaN(ms) ? null : ms;
  }
  if (typeof val === 'object' && val !== null && 'toDate' in val) {
    const d = (val as { toDate: () => Date }).toDate();
    return d.getTime();
  }
  return null;
}

async function runAutomations(triggeredBy: string) {
  if (!hasFirebaseAdminConfig()) {
    return { ok: false, error: 'Firebase Admin not configured.' };
  }

  try {
    const db = getAdminDb();
    const nowMs = Date.now();
    const oneDayMs = 24 * 60 * 60 * 1000;
    const threeDaysMs = 3 * oneDayMs;
    const sevenDaysMs = 7 * oneDayMs;
    const twoDaysMs = 2 * oneDayMs;

    let overdueMarked = 0;
    let remindersSent = 0;
    let dripsSent = 0;
    let pendingUtrsNotified = 0;
    const errors: string[] = [];

    const [invoicesSnap, companiesSnap, pendingPaymentsSnap, leadsSnap] = await Promise.all([
      db.collection('invoices').limit(200).get(),
      db.collection('companies').limit(200).get(),
      db.collection('payments').where('status', '==', 'submitted').limit(50).get(),
      db.collection('leads').limit(200).get(),
    ]);

    const companyMap = new Map<
      string,
      { name: string; email?: string; automationsPaused: boolean }
    >();
    for (const doc of companiesSnap.docs) {
      const d = doc.data() as Record<string, unknown>;
      companyMap.set(doc.id, {
        name: String(d.name || 'Client'),
        email: typeof d.email === 'string' ? d.email : undefined,
        automationsPaused: Boolean(d.automationsPaused),
      });
    }

    for (const invDoc of invoicesSnap.docs) {
      const inv = invDoc.data() as Record<string, unknown>;
      const status = String(inv.status || 'sent');
      if (status === 'paid' || status === 'cancelled' || status === 'draft') continue;

      const dueMs = toMillis(inv.dueDate);
      if (!dueMs) continue;

      const lastReminderMs = toMillis(inv.lastReminderAt);
      const recentlyReminded = lastReminderMs !== null && nowMs - lastReminderMs < twoDaysMs;

      const companyId = String(inv.companyId || '');
      const company = companyMap.get(companyId);
      const invNumber = String(inv.number || invDoc.id);
      const total = Number(inv.total || 0);
      const paidAmount = Number(inv.paidAmount || 0);
      const balance = Math.max(0, total - paidAmount);

      const isOverdue = dueMs < nowMs;
      const isDueSoon = !isOverdue && dueMs - nowMs <= threeDaysMs;

      if (isOverdue && status !== 'overdue') {
        await invDoc.ref.update({
          status: 'overdue',
          updatedAt: FieldValue.serverTimestamp(),
        });
        overdueMarked += 1;
      }

      if (company?.automationsPaused) continue;

      if ((isOverdue || isDueSoon) && !recentlyReminded && balance > 0) {
        const label = isOverdue ? 'Overdue' : 'Due Soon';
        await createPortalNotification({
          companyId,
          type: 'invoice_reminder',
          title: `${label}: Invoice ${invNumber}`,
          body: `Balance of INR ${balance.toLocaleString('en-IN')} is ${
            isOverdue ? 'overdue' : 'due within 3 days'
          }. Pay via UPI QR or Bank Transfer.`,
          href: `/portal/invoices/${invDoc.id}`,
        });

        if (company?.email) {
          const res = await sendResendEmail({
            to: company.email,
            subject: `${label}: Invoice ${invNumber} (INR ${balance.toLocaleString('en-IN')})`,
            logMeta: {
              template: isOverdue ? 'invoice_overdue' : 'invoice_due_soon',
              companyId,
            },
            html: `
              <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#0f172a">
                <h2 style="margin-bottom:8px">${label}: Invoice ${invNumber}</h2>
                <p>Hi ${company.name},</p>
                <p>Your invoice <strong>${invNumber}</strong> has an open balance of <strong>INR ${balance.toLocaleString(
              'en-IN'
            )}</strong>.</p>
                <p>You can pay instantly with zero gateway fees using UPI QR or Bank Transfer in your Client Portal:</p>
                <p style="margin:20px 0">
                  <a href="https://vinebdigital.com/portal/invoices/${invDoc.id}" style="background:#0891b2;color:#fff;padding:10px 18px;border-radius:8px;text-decoration:none;font-weight:600">
                    View &amp; Pay Invoice
                  </a>
                </p>
                <p style="color:#64748b;font-size:12px">Vine B Digital | Ghaziabad, Delhi NCR</p>
              </div>
            `,
          });
          if (!res.ok && !res.skipped && res.reason) {
            errors.push(`Resend (${invNumber}): ${res.reason}`);
          }
        }

        await invDoc.ref.update({
          lastReminderAt: FieldValue.serverTimestamp(),
        });
        remindersSent += 1;
      }
    }

    // Day 1 / Day 3 / Day 7 Lead Drip Runner
    for (const leadDoc of leadsSnap.docs) {
      const lead = leadDoc.data() as Record<string, unknown>;
      const stage = String(lead.stage || lead.status || 'new').toLowerCase();
      if (stage !== 'new' && stage !== 'contacted') continue;
      if (Boolean(lead.dripPaused)) continue;

      const email = typeof lead.email === 'string' ? lead.email.trim() : '';
      if (!email || !email.includes('@')) continue;

      const createdMs = toMillis(lead.createdAt) ?? toMillis(lead.clientTimestamp);
      if (!createdMs) continue;

      const ageMs = nowMs - createdMs;
      const currentDripStage = Number(lead.dripStage || 0);
      const name = String(lead.name || 'there');
      const service = String(lead.service || 'Digital Growth');

      let nextStage: 1 | 2 | 3 | null = null;
      let subject = '';
      let bodyHtml = '';

      if (currentDripStage === 0 && ageMs >= oneDayMs) {
        nextStage = 1;
        subject = `Quick portfolio + 48h audit for your ${service} plan`;
        bodyHtml = `
          <p>Hi ${name},</p>
          <p>Following up on your recent inquiry with Vine B Digital for <strong>${service}</strong>.</p>
          <p>You can explore our 14 live client builds and interactive demos here: <a href="https://vinebdigital.com/projects">vinebdigital.com/projects</a>.</p>
          <p>Reply to this email with your website or brand name and our engineering team will send a 3-point speed &amp; conversion audit at no cost.</p>
        `;
      } else if (currentDripStage === 1 && ageMs >= threeDaysMs) {
        nextStage = 2;
        subject = `How Delhi NCR brands cut load times & double WhatsApp leads`;
        bodyHtml = `
          <p>Hi ${name},</p>
          <p>Most businesses we speak with in Delhi NCR lose 40%+ of paid and organic clicks on slow templates or unverified Google Profiles.</p>
          <p>See our transparent INR packages and deliverables: <a href="https://vinebdigital.com/our-services">vinebdigital.com/our-services</a>.</p>
        `;
      } else if (currentDripStage === 2 && ageMs >= sevenDaysMs) {
        nextStage = 3;
        subject = `Final check-in: 15-min strategy slot for ${name}`;
        bodyHtml = `
          <p>Hi ${name},</p>
          <p>Just a quick final note in case you are still planning your <strong>${service}</strong> rollout this month.</p>
          <p>Book a quick 15-min call directly here: <a href="https://vinebdigital.com/contact-us/call">vinebdigital.com/contact-us/call</a>.</p>
        `;
      }

      if (nextStage) {
        const res = await sendResendEmail({
          to: email,
          subject,
          logMeta: {
            template: `lead_drip_day_${nextStage === 1 ? '1' : nextStage === 2 ? '3' : '7'}`,
            leadId: leadDoc.id,
          },
          html: `
            <div style="font-family:sans-serif;max-width:560px;margin:0 auto;color:#0f172a">
              ${bodyHtml}
              <p style="color:#64748b;font-size:12px;margin-top:20px">Neeraj Kumar | Vine B Digital | Ghaziabad, Delhi NCR</p>
            </div>
          `,
        });

        if (res.ok) {
          await leadDoc.ref.update({
            dripStage: nextStage,
            lastDripAt: FieldValue.serverTimestamp(),
          });
          dripsSent += 1;
        } else if (!res.skipped && res.reason) {
          errors.push(`Drip (${email}): ${res.reason}`);
        }
      }
    }

    if (pendingPaymentsSnap.size > 0) {
      const tg = await sendTelegramAlert(
        `Daily Digest: ${pendingPaymentsSnap.size} payment UTR(s) waiting for verification at https://vinebdigital.com/admin/payments`
      );
      if (tg.ok) {
        pendingUtrsNotified = pendingPaymentsSnap.size;
      }
    }

    const summary = {
      triggeredBy,
      overdueMarked,
      remindersSent,
      dripsSent,
      pendingUtrsNotified,
      errors,
      runAt: FieldValue.serverTimestamp(),
    };

    await db.collection('automationLogs').add(summary);

    return {
      ok: true,
      overdueMarked,
      remindersSent,
      dripsSent,
      pendingUtrsNotified,
      errors,
    };
  } catch (err) {
    console.error('[api/cron/run-automations] Failed:', err);
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Automation run failed',
    };
  }
}

function isCronAuthorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret) return false;
  const authHeader = req.headers.get('authorization');
  return authHeader === `Bearer ${secret}`;
}

export async function GET(req: NextRequest) {
  if (!isCronAuthorized(req)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const result = await runAutomations('vercel-cron');
  return NextResponse.json(result, { status: result.ok ? 200 : 500 });
}

export async function POST(req: NextRequest) {
  if (isCronAuthorized(req)) {
    const result = await runAutomations('cron-post');
    return NextResponse.json(result, { status: result.ok ? 200 : 500 });
  }
  let owner;
  try {
    owner = await requireRole(['owner']);
  } catch {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }
  const result = await runAutomations(`manual:${owner.email}`);
  return NextResponse.json(result, { status: result.ok ? 200 : 500 });
}
