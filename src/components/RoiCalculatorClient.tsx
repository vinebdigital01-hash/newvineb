'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Calculator, MessageCircle } from 'lucide-react';
import { CalculatorLeadBridge } from '@/components/CalculatorLeadBridge';
import { getWhatsAppUrl, SITE_CONFIG } from '@/lib/site-config';

type PresetKey = 'realestate' | 'clinic' | 'd2c';

interface PresetState {
  label: string;
  leadsPerMonth: number;
  leakRatePct: number;
  recoveryRatePct: number;
  leadConvPct: number;
  grossProfitPerCustomer: number;
  monthlyVisitors: number;
  currentEnquiryPct: number;
  newEnquiryPct: number;
  codOrders: number;
  currentRtoPct: number;
  targetRtoPct: number;
  costPerRto: number;
  investment: number;
  monthlyRunningCost: number;
}

const PRESETS: Record<PresetKey, PresetState> = {
  realestate: {
    label: 'Real Estate',
    leadsPerMonth: 150,
    leakRatePct: 35,
    recoveryRatePct: 30,
    leadConvPct: 1.5,
    grossProfitPerCustomer: 100000,
    monthlyVisitors: 0,
    currentEnquiryPct: 0,
    newEnquiryPct: 0,
    codOrders: 0,
    currentRtoPct: 0,
    targetRtoPct: 0,
    costPerRto: 0,
    investment: 25000,
    monthlyRunningCost: 0,
  },
  clinic: {
    label: 'Clinic / Coaching',
    leadsPerMonth: 80,
    leakRatePct: 40,
    recoveryRatePct: 30,
    leadConvPct: 25,
    grossProfitPerCustomer: 8000,
    monthlyVisitors: 1000,
    currentEnquiryPct: 2.0,
    newEnquiryPct: 2.5,
    codOrders: 0,
    currentRtoPct: 0,
    targetRtoPct: 0,
    costPerRto: 0,
    investment: 39999,
    monthlyRunningCost: 0,
  },
  d2c: {
    label: 'D2C Shopify (COD)',
    leadsPerMonth: 0,
    leakRatePct: 0,
    recoveryRatePct: 0,
    leadConvPct: 0,
    grossProfitPerCustomer: 0,
    monthlyVisitors: 0,
    currentEnquiryPct: 0,
    newEnquiryPct: 0,
    codOrders: 600,
    currentRtoPct: 30,
    targetRtoPct: 22,
    costPerRto: 150,
    investment: 24999,
    monthlyRunningCost: 0,
  },
};

function formatInr(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

export default function RoiCalculatorClient() {
  const [activePreset, setActivePreset] = useState<PresetKey>('realestate');
  const [state, setState] = useState<PresetState>(PRESETS.realestate);

  const selectPreset = (key: PresetKey) => {
    setActivePreset(key);
    setState(PRESETS[key]);
  };

  const updateField = (field: keyof PresetState, raw: string) => {
    const val = Math.max(0, Number.parseFloat(raw) || 0);
    setState((prev) => ({ ...prev, [field]: val }));
  };

  // Lead-leak recovery (CRM): 0.5 factor because recovered leads are colder than fresh ones
  const leakedLeads = state.leadsPerMonth * (state.leakRatePct / 100);
  const recoveredLeads = leakedLeads * (state.recoveryRatePct / 100);
  const crmExtraCustomers = recoveredLeads * (state.leadConvPct / 100) * 0.5;
  const crmMonthlyGain = crmExtraCustomers * state.grossProfitPerCustomer;

  // Website enquiry lift
  const enquiryLiftPct = Math.max(0, state.newEnquiryPct - state.currentEnquiryPct) / 100;
  const extraEnquiries = state.monthlyVisitors * enquiryLiftPct;
  const webExtraCustomers = extraEnquiries * (state.leadConvPct / 100);
  const webMonthlyGain = webExtraCustomers * state.grossProfitPerCustomer;

  // Shopify COD RTO savings
  const rtoDropPct = Math.max(0, state.currentRtoPct - state.targetRtoPct) / 100;
  const rtoMonthlySaving = state.codOrders * rtoDropPct * state.costPerRto;

  const baseMonthlyGain = crmMonthlyGain + webMonthlyGain + rtoMonthlySaving;
  const netBaseGain = baseMonthlyGain - state.monthlyRunningCost;
  const netConservativeGain = baseMonthlyGain * 0.5 - state.monthlyRunningCost;

  const basePaybackText =
    netBaseGain > 0 ? `${(state.investment / netBaseGain).toFixed(1)} months` : 'No payback at these numbers';
  const conservativePaybackText =
    netConservativeGain > 0
      ? `${(state.investment / netConservativeGain).toFixed(1)} months`
      : 'No payback at these numbers';

  return (
    <div className="rounded-2xl bg-[#0B0E14] border border-white/12 p-6 sm:p-8 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#38BDF8] flex items-center gap-2">
            <Calculator className="w-3.5 h-3.5" /> Illustrative Presets (Replace With Your Numbers)
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => selectPreset(key)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                activePreset === key
                  ? 'bg-white text-[#06080F]'
                  : 'bg-white/[0.04] border border-white/10 text-white/75 hover:text-white'
              }`}
            >
              {PRESETS[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* Inputs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        <label className="space-y-1.5 text-xs">
          <span className="text-white/75 font-medium block">Monthly leads</span>
          <input
            type="number"
            min={0}
            value={state.leadsPerMonth}
            onChange={(e) => updateField('leadsPerMonth', e.target.value)}
            className="w-full h-11 rounded-lg bg-[#06080F] border border-white/15 px-3 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
          />
        </label>
        <label className="space-y-1.5 text-xs">
          <span className="text-white/75 font-medium block">Leak rate (% no reply within 24h)</span>
          <input
            type="number"
            min={0}
            max={100}
            value={state.leakRatePct}
            onChange={(e) => updateField('leakRatePct', e.target.value)}
            className="w-full h-11 rounded-lg bg-[#06080F] border border-white/15 px-3 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
          />
        </label>
        <label className="space-y-1.5 text-xs">
          <span className="text-white/75 font-medium block">Recovery rate (% won back by CRM)</span>
          <input
            type="number"
            min={0}
            max={100}
            value={state.recoveryRatePct}
            onChange={(e) => updateField('recoveryRatePct', e.target.value)}
            className="w-full h-11 rounded-lg bg-[#06080F] border border-white/15 px-3 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
          />
        </label>
        <label className="space-y-1.5 text-xs">
          <span className="text-white/75 font-medium block">Lead-to-customer conversion (%)</span>
          <input
            type="number"
            min={0}
            max={100}
            step="0.1"
            value={state.leadConvPct}
            onChange={(e) => updateField('leadConvPct', e.target.value)}
            className="w-full h-11 rounded-lg bg-[#06080F] border border-white/15 px-3 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
          />
        </label>
        <label className="space-y-1.5 text-xs">
          <span className="text-white/75 font-medium block">Gross profit per customer (₹)</span>
          <input
            type="number"
            min={0}
            value={state.grossProfitPerCustomer}
            onChange={(e) => updateField('grossProfitPerCustomer', e.target.value)}
            className="w-full h-11 rounded-lg bg-[#06080F] border border-white/15 px-3 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
          />
        </label>
        <label className="space-y-1.5 text-xs">
          <span className="text-white/75 font-medium block">One-time investment (₹)</span>
          <input
            type="number"
            min={0}
            value={state.investment}
            onChange={(e) => updateField('investment', e.target.value)}
            className="w-full h-11 rounded-lg bg-[#06080F] border border-white/15 px-3 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
          />
        </label>
        <label className="space-y-1.5 text-xs">
          <span className="text-white/75 font-medium block">Monthly COD orders (D2C)</span>
          <input
            type="number"
            min={0}
            value={state.codOrders}
            onChange={(e) => updateField('codOrders', e.target.value)}
            className="w-full h-11 rounded-lg bg-[#06080F] border border-white/15 px-3 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
          />
        </label>
        <label className="space-y-1.5 text-xs">
          <span className="text-white/75 font-medium block">Current vs Target RTO (%)</span>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="number"
              min={0}
              max={100}
              value={state.currentRtoPct}
              onChange={(e) => updateField('currentRtoPct', e.target.value)}
              className="w-full h-11 rounded-lg bg-[#06080F] border border-white/15 px-3 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
            />
            <input
              type="number"
              min={0}
              max={100}
              value={state.targetRtoPct}
              onChange={(e) => updateField('targetRtoPct', e.target.value)}
              className="w-full h-11 rounded-lg bg-[#06080F] border border-white/15 px-3 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
            />
          </div>
        </label>
        <label className="space-y-1.5 text-xs">
          <span className="text-white/75 font-medium block">Cost per RTO parcel (₹)</span>
          <input
            type="number"
            min={0}
            value={state.costPerRto}
            onChange={(e) => updateField('costPerRto', e.target.value)}
            className="w-full h-11 rounded-lg bg-[#06080F] border border-white/15 px-3 text-sm text-white focus:border-[#38BDF8] focus:outline-none"
          />
        </label>
      </div>

      {/* Outputs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/10">
        <div className="rounded-xl bg-[#06080F] border border-white/10 p-4">
          <p className="font-mono text-[11px] uppercase text-white/50">Monthly Gain (Base Case)</p>
          <p className="text-2xl font-bold text-white mt-1">{formatInr(netBaseGain)}</p>
        </div>
        <div className="rounded-xl bg-[#06080F] border border-[#38BDF8]/30 p-4">
          <p className="font-mono text-[11px] uppercase text-[#38BDF8]">Payback (Base Case)</p>
          <p className="text-2xl font-bold text-white mt-1">{basePaybackText}</p>
        </div>
        <div className="rounded-xl bg-[#06080F] border border-white/10 p-4">
          <p className="font-mono text-[11px] uppercase text-amber-400">Payback (Conservative 50%)</p>
          <p className="text-2xl font-bold text-white mt-1">{conservativePaybackText}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <p className="text-xs text-white/55">
          Estimates only, not guarantees. Replace preset numbers with your real 30-day data.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/start/crm-development"
            className="inline-flex items-center gap-2 bg-white hover:bg-slate-200 text-[#06080F] text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
          >
            Request Written Quote <ArrowRight className="w-4 h-4" />
          </Link>
          <a
            href={getWhatsAppUrl(
              `Hi Vine B Digital, I used the ROI Calculator (estimated base gain ${formatInr(netBaseGain)}/mo) and want to review my real numbers.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/15 hover:border-[#25D366] text-white text-xs sm:text-sm font-medium px-4 py-2.5 rounded-xl transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-[#25D366]" /> Check With {SITE_CONFIG.phoneDisplay}
          </a>
        </div>
      </div>

      <div className="pt-3 border-t border-white/10">
        <CalculatorLeadBridge
          source="roi-calculator"
          serviceTag={
            activePreset === 'd2c'
              ? 'Shopify & E-Commerce Store Development'
              : 'Custom CRM Development (WhatsApp & Lead Pipeline)'
          }
          heading="Send your ROI estimate to our team"
          ctaLabel="Send These Numbers for Free Audit"
          summaryText={`ROI Calculator (${state.label}): Est. Base Gain ${formatInr(netBaseGain)}/mo | Payback Base: ${basePaybackText} | Conservative: ${conservativePaybackText} | Investment: ${formatInr(state.investment)} | Leads/mo: ${state.leadsPerMonth} | Leak: ${state.leakRatePct}% | COD Orders: ${state.codOrders}`}
        />
      </div>
    </div>
  );
}
