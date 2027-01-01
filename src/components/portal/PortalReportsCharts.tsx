'use client';

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

export interface PortalReportTrendPoint {
  month: string;
  clicks: number;
  impressions: number;
  sessions: number;
}

export function PortalReportsCharts({ data }: { data: PortalReportTrendPoint[] }) {
  if (data.length === 0) return null;

  const chartData = [...data].reverse();

  return (
    <div className="rounded-2xl bg-white border border-[#E2E8F0] p-5 sm:p-6 space-y-4">
      <div>
        <p className="text-[11px] font-mono uppercase tracking-[0.12em] text-[#0891B2]">
          Interactive Trend
        </p>
        <h2 className="text-base font-bold text-[#0F172A] mt-0.5">
          Clicks, Impressions &amp; GA4 Sessions by Month
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="h-[240px] w-full min-w-0">
          <p className="text-[11px] font-mono uppercase text-[#64748B] mb-2">
            Organic Clicks vs GA4 Sessions
          </p>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '12px',
                  color: '#fff',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '11px' }} />
              <Bar dataKey="clicks" name="Organic Clicks" fill="#0891B2" radius={[4, 4, 0, 0]} />
              <Bar dataKey="sessions" name="GA4 Sessions" fill="#2563EB" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="h-[240px] w-full min-w-0">
          <p className="text-[11px] font-mono uppercase text-[#64748B] mb-2">
            Search Impressions
          </p>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#64748B' }} />
              <YAxis tick={{ fontSize: 11, fill: '#64748B' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0F172A',
                  border: 'none',
                  borderRadius: '10px',
                  fontSize: '12px',
                  color: '#fff',
                }}
              />
              <Bar
                dataKey="impressions"
                name="Impressions"
                fill="#0284C7"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
