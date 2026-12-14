'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

interface StageDatum {
  stage: string;
  count: number;
}

interface SourceDatum {
  source: string;
  count: number;
}

interface RevenueDatum {
  name: string;
  value: number;
  color: string;
}

function formatInrShort(val: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(val);
}

export function AdminInsightsCharts({
  stageData,
  sourceData,
  revenueData,
}: {
  stageData: StageDatum[];
  sourceData: SourceDatum[];
  revenueData: RevenueDatum[];
}) {
  const totalRev = revenueData.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Funnel Stage BarChart */}
      <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5">
        <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#22D3EE]">
          Pipeline
        </p>
        <h2 className="text-sm font-semibold text-white mt-0.5 mb-4">
          Leads by Funnel Stage
        </h2>
        <div className="h-56 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={stageData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
              <XAxis
                dataKey="stage"
                tick={{ fill: '#94A3B8', fontSize: 10 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fill: '#94A3B8', fontSize: 10 }}
                axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#06080F',
                  border: '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '10px',
                  fontSize: '12px',
                  color: '#E2E8F0',
                }}
              />
              <Bar dataKey="count" fill="#22D3EE" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Leads by Source BarChart */}
      <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5">
        <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#22D3EE]">
          Acquisition
        </p>
        <h2 className="text-sm font-semibold text-white mt-0.5 mb-4">
          Leads by Source
        </h2>
        {sourceData.length === 0 ? (
          <div className="h-56 flex items-center justify-center text-xs text-[#64748B]">
            No lead source data yet.
          </div>
        ) : (
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sourceData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis
                  dataKey="source"
                  tick={{ fill: '#94A3B8', fontSize: 10 }}
                  axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                />
                <YAxis
                  allowDecimals={false}
                  tick={{ fill: '#94A3B8', fontSize: 10 }}
                  axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#06080F',
                    border: '1px solid rgba(255,255,255,0.12)',
                    borderRadius: '10px',
                    fontSize: '12px',
                    color: '#E2E8F0',
                  }}
                />
                <Bar dataKey="count" fill="#2563EB" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      {/* Revenue Split PieChart */}
      <div className="rounded-2xl bg-[#0B0F1A] border border-white/8 p-5">
        <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#22D3EE]">
          Cashflow
        </p>
        <h2 className="text-sm font-semibold text-white mt-0.5 mb-4">
          Collected vs Pending (INR)
        </h2>
        {totalRev === 0 ? (
          <div className="h-56 flex items-center justify-center text-xs text-[#64748B]">
            No invoice revenue data yet.
          </div>
        ) : (
          <>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={revenueData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius={42}
                    outerRadius={68}
                    paddingAngle={4}
                  >
                    {revenueData.map((entry, idx) => (
                      <Cell key={idx} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => formatInrShort(Number(value || 0))}
                    contentStyle={{
                      backgroundColor: '#06080F',
                      border: '1px solid rgba(255,255,255,0.12)',
                      borderRadius: '10px',
                      fontSize: '12px',
                      color: '#E2E8F0',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-2 flex items-center justify-center gap-4 text-xs">
              {revenueData.map((d) => (
                <div key={d.name} className="flex items-center gap-1.5 text-[#CBD5E1]">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: d.color }}
                  />
                  <span>
                    {d.name}: <span className="font-mono">{formatInrShort(d.value)}</span>
                  </span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
