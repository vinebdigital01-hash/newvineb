import { buildLlmsIndexMarkdown } from '@/lib/agency-knowledge';

export const dynamic = 'force-static';

export function GET() {
  const markdown = buildLlmsIndexMarkdown();

  return new Response(markdown, {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400',
      'X-Robots-Tag': 'noindex',
    },
  });
}
