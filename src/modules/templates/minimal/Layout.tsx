"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import type { TemplateLayoutProps, MenuItem } from '@/modules/templates/shared/types';

import { useBlogUrl } from '@/modules/templates/shared/blogUrl';

export default function MinimalLayout({ workspace, children, onSearch }: TemplateLayoutProps) {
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
    '--header-link': workspace.header_link_color || '#71717a',
    '--footer-bg': workspace.footer_color || '#ffffff',
    '--footer-link': workspace.footer_link_color || '#a1a1aa',
  } as React.CSSProperties;

  return (
    <div style={style} className="min-h-screen bg-white text-zinc-900 selection:bg-[var(--brand-primary)] selection:text-white">

      <header className="border-b border-zinc-100">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between">
          {!searchOpen && (
            <Link href={blogIndex} className="flex items-center gap-2">
              {workspace.logo_url ? (
                <img src={workspace.logo_url} alt={workspace.brand_name} className="h-6 w-auto" />
              ) : (
                <span className="font-bold text-base tracking-tight">{workspace.brand_name}</span>
              )}
            </Link>
          )}

          {searchOpen ? (
            <div className="flex-1 flex items-center gap-3 border-b border-zinc-200 pb-1">
              <Search className="w-4 h-4 text-zinc-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => handleChange(e.target.value)}
                onKeyDown={(e) => e.key === 'Escape' && closeSearch()}
                placeholder="Search..."
                className="flex-1 bg-transparent text-sm text-zinc-900 focus:outline-none placeholder:text-zinc-400"
              />
              <button onClick={closeSearch} className="p-1 text-zinc-400 hover:text-zinc-900 transition-colors">
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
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
              {onSearch && (
                <button onClick={() => setSearchOpen(true)} className="p-1 text-zinc-400 hover:text-zinc-900 transition-colors">
                  <Search className="w-4 h-4" />
                </button>
              )}
            </nav>
          )}

          {!searchOpen && onSearch && (
            <button onClick={() => setSearchOpen(true)} className="sm:hidden p-1 text-zinc-400">
              <Search className="w-4 h-4" />
            </button>
          )}
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-16">{children}</main>

      <footer className="border-t border-zinc-100" style={{ backgroundColor: 'var(--footer-bg)' }}>
        <div className="max-w-4xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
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
