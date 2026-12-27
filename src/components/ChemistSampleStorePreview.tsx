'use client';

import { useState } from 'react';
import { Clock, MapPin, QrCode, Search, ShieldAlert, UserCheck } from 'lucide-react';

const SAMPLE_STOCK = [
  { name: 'Paracetamol 500mg Tablet', pack: 'Strip of 15', status: 'Available' },
  { name: 'ORS Powder (WHO Formula)', pack: '21.8g Sachet', status: 'Available' },
  { name: 'Pantoprazole 40mg Tablet', pack: 'Strip of 15', status: 'Available' },
  { name: 'Cetirizine 10mg Tablet', pack: 'Strip of 10', status: 'Low Stock' },
  { name: 'Digital Thermometer', pack: '1 Unit', status: 'Available' },
  { name: 'Surgical Face Mask (3-Ply)', pack: 'Pack of 10', status: 'Available' },
  { name: 'Hand Sanitizer 100ml', pack: '1 Bottle', status: 'Available' },
  { name: 'Cotton Bandage Roll', pack: '10cm x 4m', status: 'Out of Stock' },
];

export function ChemistSampleStorePreview() {
  const [query, setQuery] = useState('');
  const filtered = SAMPLE_STOCK.filter((item) =>
    item.name.toLowerCase().includes(query.trim().toLowerCase())
  );

  return (
    <div className="rounded-3xl bg-white text-[#0F172A] border border-slate-200 shadow-2xl overflow-hidden">
      {/* Sample Banner */}
      <div className="bg-amber-50 border-b border-amber-200 px-5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-900">
        <span className="font-semibold inline-flex items-center gap-1.5">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-700" />
          SAMPLE STORE PREVIEW (Demo Layout Only)
        </span>
        <span className="font-mono text-[11px]">Not a real pharmacy or licence</span>
      </div>

      {/* Store Header */}
      <div className="p-6 sm:p-8 border-b border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-8 space-y-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#0369A1] font-semibold">
            Public Retail Pharmacy Information Page
          </p>
          <h3 className="text-2xl font-bold tracking-tight">
            Sample Medical Store (Your Store Name)
          </h3>
          <p className="text-sm text-slate-600 flex items-start gap-1.5">
            <MapPin className="w-4 h-4 text-[#0369A1] shrink-0 mt-0.5" />
            <span>Shop Address Exactly as Printed on Drug Licence, Ghaziabad, UP 201001</span>
          </p>
          <p className="text-xs text-slate-500 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <span>Open Daily: 9:00 AM to 10:00 PM (Editable)</span>
          </p>
        </div>

        <div className="md:col-span-4 rounded-2xl bg-slate-50 border border-slate-200 p-4 flex items-center gap-3.5">
          <div className="w-16 h-16 rounded-xl bg-white border border-slate-300 flex items-center justify-center shrink-0">
            <QrCode className="w-10 h-10 text-[#0F172A]" strokeWidth={1.5} />
          </div>
          <div className="min-w-0 space-y-0.5">
            <p className="text-xs font-bold text-[#0F172A]">Billing Counter QR</p>
            <p className="text-[11px] text-slate-600 leading-snug">
              Scan to view licence, pharmacist &amp; weekly stock list.
            </p>
            <p className="font-mono text-[10px] text-[#0369A1] truncate">
              yourstorename.in
            </p>
          </div>
        </div>
      </div>

      {/* Licence & Pharmacist */}
      <div className="p-6 sm:p-8 border-b border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50/70">
        <div className="rounded-2xl bg-white border border-slate-200 p-4 space-y-1.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#0369A1] font-semibold">
            Drug Licence Details (Sample)
          </p>
          <p className="text-xs text-slate-700">
            <strong>Form 20 (Retail):</strong> UP-GZB-20-XXXX (Placeholder)
          </p>
          <p className="text-xs text-slate-700">
            <strong>Form 21 (Biologicals):</strong> UP-GZB-21-XXXX (Placeholder)
          </p>
          <p className="text-xs text-slate-700">
            <strong>Licensee Name:</strong> Your Legal Name (As per Licence)
          </p>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200 p-4 flex items-start gap-3">
          <div className="w-12 h-12 rounded-xl bg-cyan-50 border border-cyan-200 flex items-center justify-center shrink-0">
            <UserCheck className="w-6 h-6 text-[#0369A1]" />
          </div>
          <div className="space-y-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#0369A1] font-semibold">
              Registered Pharmacist (Sample)
            </p>
            <p className="text-xs text-slate-700">
              <strong>Name:</strong> Pharmacist Name (With Consent Photo)
            </p>
            <p className="text-xs text-slate-700">
              <strong>Council Reg. No.:</strong> UPPC-XXXXXX (Placeholder)
            </p>
          </div>
        </div>
      </div>

      {/* Weekly Medicine Stock List */}
      <div className="p-6 sm:p-8 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h4 className="text-base font-bold text-[#0F172A]">
              Weekly Medicine Stock List (No Login / No OTP)
            </h4>
            <p className="text-xs font-mono text-slate-500">
              Last Updated: Monday, Sample Date (Updated Weekly from Billing Export)
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search medicine name..."
              aria-label="Search sample medicine stock"
              className="w-full h-9 rounded-xl border border-slate-200 bg-slate-50 pl-8 pr-3 text-xs text-[#0F172A] focus:border-[#0369A1] focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 font-mono uppercase text-[10px] text-slate-500">
                <th className="py-2.5 px-4">Item Name (Sample)</th>
                <th className="py-2.5 px-4">Pack Size</th>
                <th className="py-2.5 px-4 text-right">Availability</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={3} className="py-4 px-4 text-center text-slate-500">
                    No matching sample item.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.name}>
                    <td className="py-2.5 px-4 font-medium text-[#0F172A]">{item.name}</td>
                    <td className="py-2.5 px-4 text-slate-600">{item.pack}</td>
                    <td className="py-2.5 px-4 text-right">
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold ${
                          item.status === 'Available'
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : item.status === 'Low Stock'
                              ? 'bg-amber-50 text-amber-800 border border-amber-200'
                              : 'bg-red-50 text-red-700 border border-red-200'
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <p className="text-[11px] text-slate-500">
          Note: Hospital pharmacies have an additional purchase-price and patient-price list section. Retail chemists display licence, pharmacist, address, and weekly stock availability.
        </p>
      </div>
    </div>
  );
}
