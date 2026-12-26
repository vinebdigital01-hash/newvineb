import crypto from 'node:crypto';
import { getAdminStorage } from './firebase-admin';

export const PORTAL_FILE_MAX_BYTES = 25 * 1024 * 1024; // 25 MB

export const ALLOWED_FILE_EXTENSIONS = new Set([
  'pdf',
  'png',
  'jpg',
  'jpeg',
  'webp',
  'docx',
  'xlsx',
  'csv',
  'txt',
  'zip',
]);

const EXT_TO_MIME: Record<string, string[]> = {
  pdf: ['application/pdf'],
  png: ['image/png'],
  jpg: ['image/jpeg'],
  jpeg: ['image/jpeg'],
  webp: ['image/webp'],
  docx: [
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/octet-stream',
  ],
  xlsx: [
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'application/octet-stream',
  ],
  csv: ['text/csv', 'application/csv', 'text/plain'],
  txt: ['text/plain'],
  zip: ['application/zip', 'application/x-zip-compressed', 'application/octet-stream'],
};

export const PORTAL_FILE_CATEGORIES = [
  'brand-assets',
  'photos-media',
  'content-copy',
  'compliance-gst',
  'deliverable',
  'attachment',
] as const;

export type PortalFileCategory = (typeof PORTAL_FILE_CATEGORIES)[number];

export function extractSafeExtension(fileName: string): string | null {
  const clean = fileName.trim().toLowerCase();
  const dot = clean.lastIndexOf('.');
  if (dot <= 0 || dot === clean.length - 1) return null;
  const ext = clean.slice(dot + 1).replace(/[^a-z0-9]/g, '');
  if (!ALLOWED_FILE_EXTENSIONS.has(ext)) return null;
  return ext;
}

export function isValidMimeForExtension(ext: string, contentType: string): boolean {
  const normalized = contentType.split(';')[0].trim().toLowerCase();
  const allowed = EXT_TO_MIME[ext];
  if (!allowed) return false;
  return allowed.includes(normalized);
}

export function sanitizeDisplayFileName(fileName: string): string {
  return fileName
    .replace(/[/\\:*?"<>|\u0000-\u001f]/g, '_')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 140);
}

export function isInlinePreviewable(mimeType?: string): boolean {
  if (!mimeType) return false;
  const m = mimeType.toLowerCase();
  return m === 'application/pdf' || m === 'image/png' || m === 'image/jpeg' || m === 'image/webp';
}

export function buildStorageKey(companyId: string, ext: string): string {
  const safeCompany = companyId.replace(/[^a-zA-Z0-9_-]/g, '');
  return `portal-files/${safeCompany}/${crypto.randomUUID()}.${ext}`;
}

export function hasStorageBucketConfig(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET);
}

export async function createSignedUploadUrl(
  storageKey: string,
  contentType: string
): Promise<string> {
  const bucket = getAdminStorage().bucket();
  const file = bucket.file(storageKey);
  const [url] = await file.getSignedUrl({
    version: 'v4',
    action: 'write',
    expires: Date.now() + 10 * 60 * 1000, // 10 min
    contentType,
  });
  return url;
}

export async function createSignedDownloadUrl(
  storageKey: string,
  fileName: string,
  inline: boolean
): Promise<string> {
  const bucket = getAdminStorage().bucket();
  const file = bucket.file(storageKey);
  const safeName = sanitizeDisplayFileName(fileName).replace(/"/g, '');
  const [url] = await file.getSignedUrl({
    version: 'v4',
    action: 'read',
    expires: Date.now() + 15 * 60 * 1000, // 15 min
    responseDisposition: `${inline ? 'inline' : 'attachment'}; filename="${safeName || 'file'}"`,
  });
  return url;
}

export function isSafeHttpUrl(url?: string): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
