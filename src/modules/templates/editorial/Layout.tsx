"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Search, Menu, Share2, X } from 'lucide-react';
import type { TemplateLayoutProps, MenuItem } from '@/modules/templates/shared/types';

import { useBlogUrl } from '@/modules/templates/shared/blogUrl';

export default function EditorialLayout({ workspace, children, onSearch }: TemplateLayoutProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const { index: blogIndex } = useBlogUrl(workspace.id);

  useEffect(() => {
    if (searchOpen && inputRef.current) inputRef.current.focus();
  }, [searchOpen]);

  const handleChange = (val: string) => {
    setQuery(val);
    onSearch?.(val);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery('');
    onSearch?.('');
  };

  const style = {
    '--brand-primary': workspace.brand_color,
    '--header-bg': workspace.header_color,
    '--header-link': workspace.header_link_color || '#71717a',
    '--footer-bg': workspace.footer_color || '#09090b',
    '--footer-link': workspace.footer_link_color || '#a1a1aa',
  } as React.CSSProperties;

  return (
    <div style={style} className="min-h-screen bg-white text-zinc-900 selection:bg-[var(--brand-primary)] selection:text-white">

      <header
        className="sticky top-0 z-50 backdrop-blur-md border-b border-zinc-100"
        style={{ backgroundColor: 'var(--header-bg)' }}
      >
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href={blogIndex} className="flex items-center gap-3 shrink-0">
            {workspace.logo_url ? (
              <img src={workspace.logo_url} alt={workspace.brand_name} className="h-8 w-auto" />
            ) : (
              <div className="w-9 h-9 rounded-lg bg-[var(--brand-primary)] flex items-center justify-center text-white font-black text-lg">
                {workspace.brand_name.charAt(0)}
              </div>
            )}
            {!searchOpen && (
              <span className="font-black text-xl tracking-tight uppercase">{workspace.brand_name}</span>
            )}
          </Link>

          {/* Search bar — expands when open */}
          {searchOpen ? (
            <div className="flex-1 mx-4 flex items-center gap-3 bg-zinc-100 rounded-full px-5 py-2.5 max-w-xl">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => handleChange(e.target.value)}
                onKeyDown={(e) => e.key === 'Escape' && closeSearch()}
                placeholder="Search articles..."
                className="flex-1 bg-transparent text-sm text-zinc-900 focus:outline-none placeholder:text-zinc-400"
              />
              <button onClick={closeSearch} className="p-1 text-zinc-400 hover:text-zinc-900 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <nav className="hidden md:flex items-center gap-8">
              {workspace.menu_config.map((item: MenuItem, i: number) => (
                <Link
                  key={i}
                  href={item.href}
                  className="text-sm font-bold hover:text-[var(--brand-primary)] transition-colors relative after:absolute after:bottom-[-2px] after:left-0 after:w-0 after:h-[2px] after:bg-[var(--brand-primary)] hover:after:w-full after:transition-all"
                  style={{ color: 'var(--header-link)' }}
                >
                  {item.label}
                </Link>
              ))}
              <div className="h-4 w-px bg-zinc-200 mx-2" />
              {onSearch && (
                <button onClick={() => setSearchOpen(true)} className="p-2 text-zinc-400 hover:text-zinc-900 transition-colors">
                  <Search className="w-5 h-5" />
                </button>
              )}
              <Link
                href={workspace.header_cta_url || '#'}
                className="text-white px-5 py-2.5 rounded-full text-xs font-bold transition-all shadow-lg hover:opacity-90"
                style={{ backgroundColor: workspace.header_cta_color || '#18181b' }}
              >
                {workspace.header_cta_text || 'Get Started'}
              </Link>
            </nav>
          )}

          {!searchOpen && (
            <div className="flex md:hidden items-center gap-2">
              {onSearch && (
                <button onClick={() => setSearchOpen(true)} className="p-2 text-zinc-400">
                  <Search className="w-5 h-5" />
                </button>
              )}
              <button className="p-2">
                <Menu className="w-6 h-6" />
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-16">{children}</main>

      <footer className="text-white pt-24 pb-12 mt-20" style={{ backgroundColor: 'var(--footer-bg)' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20 border-b border-white/5 pb-20">
            <div className="md:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--brand-primary)] flex items-center justify-center font-black text-xl">
                  {workspace.brand_name.charAt(0)}
                </div>
                <span className="text-2xl font-black tracking-tight uppercase italic">{workspace.brand_name}</span>
              </div>
              <p className="text-zinc-400 max-w-sm leading-relaxed text-sm font-medium italic opacity-80">
                {workspace.footer_text || workspace.motto}
              </p>
              <div className="flex gap-3 pt-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center hover:bg-[var(--brand-primary)] transition-colors cursor-pointer">
                    <Share2 className="w-4 h-4" />
                  </div>
                ))}
              </div>
            </div>
            <div className="md:col-span-3">
              <h4 className="font-black text-[10px] mb-6 uppercase tracking-widest text-[var(--brand-primary)] italic">Navigation</h4>
              <ul className="space-y-4">
                {workspace.menu_config.map((item: MenuItem, i: number) => (
                  <li key={i}>
                    <Link href={item.href} className="text-sm hover:text-white transition-colors" style={{ color: 'var(--footer-link)' }}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-4">
              <h4 className="font-black text-[10px] mb-6 uppercase tracking-widest text-white italic">Legal</h4>
              <ul className="space-y-4">
                {workspace.footer_config.map((item: MenuItem, i: number) => (
                  <li key={i}>
                    <Link href={item.href} className="text-sm hover:text-white transition-colors" style={{ color: 'var(--footer-link)' }}>{item.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs text-zinc-600 font-medium">
              © {new Date().getFullYear()} {workspace.brand_name}. All rights reserved.
              Powered by <span className="text-white font-black italic">Visibility AI</span>.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
