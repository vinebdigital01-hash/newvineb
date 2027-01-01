'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PDFDocument } from 'pdf-lib';
import {
  CheckCircle2,
  Download,
  Loader2,
  MessageCircle,
  Scissors,
  Upload,
} from 'lucide-react';
import { getWhatsAppUrl } from '@/lib/site-config';

type CropPreset = 'meesho-top' | 'flipkart-4x6' | 'custom';

interface CropBoxPct {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

const PRESETS: Record<Exclude<CropPreset, 'custom'>, { label: string; desc: string; box: CropBoxPct }> = {
  'meesho-top': {
    label: 'Meesho A4 -> Thermal Label',
    desc: 'Keeps top 44% shipping label (strips bottom tax invoice).',
    box: { top: 0, bottom: 56, left: 0, right: 0 },
  },
  'flipkart-4x6': {
    label: 'Flipkart A4 -> Center 4x6 Label',
    desc: 'Keeps centered shipping label (strips side margins & lower invoice).',
    box: { top: 3, bottom: 52, left: 26, right: 26 },
  },
};

export default function LabelCropperClient() {
  const [preset, setPreset] = useState<CropPreset>('meesho-top');
  const [crop, setCrop] = useState<CropBoxPct>(PRESETS['meesho-top'].box);
  const [file, setFile] = useState<File | null>(null);
  const [pageCount, setPageCount] = useState<number>(0);
  const [processing, setProcessing] = useState(false);
  const [outputUrl, setOutputUrl] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [splitInvoice, setSplitInvoice] = useState(false);

  const selectPreset = (p: CropPreset) => {
    setPreset(p);
    if (p !== 'custom') setCrop(PRESETS[p].box);
    setOutputUrl('');
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    setErrorMsg('');
    setOutputUrl('');
    const f = e.target.files?.[0];
    if (!f) return;
    if (f.type !== 'application/pdf' && !f.name.toLowerCase().endsWith('.pdf')) {
      setErrorMsg('Please select a valid PDF shipping label file.');
      return;
    }
    if (f.size > 25 * 1024 * 1024) {
      setErrorMsg('Please select a PDF under 25 MB for fast browser cropping.');
      return;
    }
    try {
      const buf = await f.arrayBuffer();
      const doc = await PDFDocument.load(buf);
      setFile(f);
      setPageCount(doc.getPageCount());
    } catch {
      setErrorMsg('Could not read this PDF. Check that it is not password-protected.');
    }
  };

  const handleCropPdf = async () => {
    if (!file) return;
    setProcessing(true);
    setErrorMsg('');
    if (outputUrl) URL.revokeObjectURL(outputUrl);
    setOutputUrl('');

    try {
      const buf = await file.arrayBuffer();
      const srcDoc = await PDFDocument.load(buf);
      const outDoc = await PDFDocument.create();
      const indices = srcDoc.getPageIndices();

      for (const idx of indices) {
        const [copiedLabel] = await outDoc.copyPages(srcDoc, [idx]);
        const { width, height } = copiedLabel.getSize();

        const left = (Math.max(0, Math.min(45, crop.left)) / 100) * width;
        const right = (Math.max(0, Math.min(45, crop.right)) / 100) * width;
        const top = (Math.max(0, Math.min(80, crop.top)) / 100) * height;
        const bottom = (Math.max(0, Math.min(80, crop.bottom)) / 100) * height;

        const cropW = Math.max(50, width - left - right);
        const cropH = Math.max(50, height - top - bottom);

        copiedLabel.setCropBox(left, bottom, cropW, cropH);
        copiedLabel.setMediaBox(left, bottom, cropW, cropH);
        outDoc.addPage(copiedLabel);

        if (splitInvoice && bottom > 60) {
          const [copiedInv] = await outDoc.copyPages(srcDoc, [idx]);
          copiedInv.setCropBox(0, 0, width, bottom);
          copiedInv.setMediaBox(0, 0, width, bottom);
          outDoc.addPage(copiedInv);
        }
      }

      const bytes = await outDoc.save();
      const safeBytes = new Uint8Array(bytes.byteLength);
      safeBytes.set(bytes);
      const blob = new Blob([safeBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      setOutputUrl(url);
    } catch {
      setErrorMsg('Cropping failed in browser. Ensure PDF is unlocked and try again.');
    } finally {
      setProcessing(false);
    }
  };

  const keepW = Math.max(10, 100 - crop.left - crop.right);
  const keepH = Math.max(10, 100 - crop.top - crop.bottom);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <div className="lg:col-span-7 space-y-6 rounded-2xl bg-[#0B0E14] border border-white/12 p-5 sm:p-6 min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8] inline-flex items-center gap-1.5">
            <Scissors className="w-4 h-4" /> Step 1: Select Marketplace Preset
          </span>
          <span className="rounded-full bg-emerald-500/10 border border-emerald-400/30 px-2.5 py-0.5 text-[10px] font-mono text-emerald-300">
            100% Browser-Only · Zero Server Upload
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            type="button"
            onClick={() => selectPreset('meesho-top')}
            className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
              preset === 'meesho-top'
                ? 'border-[#38BDF8] bg-[#38BDF8]/12'
                : 'border-white/12 bg-white/[0.02] hover:border-white/25'
            }`}
          >
            <p className="text-xs font-bold text-white">Meesho Thermal</p>
            <p className="text-[11px] text-white/60 mt-0.5">Top 44% label</p>
          </button>
          <button
            type="button"
            onClick={() => selectPreset('flipkart-4x6')}
            className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
              preset === 'flipkart-4x6'
                ? 'border-[#38BDF8] bg-[#38BDF8]/12'
                : 'border-white/12 bg-white/[0.02] hover:border-white/25'
            }`}
          >
            <p className="text-xs font-bold text-white">Flipkart 4x6</p>
            <p className="text-[11px] text-white/60 mt-0.5">Centered label</p>
          </button>
          <button
            type="button"
            onClick={() => selectPreset('custom')}
            className={`rounded-xl border p-3.5 text-left transition-colors cursor-pointer ${
              preset === 'custom'
                ? 'border-[#38BDF8] bg-[#38BDF8]/12'
                : 'border-white/12 bg-white/[0.02] hover:border-white/25'
            }`}
          >
            <p className="text-xs font-bold text-white">Custom Trim</p>
            <p className="text-[11px] text-white/60 mt-0.5">Manual % margins</p>
          </button>
        </div>

        <label className="block rounded-2xl border border-dashed border-white/20 hover:border-[#38BDF8]/60 bg-[#06080F] p-6 text-center cursor-pointer transition-colors">
          <Upload className="w-6 h-6 text-[#38BDF8] mx-auto mb-2" />
          <p className="text-sm font-semibold text-white">
            {file ? file.name : 'Choose Meesho or Flipkart Label PDF'}
          </p>
          <p className="text-xs text-white/55 mt-1">
            {file
              ? `${pageCount} page(s) ready · ${(file.size / 1024).toFixed(0)} KB`
              : 'Processed strictly on your device (max 25 MB)'}
          </p>
          <input type="file" accept=".pdf,application/pdf" onChange={handleFileChange} className="hidden" />
        </label>

        <div className="space-y-3 border-t border-white/10 pt-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
            Fine-Tune Trim Margins (% Cut Off Each Edge)
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            {(['top', 'bottom', 'left', 'right'] as const).map((side) => (
              <label key={side} className="block space-y-1.5">
                <div className="flex justify-between text-white/75">
                  <span className="capitalize">Cut {side}</span>
                  <span className="font-mono text-[#38BDF8]">{crop[side]}%</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={side === 'left' || side === 'right' ? 40 : 75}
                  value={crop[side]}
                  onChange={(e) => {
                    setPreset('custom');
                    setCrop((prev) => ({ ...prev, [side]: Number(e.target.value) }));
                    setOutputUrl('');
                  }}
                  className="w-full accent-[#38BDF8]"
                />
              </label>
            ))}
          </div>

          <label className="flex items-center gap-2 text-xs text-white/80 cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={splitInvoice}
              onChange={(e) => {
                setSplitInvoice(e.target.checked);
                setOutputUrl('');
              }}
              className="accent-[#38BDF8]"
            />
            <span>Also append bottom tax invoice as separate pages</span>
          </label>
        </div>

        {errorMsg && <p className="text-xs text-red-300 font-medium">{errorMsg}</p>}

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!file || processing}
            onClick={handleCropPdf}
            className="inline-flex items-center gap-2 rounded-xl bg-[#38BDF8] hover:bg-[#7DD3FC] disabled:opacity-40 text-[#06080F] font-semibold text-xs px-5 py-3 cursor-pointer transition-colors"
          >
            {processing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Scissors className="w-4 h-4" />}
            Crop {pageCount > 0 ? `${pageCount} Label Page(s)` : 'PDF Labels'}
          </button>

          {outputUrl && (
            <a
              href={outputUrl}
              download={`cropped-labels-${file?.name || 'output.pdf'}`}
              className="inline-flex items-center gap-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] text-[#06080F] font-bold text-xs px-5 py-3 transition-colors"
            >
              <Download className="w-4 h-4" /> Download Cropped PDF
            </a>
          )}
        </div>

        {outputUrl && (
          <p className="inline-flex items-center gap-1.5 text-xs text-emerald-300">
            <CheckCircle2 className="w-4 h-4" /> Cropped PDF ready! Zero files left your device.
          </p>
        )}
      </div>

      {/* Live Visual Crop Guide */}
      <div className="lg:col-span-5 space-y-5 min-w-0">
        <div className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 space-y-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
            A4 Crop Area Preview ({keepW.toFixed(0)}% x {keepH.toFixed(0)}%)
          </p>
          <div className="mx-auto w-[210px] h-[297px] rounded-lg bg-white/10 border border-white/20 relative overflow-hidden">
            <div
              className="absolute border-2 border-[#38BDF8] bg-[#38BDF8]/20 flex items-center justify-center text-[10px] font-mono text-white font-semibold"
              style={{
                top: `${crop.top}%`,
                bottom: `${crop.bottom}%`,
                left: `${crop.left}%`,
                right: `${crop.right}%`,
              }}
            >
              LABEL
            </div>
            {splitInvoice && crop.bottom > 10 && (
              <div
                className="absolute left-0 right-0 bottom-0 border-t border-dashed border-amber-300 bg-amber-400/15 flex items-center justify-center text-[10px] font-mono text-amber-200"
                style={{ height: `${crop.bottom}%` }}
              >
                INVOICE
              </div>
            )}
          </div>
          <p className="text-xs text-white/65 leading-relaxed">
            Print at 100% scale on 4x6 thermal printers. Always check one sample label barcode scan
            before printing a bulk batch.
          </p>
        </div>

        <div className="rounded-2xl bg-[#0B0E14] border border-white/12 p-5 space-y-3">
          <p className="text-sm font-bold text-white">Stop losing margin on marketplace returns</p>
          <p className="text-xs text-white/70">
            Check exact payout &amp; break-even pricing free or talk to Vine B Digital about an
            owned ₹24,999 Shopify store with 0% commission.
          </p>
          <div className="flex flex-wrap gap-2.5">
            <a
              href={getWhatsAppUrl('Hi Vine B Digital, I use the label cropper and want to check D2C/marketplace growth.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] hover:bg-[#1ebe5b] px-4 py-2 text-xs font-bold text-[#06080F]"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp Help
            </a>
            <Link
              href="/tools/meesho-profit-calculator"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 px-4 py-2 text-xs font-semibold text-white"
            >
              Meesho Profit Calc
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
