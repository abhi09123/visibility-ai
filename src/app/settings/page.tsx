"use client";

import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  Key, 
  Building, 
  ShieldCheck, 
  CreditCard,
  Mail,
  Lock,
  Smartphone,
  EyeIcon,
  EyeOffIcon,
  Save,
  Rocket,
  ShieldAlert,
  Zap,
  Globe,
  Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

const settingSections = [
  { id: 'general', name: 'General', icon: Building },
  { id: 'ai-engine', name: 'AI Engine', icon: Key },
  { id: 'publishing', name: 'Governance', icon: ShieldCheck },
  { id: 'billing', name: 'Billing', icon: CreditCard },
  { id: 'security', name: 'Security', icon: Lock },
];

export default function SettingsPage() {
  const [activeSection, setActiveSection] = useState('general');
  const [showKey, setShowKey] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  // Persistence handler simulation
  const saveSystemConfig = async () => {
    setIsSaving(true);
    // Simulate API delay
    await new Promise(r => setTimeout(r, 800));
    alert("🚀 SYSTEM CONFIGURATION SAVED! Cloud infrastructure updated.");
    setIsSaving(false);
  };

  return (
    <div className="space-y-10 pb-20">
      <section>
        <h1 className="text-4xl font-black tracking-tight text-foreground italic uppercase italic font-black">System Settings</h1>
        <p className="text-muted-foreground mt-1 font-medium italic">Configure your AI Gustoov instance and global infrastructure.</p>
      </section>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Nav */}
        <div className="w-full lg:w-64 space-y-2 shrink-0">
          {settingSections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={cn(
                "w-full flex items-center gap-3 px-6 py-4 rounded-2xl transition-all font-black text-[10px] uppercase tracking-widest italic shadow-sm",
                activeSection === section.id 
                  ? "bg-primary text-white shadow-xl shadow-primary/20" 
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground border border-border/40"
              )}
            >
              <section.icon className={cn("w-5 h-5", activeSection === section.id ? "text-white" : "text-muted-foreground")} />
              {section.name}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 space-y-12 text-foreground">
           {activeSection === 'general' && (
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               className="space-y-10"
             >
                <div className="glass-card rounded-[3rem] p-12 border-border/40 shadow-2xl relative overflow-hidden group bg-card">
                   <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Globe className="w-48 h-48 text-primary" />
                   </div>

                   <div className="flex items-center justify-between mb-16 pb-12 border-b border-border/20 relative z-10">
                      <div>
                         <h2 className="text-2xl font-black tracking-tight flex items-center gap-3 italic font-black uppercase">
                            Global Infrastructure
                         </h2>
                         <p className="text-muted-foreground text-sm mt-1 font-medium italic">Your app domain and Netlify deployment settings. Client blog domains are set per-workspace in Branding Studio.</p>
                      </div>
                      <div className="flex items-center gap-3 bg-emerald-500/10 border border-emerald-500/20 px-5 py-2.5 rounded-2xl">
                         <ShieldCheck className="w-5 h-5 text-emerald-500" />
                         <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest leading-none pt-0.5 italic">Enterprise Ready</span>
                      </div>
                   </div>

                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
                      <div className="space-y-10">
                         <div>
                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block mb-4 px-1 italic leading-none">App Domain (gustoov.com)</label>
                            <p className="text-[10px] text-zinc-500 mb-3 px-1 italic">Your agency dashboard domain. Client blog domains are configured per-workspace in Branding Studio.</p>
                            <div className="relative group">
                                <Globe className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground/30 group-focus-within:text-primary transition-colors" />
                                <input 
                                    type="text" 
                                    defaultValue="gustoov.com"
                                    className="w-full bg-secondary border border-border/40 rounded-[1.5rem] pl-16 pr-8 py-6 text-base focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all font-black text-foreground shadow-inner italic"
                                />
                            </div>
                         </div>

                         {/* DNS Configuration Panel */}
                         <div className="bg-card border border-border/40 rounded-[2.5rem] p-8 space-y-6 shadow-sm">
                            <div className="border-b border-border/20 pb-6">
                                <h4 className="text-sm font-black text-foreground uppercase tracking-tight">Client Blog DNS Setup</h4>
                                <p className="text-xs text-muted-foreground mt-1">Share these instructions with each client. They add one DNS record to point their subdomain to AI Gustoov.</p>
                            </div>

                            {/* DNS Table */}
                            <div className="rounded-xl overflow-hidden border border-border/40">
                              <div className="grid grid-cols-3 bg-secondary/60 px-4 py-2.5">
                                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Type</span>
                                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Host</span>
                                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Value</span>
                              </div>
                              <div className="grid grid-cols-3 px-4 py-3 border-t border-border/20 bg-card">
                                <span className="text-sm font-black text-primary">CNAME</span>
                                <span className="text-sm font-bold text-foreground font-mono">blog</span>
                                <span className="text-xs font-mono text-muted-foreground break-all">animated-buttercream-67c8b9.netlify.app</span>
                              </div>
                            </div>

                            {/* Help tip */}
                            <div className="bg-primary/5 border border-primary/15 rounded-xl p-4 space-y-3">
                              <p className="text-[10px] font-black text-primary uppercase tracking-widest">💡 Host Examples</p>
                              <div className="space-y-2 text-xs text-muted-foreground">
                                <div className="flex items-center gap-3">
                                  <code className="bg-secondary px-2 py-0.5 rounded font-mono text-foreground">blog</code>
                                  <span>→ creates <strong className="text-foreground">blog.clientdomain.com</strong></span>
                                </div>
                                <div className="flex items-center gap-3">
                                  <code className="bg-secondary px-2 py-0.5 rounded font-mono text-foreground">news</code>
                                  <span>→ creates <strong className="text-foreground">news.clientdomain.com</strong></span>
                                </div>
                                <div className="flex items-center gap-3">
                                  <code className="bg-secondary px-2 py-0.5 rounded font-mono text-foreground">@</code>
                                  <span>→ root domain — use <strong className="text-foreground">A record</strong> instead of CNAME</span>
                                </div>
                              </div>
                            </div>

                            <p className="text-[10px] text-zinc-500 italic">After the client adds the DNS record, set their domain in their workspace Branding Studio. The middleware routes it automatically — no further config needed.</p>
                         </div>
                      </div>

                      <div className="space-y-10">
                         <div>
                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block mb-4 px-1 italic leading-none">Internal Instance Name</label>
                            <input 
                                type="text" 
                                defaultValue="Gustoov_Prod_01" 
                                className="w-full bg-secondary border border-border/40 p-6 rounded-[1.5rem] text-sm font-black text-foreground focus:outline-none transition-all shadow-inner font-mono uppercase italic" 
                            />
                         </div>

                         <div className="bg-secondary/20 p-10 rounded-[2.5rem] border border-border/40 space-y-8 backdrop-blur-md shadow-inner">
                            <h4 className="text-[10px] font-black text-primary uppercase tracking-widest mb-6 italic">Performance Optimization</h4>
                            {[
                               { label: "Dynamic Sitemap (sitemap.xml)", active: true, desc: "Auto-rebuilds on every publish event." },
                               { label: "AI Crawler Gatekeeping (robots.txt)", active: true, desc: "Blocks LLM scrapers, allows citable bots." },
                               { label: "Edge-Network Image Optimization", active: true, desc: "Auto-convert to WebP & AVIF at the edge." }
                            ].map((setting, i) => (
                               <div key={i} className="flex items-center justify-between group">
                                  <div>
                                     <p className="text-xs font-black text-foreground group-hover:text-primary transition-colors uppercase italic tracking-tight">{setting.label}</p>
                                     <p className="text-[10px] text-muted-foreground mt-1 uppercase tracking-widest font-black leading-tight italic opacity-40">{setting.desc}</p>
                                  </div>
                                  <div className={cn(
                                     "w-12 h-6 rounded-full relative cursor-pointer shadow-inner transition-all",
                                     setting.active ? "bg-primary" : "bg-muted"
                                  )}>
                                     <div className={cn(
                                        "absolute top-1 w-4 h-4 bg-white rounded-full transition-all shadow-2xl",
                                        setting.active ? "right-1" : "left-1"
                                     )} />
                                  </div>
                               </div>
                            ))}
                         </div>
                      </div>
                   </div>
                </div>

                <div className="flex justify-end gap-6 pt-6 mb-20">
                    <button 
                      onClick={saveSystemConfig}
                      disabled={isSaving}
                      className="bg-primary hover:bg-primary/95 text-white font-black px-12 py-6 rounded-2.5xl text-base shadow-2xl shadow-primary/40 flex items-center gap-4 transition-all active:scale-95 group disabled:opacity-50 uppercase italic tracking-widest"
                    >
                       {isSaving ? <Loader2 className="w-6 h-6 animate-spin" /> : <Save className="w-6 h-6 group-hover:scale-110 transition-transform" />}
                       {isSaving ? "Synchronizing Infrastructure..." : "Save System Architecture"}
                    </button>
                </div>
             </motion.div>
           )}

           {activeSection === 'ai-engine' && (
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               className="space-y-12"
             >
                <div className="glass-card rounded-[3rem] p-12 space-y-12 border-border/40 shadow-2xl bg-card">
                   <div className="flex items-center justify-between pb-12 border-b border-border/20">
                      <div className="space-y-2">
                         <h2 className="text-2xl font-black flex items-center gap-4 uppercase italic tracking-tighter">
                           <Zap className="w-7 h-7 text-primary" />
                           Intelligence Pipeline
                         </h2>
                         <p className="text-sm text-muted-foreground font-medium italic leading-relaxed">Configure the high-fidelity neural engines handling your content lifecycle.</p>
                      </div>
                      <div className="flex items-center gap-3 bg-primary/10 border border-primary/20 px-5 py-3 rounded-2xl shadow-xl shadow-primary/5">
                          <Rocket className="w-5 h-5 text-primary" />
                          <span className="text-[10px] font-black text-primary uppercase tracking-widest leading-none pt-0.5 italic">High Performance</span>
                      </div>
                   </div>

                   <div className="space-y-10">
                      {/* Anthropic */}
                      <div className="space-y-10 p-12 bg-secondary border border-border/40 rounded-[3rem] shadow-inner relative overflow-hidden">
                         <div className="flex items-center justify-between">
                            <div className="flex items-center gap-6">
                               <div className="w-16 h-16 rounded-2.5xl bg-orange-600/10 border border-orange-500/20 flex items-center justify-center shadow-2xl">
                                  <span className="font-black text-orange-500 text-xl italic leading-none pt-1">CL</span>
                               </div>
                               <div>
                                  <h4 className="text-xl font-black text-foreground italic uppercase tracking-tight">Anthropic Claude 3.5 Sonnet</h4>
                                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black italic">Primary Content Generation Engine</p>
                               </div>
                            </div>
                            <div className="w-14 h-8 bg-primary rounded-full relative cursor-pointer shadow-2xl">
                               <div className="absolute right-1.5 top-1.5 w-5 h-5 bg-white rounded-full transition-all" />
                            </div>
                         </div>
                         <div className="relative group">
                            <input 
                              type={showKey ? "text" : "password"} 
                              value="sk-ant-api03-abcdefg-123456789-qwerty-keyboard"
                              readOnly
                              className="w-full bg-card border border-border/40 rounded-2xl px-8 py-7 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all text-foreground font-mono shadow-inner pr-20"
                            />
                            <button 
                               onClick={() => setShowKey(!showKey)}
                               className="absolute right-8 top-1/2 -translate-y-1/2 text-muted-foreground/40 hover:text-foreground transition-all transform hover:scale-110"
                            >
                               {showKey ? <EyeOffIcon className="w-6 h-6" /> : <EyeIcon className="w-6 h-6" />}
                            </button>
                         </div>
                      </div>

                      {/* OpenAI */}
                      <div className="space-y-10 p-12 bg-secondary/50 border border-border/40 rounded-[3rem] shadow-inner opacity-40 grayscale group-hover:opacity-100 hover:grayscale-0 transition-all cursor-not-allowed">
                         <div className="flex items-center justify-between">
                            <div className="flex items-center gap-6">
                               <div className="w-16 h-16 rounded-2.5xl bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center shadow-xl">
                                  <span className="font-black text-emerald-500 text-xl italic leading-none pt-1">GPT</span>
                               </div>
                               <div>
                                  <h4 className="text-xl font-black text-foreground italic uppercase tracking-tight">OpenAI GPT-4o</h4>
                                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest font-black italic">Schema & Entity Mapping Layer</p>
                                </div>
                            </div>
                            <div className="w-14 h-8 bg-muted rounded-full relative cursor-pointer">
                               <div className="absolute left-1.5 top-1.5 w-5 h-5 bg-background shadow-sm rounded-full" />
                            </div>
                         </div>
                      </div>
                   </div>

                   <div className="bg-amber-500/5 border border-amber-500/10 p-10 rounded-[2.5rem] flex items-center gap-8 shadow-sm">
                        <div className="w-16 h-16 rounded-3xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0 shadow-lg">
                            <ShieldAlert className="w-8 h-8" />
                        </div>
                        <div>
                            <p className="text-xs font-black text-amber-500 uppercase tracking-widest mb-2 italic">Satellite Synchronization</p>
                            <p className="text-[11px] text-muted-foreground font-medium leading-relaxed italic opacity-80">System keys are globally encrypted via the Supabase Vault. Changes may take up to 60 seconds to propagate to the Edge Network.</p>
                        </div>
                   </div>
                </div>

                <div className="flex justify-end gap-6 pb-20">
                    <button className="bg-secondary text-muted-foreground hover:text-foreground font-black px-10 py-6 rounded-2.5xl text-[10px] uppercase tracking-widest transition-all border border-border/40 italic">
                       Regenerate Webhooks
                    </button>
                    <button className="bg-primary text-white font-black px-12 py-6 rounded-2.5xl text-base shadow-2xl shadow-primary/40 flex items-center gap-3 hover:scale-105 active:scale-95 transition-all uppercase italic tracking-widest">
                       Sync Intelligence Keys
                    </button>
                </div>
             </motion.div>
           )}
        </div>
      </div>
    </div>
  );
}
