"use client";

import React, { useState } from 'react';
import { 
  Plus, 
  Settings2, 
  Globe, 
  Store, 
  Layout, 
  Code2, 
  Github,
  CheckCircle2,
  XCircle,
  AlertCircle,
  Link2
} from 'lucide-react';
import { cn } from '@/lib/utils';

const adapters = [
  { 
    id: 'wordpress', 
    name: 'WordPress', 
    icon: Globe, 
    description: 'Push articles as posts with full SEO support.', 
    status: 'Connected', 
    color: 'text-blue-500' 
  },
  { 
    id: 'shopify', 
    name: 'Shopify', 
    icon: Store, 
    description: 'Update blog pages and product guides automatically.', 
    status: 'Disconnected', 
    color: 'text-emerald-500' 
  },
  { 
    id: 'webflow', 
    name: 'Webflow', 
    icon: Layout, 
    description: 'Sync to any CMS collection with custom fields.', 
    status: 'Connected', 
    color: 'text-sky-500' 
  },
  { 
    id: 'generic-api', 
    name: 'Generic API', 
    icon: Code2, 
    description: 'JSON/Webhook interface for custom stacks.', 
    status: 'Disconnected', 
    color: 'text-orange-500' 
  },
  { 
    id: 'git', 
    name: 'Markdown / Git', 
    icon: Github, 
    description: 'Auto-PR generated MDX to your repository.', 
    status: 'Connected', 
    color: 'text-zinc-400' 
  },
];

export default function IntegrationsPage() {
  const [activeAdapter, setActiveAdapter] = useState<string | null>(null);

  return (
    <div className="space-y-10">
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Integrations & Adapters</h1>
          <p className="text-zinc-400 mt-1">Connect your publishing destinations to the Visibility AI pipeline.</p>
        </div>
        <button className="bg-primary hover:bg-primary/90 text-white px-4 py-2 rounded-xl text-sm font-semibold flex items-center gap-2 self-start transition-all">
          <Plus className="w-4 h-4" />
          <span>Add Custom Endpoint</span>
        </button>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {adapters.map((adapter) => (
          <div 
            key={adapter.id}
            className={cn(
              "glass-card rounded-2xl p-6 flex flex-col justify-between group transition-all cursor-pointer relative",
              activeAdapter === adapter.id ? "ring-2 ring-primary/50" : "hover:bg-white/[0.03]"
            )}
            onClick={() => setActiveAdapter(adapter.id)}
          >
            <div>
              <div className="flex items-center justify-between mb-6">
                <div className={cn("p-3 rounded-xl bg-zinc-900 border border-white/5", adapter.color)}>
                  <adapter.icon className="w-6 h-6" />
                </div>
                <div className={cn(
                  "px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5",
                  adapter.status === 'Connected' ? "bg-emerald-500/10 text-emerald-500" : "bg-zinc-800 text-zinc-500"
                )}>
                  {adapter.status === 'Connected' ? <CheckCircle2 className="w-3 h-3" /> : <XCircle className="w-3 h-3" />}
                  {adapter.status}
                </div>
              </div>
              
              <h3 className="text-lg font-bold text-white group-hover:text-primary transition-colors">{adapter.name}</h3>
              <p className="text-zinc-500 text-sm mt-2 leading-relaxed">{adapter.description}</p>
            </div>

            <div className="mt-8 flex items-center justify-between">
              <div className="flex items-center -space-x-2">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="w-6 h-6 rounded-full bg-zinc-800 border-2 border-[#070708] flex items-center justify-center text-[8px] font-bold">
                    {i}
                  </div>
                ))}
              </div>
              <button className="p-2 mr-[-8px] text-zinc-500 hover:text-white hover:bg-white/5 rounded-lg transition-all">
                <Settings2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {activeAdapter && (
        <section className="mt-12 glass-card rounded-3xl p-10 border-primary/20 bg-primary/5 animate-in fade-in slide-in-from-bottom-4 duration-500 shadow-2xl shadow-primary/5">
          <div className="flex items-center justify-between mb-10 pb-10 border-b border-white/5">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 rounded-2xl bg-primary/20 border border-primary/30 flex items-center justify-center">
                <Globe className="w-8 h-8 text-primary shadow-[0_0_15px_rgba(255,102,0,0.4)]" />
              </div>
              <div>
                <h2 className="text-2xl font-black tracking-tight text-white capitalize">{activeAdapter} Native Connector</h2>
                <p className="text-zinc-400 text-sm mt-1 font-medium">Push articles via REST API with automatic theme & font inheritance.</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl">
               <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
               <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Pipeline Active</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
               <div>
                 <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3 px-1">Rest API Endpoint</label>
                 <input 
                   type="text" 
                   placeholder="https://client-site.com/wp-json/wp/v2"
                   className="w-full bg-zinc-950 border border-white/5 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all font-medium"
                 />
               </div>
               <div>
                 <label className="block text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-3 px-1">Application Password</label>
                 <div className="relative">
                   <input 
                     type="password" 
                     placeholder="xxxx xxxx xxxx xxxx"
                     className="w-full bg-zinc-950 border border-white/5 rounded-2xl px-5 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/40 transition-all font-mono"
                   />
                   <div className="absolute right-4 top-1/2 -translate-y-1/2 text-[10px] font-bold text-zinc-600 bg-zinc-900 px-2 py-1 rounded border border-white/5">AES-256 Encrypted</div>
                 </div>
                 <p className="text-[10px] text-zinc-600 mt-3 px-1 leading-relaxed">
                   Found in WordPress Admin → Users → Profile → Application Passwords. <br/>
                   <span className="text-primary/60 italic font-bold">This connection bypasses 2FA for content pushing only.</span>
                 </p>
               </div>
            </div>

            <div className="space-y-6">
               <div className="bg-zinc-950/50 rounded-2xl p-8 border border-white/5 backdrop-blur-sm">
                  <h4 className="text-xs font-black mb-6 uppercase tracking-widest text-zinc-400 flex items-center gap-2">
                     <Settings2 className="w-4 h-4 text-primary" />
                     Native Merge Logic
                  </h4>
                  <div className="space-y-5">
                     {[
                        { label: "Inherit Theme Fonts & Colors", active: true, desc: "Bypass custom CSS to match site CSS." },
                        { label: "Inject JSON-LD SEO Schema", active: true, desc: "Push Article, FAQ, and HowTo metadata." },
                        { label: "Auto-Convert MDX to Gutenberg", active: false, desc: "Transform custom tags to WP blocks." },
                        { label: "Lazy Load Native Images", active: true, desc: "Use client server lazy-loading logic." },
                     ].map((item, i) => (
                        <div key={i} className="flex items-start justify-between group">
                           <div>
                              <p className="text-xs font-bold text-white group-hover:text-primary transition-colors">{item.label}</p>
                              <p className="text-[10px] text-zinc-500 mt-1">{item.desc}</p>
                           </div>
                           <div className={cn(
                              "w-10 h-5 rounded-full relative cursor-pointer transition-colors",
                              item.active ? "bg-primary shadow-[0_0_10px_rgba(255,102,0,0.3)]" : "bg-zinc-800"
                           )}>
                              <div className={cn(
                                 "absolute top-1 w-3 h-3 bg-white rounded-full transition-all",
                                 item.active ? "right-1" : "left-1"
                              )} />
                           </div>
                        </div>
                     ))}
                  </div>
               </div>
            </div>
          </div>
          
          <div className="mt-12 flex flex-col sm:flex-row gap-4 pt-10 border-t border-white/5">
            <button className="flex-1 bg-primary hover:bg-primary/90 text-white font-black px-10 py-4 rounded-2xl text-sm shadow-2xl shadow-primary/20 transition-all flex items-center justify-center gap-3 active:scale-95 group">
               <CheckCircle2 className="w-5 h-5 group-hover:scale-110 transition-transform" />
               Save Configuration & Verify Connection
            </button>
            <button className="bg-white/5 hover:bg-white/10 text-white font-black px-10 py-4 rounded-2xl text-sm transition-all border border-white/5 flex items-center justify-center gap-3 active:scale-95">
               <AlertCircle className="w-5 h-5 text-zinc-500" />
               Download Push Logs
            </button>
          </div>
        </section>
      )}
    </div>
  );
}
