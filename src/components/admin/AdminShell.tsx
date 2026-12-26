'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import {
  BarChart3,
  Bot,
  Briefcase,
  Calendar,
  CreditCard,
  FileCheck,
  FileText,
  FolderKanban,
  Kanban,
  KeyRound,
  LayoutDashboard,
  LifeBuoy,
  Menu,
  Plus,
  Receipt,
  Search,
  Users,
  X,
} from 'lucide-react';
import type { UserRole } from '@/lib/auth';
import { canAccessAdminSection, type AdminSection } from '@/lib/admin-rbac';
import LogoutButton from '@/components/auth/LogoutButton';
import { cn } from '@/lib/utils';

interface NavItem {
  section: AdminSection;
  href: string;
  label: string;
  group: 'Overview' | 'Sales' | 'Delivery' | 'Finance' | 'Support' | 'System';
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
}

const ADMIN_NAV: NavItem[] = [
  { section: 'dashboard', href: '/admin/dashboard', label: 'Dashboard', group: 'Overview', icon: LayoutDashboard },
  { section: 'insights', href: '/admin/insights', label: 'Insights', group: 'Overview', icon: BarChart3 },
  { section: 'leads', href: '/admin/leads', label: 'Leads Kanban', group: 'Sales', icon: Kanban },
  { section: 'clients', href: '/admin/clients', label: 'Clients', group: 'Sales', icon: Briefcase },
  { section: 'proposals', href: '/admin/proposals', label: 'Proposals', group: 'Sales', icon: FileCheck },
  { section: 'projects', href: '/admin/projects', label: 'Projects', group: 'Delivery', icon: FolderKanban },
  { section: 'documents', href: '/admin/documents', label: 'Documents', group: 'Delivery', icon: FileText },
  { section: 'meetings', href: '/admin/meetings', label: 'Meetings', group: 'Delivery', icon: Calendar },
  { section: 'invoices', href: '/admin/invoices', label: 'Invoices', group: 'Finance', icon: Receipt },
  { section: 'payments', href: '/admin/payments', label: 'Payments', group: 'Finance', icon: CreditCard },
  { section: 'support', href: '/admin/support', label: 'Support Inbox', group: 'Support', icon: LifeBuoy },
  { section: 'automations', href: '/admin/automations', label: 'Automations', group: 'System', icon: Bot },
  { section: 'vault', href: '/admin/vault', label: 'Vault', group: 'System', icon: KeyRound },
  { section: 'team', href: '/admin/team', label: 'Team & RBAC', group: 'System', icon: Users },
];

export function AdminShell({
  userName,
  userRole,
  children,
}: {
  userName: string;
  userRole: UserRole;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  const visibleNav = ADMIN_NAV.filter((item) => canAccessAdminSection(userRole, item.section));

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex bg-[#06080F] text-[#E2E8F0]">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-60 shrink-0 flex-col border-r border-white/8 bg-[#0B0F1A] print:hidden">
        <div className="h-16 px-5 flex items-center gap-2.5 border-b border-white/8">
          <img
            src="/images/vineb-mark.png"
            alt="Vine B Digital"
            width={28}
            height={28}
            className="w-7 h-7 rounded-lg object-contain bg-white p-0.5"
          />
          <div className="leading-tight">
            <span className="block text-sm font-bold text-white">Vine B CRM</span>
            <span className="block text-[10px] font-mono uppercase tracking-[0.12em] text-[#22D3EE]">
              {userRole}
            </span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-4" aria-label="Admin navigation">
          {(['Overview', 'Sales', 'Delivery', 'Finance', 'Support', 'System'] as const).map(
            (group) => {
              const items = visibleNav.filter((i) => i.group === group);
              if (items.length === 0) return null;
              return (
                <div key={group} className="space-y-1">
                  <p className="px-3 text-[10px] font-mono uppercase tracking-[0.12em] text-[#475569]">
                    {group}
                  </p>
                  {items.map((item) => {
                    const Icon = item.icon;
                    const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={cn(
                          'flex items-center gap-2.5 px-3 py-2 rounded-xl text-[13px] font-medium transition-colors border-l-2',
                          active
                            ? 'border-[#22D3EE] bg-[#22D3EE]/10 text-white'
                            : 'border-transparent text-[#94A3B8] hover:text-white hover:bg-white/[0.04]'
                        )}
                      >
                        <Icon className="w-4 h-4 shrink-0" strokeWidth={1.5} />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              );
            }
          )}
        </nav>

        <div className="p-4 border-t border-white/8 space-y-3">
          <p className="text-xs text-[#94A3B8] truncate">{userName}</p>
          <LogoutButton redirectTo="/admin/login" dark />
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="h-16 border-b border-white/8 bg-[#06080F]/95 backdrop-blur px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30 print:hidden">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
              className="lg:hidden w-9 h-9 rounded-xl border border-white/12 flex items-center justify-center text-white"
            >
              <Menu className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              className="inline-flex items-center gap-2.5 h-9 rounded-xl bg-[#0B0F1A] border border-white/10 hover:border-[#22D3EE]/40 px-3 text-xs text-[#94A3B8] transition-colors"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Search or jump...</span>
              <kbd className="font-mono text-[10px] rounded bg-white/[0.06] px-1.5 py-0.5 text-white/70">
                Ctrl+K
              </kbd>
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            {canAccessAdminSection(userRole, 'clients') && (
              <Link
                href="/admin/clients/new"
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#0891B2] px-3.5 py-2 text-xs font-semibold text-white hover:brightness-105"
              >
                <Plus className="w-3.5 h-3.5" />
                Onboard Client
              </Link>
            )}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-black/60" onClick={() => setMobileNavOpen(false)} />
          <div className="relative w-64 bg-[#0B0F1A] border-r border-white/10 p-4 flex flex-col justify-between z-10 overflow-y-auto">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <img
                    src="/images/vineb-mark.png"
                    alt="Vine B Digital"
                    width={24}
                    height={24}
                    className="w-6 h-6 rounded-md object-contain bg-white p-0.5"
                  />
                  <span className="text-sm font-bold text-white">Vine B CRM</span>
                </div>
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMobileNavOpen(false)}
                  className="text-[#94A3B8] hover:text-white p-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <nav className="space-y-1">
                {visibleNav.map((item) => {
                  const Icon = item.icon;
                  const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileNavOpen(false)}
                      className={cn(
                        'flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm transition-colors',
                        active
                          ? 'bg-[#22D3EE]/15 text-white font-medium'
                          : 'text-[#94A3B8] hover:bg-white/[0.05] hover:text-white'
                      )}
                    >
                      <Icon className="w-4 h-4 text-[#22D3EE]" strokeWidth={1.5} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>
            <div className="pt-4 border-t border-white/8 mt-4">
              <LogoutButton redirectTo="/admin/login" dark />
            </div>
          </div>
        </div>
      )}

      {/* Command Palette (Ctrl/Cmd+K) */}
      {cmdOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-24 px-4">
          <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setCmdOpen(false)} />
          <Command className="relative z-10 w-full max-w-lg rounded-2xl bg-[#0B0F1A] border border-white/15 shadow-2xl overflow-hidden">
            <Command.Input
              autoFocus
              placeholder="Jump to module or action..."
              className="w-full h-12 px-4 bg-transparent border-b border-white/10 text-sm text-white placeholder:text-[#64748B] focus:outline-none"
            />
            <Command.List className="max-h-72 overflow-y-auto p-2 space-y-1">
              <Command.Empty className="py-6 text-center text-xs text-[#64748B]">
                No matching command.
              </Command.Empty>
              {visibleNav.map((item) => (
                <Command.Item
                  key={item.href}
                  value={item.label}
                  onSelect={() => {
                    setCmdOpen(false);
                    router.push(item.href);
                  }}
                  className="px-3 py-2.5 rounded-xl text-sm text-[#E2E8F0] aria-selected:bg-[#22D3EE]/15 aria-selected:text-white cursor-pointer flex items-center justify-between"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[10px] text-[#64748B]">{item.group}</span>
                </Command.Item>
              ))}
              {canAccessAdminSection(userRole, 'clients') && (
                <Command.Item
                  value="Onboard New Client"
                  onSelect={() => {
                    setCmdOpen(false);
                    router.push('/admin/clients/new');
                  }}
                  className="px-3 py-2.5 rounded-xl text-sm text-[#22D3EE] aria-selected:bg-[#22D3EE]/15 cursor-pointer"
                >
                  + Onboard New Client (Wizard)
                </Command.Item>
              )}
            </Command.List>
          </Command>
        </div>
      )}
    </div>
  );
}
