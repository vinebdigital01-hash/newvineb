import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';

const patchAddonSchema = z
  .object({
    status: z
      .enum(['requested', 'approved', 'in-progress', 'completed', 'declined'])
      .optional(),
    quotedPriceInr: z.number().int().min(0).max(10000000).optional(),
    adminNote: z.string().trim().max(500).optional(),
    syncToServices: z.boolean().optional(),
  })
  .strict();

const STATUS_LABEL: Record<string, string> = {
  requested: 'Pending Review',
  approved: 'Approved',
  'in-progress': 'In Progress',
  completed: 'Completed',
  declined: 'Declined',
};

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  let user;
  try {
    user = await requireRole(['owner', 'manager', 'sales']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const { id } = await context.params;
  if (!id || id.length > 120) {
    return NextResponse.json({ error: 'INVALID_ID' }, { status: 400 });
  }

  let parsed;
  try {
    parsed = patchAddonSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }

  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const db = getAdminDb();
  const addonRef = db.collection('service_addons').doc(id);
  const addonSnap = await addonRef.get();
  if (!addonSnap.exists) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }

  const existing = addonSnap.data() as Record<string, unknown>;
  const companyId = String(existing.companyId || '');
  const projectName = String(existing.projectName || 'Project');
  const serviceName = String(existing.serviceName || 'Add-On Service');
  const serviceRef = String(existing.serviceRef || 'website-development');
  const billingModel = String(existing.billingModel || 'One-Time');
  const prevPrice = Number(existing.quotedPriceInr || 0);
  const prevStatus = String(existing.status || 'requested');
  const existingLinkedId =
    typeof existing.linkedServiceId === 'string' && existing.linkedServiceId
      ? existing.linkedServiceId
      : null;

  // Enforce RBAC for quoted INR pricing edits
  const isPriceChanging =
    typeof parsed.data.quotedPriceInr === 'number' &&
    parsed.data.quotedPriceInr !== prevPrice;
  if (isPriceChanging && user.role !== 'owner' && user.role !== 'sales') {
    return NextResponse.json(
      { error: 'PRICE_EDIT_FORBIDDEN', message: 'Only owner or sales can update pricing.' },
      { status: 403 }
    );
  }

  const nextStatus = parsed.data.status || prevStatus;
  const nextPrice =
    typeof parsed.data.quotedPriceInr === 'number'
      ? parsed.data.quotedPriceInr
      : prevPrice;
  const nextAdminNote =
    typeof parsed.data.adminNote === 'string'
      ? parsed.data.adminNote || null
      : existing.adminNote ?? null;

  const now = FieldValue.serverTimestamp();
  let linkedServiceId = existingLinkedId;

  // Optionally sync approved / active add-on into client's Active Services list
  if (
    parsed.data.syncToServices &&
    (nextStatus === 'approved' || nextStatus === 'in-progress') &&
    !linkedServiceId &&
    companyId
  ) {
    const dupServiceSnap = await db
      .collection('services')
      .where('companyId', '==', companyId)
      .where('sourceAddonId', '==', id)
      .limit(1)
      .get();

    if (!dupServiceSnap.empty) {
      linkedServiceId = dupServiceSnap.docs[0].id;
    } else {
      const serviceDocRef = await db.collection('services').add({
        companyId,
        serviceRef,
        name: serviceName,
        billingModel,
        valueInr: nextPrice,
        status: 'active',
        sourceAddonId: id,
        projectId: String(existing.projectId || ''),
        createdAt: now,
        updatedAt: now,
      });
      linkedServiceId = serviceDocRef.id;
    }
  } else if (linkedServiceId && nextStatus === 'declined') {
    await db
      .collection('services')
      .doc(linkedServiceId)
      .update({ status: 'cancelled', updatedAt: now })
      .catch(() => {});
  } else if (linkedServiceId && isPriceChanging) {
    await db
      .collection('services')
      .doc(linkedServiceId)
      .update({ valueInr: nextPrice, updatedAt: now })
      .catch(() => {});
  }

  await addonRef.update({
    status: nextStatus,
    quotedPriceInr: nextPrice,
    adminNote: nextAdminNote,
    linkedServiceId,
    updatedAt: now,
  });

  if (companyId) {
    const statusLabel = STATUS_LABEL[nextStatus] || nextStatus;
    const bodyText =
      typeof nextAdminNote === 'string' && nextAdminNote.length > 0
        ? `${serviceName} on ${projectName} is now ${statusLabel}. Note: ${nextAdminNote}`
        : `${serviceName} on ${projectName} is now ${statusLabel}.`;

    await db.collection('notifications').add({
      companyId,
      title: `Add-On Update: ${statusLabel}`,
      body: bodyText,
      href: '/portal/projects',
      read: false,
      createdAt: now,
    });
  }

  await db.collection('activities').add({
    companyId,
    actorId: user.uid,
    action: 'addon_updated',
    entity: 'service_addon',
    meta: {
      addonId: id,
      status: nextStatus,
      serviceName,
      synced: Boolean(linkedServiceId),
    },
    createdAt: now,
  });

  return NextResponse.json({
    ok: true,
    status: nextStatus,
    linkedServiceId,
  });
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  let user;
  try {
    user = await requireRole(['owner']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const { id } = await context.params;
  if (!id || id.length > 120) {
    return NextResponse.json({ error: 'INVALID_ID' }, { status: 400 });
  }

  const db = getAdminDb();
  const addonRef = db.collection('service_addons').doc(id);
  const snap = await addonRef.get();
  if (!snap.exists) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }

  const companyId = String(snap.data()?.companyId || '');
  const serviceName = String(snap.data()?.serviceName || '');

  await addonRef.delete();

  await db.collection('activities').add({
    companyId,
    actorId: user.uid,
    action: 'addon_deleted',
    entity: 'service_addon',
    meta: { addonId: id, serviceName },
    createdAt: FieldValue.serverTimestamp(),
  });

  return NextResponse.json({ ok: true });
}
