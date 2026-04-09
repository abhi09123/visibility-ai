"use client";

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import type { WorkspaceConfig, MenuItem } from '@/modules/templates/shared/types';

export function MinimalHeader({ workspace, blogIndex, onSearch }: { workspace: WorkspaceConfig; blogIndex: string; onSearch?: (q: string) => void }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => { if (searchOpen && inputRef.current) inputRef.current.focus(); }, [searchOpen]);
  const closeSearch = () => { setSearchOpen(false); setQuery(''); onSearch?.(''); };

  return (
    <header className="border-b border-zinc-100">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {!searchOpen && (
          <Link href={blogIndex} className="flex items-center gap-2">
            {workspace.logo_url
              ? <img src={workspace.logo_url} alt={workspace.brand_name} className="h-6 w-auto" />
              : <span className="font-bold text-base tracking-tight">{workspace.brand_name}</span>
            }
          </Link>
        )}
        {searchOpen ? (
          <div className="flex-1 flex items-center gap-3 border-b border-zinc-200 pb-1">
            <Search className="w-4 h-4 text-zinc-400 shrink-0" />
            <input ref={inputRef} type="text" value={query}
              onChange={(e) => { setQuery(e.target.value); onSearch?.(e.target.value); }}
              onKeyDown={(e) => e.key === 'Escape' && closeSearch()}
              placeholder="Search..." className="flex-1 bg-transparent text-sm text-zinc-900 focus:outline-none placeholder:text-zinc-400" />
            <button onClick={closeSearch}><X className="w-4 h-4 text-zinc-400" /></button>
          </div>
        ) : (
          <nav className="hidden sm:flex items-center gap-6">
            {workspace.menu_config.slice(0, 4).map((item: MenuItem, i: number) => (
              <Link key={i} href={item.href} className="text-sm hover:text-zinc-900 transition-colors" style={{ color: workspace.header_link_color || '#71717a' }}>{item.label}</Link>
            ))}
            {onSearch && <button onClick={() => setSearchOpen(true)} className="p-1 text-zinc-400 hover:text-zinc-900"><Search className="w-4 h-4" /></button>}
          </nav>
        )}
        {!searchOpen && onSearch && <button onClick={() => setSearchOpen(true)} className="sm:hidden p-1 text-zinc-400"><Search className="w-4 h-4" /></button>}
      </div>
    </header>
  );
}
