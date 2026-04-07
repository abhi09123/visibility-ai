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
  Palette,
  Sun,
  Moon,
  CalendarClock,
  BrainCircuit
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';

const sidebarItems = [
  { name: 'Dashboard', icon: LayoutDashboard, href: '/' },
  { name: 'Article Forge', icon: Zap, href: '/articles' },
  { name: 'Auto Publisher', icon: CalendarClock, href: '/autopublish' },
  { name: 'Topical Authority', icon: BrainCircuit, href: '/authority' },
  { name: 'Branding', icon: Palette, href: '/branding' },
  { name: 'Hosted Blogs', icon: Rocket, href: '/pub/workspace-1' },
  { name: 'Integrations', icon: Share2, href: '/integrations' },
  { name: 'Analytics', icon: BarChart3, href: '/analytics' },
  { name: 'System Settings', icon: Settings, href: '/settings' },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const { theme, setTheme } = useTheme();

  return (
    <div className={cn(
      "h-screen sticky top-0 bg-background border-r border-border/40 transition-all duration-300 flex flex-col z-50",
      collapsed ? "w-20" : "w-64"
    )}>
      {/* Brand Logo */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shadow-lg shadow-primary/20">
          <Rocket className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <span className="font-bold text-lg tracking-tight text-foreground whitespace-nowrap">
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
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 transition-colors",
                isActive ? "text-primary" : "group-hover:text-foreground"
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
          <Link href="/articles" className="w-full bg-primary hover:bg-primary/95 text-white rounded-xl py-3 px-4 flex items-center justify-center gap-2 font-black text-sm transition-all shadow-xl shadow-primary/20 uppercase italic tracking-widest">
            <Plus className="w-4 h-4" />
            <span>Create Article</span>
          </Link>
        </div>
      )}

      {/* Theme Switcher */}
      <div className="px-4 mb-2">
         <button 
           onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
           className={cn(
             "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm border border-border/40 hover:bg-accent group",
             collapsed ? "justify-center" : ""
           )}
         >
           <div className="relative w-5 h-5">
             <Sun className="w-5 h-5 transition-all scale-100 dark:scale-0 dark:opacity-0" />
             <Moon className="absolute inset-0 w-5 h-5 transition-all scale-0 opacity-0 dark:scale-100 dark:opacity-100" />
           </div>
           {!collapsed && (
             <span className="text-foreground capitalize">{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
           )}
         </button>
      </div>

      {/* Account / Settings Footer */}
      <div className="p-4 border-t border-border/40">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold border border-border/40">
            JD
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">John Doe</p>
              <p className="text-xs text-muted-foreground truncate">john@agency.com</p>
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
