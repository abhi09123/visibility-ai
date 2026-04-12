"use client";

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth/context';
import { WorkspaceProvider } from '@/lib/workspace/context';
import { DashboardShell } from '@/components/DashboardShell';
import { Loader2, Rocket } from 'lucide-react';

// Routes accessible without login
const PUBLIC_ROUTES = ['/', '/auth', '/pub/', '/landing', '/b/', '/geo-checker'];

function isPublicPath(pathname: string): boolean {
  // On custom domains (non-app domains), all paths are public blog content
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    const APP_DOMAINS = ['localhost', 'gustoov.com', 'www.gustoov.com', 'animated-buttercream-67c8b9.netlify.app'];
    const isAppDomain = APP_DOMAINS.some(d => host === d || host.endsWith(`.${d}`));
    if (!isAppDomain) return true; // All paths on custom domains are public
  }
  return PUBLIC_ROUTES.some(r => r === '/' ? pathname === '/' : pathname.startsWith(r));
}

// Routes that never get the DashboardShell
const NO_SHELL_ROUTES = ['/auth', '/pub/', '/landing', '/b/', '/geo-checker'];

function noShellPath(pathname: string): boolean {
  // On custom domains, never show the dashboard shell
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    const APP_DOMAINS = ['localhost', 'gustoov.com', 'www.gustoov.com', 'animated-buttercream-67c8b9.netlify.app'];
    const isAppDomain = APP_DOMAINS.some(d => host === d || host.endsWith(`.${d}`));
    if (!isAppDomain) return true;
  }
  return NO_SHELL_ROUTES.some(r => pathname.startsWith(r));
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
