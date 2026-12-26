'use client';

import React, { useRef, useState } from 'react';
import { Download, Loader2, UploadCloud } from 'lucide-react';
import { toast } from 'sonner';
import type { PortalDocument } from '@/lib/portal-data';

const CATEGORY_OPTIONS = [
  { value: 'brand-assets', label: 'Brand Assets (Logo / Fonts)' },
  { value: 'photos-media', label: 'Photos & Product Media' },
  { value: 'content-copy', label: 'Content / Copy Brief' },
  { value: 'compliance-gst', label: 'Compliance / GST / Licence' },
  { value: 'deliverable', label: 'Deliverable / Misc' },
] as const;

export function ClientFileDropzone({
  onUploaded,
  projectId,
  compact = false,
}: {
  onUploaded?: (doc: PortalDocument) => void;
  projectId?: string;
  compact?: boolean;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [category, setCategory] = useState<(typeof CATEGORY_OPTIONS)[number]['value']>('brand-assets');
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);

  async function uploadFile(file: File) {
    if (file.size > 25 * 1024 * 1024) {
      toast.error('File exceeds the 25 MB limit.');
      return;
    }
    setUploading(true);
    try {
      const contentType = file.type || 'application/octet-stream';
      const initRes = await fetch('/api/portal/files/upload-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: file.name,
          contentType,
          sizeBytes: file.size,
          category: compact ? 'attachment' : category,
        }),
      });
      const initData = await initRes.json();
      if (!initRes.ok) {
        toast.error(initData.message || initData.error || 'Could not start upload.');
        return;
      }

      const putRes = await fetch(initData.uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': contentType },
        body: file,
      });
      if (!putRes.ok) {
        toast.error('File upload failed. Please try again.');
        return;
      }

      const completeRes = await fetch('/api/portal/files/complete', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          storageKey: initData.storageKey,
          title: initData.safeName,
          mimeType: contentType,
          sizeBytes: file.size,
          category: compact ? 'attachment' : category,
          ...(projectId ? { projectId } : {}),
        }),
      });
      const completeData = await completeRes.json();
      if (!completeRes.ok) {
        toast.error(completeData.error || 'Failed to register uploaded file.');
        return;
      }

      toast.success(`Uploaded "${completeData.document.title}"`);
      onUploaded?.({
        id: completeData.document.id,
        companyId: '',
        type: compact ? 'attachment' : 'client-asset',
        category: completeData.document.category,
        title: completeData.document.title,
        mimeType: completeData.document.mimeType,
        sizeBytes: completeData.document.sizeBytes,
        uploadedByRole: completeData.document.uploadedByRole,
        sentAt: completeData.document.sentAt,
      });
    } catch {
      toast.error('Network error while uploading file.');
    } finally {
      setUploading(false);
    }
  }

  function handleFiles(files: FileList | null) {
    if (!files || files.length === 0) return;
    void uploadFile(files[0]);
  }

  if (compact) {
    return (
      <>
        <input
          ref={inputRef}
          type="file"
          className="hidden"
          accept=".pdf,.png,.jpg,.jpeg,.webp,.docx,.xlsx,.csv,.txt,.zip"
          onChange={(e) => {
            handleFiles(e.target.files);
            e.target.value = '';
          }}
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-2 text-xs font-medium text-[#475569] hover:border-[#0891B2] hover:text-[#0891B2] disabled:opacity-60"
        >
          {uploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" />
          ) : (
            <UploadCloud className="h-3.5 w-3.5" />
          )}
          {uploading ? 'Uploading...' : 'Attach File'}
        </button>
      </>
    );
  }

  return (
    <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
            Private Client Dropzone
          </p>
          <h2 className="text-base font-semibold text-[#0F172A] mt-0.5">
            Upload Brand Assets, Photos or Documents
          </h2>
        </div>
        <select
          value={category}
          aria-label="File category"
          onChange={(e) =>
            setCategory(e.target.value as (typeof CATEGORY_OPTIONS)[number]['value'])
          }
          className="h-9 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 text-xs font-medium text-[#0F172A] focus:border-[#0891B2] focus:outline-none"
        >
          {CATEGORY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>

      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept=".pdf,.png,.jpg,.jpeg,.webp,.docx,.xlsx,.csv,.txt,.zip"
        onChange={(e) => {
          handleFiles(e.target.files);
          e.target.value = '';
        }}
      />

      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => !uploading && inputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if ((e.key === 'Enter' || e.key === ' ') && !uploading) {
            e.preventDefault();
            inputRef.current?.click();
          }
        }}
        className={`rounded-xl border-2 border-dashed p-6 sm:p-8 text-center transition-colors cursor-pointer ${
          dragOver
            ? 'border-[#0891B2] bg-cyan-50/50'
            : 'border-[#CBD5E1] bg-[#F8FAFC] hover:border-[#0891B2]'
        }`}
      >
        {uploading ? (
          <div className="flex flex-col items-center gap-2 text-[#0891B2]">
            <Loader2 className="h-6 w-6 animate-spin" />
            <p className="text-xs font-semibold">Uploading securely to private vault...</p>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-cyan-50 flex items-center justify-center text-[#0891B2]">
              <Download className="h-5 w-5 rotate-180" />
            </div>
            <p className="text-sm font-semibold text-[#0F172A]">
              Drop a file here or click to browse
            </p>
            <p className="text-xs text-[#64748B]">
              PDF, PNG, JPG, WEBP, DOCX, XLSX, CSV, TXT, or ZIP (max 25 MB). No Google Drive needed.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
