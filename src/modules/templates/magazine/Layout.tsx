import React from 'react';
import Link from 'next/link';
import { Mail } from 'lucide-react';
import type { TemplateLayoutProps, MenuItem } from '@/modules/templates/shared/types';
import { MagazineHeader } from './Header';

export default function MagazineLayout({ workspace, children, onSearch }: TemplateLayoutProps) {
  const blogIndex = `/pub/${workspace.id}`;

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900" style={{ '--brand-primary': workspace.brand_color } as React.CSSProperties}>
      <MagazineHeader workspace={workspace} blogIndex={blogIndex} onSearch={onSearch} />

      <main className="max-w-7xl mx-auto px-6 py-12">{children}</main>

      <footer className="text-white mt-20" style={{ backgroundColor: workspace.footer_color || '#18181b' }}>
        <div className="border-b border-white/10">
          <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center justify-between gap-8">
            <div>
              <h3 className="text-2xl font-bold tracking-tight">Stay ahead of the AI curve.</h3>
              <p className="text-zinc-400 text-sm mt-1">Weekly insights on GEO, entity SEO, and AI visibility.</p>
            </div>
            <div className="flex gap-3 w-full md:w-auto">
              <input type="email" placeholder="your@email.com" className="bg-white/5 border border-white/10 rounded-full px-5 py-3 text-sm focus:outline-none flex-1 md:w-72" />
              <button className="text-white px-6 py-3 rounded-full text-sm font-bold flex items-center gap-2 shrink-0" style={{ backgroundColor: workspace.brand_color }}>
                <Mail className="w-4 h-4" /> Join
              </button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white font-black text-sm" style={{ backgroundColor: workspace.brand_color }}>
              {workspace.brand_name.charAt(0)}
            </div>
            <span className="font-bold text-sm">{workspace.brand_name}</span>
          </div>
          <div className="flex items-center gap-6">
            {workspace.footer_config.map((item: MenuItem, i: number) => (
              <Link key={i} href={item.href} className="text-xs hover:text-white transition-colors" style={{ color: workspace.footer_link_color || '#a1a1aa' }}>{item.label}</Link>
            ))}
          </div>
          <p className="text-xs text-zinc-600">© {new Date().getFullYear()} {workspace.brand_name}. Powered by <span className="text-white font-bold">AI Gustoov</span>.</p>
        </div>
      </footer>
    </div>
  );
}
