"use client";
import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Briefcase, 
  TrendingUp, 
  BarChart3, 
  Filter, 
  FileText, 
  Users,
  Calendar
} from "lucide-react";
import { useBookingModal } from "@/components/BookingModalContext";

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const navItems = [
  { id: "Agency Hub", icon: LayoutDashboard, label: "Agency Hub" },
  { id: "Active Projects", icon: Briefcase, label: "Active Projects" },
  { id: "Campaign ROAS", icon: TrendingUp, label: "Campaign ROAS" },
  { id: "Traffic Analytics", icon: BarChart3, label: "Traffic Analytics" },
  { id: "Funnel Tests", icon: Filter, label: "Funnel Tests" },
];

const clientPortalItems = [
  { id: "Reports", icon: FileText, label: "Reports" },
  { id: "Team", icon: Users, label: "Team" },
];

export function DashboardSidebar({ activeTab, setActiveTab }: SidebarProps) {
  const { openBooking } = useBookingModal();

  return (
    <>
      <div className="w-[240px] lg:w-[260px] h-full bg-[#06080F] text-slate-400 flex flex-col border-r border-white/[0.08]">
        {/* macOS Traffic Lights + Brand Area */}
        <div className="px-5 pt-4 pb-2 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="px-5 py-4 flex items-center gap-3">
          <img src="/vineb-logo.webp" alt="Vine B Digital" width={36} height={20} loading="lazy" decoding="async" className="h-5 w-auto shrink-0 drop-shadow-[0_0_8px_rgba(34,211,238,0.3)]" />
          <span className="text-white font-semibold tracking-tight text-sm lg:text-base">Vine B Digital</span>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 overflow-y-auto hide-scrollbar space-y-8">
          
          <div className="space-y-1 relative">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative group",
                    isActive ? "text-white bg-[#2563EB]/15 border border-[#22D3EE]/20" : "hover:text-white hover:bg-white/[0.04]"
                  )}
                >
                  <item.icon className={cn("w-4 h-4 transition-colors", isActive ? "text-[#22D3EE]" : "text-slate-400 group-hover:text-white")} />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            <span className="px-3 text-[10px] font-bold tracking-widest text-slate-500 uppercase">
              Client Portal
            </span>
            <div className="space-y-1">
              {clientPortalItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={cn(
                      "w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 relative group",
                      isActive ? "text-white bg-[#2563EB]/15 border border-[#22D3EE]/20" : "hover:text-white hover:bg-white/[0.04]"
                    )}
                  >
                    <item.icon className={cn("w-4 h-4 transition-colors", isActive ? "text-[#22D3EE]" : "text-slate-400 group-hover:text-white")} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Promo Card */}
        <div className="p-4 mt-auto">
          <button
            type="button"
            onClick={() => openBooking({ source: 'dashboard_sidebar_audit' })}
            className="w-full text-left bg-[#0D111C] border border-white/[0.08] rounded-xl p-4 cursor-pointer hover:bg-[#111827] hover:border-[#22D3EE]/45 transition-all duration-200 group relative overflow-hidden"
          >
            <div className="w-8 h-8 rounded-lg bg-[#22D3EE]/15 text-[#22D3EE] flex items-center justify-center mb-3">
              <Calendar className="w-4 h-4" />
            </div>
            <p className="text-white text-sm font-semibold mb-1">Book 45-Min Audit</p>
            <p className="text-xs text-slate-400">Get your live growth roadmap</p>
          </button>
        </div>
      </div>
    </>
  );
}
