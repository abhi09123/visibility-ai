"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  FileText, 
  Share2, 
  BarChart3, 
  Settings, 
  Zap, 
  ChevronRight,
  Plus,
  Rocket,
  Palette
} from 'lucide-react';
import { cn } from '@/lib/utils';

const sidebarItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/' },
  { name: 'Article Forge', icon: Zap, href: '/articles' },
  { name: 'Branding', icon: Palette, href: '/branding' },
  { name: 'Hosted Blogs', icon: Rocket, href: '/pub/workspace-1' },
  { name: 'Integrations', icon: Share2, href: '/integrations' },
  { name: 'Analytics', icon: BarChart3, href: '/analytics' },
  { name: 'System Settings', icon: Settings, href: '/settings' },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={cn(
      "h-screen sticky top-0 bg-[#070708] border-r border-white/5 transition-all duration-300 flex flex-col z-50",
      collapsed ? "w-20" : "w-64"
    )}>
      {/* Brand Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
          <Rocket className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <span className="font-bold text-lg tracking-tight text-white whitespace-nowrap">
            Visibility <span className="text-primary">AI</span>
          </span>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 mt-4 space-y-1">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group",
                isActive 
                  ? "bg-primary/10 text-primary" 
                  : "text-zinc-400 hover:bg-white/5 hover:text-white"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 transition-colors",
                isActive ? "text-primary" : "group-hover:text-white"
              )} />
              {!collapsed && (
                <span className="font-medium text-sm whitespace-nowrap">{item.name}</span>
              )}
              {isActive && !collapsed && (
                <div className="ml-auto w-1 h-4 bg-primary rounded-full" />
              )}
            </Link>
          );
        })}
      </nav>

      {/* Quick Action */}
      {!collapsed && (
        <div className="px-4 mb-6">
          <button className="w-full bg-primary hover:bg-primary/90 text-white rounded-xl py-3 px-4 flex items-center justify-center gap-2 font-semibold text-sm transition-all shadow-lg shadow-primary/10">
            <Plus className="w-4 h-4" />
            <span>Create Article</span>
          </button>
        </div>
      )}

      {/* Account / Settings Footer */}
      <div className="p-4 border-t border-white/5">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold border border-white/10">
            JD
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">John Doe</p>
              <p className="text-xs text-zinc-500 truncate">john@agency.com</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Collapse Toggle */}
      <button 
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-20 w-6 h-6 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center text-zinc-500 hover:text-white transition-all scale-0 group-hover:scale-100 md:scale-100"
      >
        <ChevronRight className={cn("w-4 h-4 transition-transform", !collapsed && "rotate-180")} />
      </button>
    </div>
  );
}
