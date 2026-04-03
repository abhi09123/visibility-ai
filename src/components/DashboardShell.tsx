"use client";

import React from 'react';
import { Sidebar } from '@/components/Sidebar';
import { cn } from '@/lib/utils';

export function DashboardShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <Sidebar />
      <main className="flex-1 transition-all">
        <div className="h-full px-4 py-8 md:px-12 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
