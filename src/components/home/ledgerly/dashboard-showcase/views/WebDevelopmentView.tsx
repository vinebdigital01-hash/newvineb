import React from "react";
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer, Tooltip as RechartsTooltip } from "recharts";
import { KpiStatGrid, KpiStatItem } from "./KpiStatGrid";

interface WebDevelopmentViewProps {
  onStatClick?: (statTitle: string) => void;
}

const lighthouseData = [
  { subject: 'Performance', A: 94, fullMark: 100 },
  { subject: 'SEO', A: 100, fullMark: 100 },
  { subject: 'Accessibility', A: 98, fullMark: 100 },
  { subject: 'Best Practices', A: 100, fullMark: 100 },
];

export function WebDevelopmentView({ onStatClick }: WebDevelopmentViewProps) {
  const statCards: KpiStatItem[] = [
    { label: "Site Speed", value: "94/100", delta: "+12", sub: "Core Web Vitals", isPositive: true, accent: true },
    { label: "Load Time", value: "1.2s", delta: "-0.4s", sub: "First Contentful", isPositive: true },
    { label: "Uptime", value: "99.98%", delta: "+0.01%", sub: "Edge SLA", isPositive: true },
    { label: "Pages Live", value: "1,420", delta: "+45", sub: "Indexed routes", isPositive: true },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-100/90 border border-slate-200/80 px-3.5 py-2 text-[11px] text-slate-600">
        <span className="font-semibold text-slate-800">Target Engineering Benchmark</span>
        <span>Sample client web vitals dashboard view (actual scores vary by site).</span>
      </div>
      <KpiStatGrid items={statCards} onStatClick={onStatClick} />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {/* Radar Chart */}
        <div className="bg-white rounded-2xl border border-black/5 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] p-4 sm:p-5 md:p-6 flex flex-col">
          <div className="mb-2">
            <h3 className="text-base sm:text-lg font-semibold text-slate-900">Lighthouse Audit</h3>
            <p className="text-xs sm:text-sm text-slate-500">Core Web Vitals &amp; automated checks</p>
          </div>
          <div className="flex-1 min-h-[220px] sm:min-h-[280px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="68%" data={lighthouseData}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#64748B', fontSize: 11, fontWeight: 500 }} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                <Radar name="Score" dataKey="A" stroke="#2563EB" strokeWidth={2} fill="#06B6D4" fillOpacity={0.22} isAnimationActive={false} />
                <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Circular Gauges Demo (Custom SVG) */}
        <div className="bg-white rounded-2xl border border-black/5 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] p-4 sm:p-5 md:p-6">
          <div className="mb-4 sm:mb-6">
            <h3 className="text-base sm:text-lg font-semibold text-slate-900">Real-Time Performance</h3>
          </div>
          <div className="grid grid-cols-2 gap-4 sm:gap-6 place-items-center min-h-[220px] sm:h-[280px]">
            {lighthouseData.map((metric, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="40" stroke="#F1F5F9" strokeWidth="8" fill="none" />
                    <circle 
                      cx="50" cy="50" r="40" 
                      stroke={metric.A >= 98 ? "#06B6D4" : "#2563EB"} 
                      strokeWidth="8" 
                      fill="none" 
                      strokeDasharray="251.2" 
                      strokeDashoffset={251.2 - (251.2 * metric.A) / 100}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-lg sm:text-xl font-bold text-slate-900 tabular-nums">{metric.A}</span>
                  </div>
                </div>
                <span className="text-[10px] sm:text-xs font-semibold text-slate-500 mt-2 sm:mt-3 uppercase tracking-wider text-center">{metric.subject}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
