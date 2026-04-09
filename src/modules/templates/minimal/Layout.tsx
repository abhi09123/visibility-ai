import React from 'react';
import Link from 'next/link';
import type { TemplateLayoutProps, MenuItem } from '@/modules/templates/shared/types';
import { MinimalHeader } from './Header';

export default function MinimalLayout({ workspace, children, onSearch }: TemplateLayoutProps) {
  const blogIndex = `/pub/${workspace.id}`;

  return (
    <div className="min-h-screen bg-white text-zinc-900" style={{ '--brand-primary': workspace.brand_color } as React.CSSProperties}>
      <MinimalHeader workspace={workspace} blogIndex={blogIndex} onSearch={onSearch} />
      <main className="max-w-6xl mx-auto px-6 py-16">{children}</main>
      <footer className="border-t border-zinc-100" style={{ backgroundColor: workspace.footer_color || '#ffffff' }}>
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-400">© {new Date().getFullYear()} {workspace.brand_name}</p>
          <div className="flex items-center gap-6">
            {workspace.footer_config.map((item: MenuItem, i: number) => (
              <Link key={i} href={item.href} className="text-xs hover:text-zinc-900 transition-colors" style={{ color: workspace.footer_link_color || '#a1a1aa' }}>{item.label}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
