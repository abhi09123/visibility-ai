"use client";

import React from 'react';
import Link from 'next/link';
import { Search, Menu, Mail } from 'lucide-react';
import type { TemplateLayoutProps, MenuItem } from '@/modules/templates/shared/types';

export default function MagazineLayout({ workspace, children }: TemplateLayoutProps) {
  const style = {
    '--brand-primary': workspace.brand_color,
    '--header-bg': workspace.header_color,
    '--header-link': workspace.header_link_color || '#52525b',
    '--footer-bg': workspace.footer_color || '#18181b',
    '--footer-link': workspace.footer_link_color || '#a1a1aa',
  } as React.CSSProperties;

  return (
    <div style={style} className="min-h-screen bg-zinc-50 text-zinc-900 selection:bg-[var(--brand-primary)] selection:text-white">

      {/* Header — Pill-style nav, left logo, modern geometric */}
      <header
        className="sticky top-0 z-50 backdrop-blur-xl border-b border-zinc-200/60"
        style={{ backgroundColor: 'var(--header-bg)' }}
      >
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="#" className="flex items-center gap-2.5">
            {workspace.logo_url ? (
              <img src={workspace.logo_url} alt={workspace.brand_name} className="h-7 w-auto" />
            ) : (
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-sm"
                style={{ backgroundColor: workspace.brand_color }}
              >
                {workspace.brand_name.charAt(0)}
              </div>
            )}
            <span className="font-bold text-lg tracking-tight">{workspace.brand_name}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {workspace.menu_config.map((item: MenuItem, i: number) => (
              <Link
                key={i}
                href={item.href}
                className="text-sm font-medium hover:text-zinc-900 hover:bg-zinc-100 px-4 py-2 rounded-full transition-all"
                style={{ color: 'var(--header-link)' }}
              >
                {item.label}
              </Link>
            ))}
            <div className="w-px h-5 bg-zinc-200 mx-2" />
            <button className="p-2 text-zinc-400 hover:text-zinc-900 rounded-full hover:bg-zinc-100 transition-all">
              <Search className="w-4 h-4" />
            </button>
            <button
              className="ml-2 text-white px-5 py-2 rounded-full text-xs font-bold transition-all shadow-md hover:shadow-lg"
              style={{ backgroundColor: workspace.brand_color }}
            >
              Subscribe
            </button>
          </nav>

          <button className="md:hidden p-2">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">{children}</main>

      {/* Footer — 2-column with newsletter CTA */}
      <footer className="text-white mt-20" style={{ backgroundColor: 'var(--footer-bg)' }}>
        {/* Newsletter Band */}
        <div className="border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-bold tracking-tight">Stay ahead of the AI curve.</h3>
              <p className="text-zinc-400 text-sm mt-1">Weekly insights on GEO, entity SEO, and AI visibility.</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <input
                type="email"
                placeholder="your@email.com"
                className="bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm focus:outline-none focus:border-[var(--brand-primary)] transition-colors flex-1 md:w-72"
              />
              <button
                className="text-white px-6 py-3 rounded-full text-sm font-bold transition-all flex items-center gap-2 shrink-0"
                style={{ backgroundColor: workspace.brand_color }}
              >
                <Mail className="w-4 h-4" />
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-sm"
              style={{ backgroundColor: workspace.brand_color }}
            >
              {workspace.brand_name.charAt(0)}
            </div>
            <span className="font-bold text-sm">{workspace.brand_name}</span>
          </div>

          <div className="flex items-center gap-6">
            {workspace.footer_config.map((item: MenuItem, i: number) => (
              <Link key={i} href={item.href} className="text-xs hover:text-white transition-colors" style={{ color: 'var(--footer-link)' }}>
                {item.label}
              </Link>
            ))}
          </div>

          <p className="text-xs text-zinc-600">
            © {new Date().getFullYear()} {workspace.brand_name}. Powered by <span className="text-white font-bold">Visibility AI</span>.
          </p>
        </div>
      </footer>
    </div>
  );
}
