import { NextRequest, NextResponse } from 'next/server';

// Domains that are the main app — NOT client blogs
const APP_DOMAINS = [
  'localhost',
  'animated-buttercream-67c8b9.netlify.app',
  'visibilityai.app', // ← Replace with your actual domain
];

// Cache workspace lookups in memory (resets on deploy)
const domainCache = new Map<string, string>();

export async function middleware(req: NextRequest) {
  const hostname = req.headers.get('host') || '';
  const cleanHost = hostname.split(':')[0]; // Remove port for localhost

  // If it's the main app domain, don't intercept — let normal routing handle it
  if (APP_DOMAINS.some(d => cleanHost === d || cleanHost.endsWith(`.${d}`))) {
    return NextResponse.next();
  }

  // This is a custom domain — resolve workspace
  const pathname = req.nextUrl.pathname;

  // Skip internal Next.js paths
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/favicon') ||
    pathname.includes('.')
  ) {
    return NextResponse.next();
  }

  // Look up workspace ID from domain
  let workspaceId = domainCache.get(cleanHost);

  if (!workspaceId) {
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    if (supabaseUrl && supabaseKey) {
      try {
        const res = await fetch(
          `${supabaseUrl}/rest/v1/workspaces?domain=eq.${encodeURIComponent(cleanHost)}&select=id`,
          {
            headers: {
              'apikey': supabaseKey,
              'Authorization': `Bearer ${supabaseKey}`,
            },
          }
        );
        const data = await res.json();
        if (data && data.length > 0) {
          workspaceId = data[0].id;
          domainCache.set(cleanHost, workspaceId);
        }
      } catch (e) {
        console.error('Domain lookup failed:', e);
      }
    }
  }

  if (!workspaceId) {
    // Domain not found — show 404 or redirect to main app
    return NextResponse.next();
  }

  // Rewrite clean URLs to internal /pub/[workspaceId] routes
  // blog.client.com/                    → /pub/workspace-id
  // blog.client.com/my-article          → /pub/workspace-id/my-article
  // blog.client.com/sitemap.xml         → /pub/workspace-id/sitemap.xml
  // blog.client.com/robots.txt          → /pub/workspace-id/robots.txt

  const internalPath = pathname === '/'
    ? `/pub/${workspaceId}`
    : `/pub/${workspaceId}${pathname}`;

  const url = req.nextUrl.clone();
  url.pathname = internalPath;

  return NextResponse.rewrite(url);
}

export const config = {
  // Exclude API routes, static files, and internal Next.js paths
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
