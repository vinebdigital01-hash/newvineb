import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { createPortalNotification } from '@/lib/notifications';
import { verifySameOrigin } from '@/lib/validate';

const updateProjectSchema = z
  .object({
    stage: z.enum(['Discovery', 'Design', 'Development', 'Review', 'Live']),
    progressPct: z.number().int().min(0).max(100),
    progressNote: z.string().trim().max(500).optional(),
    completedDeliverables: z.array(z.string().trim().min(1).max(160)).max(30).optional(),
    remainingDeliverables: z.array(z.string().trim().min(1).max(160)).max(30).optional(),
    totalScopeInr: z.number().int().min(0).max(50000000).optional(),
    paidAmountInr: z.number().int().min(0).max(50000000).optional(),
    remainingAmountInr: z.number().int().min(0).max(50000000).optional(),
    paymentDripEnabled: z.boolean().optional(),
    maxRevisions: z.number().int().min(0).max(50).optional(),
    revisionsUsed: z.number().int().min(0).max(50).optional(),
    stagingUrl: z
      .string()
      .trim()
      .max(500)
      .refine((v) => v === '' || /^https?:\/\//i.test(v), 'Staging URL must start with http:// or https://')
      .optional(),
    previewImageUrl: z
      .string()
      .trim()
      .max(500)
      .refine((v) => v === '' || /^https?:\/\//i.test(v), 'Preview image URL must start with http:// or https://')
      .optional(),
    walkthroughVideoUrl: z
      .string()
      .trim()
      .max(500)
      .refine((v) => v === '' || /^https?:\/\//i.test(v), 'Video URL must start with http:// or https://')
      .optional(),
    notifyClient: z.boolean().default(true),
  })
  .strict();

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  let user;
  try {
    user = await requireRole(['owner', 'manager', 'developer']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const { id } = await context.params;
  let parsed;
  try {
    parsed = updateProjectSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const db = getAdminDb();
  const ref = db.collection('projects').doc(id);
  const snap = await ref.get();
  if (!snap.exists) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }

  const existing = snap.data() as Record<string, unknown>;
  const companyId = String(existing.companyId || '');
  const projectName = String(existing.name || 'Ongoing Project');
  const d = parsed.data;
  const remainingPct = Math.max(0, 100 - d.progressPct);

  const updates: Record<string, unknown> = {
    stage: d.stage,
    progressPct: d.progressPct,
    progressNote: d.progressNote || '',
    updatedAt: FieldValue.serverTimestamp(),
  };

  if (d.completedDeliverables !== undefined) {
    updates.completedDeliverables = d.completedDeliverables;
  }
  if (d.remainingDeliverables !== undefined) {
    updates.remainingDeliverables = d.remainingDeliverables;
  }
  if (d.completedDeliverables !== undefined || d.remainingDeliverables !== undefined) {
    const done = d.completedDeliverables ?? [];
    const left = d.remainingDeliverables ?? [];
    updates.deliverables = [...done, ...left];
  }
  if (d.totalScopeInr !== undefined) updates.totalScopeInr = d.totalScopeInr;
  if (d.paidAmountInr !== undefined) updates.paidAmountInr = d.paidAmountInr;
  if (d.remainingAmountInr !== undefined) {
    updates.remainingAmountInr = d.remainingAmountInr;
  } else if (d.totalScopeInr !== undefined && d.paidAmountInr !== undefined) {
    updates.remainingAmountInr = Math.max(0, d.totalScopeInr - d.paidAmountInr);
  }
  if (d.paymentDripEnabled !== undefined) {
    updates.paymentDripEnabled = d.paymentDripEnabled;
    if (d.paymentDripEnabled && !existing.paymentDripStartedAt) {
      updates.paymentDripStartedAt = FieldValue.serverTimestamp();
    }
  }
  if (d.maxRevisions !== undefined) updates.maxRevisions = d.maxRevisions;
  if (d.revisionsUsed !== undefined) updates.revisionsUsed = d.revisionsUsed;
  if (d.stagingUrl !== undefined) updates.stagingUrl = d.stagingUrl || null;
  if (d.previewImageUrl !== undefined) updates.previewImageUrl = d.previewImageUrl || null;
  if (d.walkthroughVideoUrl !== undefined) updates.walkthroughVideoUrl = d.walkthroughVideoUrl || null;

  await ref.update(updates);

  await db.collection('activities').add({
    companyId,
    actorId: user.uid,
    action: 'project_progress_updated',
    entity: 'project',
    meta: { projectId: id, stage: d.stage, progressPct: d.progressPct, remainingPct },
    createdAt: FieldValue.serverTimestamp(),
  });

  if (d.notifyClient && companyId) {
    await createPortalNotification({
      companyId,
      type: 'progress_updated',
      title: `${projectName}: ${d.progressPct}% done (${remainingPct}% left)`,
      body: d.progressNote
        ? `Stage: ${d.stage}. ${d.progressNote}`
        : `Stage moved to ${d.stage}. Open Projects to track completed and remaining work.`,
      href: '/portal/projects',
    });
  }

  return NextResponse.json({
    ok: true,
    stage: d.stage,
    progressPct: d.progressPct,
    remainingPct,
  });
}
