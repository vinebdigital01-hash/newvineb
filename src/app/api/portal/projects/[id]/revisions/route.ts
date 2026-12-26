import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { checkRevisionScopeWithAi } from '@/lib/ai/gemini';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { sendTelegramAlert } from '@/lib/notifications';
import { checkRateLimit } from '@/lib/rate-limit';
import { verifySameOrigin } from '@/lib/validate';

const revisionCreateSchema = z
  .object({
    whereProblem: z.string().trim().min(4, 'Specify the exact page/section').max(300),
    expectedOutcome: z.string().trim().min(5, 'Describe what should happen').max(800),
    howItShouldWork: z.string().trim().min(5, 'Explain how it should look or behave').max(1200),
    justification: z.string().trim().min(12, 'Please justify this change clearly').max(1500),
  })
  .strict();

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  const user = await verifySessionUser();
  if (!user || !user.companyId) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const rl = await checkRateLimit(`portal:revision:${user.uid}`, 10, 300);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  const { id } = await context.params;
  let parsed;
  try {
    parsed = revisionCreateSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'VALIDATION_ERROR', message: parsed.error.issues[0]?.message || 'Fill all 4 fields properly.' },
      { status: 400 }
    );
  }

  const db = getAdminDb();
  const projectRef = db.collection('projects').doc(id);
  const projectSnap = await projectRef.get();
  if (!projectSnap.exists) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }

  const projectData = projectSnap.data() as Record<string, unknown>;
  if (String(projectData.companyId || '') !== user.companyId) {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  const maxRevisions = typeof projectData.maxRevisions === 'number' ? projectData.maxRevisions : 3;
  const revisionsUsed = typeof projectData.revisionsUsed === 'number' ? projectData.revisionsUsed : 0;

  if (revisionsUsed >= maxRevisions) {
    return NextResponse.json(
      {
        error: 'REVISION_LIMIT_REACHED',
        message: `All ${maxRevisions} included revision round(s) have been used. Request an add-on scope or ask admin to increase your quota.`,
      },
      { status: 409 }
    );
  }

  const revisionNumber = revisionsUsed + 1;
  const projectName = String(projectData.name || 'Ongoing Project');
  const actorName = user.name || user.email;
  const now = FieldValue.serverTimestamp();

  // Internal AI scope-creep check against signed/latest company proposal
  let proposalText = '';
  try {
    const propSnap = await db
      .collection('proposals')
      .where('companyId', '==', user.companyId)
      .limit(5)
      .get();
    const chosen =
      propSnap.docs.find((doc) => doc.data()?.status === 'signed') || propSnap.docs[0];
    const sections = chosen?.data()?.sections;
    if (Array.isArray(sections)) {
      proposalText = sections
        .map((s: { heading?: string; body?: string }) => `${s.heading || ''}: ${s.body || ''}`)
        .join('\n');
    }
  } catch {
    proposalText = '';
  }
  const scopeCheck = await checkRevisionScopeWithAi({
    projectName,
    proposalText,
    ...parsed.data,
  });

  const revRef = await db.collection('project_revisions').add({
    projectId: id,
    projectName,
    companyId: user.companyId,
    revisionNumber,
    whereProblem: parsed.data.whereProblem,
    expectedOutcome: parsed.data.expectedOutcome,
    howItShouldWork: parsed.data.howItShouldWork,
    justification: parsed.data.justification,
    scopeCheck,
    status: 'pending',
    adminNote: null,
    submittedByUid: user.uid,
    submittedByName: actorName,
    createdAt: now,
    updatedAt: now,
  });

  await projectRef.update({
    revisionsUsed: revisionNumber,
    updatedAt: now,
  });

  await db.collection('project_messages').add({
    projectId: id,
    companyId: user.companyId,
    authorUid: user.uid,
    authorRole: user.role,
    authorName: actorName,
    body: [
      `Revision #${revisionNumber}/${maxRevisions} Submitted`,
      `Where: ${parsed.data.whereProblem}`,
      `What should happen: ${parsed.data.expectedOutcome}`,
      `How: ${parsed.data.howItShouldWork}`,
      `Justification: ${parsed.data.justification}`,
    ].join('\n'),
    attachments: [],
    createdAt: now,
  });

  await db.collection('activities').add({
    companyId: user.companyId,
    actorId: user.uid,
    action: 'revision_submitted',
    entity: 'project_revision',
    meta: { projectId: id, revisionId: revRef.id, revisionNumber },
    createdAt: now,
  });

  void sendTelegramAlert(
    `New Revision #${revisionNumber}/${maxRevisions}\nProject: ${projectName}\nWhere: ${parsed.data.whereProblem}\nBy: ${actorName}`
  ).catch(() => {});

  return NextResponse.json({
    ok: true,
    revision: {
      id: revRef.id,
      projectId: id,
      revisionNumber,
      ...parsed.data,
      status: 'pending',
      submittedByName: actorName,
      createdAt: new Date().toISOString(),
    },
    revisionsUsed: revisionNumber,
    maxRevisions,
  });
}
