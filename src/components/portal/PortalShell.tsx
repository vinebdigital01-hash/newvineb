'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { Drawer } from 'vaul';
import {
  Bell,
  Briefcase,
  Calendar,
  CheckSquare,
  ChevronDown,
  Download,
  FileCheck,
  FileSpreadsheet,
  FileText,
  FolderKanban,
  Gift,
  KeyRound,
  LayoutDashboard,
  LifeBuoy,
  LineChart,
  MoreHorizontal,
  Receipt,
  Settings,
  Users,
  X,
} from 'lucide-react';
import LogoutButton from '@/components/auth/LogoutButton';
import { PortalOnboardingTour } from '@/components/portal/PortalOnboardingTour';
import { cn } from '@/lib/utils';

const LEGAL_MODAL_COPY: Record<string, { title: string; path: string; body: string }> = {
  privacy: {
    title: 'Privacy Policy Summary',
    path: '/privacy-policy',
    body: 'Vine B Digital stores your project files, tickets, invoices, and encrypted credentials strictly for active service delivery inside your tenant-isolated portal workspace. Submit data export or deletion requests anytime under Portal Settings.',
  },
  terms: {
    title: 'Terms & Conditions Summary',
    path: '/terms-and-conditions',
    body: 'All custom website, storefront, and software source code transfers to your ownership upon milestone settlement. Scope approvals, add-on requests, and revision pins recorded in this portal form the shared delivery record.',
  },
  refund: {
    title: 'Refund & Cancellation Policy',
    path: '/refund-and-cancellation',
    body: 'Completed sprint milestones and delivered assets are non-refundable. Active monthly retainers may be cancelled before the next billing cycle via a Support ticket directly inside this portal.',
  },
  delivery: {
    title: 'Service Delivery Policy',
    path: '/service-delivery-policy',
    body: 'Standard websites ship in 7 to 14 business days after asset receipt, Shopify stores in 2 to 4 weeks, and custom CRM or web apps per signed proposal milestones tracked on your Projects page.',
  },
};

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const PRIMARY_NAV = [
  { href: '/portal/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/portal/services', label: 'Services', icon: Briefcase },
  { href: '/portal/projects', label: 'Projects', icon: FolderKanban },
  { href: '/portal/invoices', label: 'Invoices', icon: Receipt },
];

const MORE_NAV = [
  { href: '/portal/leads', label: 'Lead Inbox', icon: Users },
  { href: '/portal/proposals', label: 'Proposals', icon: FileCheck },
  { href: '/portal/tasks', label: 'Tasks & Approvals', icon: CheckSquare },
  { href: '/portal/documents', label: 'Documents', icon: FileText },
  { href: '/portal/meetings', label: 'Meetings', icon: Calendar },
  { href: '/portal/support', label: 'Support', icon: LifeBuoy },
  { href: '/portal/vault', label: 'Credential Vault', icon: KeyRound },
  { href: '/portal/reports', label: 'SEO & GEO Reports', icon: LineChart },
  { href: '/portal/marketplace-tracker', label: 'Profit Tracker', icon: FileSpreadsheet },
  { href: '/portal/referrals', label: 'Referral Wallet', icon: Gift },
  { href: '/portal/settings', label: 'Settings', icon: Settings },
];

interface PortalShellProps {
  userName: string;
  companyName?: string;
  unreadCount?: number;
  children: React.ReactNode;
}

export function PortalShell({
  userName,
  companyName,
  unreadCount,
  children,
}: PortalShellProps) {
  const pathname = usePathname();
  const [mobileMoreOpen, setMobileMoreOpen] = useState(false);
  const [liveUnread, setLiveUnread] = useState<number>(unreadCount ?? 0);
  const [legalKey, setLegalKey] = useState<keyof typeof LEGAL_MODAL_COPY | null>(null);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  useEffect(() => {
    if (typeof unreadCount === 'number') {
      return undefined;
    }
    let active = true;
    fetch('/api/portal/notifications/unread-count')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (active && data && typeof data.unreadCount === 'number') {
          setLiveUnread(data.unreadCount);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [unreadCount, pathname]);

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const badgeCount = typeof unreadCount === 'number' ? unreadCount : liveUnread;
  const isRouteActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);
  const isMoreActive = MORE_NAV.some((item) => isRouteActive(item.href));

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A] pb-20 md:pb-0">
      {/* Topbar */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E2E8F0] print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link href="/portal/dashboard" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/images/vineb-mark.png"
              alt="Vine B Digital"
              width={32}
              height={32}
              className="w-8 h-8 rounded-lg object-contain bg-white p-0.5 border border-[#E2E8F0]"
            />
            <div className="leading-tight">
              <span className="block text-sm font-bold tracking-tight text-[#0F172A]">
                Vine B Digital
              </span>
              <span className="block text-[11px] font-mono text-[#64748B] truncate max-w-[140px]">
                {companyName || 'Client Portal'}
              </span>
            </div>
          </Link>

          {/* Desktop Center Nav */}
          <nav className="hidden md:flex items-center gap-1" aria-label="Portal navigation">
            {PRIMARY_NAV.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  data-tour={item.label.toLowerCase()}
                  className={cn(
                    'px-3.5 py-2 rounded-xl text-sm font-medium transition-colors',
                    active
                      ? 'bg-cyan-50 text-[#0891B2]'
                      : 'text-[#475569] hover:text-[#0F172A] hover:bg-slate-100'
                  )}
                >
                  {item.label}
                </Link>
              );
            })}

            <DropdownMenu.Root>
              <DropdownMenu.Trigger asChild>
                <button
                  type="button"
                  data-tour="more"
                  className={cn(
                    'inline-flex items-center gap-1 px-3.5 py-2 rounded-xl text-sm font-medium transition-colors',
                    isMoreActive
                      ? 'bg-cyan-50 text-[#0891B2]'
                      : 'text-[#475569] hover:text-[#0F172A] hover:bg-slate-100'
                  )}
                >
                  More <ChevronDown className="w-4 h-4" />
                </button>
              </DropdownMenu.Trigger>
              <DropdownMenu.Portal>
                <DropdownMenu.Content
                  sideOffset={8}
                  align="center"
                  className="z-50 w-56 rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_12px_32px_rgba(2,6,23,0.1)] p-1.5"
                >
                  {MORE_NAV.map((item) => {
                    const Icon = item.icon;
                    return (
                      <DropdownMenu.Item key={item.href} asChild>
                        <Link
                          href={item.href}
                          className={cn(
                            'flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm outline-none transition-colors',
                            pathname === item.href
                              ? 'bg-cyan-50 text-[#0891B2] font-medium'
                              : 'text-[#334155] hover:bg-slate-100'
                          )}
                        >
                          <Icon className="w-4 h-4 text-[#64748B]" strokeWidth={1.5} />
                          <span>{item.label}</span>
                        </Link>
                      </DropdownMenu.Item>
                    );
                  })}
                </DropdownMenu.Content>
              </DropdownMenu.Portal>
            </DropdownMenu.Root>
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {installPrompt && (
              <button
                type="button"
                onClick={async () => {
                  await installPrompt.prompt();
                  setInstallPrompt(null);
                }}
                className="hidden lg:inline-flex items-center gap-1.5 rounded-xl border border-[#0891B2]/30 bg-cyan-50 px-3 py-2 text-xs font-semibold text-[#0891B2] hover:bg-cyan-100 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                Install App
              </button>
            )}
            <PortalOnboardingTour />
            <Link
              href="/portal/notifications"
              data-tour="notifications"
              aria-label="Notifications"
              className="relative w-10 h-10 rounded-xl border border-[#E2E8F0] hover:border-[#0891B2] flex items-center justify-center text-[#475569] transition-colors"
            >
              <Bell className="w-4 h-4" strokeWidth={1.5} />
              {badgeCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#0891B2]" />
              )}
            </Link>
            <div className="hidden sm:flex items-center gap-2.5">
              <span className="text-xs font-medium text-[#475569] max-w-[140px] truncate">
                {userName}
              </span>
              <LogoutButton redirectTo="/portal/login" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>

      {/* Portal Footer */}
      <footer className="border-t border-[#E2E8F0] bg-white py-5 px-4 sm:px-6 lg:px-8 text-xs text-[#64748B] print:hidden">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <span>Vine B Digital · MSME UDYAM-UP-29-0208780</span>
          <div className="flex flex-wrap items-center gap-4">
            <button type="button" onClick={() => setLegalKey('privacy')} className="hover:text-[#0F172A] cursor-pointer">
              Privacy Policy
            </button>
            <button type="button" onClick={() => setLegalKey('terms')} className="hover:text-[#0F172A] cursor-pointer">
              Terms
            </button>
            <button type="button" onClick={() => setLegalKey('refund')} className="hover:text-[#0F172A] cursor-pointer">
              Refund Policy
            </button>
            <button type="button" onClick={() => setLegalKey('delivery')} className="hover:text-[#0F172A] cursor-pointer">
              Delivery Policy
            </button>
          </div>
        </div>
      </footer>

      {/* In-Portal Legal Policy Modal (keeps client inside workspace) */}
      {legalKey && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/55 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={LEGAL_MODAL_COPY[legalKey].title}
        >
          <div className="w-full max-w-md rounded-2xl bg-white border border-[#E2E8F0] shadow-xl p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-base font-bold text-[#0F172A]">
                {LEGAL_MODAL_COPY[legalKey].title}
              </h2>
              <button
                type="button"
                aria-label="Close policy modal"
                onClick={() => setLegalKey(null)}
                className="rounded-lg p-1 text-[#64748B] hover:bg-slate-100 hover:text-[#0F172A]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm leading-relaxed text-[#475569]">
              {LEGAL_MODAL_COPY[legalKey].body}
            </p>
            <div className="flex items-center justify-between pt-2 border-t border-[#E2E8F0]">
              <Link
                href={LEGAL_MODAL_COPY[legalKey].path}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#0891B2] hover:underline"
              >
                Full legal text
              </Link>
              <button
                type="button"
                onClick={() => setLegalKey(null)}
                className="rounded-lg bg-[#0F172A] px-3.5 py-1.5 text-xs font-semibold text-white"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Bottom Tab Bar */}
      <nav
        aria-label="Mobile portal navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-[#E2E8F0] px-2 py-1.5 grid grid-cols-5 gap-1 print:hidden"
      >
        {PRIMARY_NAV.map((item) => {
          const Icon = item.icon;
          const active = isRouteActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              data-tour={item.label.toLowerCase()}
              className={cn(
                'flex flex-col items-center justify-center min-h-[44px] rounded-xl text-[11px] font-medium gap-0.5',
                active ? 'text-[#0891B2] bg-cyan-50/70' : 'text-[#64748B]'
              )}
            >
              <Icon className="w-4 h-4" strokeWidth={1.5} />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <Drawer.Root open={mobileMoreOpen} onOpenChange={setMobileMoreOpen}>
          <Drawer.Trigger asChild>
            <button
              type="button"
              data-tour="more"
              className={cn(
                'flex flex-col items-center justify-center min-h-[44px] rounded-xl text-[11px] font-medium gap-0.5',
                isMoreActive ? 'text-[#0891B2] bg-cyan-50/70' : 'text-[#64748B]'
              )}
            >
              <MoreHorizontal className="w-4 h-4" strokeWidth={1.5} />
              <span>More</span>
            </button>
          </Drawer.Trigger>
          <Drawer.Portal>
            <Drawer.Overlay className="fixed inset-0 z-50 bg-slate-950/40 backdrop-blur-[2px]" />
            <Drawer.Content className="fixed bottom-0 inset-x-0 z-50 rounded-t-3xl bg-white border-t border-[#E2E8F0] p-5 space-y-4">
              <div className="mx-auto w-10 h-1 rounded-full bg-slate-200" />
              <Drawer.Title className="text-sm font-semibold text-[#0F172A]">
                All Portal Sections
              </Drawer.Title>
              <div className="grid grid-cols-2 gap-2">
                {MORE_NAV.map((item) => {
                  const Icon = item.icon;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMoreOpen(false)}
                      className={cn(
                        'flex items-center gap-2.5 rounded-xl border px-3.5 py-3 text-xs font-medium',
                        isRouteActive(item.href)
                          ? 'border-[#0891B2] bg-cyan-50 text-[#0891B2]'
                          : 'border-[#E2E8F0] text-[#0F172A]'
                      )}
                    >
                      <Icon className="w-4 h-4 text-[#0891B2]" strokeWidth={1.5} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
              <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between">
                <span className="text-xs text-[#64748B] truncate">{userName}</span>
                <LogoutButton redirectTo="/portal/login" />
              </div>
            </Drawer.Content>
          </Drawer.Portal>
        </Drawer.Root>
      </nav>
    </div>
  );
}
