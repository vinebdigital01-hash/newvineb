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
      <div className="w-[240px] lg:w-[260px] h-full bg-[#111114] text-[#86868B] flex flex-col border-r border-white/[0.04]">
        {/* macOS Traffic Lights + Brand Area */}
        <div className="px-5 pt-4 pb-2 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
        </div>
        <div className="px-5 py-4 flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/20">
            <div className="w-3 h-3 bg-white rounded-[2px]" />
          </div>
          <span className="text-white font-semibold tracking-tight text-base lg:text-lg">Vine B Digital</span>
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
                    isActive ? "text-white bg-white/[0.08]" : "hover:text-white hover:bg-white/[0.04]"
                  )}
                >
                  <item.icon className={cn("w-4 h-4 transition-colors", isActive ? "text-blue-400" : "text-[#86868B] group-hover:text-white")} />
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            <span className="px-3 text-[10px] font-bold tracking-widest text-[#515154] uppercase">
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
                      isActive ? "text-white bg-white/[0.08]" : "hover:text-white hover:bg-white/[0.04]"
                    )}
                  >
                    <item.icon className={cn("w-4 h-4 transition-colors", isActive ? "text-blue-400" : "text-[#86868B] group-hover:text-white")} />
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
            className="w-full text-left bg-white/[0.02] border border-white/[0.08] rounded-xl p-4 cursor-pointer hover:bg-white/[0.06] hover:border-[#9AFD0D]/40 transition-all duration-200 group relative overflow-hidden"
          >
            <div className="w-8 h-8 rounded-lg bg-[#9AFD0D]/15 text-[#9AFD0D] flex items-center justify-center mb-3">
              <Calendar className="w-4 h-4" />
            </div>
            <h4 className="text-white text-sm font-semibold mb-1">Book 45-Min Audit</h4>
            <p className="text-xs text-[#86868B]">Get your live growth roadmap</p>
          </button>
        </div>
      </div>
    </>
  );
}
