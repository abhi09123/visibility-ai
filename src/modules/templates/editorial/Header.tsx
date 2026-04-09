"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Search, Menu, X } from 'lucide-react';
import type { WorkspaceConfig, MenuItem } from '@/modules/templates/shared/types';

interface Props {
  workspace: WorkspaceConfig;
  blogIndex: string;
  onSearch?: (q: string) => void;
}

export function EditorialHeader({ workspace, blogIndex, onSearch }: Props) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen && inputRef.current) inputRef.current.focus();
  }, [searchOpen]);

  const closeSearch = () => { setSearchOpen(false); setQuery(''); onSearch?.(''); };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md border-b border-zinc-100" style={{ backgroundColor: workspace.header_color || '#ffffff' }}>
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link href={blogIndex} className="flex items-center gap-3 shrink-0">
          {workspace.logo_url ? (
            <img src={workspace.logo_url} alt={workspace.brand_name} className="h-8 w-auto" />
          ) : (
            <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-black text-lg" style={{ backgroundColor: workspace.brand_color }}>
              {workspace.brand_name.charAt(0)}
            </div>
          )}
          {!searchOpen && <span className="font-black text-xl tracking-tight uppercase" style={{ color: workspace.header_link_color || '#18181b' }}>{workspace.brand_name}</span>}
        </Link>

        {searchOpen ? (
          <div className="flex-1 mx-4 flex items-center gap-3 bg-zinc-100 rounded-full px-5 py-2.5 max-w-xl">
            <Search className="w-4 h-4 text-zinc-400 shrink-0" />
            <input ref={inputRef} type="text" value={query}
              onChange={(e) => { setQuery(e.target.value); onSearch?.(e.target.value); }}
              onKeyDown={(e) => e.key === 'Escape' && closeSearch()}
              placeholder="Search articles..." className="flex-1 bg-transparent text-sm text-zinc-900 focus:outline-none placeholder:text-zinc-400" />
            <button onClick={closeSearch}><X className="w-4 h-4 text-zinc-400" /></button>
          </div>
        ) : (
          <nav className="hidden md:flex items-center gap-8">
            {workspace.menu_config.map((item: MenuItem, i: number) => (
              <Link key={i} href={item.href} className="text-sm font-bold hover:opacity-70 transition-opacity" style={{ color: workspace.header_link_color || '#71717a' }}>{item.label}</Link>
            ))}
            <div className="h-4 w-px bg-zinc-200 mx-2" />
            {onSearch && <button onClick={() => setSearchOpen(true)} className="p-2 text-zinc-400 hover:text-zinc-900"><Search className="w-5 h-5" /></button>}
            <a href={workspace.header_cta_url || '#'} target={workspace.header_cta_url?.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="text-white px-5 py-2.5 rounded-full text-xs font-bold hover:opacity-90 transition-opacity" style={{ backgroundColor: workspace.header_cta_color || '#18181b' }}>
              {workspace.header_cta_text || 'Get Started'}
            </a>
          </nav>
        )}

        {!searchOpen && (
          <div className="flex md:hidden items-center gap-2">
            {onSearch && <button onClick={() => setSearchOpen(true)} className="p-2 text-zinc-400"><Search className="w-5 h-5" /></button>}
            <button className="p-2"><Menu className="w-6 h-6" /></button>
          </div>
        )}
      </div>
    </header>
  );
}
