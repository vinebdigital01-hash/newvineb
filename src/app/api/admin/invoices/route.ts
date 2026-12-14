import { NextResponse, type NextRequest } from 'next/server';
import { FieldValue } from 'firebase-admin/firestore';
import { z } from 'zod';
import { requireRole } from '@/lib/auth';
import { getAdminDb } from '@/lib/firebase-admin';
import { verifySameOrigin } from '@/lib/validate';

const createInvoiceSchema = z
  .object({
    companyId: z.string().min(1).max(128),
    title: z.string().trim().min(2).max(160),
    subtotal: z.number().int().min(100).max(50000000),
    gstRate: z.number().min(0).max(28).default(0),
    dueDays: z.number().int().min(0).max(90).default(7),
  })
  .strict();

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  let user;
  try {
    user = await requireRole(['owner']);
  } catch {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  let parsed;
  try {
    parsed = createInvoiceSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }

  if (!parsed.success) {
    return NextResponse.json({ error: 'VALIDATION_ERROR' }, { status: 400 });
  }

  const d = parsed.data;
  const total = Math.round(d.subtotal * (1 + d.gstRate / 100));
  const number = `VB-${new Date().getFullYear()}-${String(Math.floor(1000 + Math.random() * 9000))}`;

  const db = getAdminDb();
  const ref = await db.collection('invoices').add({
    companyId: d.companyId,
    number,
    title: d.title,
    subtotal: d.subtotal,
    gstRate: d.gstRate,
    total,
    status: 'sent',
    dueDate: new Date(Date.now() + d.dueDays * 86400000).toISOString(),
    createdBy: user.uid,
    createdAt: FieldValue.serverTimestamp(),
  });

  await db.collection('activities').add({
    companyId: d.companyId,
    actorId: user.uid,
    action: 'invoice_created',
    entity: 'invoice',
    meta: { invoiceId: ref.id, number, total },
    createdAt: FieldValue.serverTimestamp(),
  });

  return NextResponse.json({ ok: true, id: ref.id, number, total });
}
