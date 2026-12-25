import React from "react";
import { Funnel, FunnelChart, Tooltip as RechartsTooltip, ResponsiveContainer, LabelList, Cell } from "recharts";
import { KpiStatGrid, KpiStatItem } from "./KpiStatGrid";

interface FunnelsViewProps {
  onStatClick?: (statTitle: string) => void;
}

const funnelData = [
  { value: 12500, name: 'Visitors', fill: '#2563EB' },
  { value: 1204, name: 'Leads', fill: '#0284C7' },
  { value: 350, name: 'Qualified', fill: '#0891B2' },
  { value: 85, name: 'Closed Won', fill: '#22D3EE' }
];

export function FunnelsView({ onStatClick }: FunnelsViewProps) {
  const statCards: KpiStatItem[] = [
    { label: "Conv. Rate", value: "9.6%", delta: "+1.2%", sub: "Visitor → Lead", isPositive: true, accent: true },
    { label: "Leads Captured", value: "1,204", delta: "+145", sub: "Qualified pipeline", isPositive: true },
    { label: "Deal Value", value: "₹45,000", delta: "+₹2.5k", sub: "Average ticket", isPositive: true },
    { label: "A/B Winner", value: "Variant B", delta: "+18%", sub: "Checkout flow lift", isPositive: true },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-100/90 border border-slate-200/80 px-3.5 py-2 text-[11px] text-slate-600">
        <span className="font-semibold text-slate-800">Illustrative Sample Funnel</span>
        <span>Demo layout showing how client pipeline stages are tracked (not live agency totals).</span>
      </div>
      <KpiStatGrid items={statCards} onStatClick={onStatClick} />

      <div className="grid grid-cols-1 gap-4 sm:gap-6">
        {/* Funnel Chart */}
        <div className="bg-white rounded-2xl border border-black/5 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] p-4 sm:p-5 md:p-6">
          <div className="mb-2">
            <h3 className="text-base sm:text-lg font-semibold text-slate-900">Pipeline Conversion Funnel</h3>
            <p className="text-xs sm:text-sm text-slate-500">Visitor drop-off analysis through the acquisition funnel</p>
          </div>
          <div className="h-[240px] sm:h-[340px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <FunnelChart margin={{ top: 8, right: 86, left: 8, bottom: 8 }}>
                <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
                <Funnel dataKey="value" data={funnelData} isAnimationActive={false}>
                  <LabelList position="right" fill="#64748B" stroke="none" dataKey="name" fontSize={12} fontWeight={500} />
                  {funnelData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.fill} />
                  ))}
                </Funnel>
              </FunnelChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
