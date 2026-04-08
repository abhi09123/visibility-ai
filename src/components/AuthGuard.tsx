"use client";

import React, { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth/context';
import { WorkspaceProvider } from '@/lib/workspace/context';
import { DashboardShell } from '@/components/DashboardShell';
import { Loader2, Rocket } from 'lucide-react';

const PUBLIC_ROUTES = ['/auth', '/pub/', '/landing'];

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const { user, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  const isPublic = PUBLIC_ROUTES.some(r => pathname.startsWith(r));
  const isAuthPage = pathname.startsWith('/auth');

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

  // Auth page — no shell, no workspace
  if (isAuthPage) {
    return <>{children}</>;
  }

  // Public routes (hosted blogs) — no shell, no workspace
  if (isPublic) {
    return <>{children}</>;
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
