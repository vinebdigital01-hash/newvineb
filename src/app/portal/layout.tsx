import { Toaster } from 'sonner';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Client Portal | Vine B Digital',
  description: 'Vine B Digital client project, chat, file, invoice, and document portal.',
  manifest: '/portal/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'VineB Portal',
  },
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function PortalLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      {children}
      <Toaster position="bottom-right" />
    </div>
  );
}
