import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import {
  createPortalNotification,
  sendResendEmail,
  sendTelegramAlert,
} from '@/lib/notifications';
import {
  buildGhostLeadFollowUpEmail,
  buildPaymentDripEmail,
} from '@/lib/email-templates';
import { isFridayIst, runWeeklyPulseDigest } from '@/lib/weekly-pulse';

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
    let projectDripsSent = 0;
    let dripsSent = 0;
    let pendingUtrsNotified = 0;
    let weeklyPulsesSent = 0;
    const errors: string[] = [];

    const [invoicesSnap, companiesSnap, pendingPaymentsSnap, leadsSnap, projectsSnap] =
      await Promise.all([
        db.collection('invoices').limit(200).get(),
        db.collection('companies').limit(200).get(),
        db.collection('payments').where('status', '==', 'submitted').limit(50).get(),
        db.collection('leads').limit(200).get(),
        db.collection('projects').limit(200).get(),
      ]);

    const companyMap = new Map<
      string,
      { name: string; contactPerson?: string; email?: string; automationsPaused: boolean }
    >();
    for (const doc of companiesSnap.docs) {
      const d = doc.data() as Record<string, unknown>;
      companyMap.set(doc.id, {
        name: String(d.name || 'Client'),
        contactPerson:
          typeof d.contactPerson === 'string' && d.contactPerson.trim()
            ? d.contactPerson.trim()
            : undefined,
        email: typeof d.email === 'string' ? d.email : undefined,
        automationsPaused: Boolean(d.automationsPaused),
      });
    }

    const remindedCompaniesThisRun = new Set<string>();
    const fourteenDaysMs = 14 * oneDayMs;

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
          const emailPayload = buildPaymentDripEmail({
            companyName: company.name,
            contactPerson: company.contactPerson,
            invNumber,
            totalAmount: total,
            paidAmount,
            remainingAmount: balance,
            stageLabel: isOverdue ? 'Overdue Balance' : 'Upcoming Due',
            portalInvoiceUrl: `https://vinebdigital.com/portal/invoices/${invDoc.id}`,
          });
          const res = await sendResendEmail({
            to: company.email,
            subject: emailPayload.subject,
            html: emailPayload.html,
            text: emailPayload.text,
            logMeta: {
              template: isOverdue ? 'invoice_overdue' : 'invoice_due_soon',
              companyId,
            },
          });
          if (!res.ok && !res.skipped && res.reason) {
            errors.push(`Resend (${invNumber}): ${res.reason}`);
          }
        }

        await invDoc.ref.update({
          lastReminderAt: FieldValue.serverTimestamp(),
        });
        remindedCompaniesThisRun.add(companyId);
        remindersSent += 1;
      }
    }

    // Project-Level Remaining Balance Auto-Drip Runner (Day 3 / Day 7 / Day 14, stops at INR 0)
    for (const projDoc of projectsSnap.docs) {
      const proj = projDoc.data() as Record<string, unknown>;
      const remaining = Number(proj.remainingAmountInr || 0);
      if (remaining <= 0 || proj.paymentDripEnabled === false) continue;

      const companyId = String(proj.companyId || '');
      const company = companyMap.get(companyId);
      if (!company || company.automationsPaused) continue;
      if (remindedCompaniesThisRun.has(companyId)) continue;

      const lastDripMs = toMillis(proj.lastPaymentDripAt);
      if (lastDripMs !== null && nowMs - lastDripMs < twoDaysMs) continue;

      const anchorMs = toMillis(proj.paymentDripStartedAt) ?? toMillis(proj.createdAt);
      if (!anchorMs) continue;

      const ageMs = nowMs - anchorMs;
      const stageNum = Number(proj.paymentDripStage || 0);
      let nextStage: 1 | 2 | 3 | null = null;
      let stageLabel: 'Friendly Reminder' | 'Upcoming Due' | 'Final Reminder' =
        'Friendly Reminder';

      if (stageNum === 0 && ageMs >= threeDaysMs) {
        nextStage = 1;
        stageLabel = 'Friendly Reminder';
      } else if (stageNum === 1 && ageMs >= sevenDaysMs) {
        nextStage = 2;
        stageLabel = 'Upcoming Due';
      } else if (stageNum === 2 && ageMs >= fourteenDaysMs) {
        nextStage = 3;
        stageLabel = 'Final Reminder';
      }

      if (!nextStage) continue;

      const projName = String(proj.name || 'Ongoing Project');
      const totalScope = Number(proj.totalScopeInr || remaining);
      const paidAmount = Number(proj.paidAmountInr || Math.max(0, totalScope - remaining));

      await createPortalNotification({
        companyId,
        type: 'payment_drip_reminder',
        title: `${stageLabel}: ${projName}`,
        body: `Remaining project balance of INR ${remaining.toLocaleString('en-IN')}. View invoices inside your portal to pay via UPI QR or Bank Transfer.`,
        href: '/portal/invoices',
      });

      if (company.email) {
        const emailPayload = buildPaymentDripEmail({
          companyName: company.name,
          contactPerson: company.contactPerson,
          invNumber: projName,
          totalAmount: totalScope,
          paidAmount,
          remainingAmount: remaining,
          stageLabel,
          portalInvoiceUrl: 'https://vinebdigital.com/portal/invoices',
        });
        const res = await sendResendEmail({
          to: company.email,
          subject: emailPayload.subject,
          html: emailPayload.html,
          text: emailPayload.text,
          logMeta: {
            template: `project_payment_drip_stage_${nextStage}`,
            companyId,
          },
        });
        if (!res.ok && !res.skipped && res.reason) {
          errors.push(`ProjectDrip (${projName}): ${res.reason}`);
        }
      }

      await projDoc.ref.update({
        paymentDripStage: nextStage,
        lastPaymentDripAt: FieldValue.serverTimestamp(),
      });
      remindedCompaniesThisRun.add(companyId);
      projectDripsSent += 1;
    }

    // Approval-Gated Lead Follow-Up Drip Runner (NEVER sends emails without explicit admin approval!)
    for (const leadDoc of leadsSnap.docs) {
      const lead = leadDoc.data() as Record<string, unknown>;
      const stage = String(lead.stage || lead.status || 'new').toLowerCase();
      if (stage !== 'new' && stage !== 'contacted') continue;
      if (Boolean(lead.dripPaused)) continue;
      if (!Boolean(lead.followUpApproved)) continue;

      const email = typeof lead.email === 'string' ? lead.email.trim() : '';
      if (!email || !email.includes('@')) continue;

      const createdMs = toMillis(lead.createdAt) ?? toMillis(lead.clientTimestamp);
      if (!createdMs) continue;

      const ageMs = nowMs - createdMs;
      const currentDripStage = Number(lead.dripStage || 0);
      const name = String(lead.name || 'there');
      const service = String(lead.service || 'Digital Growth');

      let nextStage: 1 | 2 | 3 | null = null;
      if (currentDripStage === 0 && ageMs >= oneDayMs) {
        nextStage = 1;
      } else if (currentDripStage === 1 && ageMs >= threeDaysMs) {
        nextStage = 2;
      } else if (currentDripStage === 2 && ageMs >= sevenDaysMs) {
        nextStage = 3;
      }

      if (nextStage) {
        const emailPayload = buildGhostLeadFollowUpEmail({
          leadName: name,
          companyName: typeof lead.company === 'string' ? lead.company : undefined,
          serviceWanted: service,
        });
        const res = await sendResendEmail({
          to: email,
          subject: emailPayload.subject,
          html: emailPayload.html,
          text: emailPayload.text,
          logMeta: {
            template: `lead_drip_approved_day_${nextStage === 1 ? '1' : nextStage === 2 ? '3' : '7'}`,
            leadId: leadDoc.id,
          },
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

    if (isFridayIst(nowMs)) {
      const pulseRes = await runWeeklyPulseDigest({ onlyScheduledEligible: true });
      weeklyPulsesSent = pulseRes.sentCount;
      if (pulseRes.errors.length > 0) {
        errors.push(...pulseRes.errors);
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
      projectDripsSent,
      dripsSent,
      weeklyPulsesSent,
      pendingUtrsNotified,
      errors,
      runAt: FieldValue.serverTimestamp(),
    };

    await db.collection('automationLogs').add(summary);

    return {
      ok: true,
      overdueMarked,
      remindersSent,
      projectDripsSent,
      dripsSent,
      weeklyPulsesSent,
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
