'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { FilePlus2, Loader2, UploadCloud } from 'lucide-react';
import { toast } from 'sonner';

export function ShareDocumentForm({
  companies,
}: {
  companies: { id: string; name: string }[];
}) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [companyId, setCompanyId] = useState(companies[0]?.id || '');
  const [type, setType] = useState<'onboarding' | 'agreement' | 'welcome_kit' | 'other'>(
    'agreement'
  );
  const [title, setTitle] = useState('');
  const [storageUrl, setStorageUrl] = useState('');
  const [uploadedFile, setUploadedFile] = useState<{
    storageKey: string;
    mimeType: string;
    sizeBytes: number;
    safeName: string;
  } | null>(null);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);

  if (companies.length === 0) return null;

  async function handleFileSelect(file: File) {
    if (file.size > 25 * 1024 * 1024) {
      toast.error('File exceeds 25 MB limit.');
      return;
    }
    setUploading(true);
    try {
      const contentType = file.type || 'application/octet-stream';
      const selectedName = companies.find((c) => c.id === companyId)?.name || 'client';
      const initRes = await fetch('/api/admin/files/upload-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fileName: file.name,
          contentType,
          sizeBytes: file.size,
          companyKey: selectedName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        }),
      });
      const initData = await initRes.json();
      if (!initRes.ok) {
        toast.error(initData.message || initData.error || 'Upload unavailable, paste a URL instead.');
        return;
      }
      const putRes = await fetch(initData.uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': contentType },
        body: file,
      });
      if (!putRes.ok) {
        toast.error('File upload failed. Paste a Drive/PDF URL instead.');
        return;
      }
      setUploadedFile({
        storageKey: initData.storageKey,
        mimeType: contentType,
        sizeBytes: file.size,
        safeName: initData.safeName,
      });
      if (!title.trim()) {
        setTitle(initData.safeName);
      }
      toast.success(`Uploaded "${initData.safeName}". Click Publish Document.`);
    } catch {
      toast.error('Network error during upload.');
    } finally {
      setUploading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!uploadedFile && !storageUrl.trim()) {
      toast.error('Upload a file or paste a valid PDF/Drive URL.');
      return;
    }
    setSaving(true);
    try {
      const res = await fetch('/api/admin/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          companyId,
          type,
          title: title.trim(),
          ...(uploadedFile
            ? {
                storageKey: uploadedFile.storageKey,
                mimeType: uploadedFile.mimeType,
                sizeBytes: uploadedFile.sizeBytes,
              }
            : { storageUrl: storageUrl.trim() }),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast.error(data.error || 'Could not share document.');
        return;
      }
      toast.success('Document published to Client Portal!');
      setTitle('');
      setStorageUrl('');
      setUploadedFile(null);
      router.refresh();
    } catch {
      toast.error('Network error.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5 space-y-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <FilePlus2 className="h-4 w-4 text-[#22D3EE]" />
          <h2 className="text-sm font-semibold text-white">
            Share Onboarding Letter, Proposal PDF or Agreement
          </h2>
        </div>
        <span className="text-[10px] font-mono text-[#64748B]">
          Upload directly OR paste link
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            Client
          </label>
          <select
            value={companyId}
            onChange={(e) => setCompanyId(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
          >
            {companies.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            Type
          </label>
          <select
            value={type}
            onChange={(e) =>
              setType(e.target.value as 'onboarding' | 'agreement' | 'welcome_kit' | 'other')
            }
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
          >
            <option value="agreement">Service Agreement</option>
            <option value="onboarding">Onboarding Letter</option>
            <option value="welcome_kit">Welcome Kit</option>
            <option value="other">Other Document</option>
          </select>
        </div>
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            Title *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="MSA & Scope Agreement"
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#64748B] mb-1">
            PDF / Drive URL {uploadedFile ? '(optional)' : '*'}
          </label>
          <input
            type="url"
            value={storageUrl}
            onChange={(e) => {
              setStorageUrl(e.target.value);
              if (e.target.value.trim()) setUploadedFile(null);
            }}
            placeholder="https://drive.google.com/..."
            className="w-full rounded-xl border border-white/10 bg-[#06080F] px-3 py-2 text-xs text-white focus:border-[#22D3EE] focus:outline-none"
          />
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept=".pdf,.png,.jpg,.jpeg,.webp,.docx,.xlsx,.csv,.txt,.zip"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) void handleFileSelect(f);
          e.target.value = '';
        }}
      />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          disabled={uploading}
          onClick={() => fileInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-white/20 hover:border-[#22D3EE] px-3.5 py-2 text-xs text-[#CBD5E1] disabled:opacity-50"
        >
          {uploading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin text-[#22D3EE]" />
          ) : (
            <UploadCloud className="h-3.5 w-3.5 text-[#22D3EE]" />
          )}
          {uploadedFile
            ? `Ready: ${uploadedFile.safeName}`
            : uploading
              ? 'Uploading...'
              : 'Upload File (PDF / Image / DOCX)'}
        </button>

        <button
          type="submit"
          disabled={saving || uploading}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-4 py-2 text-xs font-semibold text-white hover:opacity-95 disabled:opacity-50"
        >
          {saving && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
          Publish Document
        </button>
      </div>
    </form>
  );
}
