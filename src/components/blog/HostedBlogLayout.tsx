"use client";

import React from 'react';
import Link from 'next/link';
import { 
  Search, 
  Menu, 
  ArrowRight,
  TrendingUp,
  Clock,
  User,
  Calendar,
  Share2,
  ChevronRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface HostedBlogLayoutProps {
  children: React.ReactNode;
  brandColor?: string;
  headerColor?: string;
  logoUrl?: string;
  brandName?: string;
  motto?: string;
  menuItems?: Array<{ label: string; href: string }>;
  footerText?: string;
  footerLinks?: Array<{ label: string; href: string }>;
}

export default function HostedBlogLayout({ 
  children, 
  brandColor = "#FF6600", 
  headerColor = "#ffffff",
  logoUrl,
  brandName = "Visibility AI Client",
  motto = "Forging high-fidelity AI content...",
  menuItems = [
    { label: 'Home', href: '#' },
    { label: 'Resources', href: '#' },
    { label: 'Guides', href: '#' },
    { label: 'About', href: '#' }
  ],
  footerText,
  footerLinks = [
    { label: 'Sitemap', href: '#' },
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Service', href: '#' }
  ]
}: HostedBlogLayoutProps) {
  
  // Dynamic style for the brand color
  const brandStyle = { 
    '--brand-primary': brandColor,
    '--header-bg': headerColor
  } as React.CSSProperties;

  return (
    <div style={brandStyle} className="min-h-screen bg-white text-zinc-900 selection:bg-[var(--brand-primary)] selection:text-white font-sans">
      
      {/* Dynamic Header */}
      <header className="sticky top-0 z-50 backdrop-blur-md border-b border-zinc-100" style={{ backgroundColor: 'var(--header-bg)' }}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            {logoUrl ? (
              <img src={logoUrl} alt={brandName} className="h-8 w-auto" />
            ) : (
              <div className="w-8 h-8 rounded-lg bg-[var(--brand-primary)] flex items-center justify-center text-white font-black text-lg">
                {brandName.charAt(0)}
              </div>
            )}
            <span className="font-black text-xl tracking-tight uppercase">{brandName}</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            {menuItems.map((item, idx) => (
              <Link key={idx} href={item.href} className="text-sm font-bold text-zinc-500 hover:text-[var(--brand-primary)] transition-colors">
                {item.label}
              </Link>
            ))}
            <div className="h-4 w-px bg-zinc-200 mx-2" />
            <button className="p-2 text-zinc-400 hover:text-zinc-900 transition-colors">
              <Search className="w-5 h-5" />
            </button>
            <button className="bg-zinc-900 text-white px-5 py-2.5 rounded-full text-xs font-bold hover:bg-[var(--brand-primary)] transition-all shadow-lg shadow-zinc-900/10">
              Get Started
            </button>
          </nav>

          <button className="md:hidden p-2">
            <Menu className="w-6 h-6 text-zinc-900" />
          </button>
        </div>
      </header>

      {/* Main Content Render */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {children}
      </main>

      {/* Dynamic Footer */}
      <footer className="bg-zinc-950 text-white pt-24 pb-12 mt-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-20 border-b border-white/5 pb-20">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                 <div className="w-10 h-10 rounded-xl bg-[var(--brand-primary)] flex items-center justify-center font-black text-xl">
                    {brandName.charAt(0)}
                 </div>
                 <span className="text-2xl font-black tracking-tight uppercase italic">{brandName}</span>
              </div>
              <p className="text-zinc-400 max-w-sm leading-relaxed text-sm font-medium italic opacity-80">
                {footerText || motto}
              </p>
              <div className="flex gap-4 pt-4">
                {[1,2,3,4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center hover:bg-[var(--brand-primary)] transition-colors cursor-pointer">
                    <Share2 className="w-4 h-4" />
                  </div>
                ))}
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-8">
                <div>
                    <h4 className="font-black text-[10px] mb-6 uppercase tracking-widest text-[var(--brand-primary)] italic">Navigation</h4>
                    <ul className="space-y-4">
                        {menuItems.slice(0, 4).map((item, idx) => (
                            <li key={idx}>
                                <Link href={item.href} className="text-sm text-zinc-500 hover:text-white transition-colors">{item.label}</Link>
                            </li>
                        ))}
                    </ul>
                </div>
                <div>
                <h4 className="font-black text-[10px] mb-6 uppercase tracking-widest text-white italic">Resources & Legal</h4>
                <ul className="space-y-4">
                    {footerLinks.map((item, idx) => (
                    <li key={idx}>
                        <Link href={item.href} className="text-sm text-zinc-500 hover:text-white transition-colors">{item.label}</Link>
                    </li>
                    ))}
                </ul>
                </div>
            </div>
          </div>

          <div className="pt-12 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-xs text-zinc-600 font-medium">© 2026 {brandName}. All rights reserved. Powered by <span className="text-white font-black italic">Visibility AI</span>.</p>
            <div className="flex items-center gap-8 text-xs text-zinc-600">
               <span className="hover:text-white cursor-pointer transition-colors italic">GE Optimization v2.0</span>
               <span className="hover:text-white cursor-pointer transition-colors italic uppercase tracking-widest font-black text-[10px]">Cloud Active</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
