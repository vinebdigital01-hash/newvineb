import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { buildRevisionNotificationEmail } from '@/lib/email-templates';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { createPortalNotification, sendResendEmail } from '@/lib/notifications';
import { SITE_CONFIG } from '@/lib/site-config';
import { verifySameOrigin } from '@/lib/validate';

const patchRevisionSchema = z
  .object({
    status: z.enum(['pending', 'in-progress', 'completed', 'declined']),
    adminNote: z.string().trim().max(1000).optional(),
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

  try {
    await requireRole(['owner', 'manager', 'developer']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const { id } = await context.params;
  let parsed;
  try {
    parsed = patchRevisionSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const db = getAdminDb();
  const revRef = db.collection('project_revisions').doc(id);
  const revSnap = await revRef.get();
  if (!revSnap.exists) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }

  const rev = revSnap.data() as Record<string, unknown>;
  const companyId = String(rev.companyId || '');
  const projectId = String(rev.projectId || '');
  const projectName = String(rev.projectName || 'Ongoing Project');
  const revisionNumber = Number(rev.revisionNumber || 1);

  await revRef.update({
    status: parsed.data.status,
    adminNote: parsed.data.adminNote || null,
    updatedAt: FieldValue.serverTimestamp(),
  });

  if (parsed.data.notifyClient && companyId) {
    await createPortalNotification({
      companyId,
      type: 'revision_updated',
      title: `Revision #${revisionNumber} ${parsed.data.status}: ${projectName}`,
      body: parsed.data.adminNote || `Status updated to ${parsed.data.status}.`,
      href: '/portal/projects',
    });

    const [companySnap, projectSnap] = await Promise.all([
      db.collection('companies').doc(companyId).get(),
      projectId ? db.collection('projects').doc(projectId).get() : Promise.resolve(null),
    ]);
    const companyEmail = companySnap.exists
      ? String(companySnap.data()?.email || '')
      : '';
    const recipientName = companySnap.exists
      ? String(companySnap.data()?.contactPerson || companySnap.data()?.name || 'Client')
      : 'Client';
    const maxRevisions =
      projectSnap?.exists && typeof projectSnap.data()?.maxRevisions === 'number'
        ? Number(projectSnap.data()?.maxRevisions)
        : 3;
    const stageDefaultPct: Record<string, number> = {
      Discovery: 15,
      Design: 35,
      Development: 65,
      Review: 85,
      Live: 100,
    };
    const projectData = projectSnap?.exists ? projectSnap.data() : undefined;
    const projectProgressPct =
      projectData && typeof projectData.progressPct === 'number'
        ? Math.max(0, Math.min(100, projectData.progressPct))
        : (stageDefaultPct[String(projectData?.stage || '')] ?? 0);

    if (companyEmail) {
      const payload = buildRevisionNotificationEmail({
        recipientName,
        projectName,
        revisionNumber,
        maxRevisions,
        status: parsed.data.status,
        whereProblem: String(rev.whereProblem || ''),
        adminNote: parsed.data.adminNote,
        portalProjectUrl: `${SITE_CONFIG.domain}/portal/projects`,
        projectProgressPct,
      });
      await sendResendEmail({
        to: companyEmail,
        subject: payload.subject,
        html: payload.html,
        text: payload.text,
        logMeta: { template: 'revision_status_update', companyId },
      });
    }
  }

  return NextResponse.json({ ok: true, status: parsed.data.status });
}
