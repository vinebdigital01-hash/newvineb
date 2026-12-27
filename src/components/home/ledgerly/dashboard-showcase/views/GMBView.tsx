import React from "react";
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, ResponsiveContainer, Tooltip as RechartsTooltip, Cell } from "recharts";
import { KpiStatGrid, KpiStatItem } from "./KpiStatGrid";

interface GMBViewProps {
  onStatClick?: (statTitle: string) => void;
}

const reviewsOverTime = [
  { month: 'Jan', reviews: 12 },
  { month: 'Feb', reviews: 15 },
  { month: 'Mar', reviews: 14 },
  { month: 'Apr', reviews: 22 },
  { month: 'May', reviews: 18 },
  { month: 'Jun', reviews: 28 },
];

const starDistribution = [
  { rating: '5 Stars', count: 184 },
  { rating: '4 Stars', count: 32 },
  { rating: '3 Stars', count: 8 },
  { rating: '2 Stars', count: 2 },
  { rating: '1 Star', count: 4 },
];

export function GMBView({ onStatClick }: GMBViewProps) {
  const statCards: KpiStatItem[] = [
    { label: "Google Rating", value: "4.9 / 5", delta: "Sample", sub: "Sample data", isPositive: true, accent: true },
    { label: "Total Reviews", value: "230", delta: "Sample", sub: "Sample data", isPositive: true },
    { label: "Map Ranking", value: "#1", delta: "Sample", sub: "Sample layout", isPositive: true },
    { label: "Profile Views", value: "14.2k", delta: "Sample", sub: "Sample data", isPositive: true },
  ];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-amber-50 border border-amber-200/80 px-3.5 py-2 text-[11px] text-amber-900">
        <span className="font-semibold">Sample data</span>
        <span>Illustrative GBP reporting layout shown inside client portals (not live agency totals).</span>
      </div>
      <KpiStatGrid items={statCards} onStatClick={onStatClick} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        
        {/* Line Chart */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-black/5 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] p-4 sm:p-5 md:p-6">
          <div className="mb-4 sm:mb-6">
            <h3 className="text-base sm:text-lg font-semibold text-slate-900">Review Velocity</h3>
            <p className="text-xs sm:text-sm text-slate-500">New Google reviews acquired per month</p>
          </div>
          <div className="h-[180px] sm:h-[240px] lg:h-[280px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={reviewsOverTime} margin={{ top: 10, right: 4, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} />
                <RechartsTooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
                <Line type="monotone" dataKey="reviews" stroke="#2563EB" strokeWidth={2.5} dot={{ r: 4, fill: "#06B6D4", strokeWidth: 0 }} activeDot={{ r: 6 }} isAnimationActive={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bar Chart */}
        <div className="bg-white rounded-2xl border border-black/5 shadow-[0_2px_8px_-2px_rgba(0,0,0,0.04)] p-4 sm:p-5 md:p-6">
          <div className="mb-4 sm:mb-6">
            <h3 className="text-base sm:text-lg font-semibold text-slate-900">Rating Distribution</h3>
          </div>
          <div className="h-[180px] sm:h-[240px] lg:h-[280px] w-full relative">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={starDistribution} layout="vertical" margin={{ top: 0, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid horizontal={false} vertical={false} />
                <XAxis type="number" hide />
                <YAxis dataKey="rating" type="category" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: '#64748B' }} width={52} />
                <RechartsTooltip cursor={{ fill: 'transparent' }} contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
                <Bar dataKey="count" radius={[0, 4, 4, 0]} barSize={18} isAnimationActive={false}>
                  {starDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 0 ? '#2563EB' : index === 1 ? '#06B6D4' : index === 2 ? '#38BDF8' : '#94A3B8'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>
    </div>
  );
}
