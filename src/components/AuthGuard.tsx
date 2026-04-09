"use client";

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth/context';
import { WorkspaceProvider } from '@/lib/workspace/context';
import { DashboardShell } from '@/components/DashboardShell';
import { Loader2, Rocket } from 'lucide-react';

// Routes accessible without login
const PUBLIC_ROUTES = ['/', '/auth', '/pub/', '/landing'];

// On custom domains, all paths are public (blog content)
// We detect this by checking if the path looks like a blog slug (single segment, no app routes)
function isPublicPath(pathname: string): boolean {
  if (PUBLIC_ROUTES.some(r => r === '/' ? pathname === '/' : pathname.startsWith(r))) return true;
  // Single-segment paths like /my-article-slug are blog articles on custom domains
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 1 && !['articles', 'branding', 'settings', 'analytics', 'integrations', 'autopublish', 'authority', 'workspaces'].includes(segments[0])) return true;
  return false;
}

// Routes that never get the DashboardShell
const NO_SHELL_ROUTES = ['/auth', '/pub/', '/landing'];

function noShellPath(pathname: string): boolean {
  if (NO_SHELL_ROUTES.some(r => pathname.startsWith(r))) return true;
  // Single-segment paths are blog articles — no shell needed
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 1 && !['articles', 'branding', 'settings', 'analytics', 'integrations', 'autopublish', 'authority', 'workspaces'].includes(segments[0])) return true;
  return false;
}

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const isPublic = isPublicPath(pathname);

  const noShell = noShellPath(pathname);

  useEffect(() => {
    if (!loading && !user && !isPublic) {
      router.push('/');
    }
  }, [loading, user, isPublic, router]);

  // Show loading spinner while auth resolves
  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex flex-col items-center justify-center gap-4">
        <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center animate-pulse">
          <Rocket className="w-7 h-7 text-white" />
        </div>
        <Loader2 className="w-6 h-6 text-primary animate-spin" />
      </div>
    );
  }

  // Routes that never need the shell (auth page, public blogs, landing)
  if (noShell) {
    return <>{children}</>;
  }

  // Root / — page.tsx handles showing landing vs dashboard itself
  if (pathname === '/') {
    // If not logged in, page.tsx shows landing (no shell needed)
    // If logged in, wrap with shell
    if (!user) return <>{children}</>;
    return (
      <WorkspaceProvider>
        <DashboardShell>{children}</DashboardShell>
      </WorkspaceProvider>
    );
  }

  // Not logged in on a protected route — show spinner while redirecting
  if (!user) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-primary animate-spin" />
      </div>
    );
  }

  // Authenticated — full app shell
  return (
    <WorkspaceProvider>
      <DashboardShell>{children}</DashboardShell>
    </WorkspaceProvider>
  );
}
