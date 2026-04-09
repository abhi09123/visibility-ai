"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Search, Menu, X } from 'lucide-react';
import type { WorkspaceConfig, MenuItem } from '@/modules/templates/shared/types';

export function MagazineHeader({ workspace, blogIndex, onSearch }: { workspace: WorkspaceConfig; blogIndex: string; onSearch?: (q: string) => void }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { if (searchOpen && inputRef.current) inputRef.current.focus(); }, [searchOpen]);
  const closeSearch = () => { setSearchOpen(false); setQuery(''); onSearch?.(''); };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl border-b border-zinc-200/60" style={{ backgroundColor: workspace.header_color || '#ffffff' }}>
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href={blogIndex} className="flex items-center gap-2.5 shrink-0">
          {workspace.logo_url ? (
            <img src={workspace.logo_url} alt={workspace.brand_name} className="h-7 w-auto" />
          ) : (
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-sm" style={{ backgroundColor: workspace.brand_color }}>
              {workspace.brand_name.charAt(0)}
            </div>
          )}
          {!searchOpen && <span className="font-bold text-lg tracking-tight" style={{ color: workspace.header_link_color || '#18181b' }}>{workspace.brand_name}</span>}
        </Link>

        {searchOpen ? (
          <div className="flex-1 mx-4 flex items-center gap-3 bg-zinc-100 rounded-full px-4 py-2 max-w-lg">
            <Search className="w-4 h-4 text-zinc-400 shrink-0" />
            <input ref={inputRef} type="text" value={query}
              onChange={(e) => { setQuery(e.target.value); onSearch?.(e.target.value); }}
              onKeyDown={(e) => e.key === 'Escape' && closeSearch()}
              placeholder="Search articles..." className="flex-1 bg-transparent text-sm text-zinc-900 focus:outline-none placeholder:text-zinc-400" />
            <button onClick={closeSearch}><X className="w-4 h-4 text-zinc-400" /></button>
          </div>
        ) : (
          <nav className="hidden md:flex items-center gap-1">
            {workspace.menu_config.map((item: MenuItem, i: number) => (
              <Link key={i} href={item.href} className="text-sm font-medium hover:bg-zinc-100 px-4 py-2 rounded-full transition-all" style={{ color: workspace.header_link_color || '#52525b' }}>{item.label}</Link>
            ))}
            <div className="w-px h-5 bg-zinc-200 mx-2" />
            {onSearch && <button onClick={() => setSearchOpen(true)} className="p-2 text-zinc-400 hover:text-zinc-900 rounded-full hover:bg-zinc-100"><Search className="w-4 h-4" /></button>}
            <a href={workspace.header_cta_url || '#'} target={workspace.header_cta_url?.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="ml-2 text-white px-5 py-2 rounded-full text-xs font-bold hover:opacity-90" style={{ backgroundColor: workspace.header_cta_color || workspace.brand_color }}>
              {workspace.header_cta_text || 'Subscribe'}
            </a>
          </nav>
        )}

        {!searchOpen && (
          <div className="flex md:hidden items-center gap-1">
            {onSearch && <button onClick={() => setSearchOpen(true)} className="p-2 text-zinc-400"><Search className="w-4 h-4" /></button>}
            <button className="p-2"><Menu className="w-5 h-5" /></button>
          </div>
        )}
      </div>
    </header>
  );
}
