'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  AlertTriangle,
  Download,
  Phone,
  Printer,
  QrCode,
  ShieldAlert,
  Trash2,
  Upload,
} from 'lucide-react';

type StandeeLang = 'both' | 'en' | 'hi';
type PaperSize = 'A4' | 'A5';
type PharmacyMode = 'retail' | 'hospital';

function normalizeWebsiteUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return 'https://yourpharmacy.in';
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

function displayHost(rawUrl: string): string {
  return rawUrl.replace(/^https?:\/\//i, '').replace(/\/+$/, '');
}

function safeFileSlug(name: string): string {
  const slug = name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return slug || 'medical-store';
}

const COPY = {
  both: {
    eyebrowRetail: 'PUBLIC PHARMACY TRANSPARENCY PORTAL | सार्वजनिक फ़ार्मेसी जानकारी',
    eyebrowHospital: 'HOSPITAL PHARMACY DISCLOSURE PORTAL | अस्पताल फ़ार्मेसी पारदर्शिता',
    scanTitle: 'Scan for Drug Licence, Pharmacist & Weekly Stock',
    scanTitleHi: 'ड्रग लाइसेंस, फार्मासिस्ट और साप्ताहिक स्टॉक के लिए स्कैन करें',
    hospitalNote:
      'Includes medicine brand, generic salt, PTR (purchase price), PTC (patient price), MRP & 24x7 pharmacist roster.',
    hospitalNoteHi:
      'अस्पताल दवा सूची: ब्रांड, जेनेरिक सॉल्ट, खरीद मूल्य (PTR), बिक्री मूल्य (PTC), MRP और फार्मासिस्ट रोस्टर।',
    licenceLabel: 'Drug Licence (Form 20 / 21)',
    pharmacistLabel: 'Registered Pharmacist / पंजीकृत फार्मासिस्ट',
    stockLabel: 'Stock Updated / स्टॉक अपडेट',
    timingLabel: 'Timings / समय',
    noLoginNote: 'Open public page. Zero login, OTP, or app download required.',
    pvpiHeading: 'CDSCO PvPI - Report Medicine Side Effects',
    pvpiHeadingHi: 'दवा के दुष्प्रभाव (ADR) की शिकायत के लिए',
    pvpiSub: 'Scan official IPC / CDSCO PvPI QR or call toll-free helpline:',
    pvpiHours: 'Mon - Fri, 9:00 AM - 5:30 PM (Voice message facility available)',
    pvpiPlaceholderTitle: 'Paste or Upload Official IPC / CDSCO PvPI QR Here',
    pvpiPlaceholderHint: 'Do not redraw this QR code. Use the official graphic issued by IPC / CDSCO.',
  },
  en: {
    eyebrowRetail: 'PUBLIC PHARMACY TRANSPARENCY PORTAL',
    eyebrowHospital: 'HOSPITAL PHARMACY DISCLOSURE PORTAL',
    scanTitle: 'Scan for Drug Licence, Pharmacist & Weekly Stock',
    scanTitleHi: '',
    hospitalNote:
      'Includes medicine brand, generic salt, PTR (purchase price), PTC (patient price), MRP & 24x7 pharmacist roster.',
    hospitalNoteHi: '',
    licenceLabel: 'Drug Licence (Form 20 / 21)',
    pharmacistLabel: 'Registered Pharmacist',
    stockLabel: 'Stock Updated',
    timingLabel: 'Timings',
    noLoginNote: 'Open public page. Zero login, OTP, or app download required.',
    pvpiHeading: 'CDSCO PvPI - Report Medicine Side Effects',
    pvpiHeadingHi: '',
    pvpiSub: 'Scan official IPC / CDSCO PvPI QR or call toll-free helpline:',
    pvpiHours: 'Mon - Fri, 9:00 AM - 5:30 PM (Voice message facility available)',
    pvpiPlaceholderTitle: 'Paste or Upload Official IPC / CDSCO PvPI QR',
    pvpiPlaceholderHint: 'Do not redraw this QR code. Use the official graphic issued by IPC / CDSCO.',
  },
  hi: {
    eyebrowRetail: 'सार्वजनिक मेडिकल स्टोर पारदर्शिता सूचना',
    eyebrowHospital: 'अस्पताल फ़ार्मेसी मूल्य व लाइसेंस पारदर्शिता सूचना',
    scanTitle: 'ड्रग लाइसेंस, फार्मासिस्ट और साप्ताहिक स्टॉक के लिए स्कैन करें',
    scanTitleHi: '',
    hospitalNote:
      'अस्पताल दवा सूची: ब्रांड, जेनेरिक सॉल्ट, खरीद मूल्य (PTR), बिक्री मूल्य (PTC), MRP और फार्मासिस्ट रोस्टर।',
    hospitalNoteHi: '',
    licenceLabel: 'ड्रग लाइसेंस (फॉर्म 20 / 21)',
    pharmacistLabel: 'पंजीकृत फार्मासिस्ट',
    stockLabel: 'स्टॉक अपडेट तारीख',
    timingLabel: 'खुलने का समय',
    noLoginNote: 'बिना लॉगिन, OTP या ऐप डाउनलोड के सीधे ब्राउज़र में खुलती है।',
    pvpiHeading: 'CDSCO PvPI - दवा के दुष्प्रभाव की शिकायत करें',
    pvpiHeadingHi: '',
    pvpiSub: 'आधिकारिक IPC / CDSCO PvPI QR स्कैन करें या टोल-फ्री नंबर पर कॉल करें:',
    pvpiHours: 'सोमवार - शुक्रवार, सुबह 9:00 से शाम 5:30 बजे तक',
    pvpiPlaceholderTitle: 'यहाँ आधिकारिक IPC / CDSCO PvPI QR लगाएँ या अपलोड करें',
    pvpiPlaceholderHint: 'इस QR कोड को दोबारा न बनाएँ; केवल आधिकारिक IPC / CDSCO ग्राफिक उपयोग करें।',
  },
} as const;

export function PharmacyStandeeGenerator() {
  const [mode, setMode] = useState<PharmacyMode>('retail');
  const [lang, setLang] = useState<StandeeLang>('both');
  const [paper, setPaper] = useState<PaperSize>('A4');
  const [storeName, setStoreName] = useState('Sharma Medical Store (Sample)');
  const [address, setAddress] = useState('Shop No. 4, Main Market, Patel Nagar, Ghaziabad, UP 201001');
  const [websiteInput, setWebsiteInput] = useState('https://sharmamedicalstore.in');
  const [form20, setForm20] = useState('UP-GZB-20-XXXXX');
  const [form21, setForm21] = useState('UP-GZB-21-XXXXX');
  const [pharmacistName, setPharmacistName] = useState('Pharmacist Name');
  const [uppcNo, setUppcNo] = useState('UPPC-XXXXXX');
  const [stockDate, setStockDate] = useState('30 Dec 2026');
  const [timings, setTimings] = useState('9:00 AM - 10:00 PM (Daily)');
  const [phone, setPhone] = useState('+91 98XXX XXXXX');
  const [showCredit, setShowCredit] = useState(true);

  const [shopQrState, setShopQrState] = useState<{ url: string; dataUrl: string }>({
    url: '',
    dataUrl: '',
  });
  const [qrGenError, setQrGenError] = useState<string>('');
  const [pvpiDataUrl, setPvpiDataUrl] = useState<string>('');
  const [pvpiFileName, setPvpiFileName] = useState<string>('');
  const [pvpiError, setPvpiError] = useState<string>('');
  const [downloadNote, setDownloadNote] = useState<string>('');
  const pvpiInputRef = useRef<HTMLInputElement>(null);

  const normalizedUrl = useMemo(() => normalizeWebsiteUrl(websiteInput), [websiteInput]);
  const isValidUrl = useMemo(() => {
    try {
      const parsed = new URL(normalizedUrl);
      return (parsed.protocol === 'https:' || parsed.protocol === 'http:') && parsed.hostname.includes('.');
    } catch {
      return false;
    }
  }, [normalizedUrl]);

  const copy = COPY[lang];
  const isA5 = paper === 'A5';

  const shopQrDataUrl = isValidUrl && shopQrState.url === normalizedUrl ? shopQrState.dataUrl : '';
  const qrError = !isValidUrl
    ? 'Enter a valid website address (for example: yourstore.in).'
    : qrGenError;

  useEffect(() => {
    let active = true;
    if (!isValidUrl) return;

    QRCode.toDataURL(normalizedUrl, {
      errorCorrectionLevel: 'H',
      margin: 2,
      width: 640,
      color: { dark: '#0B1220', light: '#FFFFFF' },
    })
      .then((url) => {
        if (active) {
          setQrGenError('');
          setShopQrState({ url: normalizedUrl, dataUrl: url });
        }
      })
      .catch(() => {
        if (active) {
          setQrGenError('Could not generate QR code. Please check the URL.');
        }
      });

    return () => {
      active = false;
    };
  }, [normalizedUrl, isValidUrl]);

  function handlePvpiUpload(e: React.ChangeEvent<HTMLInputElement>) {
    setPvpiError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setPvpiError('Please upload a PNG, JPG, WEBP, or SVG image file.');
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setPvpiError('Please pick an image smaller than 5 MB.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPvpiDataUrl(reader.result);
        setPvpiFileName(file.name);
      }
    };
    reader.onerror = () => {
      setPvpiError('Could not read image locally. Please try another file.');
    };
    reader.readAsDataURL(file);
  }

  function clearPvpiUpload() {
    setPvpiDataUrl('');
    setPvpiFileName('');
    setPvpiError('');
    if (pvpiInputRef.current) pvpiInputRef.current.value = '';
  }

  async function handleDownloadQrPng() {
    if (!shopQrDataUrl) return;
    setDownloadNote('');
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1280;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 10;
    ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);

    ctx.fillStyle = '#0369A1';
    ctx.font = 'bold 28px Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(
      mode === 'hospital' ? 'HOSPITAL PHARMACY PUBLIC PORTAL' : 'PUBLIC MEDICAL STORE WEBSITE',
      512,
      104
    );

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 46px Arial, sans-serif';
    const title = (storeName.trim() || 'Medical Store').slice(0, 34);
    ctx.fillText(title, 512, 168);

    const qrImg = new Image();
    await new Promise<void>((resolve, reject) => {
      qrImg.onload = () => resolve();
      qrImg.onerror = () => reject(new Error('QR load error'));
      qrImg.src = shopQrDataUrl;
    });

    ctx.drawImage(qrImg, 172, 224, 680, 680);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 34px Arial, sans-serif';
    ctx.fillText('Scan for Licence, Pharmacist & Stock', 512, 974);

    ctx.fillStyle = '#0369A1';
    ctx.font = 'bold 38px monospace';
    ctx.fillText(displayHost(normalizedUrl).slice(0, 38), 512, 1040);

    ctx.fillStyle = '#334155';
    ctx.font = '24px Arial, sans-serif';
    const licLine = `Form 20: ${form20 || '-'}  |  Form 21: ${form21 || '-'}`;
    ctx.fillText(licLine.slice(0, 62), 512, 1110);

    ctx.fillStyle = '#475569';
    ctx.font = '22px Arial, sans-serif';
    ctx.fillText(`Pharmacist: ${pharmacistName || '-'} (${uppcNo || '-'})`.slice(0, 62), 512, 1152);

    if (showCredit) {
      ctx.fillStyle = '#64748B';
      ctx.font = '18px Arial, sans-serif';
      ctx.fillText('Generated free at vinebdigital.com/tools/pharmacy-counter-qr-standee', 512, 1216);
    }

    const link = document.createElement('a');
    link.download = `${safeFileSlug(storeName)}-counter-qr.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    setDownloadNote('High-resolution PNG downloaded. Test-scan on 2 phones over mobile data before laminating.');
  }

  function handlePrint() {
    window.print();
  }

  return (
    <div className="space-y-8">
      <style>{`
        @media print {
          @page {
            size: ${paper} portrait;
            margin: ${isA5 ? '8mm' : '10mm'};
          }
          body * {
            visibility: hidden !important;
          }
          #standee-print-area,
          #standee-print-area * {
            visibility: visible !important;
          }
          #standee-print-area {
            position: fixed !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            margin: 0 !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            border: 2px solid #0f172a !important;
            page-break-inside: avoid !important;
          }
        }
      `}</style>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Controls Column */}
        <div className="lg:col-span-5 min-w-0 rounded-2xl bg-[#0B0E14] border border-white/10 p-5 sm:p-6 space-y-5 print:hidden">
          <div className="space-y-1">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#38BDF8]">
              100% Browser-Only · Zero Uploads
            </p>
            <h2 className="text-xl font-bold tracking-tight text-white">
              Enter your pharmacy details
            </h2>
            <p className="text-xs text-white/60 leading-relaxed">
              Nothing leaves your phone or computer. Edit any field to preview your printable
              billing-counter poster live.
            </p>
          </div>

          {/* Toggles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-white/60">
                Pharmacy Type
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {(['retail', 'hospital'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setMode(m)}
                    className={`rounded-lg px-2.5 py-2 text-xs font-semibold border transition-colors ${
                      mode === m
                        ? 'bg-[#38BDF8] text-[#06080F] border-[#38BDF8]'
                        : 'bg-white/[0.03] text-white/75 border-white/12 hover:border-white/30'
                    }`}
                  >
                    {m === 'retail' ? 'Retail' : 'Hospital'}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <span className="block text-[11px] font-mono uppercase tracking-wider text-white/60">
                Paper Size
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {(['A4', 'A5'] as const).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPaper(p)}
                    className={`rounded-lg px-2.5 py-2 text-xs font-semibold border transition-colors ${
                      paper === p
                        ? 'bg-[#38BDF8] text-[#06080F] border-[#38BDF8]'
                        : 'bg-white/[0.03] text-white/75 border-white/12 hover:border-white/30'
                    }`}
                  >
                    {p} Poster
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className="block text-[11px] font-mono uppercase tracking-wider text-white/60">
              Poster Language
            </span>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'both', label: 'EN + हिंदी' },
                  { id: 'en', label: 'English' },
                  { id: 'hi', label: 'हिंदी' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLang(item.id)}
                  className={`rounded-lg px-2.5 py-2 text-xs font-semibold border transition-colors ${
                    lang === item.id
                      ? 'bg-[#38BDF8] text-[#06080F] border-[#38BDF8]'
                      : 'bg-white/[0.03] text-white/75 border-white/12 hover:border-white/30'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Core Inputs */}
          <div className="space-y-3.5 text-sm">
            <label className="block space-y-1">
              <span className="text-xs font-medium text-white/80">
                Store / Hospital Pharmacy Name (exact as on licence)
              </span>
              <input
                type="text"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
                placeholder="Example: Arogya Medical Store"
                className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#38BDF8]"
              />
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-white/80">
                Public Website URL (used for QR code)
              </span>
              <input
                type="text"
                value={websiteInput}
                onChange={(e) => setWebsiteInput(e.target.value)}
                placeholder="https://yourstore.in"
                className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm font-mono text-white placeholder:text-white/35 focus:outline-none focus:border-[#38BDF8]"
              />
              {qrError && <span className="block text-[11px] text-amber-300">{qrError}</span>}
            </label>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-white/80">Licensed Shop Address</span>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#38BDF8]"
              />
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-white/80">Form 20 Licence No.</span>
                <input
                  type="text"
                  value={form20}
                  onChange={(e) => setForm20(e.target.value)}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#38BDF8]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-white/80">Form 21 Licence No.</span>
                <input
                  type="text"
                  value={form21}
                  onChange={(e) => setForm21(e.target.value)}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#38BDF8]"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-white/80">Registered Pharmacist</span>
                <input
                  type="text"
                  value={pharmacistName}
                  onChange={(e) => setPharmacistName(e.target.value)}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-white/80">UPPC Reg. No.</span>
                <input
                  type="text"
                  value={uppcNo}
                  onChange={(e) => setUppcNo(e.target.value)}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#38BDF8]"
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <label className="block space-y-1">
                <span className="text-xs font-medium text-white/80">Stock Updated Date</span>
                <input
                  type="text"
                  value={stockDate}
                  onChange={(e) => setStockDate(e.target.value)}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#38BDF8]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-xs font-medium text-white/80">Contact Phone</span>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3 py-2 text-xs font-mono text-white focus:outline-none focus:border-[#38BDF8]"
                />
              </label>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-medium text-white/80">Store Timings</span>
              <input
                type="text"
                value={timings}
                onChange={(e) => setTimings(e.target.value)}
                className="w-full rounded-xl bg-white/[0.04] border border-white/15 px-3 py-2 text-xs text-white focus:outline-none focus:border-[#38BDF8]"
              />
            </label>
          </div>

          {/* Official CDSCO PvPI Graphic Upload */}
          <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 p-4 space-y-2.5">
            <div className="flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-xs font-bold text-amber-200">
                  Official CDSCO PvPI QR Image (Optional Upload)
                </p>
                <p className="text-[11px] text-amber-100/80 leading-relaxed">
                  For safety integrity, we <strong>never auto-generate or redraw</strong> the
                  official PvPI QR code. Upload the official IPC/CDSCO PvPI graphic from your
                  computer (stays local in browser), or leave blank to paste the official sticker
                  after printing.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <input
                ref={pvpiInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/svg+xml"
                onChange={handlePvpiUpload}
                className="hidden"
                id="pvpi-file-input"
              />
              <label
                htmlFor="pvpi-file-input"
                className="inline-flex items-center gap-1.5 rounded-lg bg-white/10 hover:bg-white/15 border border-white/20 px-3 py-2 text-xs font-semibold text-white cursor-pointer transition-colors"
              >
                <Upload className="w-3.5 h-3.5" />
                {pvpiDataUrl ? 'Replace PvPI Image' : 'Upload Official PvPI Graphic'}
              </label>
              {pvpiDataUrl && (
                <button
                  type="button"
                  onClick={clearPvpiUpload}
                  className="inline-flex items-center gap-1 rounded-lg border border-red-400/30 px-2.5 py-2 text-xs text-red-200 hover:bg-red-500/15 transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" /> Remove
                </button>
              )}
            </div>
            {pvpiFileName && (
              <p className="text-[11px] font-mono text-emerald-300 truncate">
                Loaded locally: {pvpiFileName}
              </p>
            )}
            {pvpiError && <p className="text-[11px] text-red-300">{pvpiError}</p>}
          </div>

          <label className="flex items-center gap-2.5 text-xs text-white/75 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={showCredit}
              onChange={(e) => setShowCredit(e.target.checked)}
              className="rounded border-white/30 bg-white/10 accent-[#38BDF8]"
            />
            <span>Show small free-tool credit line in poster footer (removable)</span>
          </label>
        </div>

        {/* Live Preview & Print Column */}
        <div className="lg:col-span-7 min-w-0 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-[#0B0E14] border border-white/10 p-4 print:hidden">
            <div className="text-xs text-white/70">
              <strong className="text-white">Live {paper} Print Preview</strong> - High-contrast
              counter poster
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleDownloadQrPng}
                disabled={!shopQrDataUrl}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 hover:border-[#38BDF8]/60 disabled:opacity-40 px-3.5 py-2.5 text-xs font-semibold text-white transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-[#38BDF8]" /> Download Shop QR PNG
              </button>
              <button
                type="button"
                onClick={handlePrint}
                disabled={!shopQrDataUrl}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] hover:brightness-105 disabled:opacity-40 px-4 py-2.5 text-xs font-bold text-white transition-all"
              >
                <Printer className="w-3.5 h-3.5" /> Print / Save {paper} PDF
              </button>
            </div>
          </div>

          {downloadNote && (
            <p className="text-xs text-emerald-300 bg-emerald-500/10 border border-emerald-400/20 rounded-xl px-3.5 py-2 print:hidden">
              {downloadNote}
            </p>
          )}

          {/* Printable Swiss-Apothecary White Standee */}
          <div
            id="standee-print-area"
            className={`mx-auto w-full min-w-0 bg-white text-[#0F172A] rounded-2xl border-2 border-[#0F172A] shadow-2xl overflow-hidden ${
              isA5 ? 'max-w-[460px]' : 'max-w-[680px]'
            }`}
          >
            {/* Top Clinical Header */}
            <div
              className={`bg-[#0B1220] text-white text-center ${
                isA5 ? 'px-4 py-4 space-y-1' : 'px-6 py-6 space-y-2'
              }`}
            >
              <p
                className={`font-mono uppercase tracking-[0.14em] text-[#7DD3FC] ${
                  isA5 ? 'text-[9px]' : 'text-[10.5px]'
                }`}
              >
                {mode === 'hospital' ? copy.eyebrowHospital : copy.eyebrowRetail}
              </p>
              <h3
                className={`font-bold tracking-tight leading-tight ${
                  isA5 ? 'text-xl' : 'text-3xl'
                }`}
              >
                {storeName.trim() || 'Your Medical Store Name'}
              </h3>
              <p className={`text-slate-200 ${isA5 ? 'text-[10.5px]' : 'text-xs'}`}>
                {address.trim() || 'Licensed Shop Address'}
              </p>
            </div>

            {/* Panel 1: Shop Website QR */}
            <div className={isA5 ? 'p-4 space-y-3' : 'p-6 space-y-5'}>
              <div className="text-center space-y-1">
                <p className={`font-bold text-[#0F172A] leading-snug ${isA5 ? 'text-sm' : 'text-lg'}`}>
                  {copy.scanTitle}
                </p>
                {copy.scanTitleHi && (
                  <p className={`font-semibold text-[#0369A1] ${isA5 ? 'text-xs' : 'text-sm'}`}>
                    {copy.scanTitleHi}
                  </p>
                )}
                {mode === 'hospital' && (
                  <p className={`text-slate-600 pt-0.5 ${isA5 ? 'text-[10px]' : 'text-xs'}`}>
                    {copy.hospitalNote}
                    {copy.hospitalNoteHi ? ` ${copy.hospitalNoteHi}` : ''}
                  </p>
                )}
              </div>

              <div className="flex flex-col items-center gap-2.5">
                <div
                  className={`rounded-2xl bg-white border-2 border-[#0F172A] p-3 flex items-center justify-center ${
                    isA5 ? 'w-40 h-40 sm:w-44 sm:h-44' : 'w-48 h-48 sm:w-60 sm:h-60'
                  }`}
                >
                  {shopQrDataUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={shopQrDataUrl}
                      alt={`Counter QR code for ${storeName || 'medical store'} website ${displayHost(normalizedUrl)}`}
                      className="w-full h-full object-contain"
                    />
                  ) : (
                    <div className="text-center text-slate-400 space-y-1">
                      <QrCode className="w-10 h-10 mx-auto" />
                      <span className="block text-[10px]">Valid URL required</span>
                    </div>
                  )}
                </div>

                <div className="text-center space-y-0.5">
                  <p
                    className={`font-mono font-bold text-[#0369A1] break-all ${
                      isA5 ? 'text-xs' : 'text-base'
                    }`}
                  >
                    {displayHost(normalizedUrl)}
                  </p>
                  <p className={`text-slate-600 ${isA5 ? 'text-[9.5px]' : 'text-[11px]'}`}>
                    {copy.noLoginNote}
                  </p>
                </div>
              </div>

              {/* Licence & Pharmacist Strip */}
              <div
                className={`rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-2 gap-3 ${
                  isA5 ? 'p-3 text-[10px]' : 'p-4 text-xs'
                }`}
              >
                <div className="space-y-0.5">
                  <p className="font-mono uppercase tracking-wider text-[#0369A1] font-bold text-[10px]">
                    {copy.licenceLabel}
                  </p>
                  <p className="text-[#0F172A] font-medium">
                    Form 20: <span className="font-mono">{form20 || '-'}</span>
                  </p>
                  <p className="text-[#0F172A] font-medium">
                    Form 21: <span className="font-mono">{form21 || '-'}</span>
                  </p>
                </div>

                <div className="space-y-0.5">
                  <p className="font-mono uppercase tracking-wider text-[#0369A1] font-bold text-[10px]">
                    {copy.pharmacistLabel}
                  </p>
                  <p className="text-[#0F172A] font-medium">{pharmacistName || '-'}</p>
                  <p className="text-slate-700 font-mono">{uppcNo || '-'}</p>
                </div>

                <div className="space-y-0.5 border-t border-slate-200 pt-2">
                  <span className="text-slate-500">{copy.stockLabel}: </span>
                  <strong className="text-[#0F172A]">{stockDate || '-'}</strong>
                </div>

                <div className="space-y-0.5 border-t border-slate-200 pt-2">
                  <span className="text-slate-500">{copy.timingLabel}: </span>
                  <strong className="text-[#0F172A]">{timings || '-'}</strong>
                  {phone && (
                    <span className="block text-slate-700 font-mono pt-0.5">{phone}</span>
                  )}
                </div>
              </div>

              {/* Visually Separated Panel 2: Official CDSCO PvPI Panel */}
              <div
                className={`rounded-xl border-2 border-dashed border-amber-600/70 bg-amber-50/70 flex flex-col sm:flex-row items-center gap-4 ${
                  isA5 ? 'p-3' : 'p-4'
                }`}
              >
                <div
                  className={`rounded-lg bg-white border border-amber-300 shrink-0 flex items-center justify-center overflow-hidden ${
                    isA5 ? 'w-20 h-20' : 'w-24 h-24'
                  }`}
                >
                  {pvpiDataUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={pvpiDataUrl}
                      alt="Uploaded official IPC CDSCO PvPI QR graphic"
                      className="w-full h-full object-contain p-1"
                    />
                  ) : (
                    <div className="text-center p-1.5 space-y-0.5">
                      <AlertTriangle className="w-5 h-5 text-amber-700 mx-auto" />
                      <span className="block text-[8.5px] font-bold uppercase leading-tight text-amber-900">
                        Official PvPI QR Slot
                      </span>
                    </div>
                  )}
                </div>

                <div className="space-y-1 text-center sm:text-left min-w-0">
                  <p className={`font-bold text-amber-950 leading-snug ${isA5 ? 'text-[11px]' : 'text-sm'}`}>
                    {copy.pvpiHeading}
                  </p>
                  {copy.pvpiHeadingHi && (
                    <p className={`font-semibold text-amber-900 ${isA5 ? 'text-[10px]' : 'text-xs'}`}>
                      {copy.pvpiHeadingHi}
                    </p>
                  )}
                  <p className={`text-amber-950/90 ${isA5 ? 'text-[9.5px]' : 'text-[11px]'}`}>
                    {copy.pvpiSub}
                  </p>
                  <p
                    className={`font-mono font-bold text-[#0F172A] inline-flex items-center gap-1 ${
                      isA5 ? 'text-xs' : 'text-base'
                    }`}
                  >
                    <Phone className="w-3.5 h-3.5 text-amber-700" /> 1800-180-3024
                  </p>
                  <p className={`text-amber-900/80 ${isA5 ? 'text-[8.5px]' : 'text-[10px]'}`}>
                    {copy.pvpiHours}
                  </p>
                  {!pvpiDataUrl && (
                    <p className={`text-amber-800 italic ${isA5 ? 'text-[8.5px]' : 'text-[9.5px]'}`}>
                      {copy.pvpiPlaceholderTitle}. {copy.pvpiPlaceholderHint}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Poster Footer */}
            <div className="border-t border-slate-200 bg-slate-50 px-4 py-2 flex flex-wrap items-center justify-between gap-1 text-[9.5px] text-slate-600">
              <span>
                Note: Public information poster only. Verify premises-specific rules with your
                District Drug Inspector.
              </span>
              {showCredit && (
                <span className="font-mono text-slate-500 break-all">
                  vinebdigital.com/tools/pharmacy-counter-qr-standee
                </span>
              )}
            </div>
          </div>

          <p className="text-[11px] text-white/55 text-center print:hidden">
            Tip: After printing, scan the laminated poster with 2 different smartphones over mobile
            data (not shop Wi-Fi) to verify instant load speed at your billing counter.
          </p>
        </div>
      </div>
    </div>
  );
}