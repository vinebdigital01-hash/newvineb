import { NextResponse, type NextRequest } from 'next/server';
import { verifySessionUser } from '@/lib/auth';
import { getAdminDb, hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import {
  createSignedDownloadUrl,
  isInlinePreviewable,
  isSafeHttpUrl,
} from '@/lib/portal-files';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const user = await verifySessionUser();
  if (!user || (!user.companyId && !['owner', 'manager', 'developer'].includes(user.role))) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }
  if (!hasFirebaseAdminConfig()) {
    return NextResponse.json({ error: 'SERVICE_UNAVAILABLE' }, { status: 503 });
  }

  const { id } = await context.params;
  const db = getAdminDb();
  const snap = await db.collection('documents').doc(id).get();
  if (!snap.exists) {
    return NextResponse.json({ error: 'NOT_FOUND' }, { status: 404 });
  }

  const data = snap.data() as Record<string, unknown>;
  const isStaff = ['owner', 'manager', 'developer'].includes(user.role);
  if (!isStaff && String(data.companyId || '') !== user.companyId) {
    return NextResponse.json({ error: 'FORBIDDEN' }, { status: 403 });
  }

  const mode = request.nextUrl.searchParams.get('mode') === 'inline' ? 'inline' : 'attachment';
  const title = String(data.title || 'document');
  const mimeType = typeof data.mimeType === 'string' ? data.mimeType : undefined;
  const storageKey = typeof data.storageKey === 'string' ? data.storageKey : undefined;
  const legacyUrl = typeof data.storageUrl === 'string' ? data.storageUrl : undefined;

  if (storageKey) {
    const inlineAllowed = mode === 'inline' && isInlinePreviewable(mimeType);
    try {
      const signedUrl = await createSignedDownloadUrl(storageKey, title, inlineAllowed);
      return NextResponse.json({
        ok: true,
        url: signedUrl,
        title,
        mimeType,
        previewable: isInlinePreviewable(mimeType),
      });
    } catch (err) {
      console.error('[portal/files/download] Failed to sign download URL:', err);
      return NextResponse.json({ error: 'SIGN_FAILED' }, { status: 500 });
    }
  }

  if (legacyUrl && isSafeHttpUrl(legacyUrl)) {
    return NextResponse.json({
      ok: true,
      url: legacyUrl,
      title,
      mimeType,
      previewable: isInlinePreviewable(mimeType) || /\.pdf($|\?)/i.test(legacyUrl) || /\.(png|jpe?g|webp)($|\?)/i.test(legacyUrl),
    });
  }

  return NextResponse.json({ error: 'FILE_MISSING' }, { status: 404 });
}
