'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Building2,
  Clock,
  FileCheck2,
  MapPin,
  QrCode,
  Search,
  ShieldAlert,
  UserCheck,
} from 'lucide-react';

type PreviewTab = 'prices' | 'roster' | 'licence';

interface SampleMedicine {
  brand: string;
  salt: string;
  manufacturer: string;
  pack: string;
  ptr: number;
  ptc: number;
  mrp: number;
  status: 'In Stock' | 'Low Stock';
  coldChain?: boolean;
}

const SAMPLE_MEDICINES: readonly SampleMedicine[] = [
  {
    brand: 'Sample Antibiotic 625 Duo Tablet',
    salt: 'Amoxicillin 500mg + Clavulanic Acid 125mg',
    manufacturer: 'Illustrative Pharma Co.',
    pack: 'Strip of 10',
    ptr: 161.2,
    ptc: 198.0,
    mrp: 223.15,
    status: 'In Stock',
  },
  {
    brand: 'Sample IV Injection 500mg Vial',
    salt: 'Cefuroxime / Illustrative Injectable',
    manufacturer: 'Illustrative Bio Labs',
    pack: '1 Vial',
    ptr: 94.5,
    ptc: 145.0,
    mrp: 210.0,
    status: 'In Stock',
  },
  {
    brand: 'Sample Basal Insulin Pen (2-8C)',
    salt: 'Insulin Glargine 100 IU/mL',
    manufacturer: 'Illustrative Care Ltd.',
    pack: '3mL Cartridge',
    ptr: 512.0,
    ptc: 589.0,
    mrp: 645.0,
    status: 'In Stock',
    coldChain: true,
  },
  {
    brand: 'Sample Pantoprazole IV 40mg',
    salt: 'Pantoprazole Sodium 40mg',
    manufacturer: 'Illustrative Pharma Co.',
    pack: '1 Vial',
    ptr: 21.8,
    ptc: 38.0,
    mrp: 58.5,
    status: 'In Stock',
  },
  {
    brand: 'Sample Paracetamol Infusion 100mL',
    salt: 'Paracetamol 1000mg / 100mL IV',
    manufacturer: 'Illustrative Healthcare',
    pack: '100mL Bottle',
    ptr: 36.4,
    ptc: 62.0,
    mrp: 98.0,
    status: 'Low Stock',
  },
  {
    brand: 'Sample Enoxaparin 40mg PFS (2-8C)',
    salt: 'Enoxaparin Sodium 40mg/0.4mL',
    manufacturer: 'Illustrative Bio Labs',
    pack: '1 Prefilled Syringe',
    ptr: 285.0,
    ptc: 360.0,
    mrp: 440.0,
    status: 'In Stock',
    coldChain: true,
  },
];

const SAMPLE_SHIFTS = [
  {
    shift: 'Morning Shift',
    hours: '08:00 AM - 04:00 PM',
    name: 'Pharmacist A (With Signed Consent)',
    regNo: 'UPPC-XXXXXX',
    qualification: 'B.Pharm',
  },
  {
    shift: 'Evening Shift',
    hours: '04:00 PM - 12:00 AM',
    name: 'Pharmacist B (With Signed Consent)',
    regNo: 'UPPC-XXXXXX',
    qualification: 'D.Pharm',
  },
  {
    shift: 'Night Shift (24x7 Coverage)',
    hours: '12:00 AM - 08:00 AM',
    name: 'Pharmacist C (With Signed Consent)',
    regNo: 'UPPC-XXXXXX',
    qualification: 'B.Pharm',
  },
] as const;

function sanitizeParam(val: string | null, fallback: string, maxLen = 60): string {
  const cleaned = (val ?? '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim();
  if (!cleaned) return fallback;
  return cleaned.slice(0, maxLen);
}

export function HospitalPharmacySamplePreview() {
  const searchParams = useSearchParams();
  const [tab, setTab] = useState<PreviewTab>('prices');
  const [query, setQuery] = useState('');

  const hospitalName = useMemo(
    () => sanitizeParam(searchParams.get('name'), 'Your Hospital Indoor Pharmacy', 64),
    [searchParams]
  );
  const city = useMemo(
    () => sanitizeParam(searchParams.get('city'), 'Lucknow / Ghaziabad, Uttar Pradesh', 42),
    [searchParams]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SAMPLE_MEDICINES;
    return SAMPLE_MEDICINES.filter(
      (item) =>
        item.brand.toLowerCase().includes(q) ||
        item.salt.toLowerCase().includes(q) ||
        item.manufacturer.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="rounded-3xl bg-white text-[#0F172A] border border-slate-200 shadow-2xl overflow-hidden">
      {/* Sample Banner */}
      <div className="bg-amber-50 border-b border-amber-200 px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-950">
        <span className="font-semibold inline-flex items-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
          INTERACTIVE HOSPITAL PHARMACY SAMPLE (Illustrative Data Only)
        </span>
        <span className="font-mono text-[11px] text-amber-900">
          Not a real hospital, licence, or live medicine price
        </span>
      </div>

      {/* Header */}
      <div className="p-6 sm:p-8 border-b border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-8 space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0369A1] font-semibold inline-flex items-center gap-1.5">
            <Building2 className="w-3.5 h-3.5" /> Public Hospital Indoor Pharmacy Disclosure Portal
          </p>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A]">
            {hospitalName}
          </h3>
          <p className="text-sm text-slate-600 flex items-start gap-1.5">
            <MapPin className="w-4 h-4 text-[#0369A1] shrink-0 mt-0.5" />
            <span>Hospital Premises Address (Exact as on Form 20 / 21), {city}</span>
          </p>
          <p className="text-xs text-slate-500 flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-slate-400" /> Open 24x7 (Multi-Shift Roster)
            </span>
            <span className="font-mono text-[11px] text-emerald-700 font-semibold">
              Stock &amp; Rates Updated: 30 Dec 2026 (Weekly Freshness Stamp)
            </span>
          </p>
        </div>

        <div className="md:col-span-4 rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="w-16 h-16 rounded-xl bg-white border border-slate-300 flex items-center justify-center shrink-0">
            <QrCode className="w-10 h-10 text-[#0F172A]" strokeWidth={1.5} />
          </div>
          <div className="min-w-0 space-y-0.5">
            <p className="text-xs font-bold text-[#0F172A]">OPD / IPD Counter QR</p>
            <p className="text-[11px] text-slate-600 leading-snug">
              Zero login required to view PTR, PTC, MRP &amp; on-duty pharmacist.
            </p>
            <p className="font-mono text-[10px] text-[#0369A1] truncate">
              yourhospitalpharmacy.in
            </p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 sm:px-8 pt-4 border-b border-slate-200 flex flex-wrap gap-2 bg-slate-50/60">
        {(
          [
            { id: 'prices', label: 'PTR / PTC / MRP Ledger' },
            { id: 'roster', label: '24x7 Pharmacist Roster' },
            { id: 'licence', label: 'Licence & Compliance Summary' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setTab(item.id)}
            className={`px-4 py-2.5 text-xs font-semibold rounded-t-xl border border-b-0 transition-colors ${
              tab === item.id
                ? 'bg-white text-[#0369A1] border-slate-200 -mb-px'
                : 'bg-transparent text-slate-600 border-transparent hover:text-[#0F172A]'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Tab Body */}
      <div className="p-6 sm:p-8 space-y-4">
        {tab === 'prices' && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search brand, generic salt, or company..."
                  aria-label="Search sample hospital medicine ledger"
                  className="w-full rounded-xl bg-slate-50 border border-slate-300 pl-10 pr-4 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:outline-none focus:border-[#0369A1]"
                />
              </div>
              <p className="text-[11px] text-slate-500">
                Disclosure only. Zero online Rx checkout or cart.
              </p>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-slate-200">
              <table className="w-full text-left text-xs min-w-[640px]">
                <thead className="bg-slate-100 text-slate-700 font-mono text-[10.5px] uppercase tracking-wider">
                  <tr>
                    <th className="px-4 py-3">Brand / Generic Salt</th>
                    <th className="px-4 py-3">Pack</th>
                    <th className="px-4 py-3 text-right">PTR (Purchase)</th>
                    <th className="px-4 py-3 text-right">PTC (Patient)</th>
                    <th className="px-4 py-3 text-right">MRP</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-6 text-center text-slate-500">
                        No sample medicines match &ldquo;{query}&rdquo;.
                      </td>
                    </tr>
                  ) : (
                    filtered.map((med) => (
                      <tr key={med.brand} className="hover:bg-slate-50">
                        <td className="px-4 py-3">
                          <p className="font-semibold text-[#0F172A]">
                            {med.brand}
                            {med.coldChain && (
                              <span className="ml-2 inline-flex rounded-full bg-cyan-50 border border-cyan-200 px-2 py-0.5 text-[9.5px] font-mono text-[#0369A1]">
                                2-8C
                              </span>
                            )}
                          </p>
                          <p className="text-[11px] text-slate-600">{med.salt}</p>
                          <p className="text-[10px] text-slate-400">{med.manufacturer}</p>
                        </td>
                        <td className="px-4 py-3 text-slate-600 whitespace-nowrap">{med.pack}</td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-700">
                          ₹{med.ptr.toFixed(2)}
                        </td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums font-bold text-[#0369A1]">
                          ₹{med.ptc.toFixed(2)}
                        </td>
                        <td className="px-4 py-3 text-right font-mono tabular-nums text-slate-500">
                          ₹{med.mrp.toFixed(2)}
                        </td>
                        <td className="px-4 py-3 whitespace-nowrap">
                          <span
                            className={`inline-flex rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                              med.status === 'In Stock'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-amber-50 text-amber-800 border border-amber-200'
                            }`}
                          >
                            {med.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              PTR = Price to Retailer (hospital procurement rate from distributor). PTC = Price to
              Consumer (price charged to the patient). MRP = Maximum Retail Price printed on pack.
              Figures above are purely illustrative placeholders.
            </p>
          </>
        )}

        {tab === 'roster' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {SAMPLE_SHIFTS.map((slot) => (
              <div
                key={slot.shift}
                className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-[#0369A1] font-bold">
                    {slot.shift}
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">{slot.qualification}</span>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                    <UserCheck className="w-5 h-5 text-[#0369A1]" />
                  </div>
                  <div className="space-y-0.5 text-xs">
                    <p className="font-bold text-[#0F172A]">{slot.name}</p>
                    <p className="font-mono text-[11px] text-slate-600">{slot.regNo}</p>
                    <p className="text-[11px] text-slate-500">{slot.hours}</p>
                  </div>
                </div>
              </div>
            ))}
            <p className="md:col-span-3 text-[11px] text-slate-500">
              Pharmacist photos are published only after signed written consent is recorded during
              onboarding.
            </p>
          </div>
        )}

        {tab === 'licence' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#0369A1] font-bold inline-flex items-center gap-1.5">
                <FileCheck2 className="w-3.5 h-3.5" /> Drug Licence Records (Sample)
              </p>
              <p className="text-slate-700">
                <strong>Form 20 (Retail):</strong> UP-XXX-20-XXXXX (Placeholder)
              </p>
              <p className="text-slate-700">
                <strong>Form 21 (Schedule C/C1 Cold Chain):</strong> UP-XXX-21-XXXXX (Placeholder)
              </p>
              <p className="text-slate-700">
                <strong>Licensee / Hospital Entity:</strong> {hospitalName}
              </p>
              <p className="text-slate-700">
                <strong>Rule 63 Renewal Alert:</strong> Tracked 60 days ahead inside owner Vault
              </p>
            </div>
            <div className="rounded-2xl bg-amber-50/70 border border-amber-200 p-5 space-y-2">
              <p className="font-mono text-[10px] uppercase tracking-wider text-amber-900 font-bold">
                CDSCO PvPI Safety Notice
              </p>
              <p className="text-amber-950 leading-relaxed">
                Separate official IPC/CDSCO PvPI QR poster displayed at the billing counter for
                reporting suspected medicine side effects. Toll-free helpline:{' '}
                <strong className="font-mono">1800-180-3024</strong> (Mon - Fri, 9:00 AM - 5:30 PM).
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
