import { Toaster } from 'sonner';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin CRM | Vine B Digital',
  description: 'Vine B Digital internal agency CRM and operations console.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
  },
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-[#06080F] text-[#E2E8F0]">
      {children}
      <Toaster position="bottom-right" theme="dark" />
    </div>
  );
}
