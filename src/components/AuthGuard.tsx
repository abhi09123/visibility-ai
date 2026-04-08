"use client";

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth/context';
import { WorkspaceProvider } from '@/lib/workspace/context';
import { DashboardShell } from '@/components/DashboardShell';
import { Loader2, Rocket } from 'lucide-react';

const PUBLIC_ROUTES = ['/auth', '/pub/', '/landing'];
const SHELL_EXEMPT = ['/auth', '/pub/', '/landing']; // routes that skip DashboardShell even when authed

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const isPublic = PUBLIC_ROUTES.some(r => pathname.startsWith(r)) || pathname === '/';
  const isAuthPage = pathname.startsWith('/auth');
  const isShellExempt = SHELL_EXEMPT.some(r => pathname.startsWith(r));

  useEffect(() => {
    if (!loading && !user && !isPublic) {
      router.push('/landing');
    }
  }, [loading, user, isPublic, router]);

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

  // Auth page or landing — no shell
  if (isAuthPage || isShellExempt) {
    return <>{children}</>;
  }

  // Public routes (hosted blogs) — no shell
  if (isPublic && pathname !== '/') {
    return <>{children}</>;
  }
  }

  // Not logged in — redirecting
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
      <DashboardShell>
        {children}
      </DashboardShell>
    </WorkspaceProvider>
  );
}
