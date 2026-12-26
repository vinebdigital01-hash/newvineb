export function GET() {
  const manifest = {
    name: 'Vine B Digital Client Portal',
    short_name: 'VineB Portal',
    description:
      'Your contained workspace for project updates, chat, file approvals, invoices, reports, and meetings with Vine B Digital.',
    start_url: '/portal/dashboard',
    scope: '/portal/',
    display: 'standalone',
    background_color: '#F8FAFC',
    theme_color: '#0891B2',
    orientation: 'portrait-primary',
    icons: [
      {
        src: '/images/vineb-mark.png',
        sizes: '256x256',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/icon.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'any',
      },
      {
        src: '/apple-icon.png',
        sizes: '180x180',
        type: 'image/png',
        purpose: 'any',
      },
    ],
  };

  return new Response(JSON.stringify(manifest), {
    status: 200,
    headers: {
      'Content-Type': 'application/manifest+json; charset=utf-8',
      'Cache-Control': 'public, max-age=86400',
    },
  });
}
