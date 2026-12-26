import React, { useState, useRef, useEffect } from "react";
import { Search, Bell, Menu, User, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";

interface TopbarProps {
  activeTab: string;
  toggleSidebar: () => void;
}

export function DashboardTopbar({ activeTab, toggleSidebar }: TopbarProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfile(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="sticky top-0 z-30 flex h-12 sm:h-14 items-center justify-between gap-2 px-3 sm:px-5 bg-white/95 border-b border-zinc-200/80">
      <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
        <div className="flex md:hidden items-center gap-1.5 shrink-0">
          <span className="w-2 h-2 rounded-full bg-[#FF5F57]" />
          <span className="w-2 h-2 rounded-full bg-[#FEBC2E]" />
          <span className="w-2 h-2 rounded-full bg-[#28C840]" />
        </div>
        <button 
          onClick={toggleSidebar}
          className="md:hidden p-1.5 text-slate-500 hover:text-slate-800 rounded-lg hover:bg-slate-100/70 transition-colors shrink-0"
          aria-label="Toggle dashboard menu"
        >
          <Menu className="w-4 h-4" />
        </button>
        <h3 className="text-xs sm:text-[15px] font-semibold text-zinc-900 tracking-tight truncate">
          {activeTab}
        </h3>
      </div>

      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        {/* Search */}
        <div className="relative hidden sm:block">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400" />
          <input 
            type="text" 
            placeholder="Search..." 
            aria-label="Search dashboard"
            className="w-36 md:w-44 lg:w-56 h-8 pl-8 pr-3 bg-zinc-100/80 hover:bg-zinc-100 focus:bg-white border border-zinc-200/70 focus:border-zinc-400 rounded-lg text-xs text-zinc-900 placeholder:text-zinc-500 focus:outline-none transition-all"
          />
        </div>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button 
            type="button"
            aria-label="Open notifications"
            aria-expanded={showNotifications}
            onClick={() => setShowNotifications(!showNotifications)}
            className={cn(
              "p-2 rounded-full transition-colors relative",
              showNotifications ? "bg-slate-200/50 text-slate-900" : "text-slate-500 hover:bg-slate-100 hover:text-slate-900"
            )}
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-[#2563EB] rounded-full ring-2 ring-white" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-[260px] sm:w-80 max-w-[calc(100vw-48px)] bg-white border border-black/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-2xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 z-50">
              <div className="px-4 py-3 border-b border-black/5 flex justify-between items-center">
                <span className="font-semibold text-sm">Notifications</span>
                <span className="text-xs text-[#2563EB] font-medium cursor-pointer hover:text-[#1D4ED8]">Mark all as read</span>
              </div>
              <div className="max-h-[300px] overflow-y-auto">
                {[
                  { title: "Campaign goal reached", desc: "D2C Retargeting hit 4.6x ROAS.", time: "2m ago", unread: true },
                  { title: "New lead captured", desc: "High-intent inquiry from Delhi NCR search.", time: "1h ago", unread: false },
                  { title: "Weekly report ready", desc: "Your traffic & GMB overview is ready.", time: "2h ago", unread: false },
                ].map((n, i) => (
                  <div key={i} className={cn("px-4 py-3 hover:bg-slate-50/50 cursor-pointer flex gap-3", n.unread ? "bg-blue-50/40" : "")}>
                    <div className={cn("w-2 h-2 mt-1.5 rounded-full shrink-0", n.unread ? "bg-[#2563EB]" : "bg-transparent")} />
                    <div>
                      <p className={cn("text-sm", n.unread ? "font-semibold text-slate-900" : "font-medium text-slate-700")}>{n.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{n.desc}</p>
                      <p className="text-[10px] text-slate-400 mt-1">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Profile */}
        <div className="relative" ref={profileRef}>
          <button 
            type="button"
            aria-label="Open account menu"
            aria-expanded={showProfile}
            onClick={() => setShowProfile(!showProfile)}
            className="w-8 h-8 rounded-full bg-gradient-to-br from-[#2563EB] to-[#0891B2] text-white flex items-center justify-center font-semibold text-xs hover:ring-2 hover:ring-[#22D3EE]/40 transition-all shadow-sm"
          >
            VB
          </button>

          {showProfile && (
            <div className="absolute right-0 mt-2 w-48 max-w-[calc(100vw-48px)] bg-white border border-black/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] rounded-xl overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200 py-1 z-50">
              <div className="px-4 py-2 border-b border-black/5 mb-1">
                <p className="text-sm font-semibold text-slate-900">Vine B Digital</p>
                <p className="text-xs text-slate-500">Growth Command</p>
              </div>
              <button className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-100/50 hover:text-slate-900 flex items-center gap-2 transition-colors">
                <User className="w-4 h-4 text-slate-400" /> Profile
              </button>
              <button className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-100/50 hover:text-slate-900 flex items-center gap-2 transition-colors">
                <Settings className="w-4 h-4 text-slate-400" /> Settings
              </button>
              <div className="h-px bg-black/5 my-1" />
              <button className="w-full px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 hover:text-red-700 flex items-center gap-2 transition-colors">
                <LogOut className="w-4 h-4 text-red-400" /> Sign out
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
