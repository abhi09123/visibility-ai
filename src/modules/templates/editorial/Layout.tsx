import React from 'react';
import Link from 'next/link';
import { Share2 } from 'lucide-react';
import type { TemplateLayoutProps, MenuItem } from '@/modules/templates/shared/types';
import { EditorialHeader } from './Header';

export default function EditorialLayout({ workspace, children, onSearch }: TemplateLayoutProps) {
  const blogIndex = `/pub/${workspace.id}`;

  const style = {
    '--brand-primary': workspace.brand_color,
    '--header-bg': workspace.header_color,
    '--header-link': workspace.header_link_color || '#71717a',
    '--footer-bg': workspace.footer_color || '#09090b',
    '--footer-link': workspace.footer_link_color || '#a1a1aa',
  } as React.CSSProperties;

  return (
    <div style={style} className="min-h-screen bg-white text-zinc-900 selection:bg-[var(--brand-primary)] selection:text-white">

      <EditorialHeader workspace={workspace} blogIndex={blogIndex} onSearch={onSearch} />

      <main className="max-w-7xl mx-auto px-6 py-16">{children}</main>

      <footer className="text-white pt-24 pb-12 mt-20" style={{ backgroundColor: workspace.footer_color || '#09090b' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20 border-b border-white/5 pb-20">
            <div className="md:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center font-black text-xl text-white" style={{ backgroundColor: workspace.brand_color }}>
                  {workspace.brand_name.charAt(0)}
                </div>
                <span className="text-2xl font-black tracking-tight uppercase italic text-white">{workspace.brand_name}</span>
              </div>
              <p className="text-zinc-400 max-w-sm leading-relaxed text-sm font-medium italic opacity-80">
                {workspace.footer_text || workspace.motto}
              </p>
              <div className="flex gap-3 pt-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center hover:bg-[var(--brand-primary)] transition-colors cursor-pointer">
                    <Share2 className="w-4 h-4 text-white" />
                  </div>
                ))}
              </div>
            </div>
            <div className="md:col-span-3">
              <h4 className="font-black text-[10px] mb-6 uppercase tracking-widest italic" style={{ color: workspace.brand_color }}>Navigation</h4>
              <ul className="space-y-4">
                {workspace.menu_config.map((item: MenuItem, i: number) => (
                  <li key={i}><Link href={item.href} className="text-sm hover:text-white transition-colors" style={{ color: workspace.footer_link_color || '#a1a1aa' }}>{item.label}</Link></li>
                ))}
              </ul>
            </div>
            <div className="md:col-span-4">
              <h4 className="font-black text-[10px] mb-6 uppercase tracking-widest text-white italic">Legal</h4>
              <ul className="space-y-4">
                {workspace.footer_config.map((item: MenuItem, i: number) => (
                  <li key={i}><Link href={item.href} className="text-sm hover:text-white transition-colors" style={{ color: workspace.footer_link_color || '#a1a1aa' }}>{item.label}</Link></li>
                ))}
              </ul>
            </div>
          </div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs text-zinc-600 font-medium">
              © {new Date().getFullYear()} {workspace.brand_name}. All rights reserved.
              Powered by <span className="text-white font-black italic">AI Gustoov</span>.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
