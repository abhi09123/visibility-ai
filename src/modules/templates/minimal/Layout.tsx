"use client";

import React from 'react';
import Link from 'next/link';
import type { TemplateLayoutProps, MenuItem } from '@/modules/templates/shared/types';

export default function MinimalLayout({ workspace, children }: TemplateLayoutProps) {
  const style = {
    '--brand-primary': workspace.brand_color,
    '--header-link': workspace.header_link_color || '#71717a',
    '--footer-bg': workspace.footer_color || '#ffffff',
    '--footer-link': workspace.footer_link_color || '#a1a1aa',
  } as React.CSSProperties;

  return (
    <div style={style} className="min-h-screen bg-white text-zinc-900 selection:bg-[var(--brand-primary)] selection:text-white">

      {/* Header — Ultra-clean: inline logo + links, no background tricks */}
      <header className="border-b border-zinc-100">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="#" className="flex items-center gap-2">
            {workspace.logo_url ? (
              <img src={workspace.logo_url} alt={workspace.brand_name} className="h-6 w-auto" />
            ) : (
              <span className="font-bold text-base tracking-tight">{workspace.brand_name}</span>
            )}
          </Link>

          <nav className="hidden sm:flex items-center gap-6">
            {workspace.menu_config.slice(0, 4).map((item: MenuItem, i: number) => (
              <Link
                key={i}
                href={item.href}
                className="text-sm hover:text-zinc-900 transition-colors"
                style={{ color: 'var(--header-link)' }}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Content — Narrow centered column */}
      <main className="max-w-3xl mx-auto px-6 py-16">{children}</main>

      {/* Footer — Single line, minimal */}
      <footer className="border-t border-zinc-100" style={{ backgroundColor: 'var(--footer-bg)' }}>
        <div className="max-w-3xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} {workspace.brand_name}
          </p>
          <div className="flex items-center gap-6">
            {workspace.footer_config.map((item: MenuItem, i: number) => (
              <Link key={i} href={item.href} className="text-xs hover:text-zinc-900 transition-colors" style={{ color: 'var(--footer-link)' }}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
