import { NextRequest, NextResponse } from 'next/server';

// ─── App domains (not client blogs) ───
const APP_DOMAINS = [
  'localhost',
  'gustoov.com',
  'www.gustoov.com',
  'animated-buttercream-67c8b9.netlify.app',
];

// Valid domain pattern — prevents SSRF via Host header spoofing
const VALID_DOMAIN_RE = /^[a-zA-Z0-9][a-zA-Z0-9-]{0,61}[a-zA-Z0-9](?:\.[a-zA-Z]{2,})+$/;

// Cache workspace lookups in memory (resets on deploy)
const domainCache = new Map<string, string>();

// ─── In-memory rate limiter (sliding window) ───
// Structure: ip → { count, windowStart }
const rateLimitStore = new Map<string, { count: number; windowStart: number }>();

const RATE_LIMITS: Record<string, { max: number; windowMs: number }> = {
  '/api/generate':    { max: 10,  windowMs: 60_000 },   // 10 req/min per IP
  '/api/autopublish': { max: 5,   windowMs: 60_000 },   // 5 req/min per IP
  '/api/domain':      { max: 10,  windowMs: 60_000 },   // 10 req/min per IP
  '/api/geo-check':   { max: 5,   windowMs: 60_000 },   // 5 req/min per IP (free tool)
  '/api/optimize':    { max: 5,   windowMs: 60_000 },   // 5 req/min per IP
  '/api/':            { max: 60,  windowMs: 60_000 },   // 60 req/min for all other API
};

function getRateLimit(pathname: string) {
  // Check specific routes first, then fall back to generic /api/
  for (const [route, limit] of Object.entries(RATE_LIMITS)) {
    if (pathname.startsWith(route) && route !== '/api/') return limit;
  }
  if (pathname.startsWith('/api/')) return RATE_LIMITS['/api/'];
  return null;
}

function checkRateLimit(ip: string, pathname: string): { allowed: boolean; remaining: number; resetIn: number } {
  const limit = getRateLimit(pathname);
  if (!limit) return { allowed: true, remaining: 999, resetIn: 0 };

  const key = `${ip}:${pathname.split('/').slice(0, 3).join('/')}`;
  const now = Date.now();
  const entry = rateLimitStore.get(key);

  if (!entry || now - entry.windowStart > limit.windowMs) {
    // New window
    rateLimitStore.set(key, { count: 1, windowStart: now });
    return { allowed: true, remaining: limit.max - 1, resetIn: limit.windowMs };
  }

  if (entry.count >= limit.max) {
    const resetIn = limit.windowMs - (now - entry.windowStart);
    return { allowed: false, remaining: 0, resetIn };
  }

  entry.count++;
  return { allowed: true, remaining: limit.max - entry.count, resetIn: limit.windowMs - (now - entry.windowStart) };
}

// Cleanup old entries every 5 minutes to prevent memory leak
let lastCleanup = Date.now();
function cleanupRateLimitStore() {
  const now = Date.now();
  if (now - lastCleanup < 300_000) return;
  lastCleanup = now;
  for (const [key, entry] of rateLimitStore.entries()) {
    if (now - entry.windowStart > 120_000) rateLimitStore.delete(key);
  }
}

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // ─── Rate limiting for API routes ───
  if (pathname.startsWith('/api/')) {
    cleanupRateLimitStore();

    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0].trim() ||
      req.headers.get('x-real-ip') ||
      '127.0.0.1';

    const { allowed, remaining, resetIn } = checkRateLimit(ip, pathname);

    if (!allowed) {
      return new NextResponse(
        JSON.stringify({ error: 'Too many requests. Please slow down.', retryAfter: Math.ceil(resetIn / 1000) }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': String(Math.ceil(resetIn / 1000)),
            'X-RateLimit-Remaining': '0',
          },
        }
      );
    }

    const res = NextResponse.next();
    res.headers.set('X-RateLimit-Remaining', String(remaining));
    return res;
  }

  // ─── Custom domain routing ───
  const hostname = req.headers.get('host') || '';
  const cleanHost = hostname.split(':')[0];

  // SSRF guard — reject invalid hostnames
  if (!cleanHost || (!VALID_DOMAIN_RE.test(cleanHost) && cleanHost !== 'localhost')) {
    return NextResponse.next();
  }

  // Main app domains — pass through
  if (APP_DOMAINS.some(d => cleanHost === d || cleanHost.endsWith(`.${d}`))) {
    return NextResponse.next();
  }

  // Skip internal Next.js paths
  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon') ||
    pathname.startsWith('/landing') ||
    pathname.startsWith('/b/')
  ) {
    return NextResponse.next();
  }

  // Skip static assets (files with extensions) EXCEPT sitemap.xml and robots.txt
  // which need to be routed to the workspace-specific handlers
  const isSpecialFile = pathname === '/sitemap.xml' || pathname === '/robots.txt';
  if (pathname.includes('.') && !isSpecialFile) {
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
            // Add cache: no-store to always get fresh data
            cache: 'no-store',
          }
        );
        if (res.ok) {
          const data = await res.json();
          if (data && data.length > 0) {
            workspaceId = data[0].id;
            domainCache.set(cleanHost, workspaceId);
          }
        }
      } catch {
        // Domain lookup failed — pass through
      }
    }
  }

  if (!workspaceId) {
    return NextResponse.next();
  }

  // Redirect to /b/[domain]/ route which handles custom domain blogs
  // This avoids Next.js metadata URL resolution issues with rewritten paths
  const internalPath = pathname === '/'
    ? `/b/${encodeURIComponent(cleanHost)}`
    : `/b/${encodeURIComponent(cleanHost)}${pathname}`;

  const url = req.nextUrl.clone();
  url.pathname = internalPath;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: [
    '/api/:path*',
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
