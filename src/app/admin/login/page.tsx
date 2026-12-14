import AuthLoginForm from '@/components/auth/AuthLoginForm';

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;

  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-16 bg-[#06080F] text-[#E2E8F0]">
      <AuthLoginForm variant="admin" nextPath={next} />
    </main>
  );
}
