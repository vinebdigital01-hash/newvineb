import { NextResponse, type NextRequest } from 'next/server';
import { z } from 'zod';
import { verifySessionUser } from '@/lib/auth';
import { hasFirebaseAdminConfig } from '@/lib/firebase-admin';
import {
  PORTAL_FILE_CATEGORIES,
  PORTAL_FILE_MAX_BYTES,
  buildStorageKey,
  createSignedUploadUrl,
  extractSafeExtension,
  hasStorageBucketConfig,
  isValidMimeForExtension,
  sanitizeDisplayFileName,
} from '@/lib/portal-files';
import { checkRateLimit } from '@/lib/rate-limit';
import { verifySameOrigin } from '@/lib/validate';

const uploadUrlSchema = z
  .object({
    fileName: z.string().trim().min(1).max(160),
    contentType: z.string().trim().min(3).max(120),
    sizeBytes: z.number().int().positive().max(PORTAL_FILE_MAX_BYTES),
    category: z.enum(PORTAL_FILE_CATEGORIES).default('brand-assets'),
  })
  .strict();

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: 'INVALID_ORIGIN' }, { status: 403 });
  }

  const user = await verifySessionUser();
  if (!user || !user.companyId) {
    return NextResponse.json({ error: 'UNAUTHORIZED' }, { status: 401 });
  }
  if (!hasFirebaseAdminConfig() || !hasStorageBucketConfig()) {
    return NextResponse.json(
      {
        error: 'STORAGE_NOT_CONFIGURED',
        message: 'Private file storage is not enabled yet. Please ask admin to configure NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET.',
      },
      { status: 503 }
    );
  }

  const rl = await checkRateLimit(`portal:upload-url:${user.uid}`, 20, 300);
  if (!rl.allowed) {
    return NextResponse.json({ error: 'RATE_LIMITED' }, { status: 429 });
  }

  let parsed;
  try {
    parsed = uploadUrlSchema.safeParse(await request.json());
  } catch {
    return NextResponse.json({ error: 'INVALID_JSON' }, { status: 400 });
  }
  if (!parsed.success) {
    return NextResponse.json(
      { error: 'VALIDATION_ERROR', message: 'Invalid file metadata or file exceeds 25 MB.' },
      { status: 400 }
    );
  }

  const ext = extractSafeExtension(parsed.data.fileName);
  if (!ext) {
    return NextResponse.json(
      {
        error: 'UNSUPPORTED_FILE_TYPE',
        message: 'Allowed formats: PDF, PNG, JPG, WEBP, DOCX, XLSX, CSV, TXT, ZIP.',
      },
      { status: 400 }
    );
  }
  if (!isValidMimeForExtension(ext, parsed.data.contentType)) {
    return NextResponse.json(
      { error: 'MIME_MISMATCH', message: 'File MIME type does not match its extension.' },
      { status: 400 }
    );
  }

  const storageKey = buildStorageKey(user.companyId, ext);
  const safeName = sanitizeDisplayFileName(parsed.data.fileName);

  try {
    const uploadUrl = await createSignedUploadUrl(storageKey, parsed.data.contentType);
    return NextResponse.json({
      ok: true,
      uploadUrl,
      storageKey,
      safeName,
    });
  } catch (err) {
    console.error('[portal/files/upload-url] Error creating signed URL:', err);
    return NextResponse.json({ error: 'UPLOAD_INIT_FAILED' }, { status: 500 });
  }
}
