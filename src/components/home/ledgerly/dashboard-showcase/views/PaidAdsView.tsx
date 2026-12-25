import React, { useState } from "react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip as RechartsTooltip, PieChart, Pie, Cell } from "recharts";
import { Search, Target, Megaphone } from "lucide-react";
import { cn } from "@/lib/utils";
import { formatINR, chartData, donutData, COLORS } from "./sharedData";
import { KpiStatGrid, KpiStatItem } from "./KpiStatGrid";

interface PaidAdsViewProps {
  onStatClick?: (statTitle: string) => void;
}

const realCampaigns = [
  { id: 1, name: "Broad Business Funnel (VBD_Archive_Nov23_24)", platform: "meta", spend: 8524.6, conversions: 230, cpl: "₹37.06" },
  { id: 2, name: "High-Ticket Targeted (VBD_CTWA_LeadGen_Nov26)", platform: "meta", spend: 4254.8, conversions: 10, cpl: "₹425.48" },
  { id: 3, name: "Gurgaon Real Estate (GURGAON_RE_WEB_WA_LEADS_V1)", platform: "meta", spend: 3134.4, conversions: 10, cpl: "₹313.44" },
];

export function PaidAdsView({ onStatClick }: PaidAdsViewProps) {
  const [timeframe, setTimeframe] = useState<'Daily' | 'Weekly' | 'Monthly'>('Monthly');
  const [sortConfig, setSortConfig] = useState<{ key: string, direction: 'asc' | 'desc' }>({ key: 'spend', direction: 'desc' });

  const statCards: KpiStatItem[] = [
    { label: "Total Ad Spend", value: "₹39,798", delta: "Verified", sub: "VINEB ADS total", isPositive: true },
    { label: "WhatsApp Leads", value: "250+", delta: "Direct", sub: "Tracked CTWA", isPositive: true, accent: true },
    { label: "Lowest CPL", value: "₹37.06", delta: "1.33% CTR", sub: "Broad Business Funnel", isPositive: true },
    { label: "Impressions", value: "71,600+", delta: "18,900+", sub: "Video plays / views", isPositive: true },
  ];

  const sortedCampaigns = [...realCampaigns].sort((a, b) => {
    const key = sortConfig.key as keyof typeof a;
    if (a[key] < b[key]) return sortConfig.direction === 'asc' ? -1 : 1;
    if (a[key] > b[key]) return sortConfig.direction === 'asc' ? 1 : -1;
    return 0;
  });

  const requestSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const PlatformIcon = ({ type }: { type: string }) => {
    switch(type) {
      case 'google': return <Search className="w-4 h-4 text-slate-500 shrink-0" />;
      case 'meta': return <Target className="w-4 h-4 text-blue-500 shrink-0" />;
      case 'instagram': return <Megaphone className="w-4 h-4 text-pink-500 shrink-0" />;
      default: return null;
    }
  };

  return (
    <div className="space-y-4 sm:space-y-6">
      <KpiStatGrid items={statCards} onStatClick={onStatClick} />

      {/* Campaign Table */}
      <div className="bg-white rounded-2xl border border-black/5 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-black/5">
          <h3 className="text-base sm:text-lg font-semibold text-slate-900">Active Campaigns</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-left whitespace-nowrap">
            <thead className="text-[11px] sm:text-xs text-slate-500 uppercase bg-slate-50/50">
              <tr>
                <th className="px-4 sm:px-6 py-3 sm:py-4 cursor-pointer hover:text-slate-900" onClick={() => requestSort('name')}>Campaign Name</th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 cursor-pointer hover:text-slate-900" onClick={() => requestSort('platform')}>Platform</th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 cursor-pointer hover:text-slate-900" onClick={() => requestSort('spend')}>Spend (INR)</th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 cursor-pointer hover:text-slate-900" onClick={() => requestSort('conversions')}>WhatsApp Leads</th>
                <th className="px-4 sm:px-6 py-3 sm:py-4 cursor-pointer hover:text-slate-900" onClick={() => requestSort('cpl')}>Cost / Lead</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5">
              {sortedCampaigns.map((camp) => (
                <tr key={camp.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 sm:px-6 py-3 sm:py-4 font-medium text-slate-900">{camp.name}</td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 capitalize">
                    <div className="flex items-center gap-2">
                      <PlatformIcon type={camp.platform} />
                      {camp.platform}
                    </div>
                  </td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-slate-600 tabular-nums">₹{camp.spend.toLocaleString('en-IN')}</td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 font-medium tabular-nums">{camp.conversions}</td>
                  <td className="px-4 sm:px-6 py-3 sm:py-4 text-emerald-600 font-semibold tabular-nums">{camp.cpl}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        
        {/* Line Chart Card */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-black/5 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] p-4 sm:p-5 md:p-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-6">
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-slate-900">Illustrative Trend Curve</h3>
              <p className="text-xs text-slate-500">Sample trajectory chart paired with verified VINEB ADS totals above</p>
            </div>
            <div className="flex bg-slate-100/80 p-1 rounded-lg w-fit">
              {["Daily", "Weekly", "Monthly"].map((t) => (
                <button
                  key={t}
                  onClick={() => setTimeframe(t as 'Daily' | 'Weekly' | 'Monthly')}
                  className={cn(
                    "px-2.5 sm:px-3 py-1 sm:py-1.5 text-xs font-medium rounded-md transition-all",
                    timeframe === t ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
                  )}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
          <div className="h-[180px] sm:h-[240px] lg:h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData[timeframe]} margin={{ top: 10, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPaidRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#3B82F6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} tickFormatter={formatINR} />
                <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} formatter={(value) => [`₹${Number(value ?? 0).toLocaleString()}`, 'Ad Revenue']} />
                <Area type="monotone" dataKey="revenue" stroke="#3B82F6" strokeWidth={2.5} fillOpacity={1} fill="url(#colorPaidRevenue)" isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart */}
        <div className="bg-white rounded-2xl border border-black/5 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] p-4 sm:p-5 md:p-6">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h3 className="text-base sm:text-lg font-semibold text-slate-900">Spend by Channel</h3>
              <p className="text-[11px] text-slate-500">Illustrative mix · Verified VINEB ADS total</p>
            </div>
          </div>
          <div className="h-[200px] sm:h-[220px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={donutData["Paid"]} cx="50%" cy="50%" innerRadius={56} outerRadius={80} paddingAngle={2} dataKey="value" isAnimationActive={false}>
                  {donutData["Paid"].map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                </Pie>
                <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} formatter={(value) => [`${value ?? 0}%`, 'Budget']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xs text-slate-500 font-medium">Total</span>
              <span className="text-lg font-bold text-slate-900 tabular-nums">₹39.8K</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-x-4 gap-y-2 justify-center mt-2">
            {donutData["Paid"].map((entry, idx) => (
              <div key={entry.name} className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                <span className="text-xs font-medium text-slate-600">{entry.name}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
