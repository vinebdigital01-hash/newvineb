import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { getServiceBySlug } from '@/lib/agency-knowledge';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { sendTelegramAlert } from '@/lib/notifications';
import { checkRateLimit } from '@/lib/rate-limit';
import { verifySameOrigin } from '@/lib/validate';

const addonCreateSchema = z
  .object({
    projectId: z.string().trim().min(1, 'Project ID is required').max(120),
    serviceRef: z.string().trim().min(1, 'Service is required').max(80),
    notes: z.string().trim().max(500).optional(),
  })
  .strict();

const ACTIVE_DUPLICATE_STATUSES = new Set(['requested', 'approved', 'in-progress']);

export async function POST(request: NextRequest) {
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

  const rl = await checkRateLimit(`portal:addon:${user.uid}`, 10, 300);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  let parsed;
  try {
    parsed = addonCreateSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }

  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const service = getServiceBySlug(parsed.data.serviceRef);
  if (!service) {
    return NextResponse.json({ error: 'INVALID_SERVICE' }, { status: 400 });
  }

  const db = getAdminDb();

  // Verify project exists and belongs to the signed-in client's company
  const projectSnap = await db.collection('projects').doc(parsed.data.projectId).get();
  if (!projectSnap.exists) {
    return NextResponse.json({ error: 'PROJECT_NOT_FOUND' }, { status: 404 });
  }

  const projectData = projectSnap.data() as Record<string, unknown>;
  if (String(projectData.companyId || '') !== user.companyId) {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  const projectName = String(projectData.name || 'Ongoing Project');

  // Guard against duplicate active requests for the same project + service
  const existingSnap = await db
    .collection('service_addons')
    .where('companyId', '==', user.companyId)
    .where('projectId', '==', parsed.data.projectId)
    .where('serviceRef', '==', service.slug)
    .limit(10)
    .get();

  const hasActiveDuplicate = existingSnap.docs.some((doc) =>
    ACTIVE_DUPLICATE_STATUSES.has(String(doc.data()?.status || '').toLowerCase())
  );

  if (hasActiveDuplicate) {
    return NextResponse.json(
      { error: 'DUPLICATE_ADDON', message: 'This add-on is already requested or active on this project.' },
      { status: 409 }
    );
  }

  const companySnap = await db.collection('companies').doc(user.companyId).get();
  const companyName = companySnap.exists
    ? String(companySnap.data()?.name || 'Client Account')
    : 'Client Account';

  const now = FieldValue.serverTimestamp();
  const addonRef = await db.collection('service_addons').add({
    companyId: user.companyId,
    companyName,
    projectId: parsed.data.projectId,
    projectName,
    serviceRef: service.slug,
    serviceName: service.name,
    billingModel: service.billingModel,
    quotedPriceInr: service.startingPriceNumeric,
    notes: parsed.data.notes || null,
    adminNote: null,
    status: 'requested',
    requestedByUid: user.uid,
    requestedByName: user.name || user.email,
    linkedServiceId: null,
    createdAt: now,
    updatedAt: now,
  });

  await db.collection('activities').add({
    companyId: user.companyId,
    actorId: user.uid,
    action: 'addon_requested',
    entity: 'service_addon',
    meta: {
      addonId: addonRef.id,
      projectId: parsed.data.projectId,
      projectName,
      serviceRef: service.slug,
      serviceName: service.name,
    },
    createdAt: now,
  });

  // Non-blocking ops alert (quietly skipped if Telegram env vars are not set)
  void sendTelegramAlert(
    `New Add-On Request\nClient: ${companyName}\nProject: ${projectName}\nService: ${service.name} (${service.startingPriceInr})\nBy: ${user.name || user.email}`
  ).catch(() => {});

  return NextResponse.json({ ok: true, id: addonRef.id });
}
