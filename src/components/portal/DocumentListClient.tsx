'use client';

import React, { useState } from 'react';
import { Download, Eye, FileDown, FileText, Loader2, X } from 'lucide-react';
import { toast } from 'sonner';
import { buildLetterPdfHtml, openPrintDocument } from '@/lib/document-export';
import { formatIstDate } from '@/lib/portal-format';
import type { PortalDocument } from '@/lib/portal-data';
import { ClientFileDropzone } from './ClientFileDropzone';
import { EmptyState } from '@/components/ui/EmptyState';

function formatBytes(bytes?: number): string {
  if (!bytes || bytes <= 0) return '';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function DocumentListClient({ initialDocuments }: { initialDocuments: PortalDocument[] }) {
  const [docs, setDocs] = useState<PortalDocument[]>(initialDocuments);
  const [filter, setFilter] = useState<string>('all');
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [preview, setPreview] = useState<{
    title: string;
    url?: string;
    bodyText?: string;
    mimeType?: string;
    previewable: boolean;
  } | null>(null);

  async function openDocument(doc: PortalDocument, mode: 'inline' | 'attachment') {
    setLoadingId(doc.id);
    try {
      const res = await fetch(
        `/api/portal/files/${encodeURIComponent(doc.id)}/download?mode=${mode}`
      );
      const data = await res.json();
      if (!res.ok || !data.url) {
        toast.error(data.error || 'Could not open file.');
        return;
      }

      if (mode === 'inline' && data.previewable) {
        setPreview({
          title: data.title || doc.title,
          url: data.url,
          mimeType: data.mimeType || doc.mimeType,
          previewable: true,
        });
      } else {
        const a = document.createElement('a');
        a.href = data.url;
        a.download = data.title || doc.title;
        a.rel = 'noopener noreferrer';
        document.body.appendChild(a);
        a.click();
        a.remove();
      }
    } catch {
      toast.error('Network error while loading file.');
    } finally {
      setLoadingId(null);
    }
  }

  const filteredDocs =
    filter === 'all'
      ? docs
      : docs.filter((d) => (d.category || d.type || 'document') === filter);

  return (
    <div className="space-y-6">
      <ClientFileDropzone
        onUploaded={(newDoc) => setDocs((prev) => [newDoc, ...prev])}
      />

      <div className="flex flex-wrap items-center gap-2">
        {[
          ['all', 'All Files'],
          ['brand-assets', 'Brand Assets'],
          ['photos-media', 'Photos'],
          ['content-copy', 'Content'],
          ['compliance-gst', 'GST / Compliance'],
          ['deliverable', 'Deliverables'],
        ].map(([value, label]) => (
          <button
            key={value}
            type="button"
            onClick={() => setFilter(value)}
            className={`rounded-full px-3.5 py-1.5 text-xs font-medium border transition-colors ${
              filter === value
                ? 'bg-[#0891B2] border-[#0891B2] text-white'
                : 'bg-white border-[#E2E8F0] text-[#475569] hover:border-[#0891B2]'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {filteredDocs.length === 0 ? (
        <EmptyState
          icon={FileText}
          title="No documents in this view"
          description="Upload logos, photos, GST docs, or content briefs above. Everything stays organized inside your portal."
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredDocs.map((doc) => {
            const isLoading = loadingId === doc.id;
            const hasInlineText = Boolean(doc.bodyText);
            const canPreview =
              hasInlineText ||
              Boolean(doc.mimeType?.startsWith('image/')) ||
              doc.mimeType === 'application/pdf' ||
              Boolean(doc.storageUrl && /\.(pdf|png|jpe?g|webp)($|\?)/i.test(doc.storageUrl));

            return (
              <div
                key={doc.id}
                className="rounded-2xl bg-white border border-[#E2E8F0] p-5 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <p className="text-[11px] font-mono uppercase tracking-[0.08em] text-[#0891B2]">
                    {(doc.category || doc.type).replace(/-/g, ' ')}
                  </p>
                  <p className="text-sm font-semibold text-[#0F172A] mt-0.5 truncate">
                    {doc.title}
                  </p>
                  <p className="text-xs text-[#64748B] mt-0.5">
                    {formatIstDate(doc.sentAt)}
                    {doc.sizeBytes ? ` · ${formatBytes(doc.sizeBytes)}` : ''}
                  </p>
                </div>

                {(hasInlineText || doc.storageKey || doc.storageUrl) && (
                  <div className="flex items-center gap-2 shrink-0">
                    {canPreview && (
                      <button
                        type="button"
                        disabled={isLoading}
                        onClick={() =>
                          hasInlineText
                            ? setPreview({
                                title: doc.title,
                                bodyText: doc.bodyText,
                                mimeType: 'text/plain',
                                previewable: true,
                              })
                            : openDocument(doc, 'inline')
                        }
                        className="inline-flex items-center gap-1.5 rounded-xl border border-[#E2E8F0] hover:border-[#0891B2] px-3 py-2 text-xs font-medium text-[#0F172A]"
                      >
                        {isLoading ? (
                          <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0891B2]" />
                        ) : (
                          <Eye className="w-3.5 h-3.5 text-[#0891B2]" />
                        )}
                        {hasInlineText ? 'Read Letter' : 'Preview'}
                      </button>
                    )}
                    {(doc.storageKey || doc.storageUrl) && (
                      <button
                        type="button"
                        disabled={isLoading}
                        onClick={() => openDocument(doc, 'attachment')}
                        aria-label={`Download ${doc.title}`}
                        className="inline-flex items-center justify-center rounded-xl border border-[#E2E8F0] hover:border-[#0891B2] p-2 text-[#475569] hover:text-[#0891B2]"
                      >
                        <Download className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* In-Portal PDF & Image Preview Modal */}
      {preview && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Preview ${preview.title}`}
        >
          <div className="w-full max-w-4xl h-[85vh] bg-white rounded-2xl border border-[#E2E8F0] shadow-2xl flex flex-col overflow-hidden">
            <div className="px-5 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[#0F172A] truncate">
                {preview.title}
              </p>
              <div className="flex items-center gap-2 shrink-0">
                {preview.bodyText && (
                  <button
                    type="button"
                    onClick={() => {
                      const logoUrl = `${window.location.origin}/images/vineb-mark.png`;
                      const html = buildLetterPdfHtml({
                        logoUrl,
                        title: preview.title,
                        bodyText: preview.bodyText || '',
                      });
                      void openPrintDocument({ filename: preview.title, html });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:border-[#0891B2]"
                  >
                    <FileDown className="w-3.5 h-3.5 text-[#0891B2]" />
                    Save PDF
                  </button>
                )}
                {preview.url && (
                  <a
                    href={preview.url}
                    download={preview.title}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] px-3 py-1.5 text-xs font-medium text-[#0F172A] hover:border-[#0891B2]"
                  >
                    <Download className="w-3.5 h-3.5 text-[#0891B2]" />
                    Download
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  aria-label="Close preview"
                  className="rounded-lg p-1.5 text-[#64748B] hover:bg-slate-100 hover:text-[#0F172A]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex-1 bg-slate-100 overflow-auto flex items-center justify-center p-2 sm:p-4">
              {preview.bodyText ? (
                <div className="w-full max-w-2xl h-full overflow-y-auto rounded-xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm">
                  <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2] mb-3">
                    Vine B Digital · Official Client Letter
                  </p>
                  <div className="text-sm leading-relaxed text-[#0F172A] whitespace-pre-wrap">
                    {preview.bodyText}
                  </div>
                </div>
              ) : preview.url &&
                (preview.mimeType?.startsWith('image/') ||
                  /\.(png|jpe?g|webp)($|\?)/i.test(preview.url)) ? (
                <img
                  src={preview.url}
                  alt={preview.title}
                  className="max-w-full max-h-full object-contain rounded-lg shadow-sm"
                />
              ) : preview.url ? (
                <iframe
                  src={preview.url}
                  title={preview.title}
                  className="w-full h-full rounded-lg bg-white"
                />
              ) : null}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
