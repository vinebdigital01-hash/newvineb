"use client";
import React, { useState } from "react";
import { Download, Share, Check, Copy, ChevronDown, Calendar, Bot, X, Briefcase, TrendingUp, BarChart3, Filter, FileText, Users, ExternalLink, Clock, CheckCircle2, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { OverviewView } from "./views/OverviewView";
import { PaidAdsView } from "./views/PaidAdsView";
import { WebDevelopmentView } from "./views/WebDevelopmentView";
import { GMBView } from "./views/GMBView";
import { FunnelsView } from "./views/FunnelsView";
import { useBookingModal } from "@/components/BookingModalContext";

interface DashboardContentProps {
  activeTab: string;
}

const SERVICES = ["Overview", "Paid Ads", "Web Development", "GMB Optimization", "Funnels"];
const CLIENTS = ["All Clients", "Patel Nagar Dental", "Noida Realty Hub", "Kaya D2C Store", "Sahibabad Exports"];
const DATES = ["Last 30 days", "Last 7 days", "This Quarter", "This Year"];

/* ── Sidebar Tab Content Components ────────────────────── */

function ActiveProjectsContent({ onAction }: { onAction: (source: string) => void }) {
  const projects = [
    { name: "Next.js Storefront Rebuild", client: "Kaya D2C Store", status: "In Progress", progress: 72, deadline: "Active Sprint", priority: "High" },
    { name: "Local Meta & Google Search Ads", client: "Patel Nagar Dental", status: "In Progress", progress: 65, deadline: "Active Sprint", priority: "Medium" },
    { name: "Noida Sec 62 Technical SEO + GMB", client: "Noida Realty Hub", status: "Review", progress: 90, deadline: "QA Sign-Off", priority: "High" },
    { name: "B2B RFQ Funnel + WhatsApp CRM", client: "Sahibabad Exports", status: "Planning", progress: 25, deadline: "Kickoff", priority: "Medium" },
  ];
  const statusColor: Record<string, string> = { "In Progress": "text-[#1D4ED8] bg-blue-50", "Review": "text-amber-600 bg-amber-50", "Planning": "text-slate-500 bg-slate-100" };
  const priorityColor: Record<string, string> = { High: "text-rose-600", Medium: "text-amber-600", Low: "text-slate-500" };

  return (
    <div className="p-3.5 sm:p-6 md:p-8 max-w-[1200px] mx-auto animate-in fade-in duration-300">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">Active Projects</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">{projects.length} projects across {new Set(projects.map(p => p.client)).size} clients</p>
        </div>
        <button type="button" onClick={() => onAction('dashboard_new_project')} className="px-3.5 py-2 bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white text-xs sm:text-sm font-medium rounded-lg hover:brightness-110 transition-all whitespace-nowrap cursor-pointer">+ New Project</button>
      </div>
      <div className="space-y-3">
        {projects.map((p, i) => (
          <div key={i} className="bg-white rounded-xl border border-black/5 p-3.5 sm:p-4 shadow-sm hover:shadow-md transition-all cursor-pointer group">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0"><Briefcase className="w-4 h-4 text-slate-500" /></div>
                <div className="min-w-0">
                  <h3 className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{p.name}</h3>
                  <p className="text-xs text-slate-500">{p.client}</p>
                </div>
              </div>
              <span className={cn("text-xs font-medium px-2.5 py-1 rounded-full shrink-0", statusColor[p.status])}>{p.status}</span>
            </div>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
              <div className="flex-1 min-w-[120px] h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full transition-all" style={{ width: `${p.progress}%` }} />
              </div>
              <span className="text-xs font-semibold text-slate-700 tabular-nums">{p.progress}%</span>
              <span className="text-xs text-slate-400 flex items-center gap-1 whitespace-nowrap"><Clock className="w-3 h-3" />{p.deadline}</span>
              <span className={cn("text-xs font-medium", priorityColor[p.priority])}>{p.priority}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CampaignROASContent() {
  const campaigns = [
    { name: "Broad Business Funnel (VBD_Archive_Nov23_24)", spend: "₹8,524.60", revenue: "230 WA Leads", roas: "₹37.06/lead", clicks: "550", ctr: "1.33%", status: "Tracked" },
    { name: "High-Ticket Targeted (VBD_CTWA_LeadGen_Nov26)", spend: "₹4,254.80", revenue: "10 WA Leads", roas: "₹425.48/lead", clicks: "1,630 eng.", ctr: "1.07%", status: "Tracked" },
    { name: "Gurgaon Real Estate (GURGAON_RE_WEB_WA_LEADS_V1)", spend: "₹3,134.40", revenue: "10 WA Leads", roas: "₹313.44/lead", clicks: "120", ctr: "₹38.80/link", status: "Tracked" },
  ];

  return (
    <div className="p-3.5 sm:p-6 md:p-8 max-w-[1200px] mx-auto animate-in fade-in duration-300">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">VINEB ADS Verified Spend</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Real Meta Ads campaign data · Total account spend ₹39,797.90</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="px-3 py-1.5 bg-emerald-50 text-emerald-700 text-xs font-semibold rounded-full whitespace-nowrap">Best CPL: ₹37.06</div>
        </div>
      </div>
      <div className="bg-white rounded-xl border border-black/5 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm whitespace-nowrap">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Campaign</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Spend</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">WhatsApp Leads</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Cost / Lead</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Clicks / Eng.</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">CTR / Link</th>
                <th className="text-center px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c, i) => (
                <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors cursor-pointer">
                  <td className="px-4 py-3 font-medium text-slate-900">{c.name}</td>
                  <td className="px-4 py-3 text-right text-slate-600 tabular-nums">{c.spend}</td>
                  <td className="px-4 py-3 text-right font-semibold text-emerald-700 tabular-nums">{c.revenue}</td>
                  <td className="px-4 py-3 text-right font-bold text-slate-900 tabular-nums">{c.roas}</td>
                  <td className="px-4 py-3 text-right text-slate-600 tabular-nums">{c.clicks}</td>
                  <td className="px-4 py-3 text-right text-slate-600 tabular-nums">{c.ctr}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={cn("text-xs font-medium px-2 py-1 rounded-full", c.status === "Active" ? "bg-emerald-50 text-emerald-600" : "bg-slate-100 text-slate-500")}>{c.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function TrafficAnalyticsContent() {
  const sources = [
    { source: "Google Organic", sessions: "18,420", bounce: "32%", avgDuration: "4m 12s", conversions: "842", share: 40.7 },
    { source: "Meta Ads", sessions: "12,800", bounce: "45%", avgDuration: "2m 48s", conversions: "512", share: 28.3 },
    { source: "Direct", sessions: "6,200", bounce: "28%", avgDuration: "5m 02s", conversions: "310", share: 13.7 },
    { source: "Google Ads", sessions: "4,100", bounce: "38%", avgDuration: "3m 15s", conversions: "205", share: 9.1 },
    { source: "Instagram Organic", sessions: "2,400", bounce: "52%", avgDuration: "1m 45s", conversions: "96", share: 5.3 },
    { source: "Referral", sessions: "1,300", bounce: "41%", avgDuration: "3m 30s", conversions: "65", share: 2.9 },
  ];

  return (
    <div className="p-3.5 sm:p-6 md:p-8 max-w-[1200px] mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">Traffic Analytics</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">45,220 total sessions this month</p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-6">
        {[
          { label: "Total Sessions", value: "45,220", change: "+14.2%" },
          { label: "Avg. Session Duration", value: "3m 22s", change: "+8%" },
          { label: "Conversion Rate", value: "4.5%", change: "+0.6%" },
        ].map((m, i) => (
          <div key={i} className="bg-white rounded-xl border border-black/5 p-3.5 sm:p-4 shadow-sm">
            <p className="text-xs font-medium text-slate-500 mb-1">{m.label}</p>
            <div className="flex items-baseline gap-2">
              <span className="text-lg sm:text-xl font-bold text-slate-900 tabular-nums">{m.value}</span>
              <span className="text-xs font-semibold text-emerald-600">{m.change}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-xl border border-black/5 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-xs sm:text-sm whitespace-nowrap">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="text-left px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Source</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Sessions</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Bounce</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Avg Duration</th>
                <th className="text-right px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Conversions</th>
                <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Share</th>
              </tr>
            </thead>
            <tbody>
              {sources.map((s, i) => (
                <tr key={i} className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors">
                  <td className="px-4 py-3 font-medium text-slate-900">{s.source}</td>
                  <td className="px-4 py-3 text-right text-slate-600 tabular-nums">{s.sessions}</td>
                  <td className="px-4 py-3 text-right text-slate-600 tabular-nums">{s.bounce}</td>
                  <td className="px-4 py-3 text-right text-slate-600 tabular-nums">{s.avgDuration}</td>
                  <td className="px-4 py-3 text-right font-semibold text-slate-900 tabular-nums">{s.conversions}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden"><div className="h-full bg-blue-500 rounded-full" style={{ width: `${s.share}%` }} /></div>
                      <span className="text-xs text-slate-500 tabular-nums">{s.share}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function FunnelTestsContent({ onAction }: { onAction: (source: string) => void }) {
  const tests = [
    { name: "Homepage → Pricing CTA", variant: "B (Cyan CTA)", lift: "+18.4%", confidence: "97%", status: "Winner", visitors: "12,450" },
    { name: "Landing Page Headline", variant: "A (Original)", lift: "+2.1%", confidence: "62%", status: "Running", visitors: "8,200" },
    { name: "Checkout Flow - 1-step vs 3-step", variant: "1-Step", lift: "+24.6%", confidence: "99%", status: "Winner", visitors: "5,800" },
    { name: "Lead Magnet - Audit vs Webinar", variant: "45m Audit", lift: "+11.2%", confidence: "88%", status: "Running", visitors: "3,400" },
  ];
  const statusStyle: Record<string, string> = { Winner: "bg-[#ECFEFF] text-[#0E7490]", Running: "bg-blue-50 text-[#1D4ED8]" };

  return (
    <div className="p-3.5 sm:p-6 md:p-8 max-w-[1200px] mx-auto animate-in fade-in duration-300">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">Funnel Tests</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">A/B tests and conversion experiments</p>
        </div>
        <button type="button" onClick={() => onAction('dashboard_new_test')} className="px-3.5 py-2 bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white text-xs sm:text-sm font-medium rounded-lg hover:brightness-110 transition-all whitespace-nowrap cursor-pointer">+ New Test</button>
      </div>
      <div className="space-y-3">
        {tests.map((t, i) => (
          <div key={i} className="bg-white rounded-xl border border-black/5 p-3.5 sm:p-5 shadow-sm hover:shadow-md transition-all">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <h3 className="text-sm font-semibold text-slate-900">{t.name}</h3>
              <span className={cn("text-xs font-medium px-2.5 py-1 rounded-full shrink-0", statusStyle[t.status])}>{t.status}</span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 text-xs">
              <div><span className="text-slate-500">Winning Variant</span><p className="font-semibold text-slate-900 mt-0.5">{t.variant}</p></div>
              <div><span className="text-slate-500">Conversion Lift</span><p className="font-bold text-emerald-600 mt-0.5">{t.lift}</p></div>
              <div><span className="text-slate-500">Confidence</span><p className="font-semibold text-slate-900 mt-0.5">{t.confidence}</p></div>
              <div><span className="text-slate-500">Visitors</span><p className="font-semibold text-slate-900 mt-0.5">{t.visitors}</p></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReportsContent({ onAction }: { onAction: (source: string) => void }) {
  const reports = [
    { name: "Monthly Performance Benchmark", client: "All Clients", date: "Latest Cycle", type: "Monthly", status: "Ready" },
    { name: "Quarterly Growth Attribution", client: "All Clients", date: "Q3 Summary", type: "Quarterly", status: "Ready" },
    { name: "GMB & Local SEO Audit - Noida", client: "Noida Realty Hub", date: "Verified", type: "Audit", status: "Ready" },
    { name: "Core Web Vitals Speed Report", client: "Kaya D2C Store", date: "97 / 100", type: "Engineering", status: "Ready" },
  ];

  return (
    <div className="p-3.5 sm:p-6 md:p-8 max-w-[1200px] mx-auto animate-in fade-in duration-300">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">Reports</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">Generated reports and performance summaries</p>
        </div>
        <button type="button" onClick={() => onAction('dashboard_generate_report')} className="px-3.5 py-2 bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white text-xs sm:text-sm font-medium rounded-lg hover:brightness-110 transition-all whitespace-nowrap cursor-pointer">+ Request Custom Audit</button>
      </div>
      <div className="space-y-3">
        {reports.map((r, i) => (
          <div key={i} className="bg-white rounded-xl border border-black/5 p-3.5 sm:p-4 shadow-sm hover:shadow-md transition-all cursor-pointer group flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-slate-100 flex items-center justify-center shrink-0"><FileText className="w-4 h-4 text-slate-500" /></div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-slate-900 group-hover:text-blue-600 transition-colors">{r.name}</h3>
                <p className="text-xs text-slate-500">{r.client} · {r.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <span className="text-xs font-medium px-2 py-1 rounded-full bg-slate-100 text-slate-600">{r.type}</span>
              <span className={cn("text-xs font-medium px-2 py-1 rounded-full", r.status === "Ready" ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600")}>{r.status}</span>
              <ExternalLink className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function TeamContent({ onAction }: { onAction: (source: string) => void }) {
  const team = [
    { name: "Neeraj Kumar", role: "Founder & Strategist", avatar: "NK", status: "Online", projects: 5 },
    { name: "Priya Sharma", role: "Performance Marketer", avatar: "PS", status: "Online", projects: 3 },
    { name: "Rahul Verma", role: "Web Developer", avatar: "RV", status: "Away", projects: 2 },
    { name: "Ananya Gupta", role: "SEO Specialist", avatar: "AG", status: "Online", projects: 4 },
    { name: "Vikram Singh", role: "Content Writer", avatar: "VS", status: "Offline", projects: 2 },
  ];
  const statusDot: Record<string, string> = { Online: "bg-emerald-500", Away: "bg-amber-400", Offline: "bg-slate-300" };

  return (
    <div className="p-3.5 sm:p-6 md:p-8 max-w-[1200px] mx-auto animate-in fade-in duration-300">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <div>
          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">Team</h3>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">{team.length} members · {team.filter(t => t.status === "Online").length} online</p>
        </div>
        <button type="button" onClick={() => onAction('dashboard_book_team_call')} className="px-3.5 py-2 bg-gradient-to-r from-[#2563EB] to-[#0891B2] text-white text-xs sm:text-sm font-medium rounded-lg hover:brightness-110 transition-all whitespace-nowrap cursor-pointer">Schedule Strategy Call</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
        {team.map((t, i) => (
          <div key={i} className="bg-white rounded-xl border border-black/5 p-4 shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center gap-4">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#2563EB] to-[#0891B2] flex items-center justify-center text-white text-sm font-bold shadow-sm">{t.avatar}</div>
              <div className={cn("absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white", statusDot[t.status])} />
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold text-slate-900">{t.name}</h3>
              <p className="text-xs text-slate-500">{t.role}</p>
            </div>
            <div className="text-right">
              <p className="text-sm font-bold text-slate-900">{t.projects}</p>
              <p className="text-xs text-slate-500">projects</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Main Dashboard Content ────────────────────────────── */

export function DashboardContent({ activeTab }: DashboardContentProps) {
  const { openBooking } = useBookingModal();
  const [activeService, setActiveService] = useState("Overview");
  const [selectedClient, setSelectedClient] = useState("All Clients");
  const [dateRange, setDateRange] = useState("Last 30 days");
  const [showShareModal, setShowShareModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [drilldownStat, setDrilldownStat] = useState<string | null>(null);

  const triggerAction = (source: string) => openBooking({ source });

  const handleCopyLink = () => {
    navigator.clipboard.writeText("https://vinebdigital.com/projects");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + "Metric,Value,Note\n"
      + "Total Ad Spend,₹39797.90,VINEB ADS Account\n"
      + "Tracked Impressions,71600+,Across campaigns\n"
      + "Video Plays / Views,18900+,Across campaigns\n"
      + "Direct WhatsApp Leads,250+,Lowest CPL ₹37.06";
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "vinebdigital_report.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  /* ── Render sidebar tab content ── */
  if (activeTab === "Active Projects") return <ActiveProjectsContent onAction={triggerAction} />;
  if (activeTab === "Campaign ROAS") return <CampaignROASContent />;
  if (activeTab === "Traffic Analytics") return <TrafficAnalyticsContent />;
  if (activeTab === "Funnel Tests") return <FunnelTestsContent onAction={triggerAction} />;
  if (activeTab === "Reports") return <ReportsContent onAction={triggerAction} />;
  if (activeTab === "Team") return <TeamContent onAction={triggerAction} />;

  /* ── Agency Hub (main dashboard) ── */
  return (
    <div className="p-3.5 sm:p-5 md:p-6 max-w-[1200px] mx-auto min-h-full relative overflow-x-clip bg-[#FAFAFB]">
      {/* Header Block */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-4 sm:mb-5">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-0.5">
            <h3 className="text-base sm:text-xl font-semibold tracking-tight text-zinc-950 whitespace-nowrap">
              Client Command Center
            </h3>
            {/* Client Selector Dropdown */}
            <div className="relative group/client z-30">
              <button className="flex items-center gap-1 px-2 py-1 bg-white border border-zinc-200/90 rounded-md shadow-[0_1px_2px_rgba(0,0,0,0.03)] text-[11px] sm:text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors">
                {selectedClient} <ChevronDown className="w-3 h-3 text-zinc-400" />
              </button>
              <div className="absolute left-0 top-full mt-1 w-44 bg-white border border-zinc-200/80 shadow-lg rounded-xl overflow-hidden opacity-0 invisible group-hover/client:opacity-100 group-hover/client:visible transition-all origin-top-left">
                {CLIENTS.map(client => (
                  <button key={client} onClick={() => setSelectedClient(client)} className="w-full text-left px-3.5 py-2 text-xs text-zinc-700 hover:bg-zinc-50 transition-colors">
                    {client}
                  </button>
                ))}
              </div>
            </div>
          </div>
          <p className="text-zinc-500 text-[11px] sm:text-xs">
            Vine B Digital · Verified VINEB ADS: <span className="text-emerald-600 font-semibold">₹39,798 spend · 250+ WhatsApp leads</span>
          </p>
        </div>
        
        <div className="flex items-center gap-1.5 sm:gap-2 flex-nowrap shrink-0">
          <div className="relative group/date z-30">
            <button className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white border border-zinc-200/90 rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.03)] text-[11px] sm:text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors whitespace-nowrap">
              <Calendar className="w-3.5 h-3.5 text-zinc-400" />
              {dateRange} <ChevronDown className="w-3 h-3 text-zinc-400" />
            </button>
            <div className="absolute left-0 sm:left-auto sm:right-0 top-full mt-1 w-40 bg-white border border-zinc-200/80 shadow-lg rounded-xl overflow-hidden opacity-0 invisible group-hover/date:opacity-100 group-hover/date:visible transition-all origin-top-left sm:origin-top-right">
              {DATES.map(date => (
                <button key={date} onClick={() => setDateRange(date)} className="w-full text-left px-3.5 py-2 text-xs text-zinc-700 hover:bg-zinc-50 transition-colors">
                  {date}
                </button>
              ))}
            </div>
          </div>

          <button onClick={handleExportCSV} className="flex items-center gap-1.5 px-2.5 py-1.5 bg-white border border-zinc-200/90 rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.03)] text-[11px] sm:text-xs font-medium text-zinc-700 hover:bg-zinc-50 transition-colors whitespace-nowrap">
            <Download className="w-3.5 h-3.5 text-zinc-500" />
            <span className="hidden sm:inline">Export</span>
          </button>
          
          <button onClick={() => setShowShareModal(true)} className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 bg-zinc-900 rounded-lg text-[11px] sm:text-xs font-medium text-white hover:bg-zinc-800 transition-colors whitespace-nowrap">
            <Share className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Service Switcher - segmented control bar without ugly scrollbar */}
      <div className="flex items-center gap-1 p-1 bg-zinc-200/60 rounded-lg w-fit max-w-full overflow-x-auto hide-scrollbar mb-4 sm:mb-5 relative z-20">
        {SERVICES.map(service => (
          <button
            key={service}
            onClick={() => setActiveService(service)}
            className={cn(
              "whitespace-nowrap px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-md text-[11px] sm:text-xs font-medium transition-all",
              activeService === service 
                ? "bg-white text-zinc-950 shadow-sm"
                : "text-zinc-600 hover:text-zinc-900"
            )}
          >
            {service}
          </button>
        ))}
      </div>

      {/* Main Views */}
      <div className="relative min-h-[260px] sm:min-h-[420px]">
        {activeService === "Overview" && <OverviewView onStatClick={setDrilldownStat} />}
        {activeService === "Paid Ads" && <PaidAdsView onStatClick={setDrilldownStat} />}
        {activeService === "Web Development" && <WebDevelopmentView onStatClick={setDrilldownStat} />}
        {activeService === "GMB Optimization" && <GMBView onStatClick={setDrilldownStat} />}
        {activeService === "Funnels" && <FunnelsView onStatClick={setDrilldownStat} />}
      </div>

      {/* Slide-over Drilldown Panel */}
      <div className={cn(
        "absolute inset-y-0 right-0 z-[60] w-full max-w-sm bg-white shadow-2xl border-l border-black/5 transform transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
        drilldownStat ? "translate-x-0 pointer-events-auto visible" : "translate-x-full pointer-events-none invisible"
      )}>
        {drilldownStat && (
          <div className="h-full flex flex-col">
            <div className="p-6 border-b border-black/5 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">{drilldownStat} Drilldown</h3>
              <button type="button" aria-label="Close drilldown panel" onClick={() => setDrilldownStat(null)} className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-full transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 flex-1 overflow-y-auto">
              <div className="w-full rounded-xl bg-gradient-to-br from-[#06080F] to-[#0D111C] border border-white/10 p-5 text-white mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#22D3EE]">
                    30-Day Trend
                  </span>
                  <span className="text-xs font-semibold text-emerald-400">+18.4% WoW</span>
                </div>
                <svg className="w-full h-24" viewBox="0 0 240 80" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="drillSpark" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.35" />
                      <stop offset="100%" stopColor="#2563EB" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="0,72 35,58 75,62 115,44 155,48 195,24 240,12 240,80 0,80"
                    fill="url(#drillSpark)"
                  />
                  <polyline
                    points="0,72 35,58 75,62 115,44 155,48 195,24 240,12"
                    fill="none"
                    stroke="#22D3EE"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="grid grid-cols-3 gap-2 pt-3 border-t border-white/10 text-[11px]">
                  <div><span className="text-slate-400 block">Attribution</span><span className="font-semibold">Multi-Touch</span></div>
                  <div><span className="text-slate-400 block">Latency</span><span className="font-semibold text-[#22D3EE]">Real-Time</span></div>
                  <div><span className="text-slate-400 block">Status</span><span className="font-semibold text-emerald-400">Healthy</span></div>
                </div>
              </div>
              <div className="bg-blue-50/60 rounded-xl p-5 border border-blue-100">
                <div className="flex items-center gap-2 text-[#1D4ED8] font-semibold mb-2">
                  <Bot className="w-5 h-5" /> Attribution Note
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {drilldownStat} has improved week-over-week through tighter landing page speed and segmented NCR acquisition campaigns.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Slide-over Overlay */}
      {drilldownStat && (
        <div 
          className="absolute inset-0 z-[55] bg-black/20 transition-opacity duration-300 rounded-lg" 
          onClick={() => setDrilldownStat(null)} 
        />
      )}

      {/* Share Modal */}
      {showShareModal && (
        <div className="absolute inset-0 z-[70] flex items-center justify-center p-3 sm:p-4 bg-black/45 rounded-lg">
          <div className="bg-white rounded-2xl w-full max-w-sm p-5 sm:p-6 relative shadow-2xl animate-in zoom-in-95 duration-200 max-h-[90%] overflow-y-auto">
            <h3 className="text-lg font-bold text-slate-900 mb-2">Share Insights</h3>
            <p className="text-sm text-slate-500 mb-5">Anyone with this link will be able to view a read-only version of this dashboard.</p>
            
            <div className="flex items-center gap-2 p-1 bg-slate-100 rounded-lg border border-black/5">
              <input 
                type="text" 
                readOnly 
                value="https://vinebdigital.com/projects"
                className="bg-transparent flex-1 outline-none text-sm text-slate-600 px-3"
              />
              <button 
                onClick={handleCopyLink}
                className={cn(
                  "flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                  copied ? "bg-emerald-100 text-emerald-700" : "bg-white shadow-sm text-slate-700 hover:text-slate-900 border border-black/5"
                )}
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
            
            <button 
              onClick={() => setShowShareModal(false)}
              className="mt-6 w-full text-center text-sm font-medium text-slate-500 hover:text-slate-900"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
