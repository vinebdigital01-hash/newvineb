import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import { sendTelegramAlert } from '@/lib/notifications';
import { getQuickBuyPack } from '@/lib/quick-buy-catalog';
import { verifySameOrigin } from '@/lib/validate';

const orderSchema = z
  .object({
    packId: z.string().trim().min(1).max(80),
    notes: z.string().trim().max(500).optional(),
  })
  .strict();

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const user = await verifySessionUser();
  if (!user || !user.companyId) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }

  let parsed;
  try {
    parsed = orderSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const pack = getQuickBuyPack(parsed.data.packId);
  if (!pack) {
    return NextResponse.json({ error: 'PACK_NOT_FOUND' }, { status: 404 });
  }

  const db = getAdminDb();
  const [compSnap, projSnap] = await Promise.all([
    db.collection('companies').doc(user.companyId).get(),
    db.collection('projects').where('companyId', '==', user.companyId).limit(1).get(),
  ]);

  const companyName = compSnap.exists ? String(compSnap.data()?.name || 'Client') : 'Client';
  const projectId = projSnap.empty ? '' : projSnap.docs[0].id;
  const projectName = projSnap.empty ? 'Sprint Pack Order' : String(projSnap.docs[0].data()?.name || 'Sprint Pack');

  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  const invNumber = `INV-QB-${suffix}`;
  const dueDateIso = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString();

  // Authoritative server-side price from QUICK_BUY_PACKS (never trusts client amounts)
  const addonRef = await db.collection('service_addons').add({
    companyId: user.companyId,
    companyName,
    projectId,
    projectName,
    serviceRef: pack.serviceRef,
    serviceName: pack.name,
    billingModel: 'Quick-Buy Sprint',
    quotedPriceInr: pack.priceInr,
    notes: parsed.data.notes || pack.tagline,
    status: 'approved',
    requestedByUid: user.uid,
    requestedByName: user.name || user.email,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });

  const invoiceRef = await db.collection('invoices').add({
    companyId: user.companyId,
    number: invNumber,
    title: `${pack.name} (Quick-Buy Sprint)`,
    items: [
      {
        description: `${pack.name} - ${pack.turnaround}`,
        qty: 1,
        rate: pack.priceInr,
      },
    ],
    subtotal: pack.priceInr,
    gstRate: 0,
    total: pack.priceInr,
    paidAmount: 0,
    status: 'sent',
    dueDate: dueDateIso,
    addonId: addonRef.id,
    createdAt: FieldValue.serverTimestamp(),
    updatedAt: FieldValue.serverTimestamp(),
  });

  await db.collection('activities').add({
    companyId: user.companyId,
    actorId: user.uid,
    action: 'quick_buy_ordered',
    entity: 'invoice',
    meta: { packId: pack.id, invNumber, total: pack.priceInr },
    createdAt: FieldValue.serverTimestamp(),
  });

  void sendTelegramAlert(
    `Quick-Buy Order: ${companyName} ordered "${pack.name}" (INR ${pack.priceInr.toLocaleString('en-IN')}). Invoice ${invNumber}.`
  );

  return NextResponse.json({
    ok: true,
    addonId: addonRef.id,
    invoiceId: invoiceRef.id,
    invNumber,
  });
}
