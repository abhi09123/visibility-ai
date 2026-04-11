"use client";

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  LayoutDashboard, 
  Share2, 
  BarChart3, 
  Settings, 
  Zap, 
  ChevronRight,
  ChevronDown,
  Plus,
  Rocket,
  Palette,
  Sun,
  Moon,
  CalendarClock,
  BrainCircuit,
  Building2,
  Sparkles
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useTheme } from 'next-themes';
import { useWorkspace } from '@/lib/workspace/context';
import { useAuth } from '@/lib/auth/context';

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const { theme, setTheme } = useTheme();
  const { workspaceId, workspace, workspaces, setWorkspaceId } = useWorkspace();
  const { user, signOut } = useAuth();
  const [wsOpen, setWsOpen] = useState(false);

  const sidebarItems = [
    { name: 'Dashboard', icon: LayoutDashboard, href: '/' },
    { name: 'Workspaces', icon: Building2, href: '/workspaces' },
    { name: 'Article Forge', icon: Zap, href: '/articles' },
    { name: 'GEO Optimizer', icon: Sparkles, href: '/optimize' },
    { name: 'Auto Publisher', icon: CalendarClock, href: '/autopublish' },
    { name: 'Topical Authority', icon: BrainCircuit, href: '/authority' },
    { name: 'Branding', icon: Palette, href: '/branding' },
    { name: 'Hosted Blogs', icon: Rocket, href: `/pub/${workspaceId}` },
    { name: 'Integrations', icon: Share2, href: '/integrations' },
    { name: 'Analytics', icon: BarChart3, href: '/analytics' },
    { name: 'System Settings', icon: Settings, href: '/settings' },
  ];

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

      {/* Workspace Switcher */}
      {!collapsed && workspaces.length > 0 && (
        <div className="px-3 mb-4 relative">
          <button
            onClick={() => setWsOpen(!wsOpen)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl border border-border/40 bg-secondary/30 hover:bg-secondary/60 transition-all"
          >
            <div
              className="w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-black text-white shrink-0"
              style={{ backgroundColor: workspace?.brand_color || '#FF6600' }}
            >
              {workspace?.brand_name?.charAt(0) || 'W'}
            </div>
            <span className="text-xs font-bold text-foreground truncate flex-1 text-left">
              {workspace?.brand_name || 'Select Workspace'}
            </span>
            <ChevronDown className={cn("w-3.5 h-3.5 text-muted-foreground transition-transform", wsOpen && "rotate-180")} />
          </button>

          {wsOpen && (
            <div className="absolute left-3 right-3 top-full mt-1 bg-card border border-border rounded-xl shadow-2xl z-50 py-1 max-h-60 overflow-y-auto">
              {workspaces.map((ws) => (
                <button
                  key={ws.id}
                  onClick={() => { setWorkspaceId(ws.id); setWsOpen(false); }}
                  className={cn(
                    "w-full flex items-center gap-3 px-3 py-2.5 hover:bg-secondary/50 transition-all text-left",
                    ws.id === workspaceId && "bg-primary/10"
                  )}
                >
                  <div
                    className="w-5 h-5 rounded flex items-center justify-center text-[9px] font-black text-white shrink-0"
                    style={{ backgroundColor: ws.brand_color || '#FF6600' }}
                  >
                    {ws.brand_name?.charAt(0) || 'W'}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-xs font-bold text-foreground truncate block">{ws.brand_name}</span>
                    {ws.domain && <span className="text-[9px] text-muted-foreground truncate block">{ws.domain}</span>}
                  </div>
                  {ws.id === workspaceId && <div className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />}
                </button>
              ))}
              <Link
                href="/workspaces"
                onClick={() => setWsOpen(false)}
                className="w-full flex items-center gap-3 px-3 py-2.5 hover:bg-secondary/50 transition-all text-left border-t border-border/40 mt-1"
              >
                <Plus className="w-4 h-4 text-primary" />
                <span className="text-xs font-bold text-primary">New Workspace</span>
              </Link>
            </div>
          )}
        </div>
      )}

      {/* Collapsed workspace indicator */}
      {collapsed && workspace && (
        <div className="px-3 mb-4 flex justify-center">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black text-white"
            style={{ backgroundColor: workspace.brand_color || '#FF6600' }}
            title={workspace.brand_name}
          >
            {workspace.brand_name?.charAt(0) || 'W'}
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1 overflow-y-auto">
        {sidebarItems.map((item) => {
          const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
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

      {/* Account Footer */}
      <div className="p-4 border-t border-border/40">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold border border-border/40">
            {user?.email?.charAt(0).toUpperCase() || 'U'}
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground truncate">{user?.email?.split('@')[0] || 'User'}</p>
              <button onClick={signOut} className="text-[10px] text-red-400 hover:text-red-300 font-bold uppercase tracking-widest">
                Sign Out
              </button>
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
