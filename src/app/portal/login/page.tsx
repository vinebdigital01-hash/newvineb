import AuthLoginForm from '@/components/auth/AuthLoginForm';

export default async function PortalLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16 bg-[#F8FAFC] text-[#0F172A]">
      <AuthLoginForm variant="portal" nextPath={next} />
    </main>
  );
}
