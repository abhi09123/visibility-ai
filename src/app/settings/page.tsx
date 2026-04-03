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
        <h1 className="text-3xl font-bold tracking-tight text-white">System Settings</h1>
        <p className="text-zinc-400 mt-1 font-medium">Configure your Visibility AI instance and global infrastructure.</p>
      </section>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Sidebar Nav */}
        <div className="w-full lg:w-64 space-y-2 shrink-0">
          {settingSections.map((section) => (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium text-sm",
                activeSection === section.id 
                  ? "bg-primary/10 text-primary border border-primary/20" 
                  : "text-zinc-400 hover:bg-white/5 hover:text-white border border-transparent"
              )}
            >
              <section.icon className="w-5 h-5" />
              {section.name}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div className="flex-1 space-y-12 text-white">
           {activeSection === 'general' && (
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               className="space-y-10"
             >
                <div className="glass-card rounded-[2.5rem] p-12 border-white/5 shadow-2xl relative overflow-hidden group">
                   <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Globe className="w-48 h-48 text-primary" />
                   </div>

                   <div className="flex items-center justify-between mb-12 pb-12 border-b border-white/5 relative z-10">
                      <div>
                         <h2 className="text-2xl font-black tracking-tight flex items-center gap-3 italic font-black uppercase">
                            Global Infrastructure
                         </h2>
                         <p className="text-zinc-500 text-sm mt-1 font-medium">Manage your system domains, API endpoints, and instance-wide routing.</p>
                      </div>
                      <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl">
                         <ShieldCheck className="w-4 h-4 text-emerald-500" />
                         <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest leading-none pt-0.5">Enterprise Ready</span>
                      </div>
                   </div>

                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
                      <div className="space-y-8">
                         <div>
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-4 px-1 italic">CMS Master Domain</label>
                            <div className="relative group">
                                <Globe className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-primary transition-colors" />
                                <input 
                                    type="text" 
                                    defaultValue="blog.visibility-ai.io"
                                    className="w-full bg-zinc-950 border border-white/5 rounded-2.5xl pl-14 pr-6 py-6 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-white shadow-inner"
                                />
                            </div>
                         </div>

                         {/* DNS Configuration Panel */}
                         <div className="bg-zinc-950 border border-white/5 rounded-3xl p-8 space-y-6">
                            <div className="flex items-center justify-between border-b border-white/5 pb-6">
                                <div>
                                    <h4 className="text-sm font-black text-white italic italic">DNS Configuration Required</h4>
                                    <p className="text-[10px] text-zinc-600 mt-1 uppercase tracking-widest font-bold">Add these records to your DNS provider</p>
                                </div>
                                <button className="bg-primary text-white text-[10px] font-black px-6 py-2.5 rounded-xl shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all">
                                    Verify Configuration
                                </button>
                            </div>
                            
                            <div className="space-y-4">
                                <div className="grid grid-cols-3 gap-4 text-[10px] font-black text-zinc-600 uppercase tracking-widest px-4">
                                    <span>Type</span>
                                    <span>Host</span>
                                    <span>Value</span>
                                </div>
                                <div className="bg-zinc-900 border border-white/10 rounded-2xl p-5 grid grid-cols-3 gap-4 items-center group">
                                    <span className="text-xs font-mono text-primary font-bold">CNAME</span>
                                    <span className="text-xs font-mono text-white">blog</span>
                                    <span className="text-xs font-mono text-zinc-400">hosting.visibility.ai</span>
                                </div>
                            </div>
                         </div>
                      </div>

                      <div className="space-y-8">
                         <div>
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-4 px-1 italic">Internal Instance Name</label>
                            <input type="text" defaultValue="Visibility_Prod_01" className="w-full bg-zinc-950 border border-white/5 p-6 rounded-2.5xl text-xs font-bold text-white focus:outline-none transition-all shadow-inner font-mono" />
                         </div>

                         <div className="bg-zinc-950/50 p-8 rounded-3xl border border-white/5 space-y-6 backdrop-blur-md shadow-inner">
                            <h4 className="text-[10px] font-black text-primary uppercase tracking-widest mb-4 italic">Performance Optimization</h4>
                            {[
                               { label: "Dynamic Sitemap (sitemap.xml)", active: true, desc: "Auto-rebuilds on every publish event." },
                               { label: "AI Crawler Gatekeeping (robots.txt)", active: true, desc: "Blocks LLM scrapers, allows citable bots." },
                               { label: "Edge-Network Image Optimization", active: true, desc: "Auto-convert to WebP & AVIF at the edge." }
                            ].map((setting, i) => (
                               <div key={i} className="flex items-center justify-between group">
                                  <div>
                                     <p className="text-xs font-bold text-white group-hover:text-primary transition-colors">{setting.label}</p>
                                     <p className="text-[10px] text-zinc-600 mt-1 uppercase tracking-widest font-black leading-tight italic">{setting.desc}</p>
                                  </div>
                                  <div className={cn(
                                     "w-10 h-5 rounded-full relative cursor-pointer shadow-inner transition-colors",
                                     setting.active ? "bg-primary" : "bg-zinc-800"
                                  )}>
                                     <div className={cn(
                                        "absolute top-1 w-3 h-3 bg-white rounded-full transition-all shadow-2xl",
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
                      className="bg-primary hover:bg-primary/90 text-white font-black px-12 py-5 rounded-2.5xl text-sm shadow-2xl shadow-primary/30 flex items-center gap-3 transition-all active:scale-95 group disabled:opacity-50"
                    >
                       {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />}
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
                <div className="glass-card rounded-[2.5rem] p-12 space-y-12 border-white/5 shadow-2xl">
                   <div className="flex items-center justify-between pb-8 border-b border-white/5">
                      <div className="space-y-2">
                         <h2 className="text-2xl font-black flex items-center gap-3 uppercase italic">
                           <Zap className="w-6 h-6 text-primary" />
                           Intelligence Pipeline
                         </h2>
                         <p className="text-sm text-zinc-500 font-medium leading-relaxed">Configure the high-fidelity neural engines handling your content lifecycle.</p>
                      </div>
                      <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-xl">
                          <Rocket className="w-4 h-4 text-primary" />
                          <span className="text-[10px] font-black text-primary uppercase tracking-widest leading-none pt-0.5">High Performance</span>
                      </div>
                   </div>

                   <div className="space-y-12">
                      {/* Anthropic */}
                      <div className="space-y-8 p-10 bg-zinc-950 border border-white/5 rounded-[2.5rem] shadow-inner">
                         <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                               <div className="w-14 h-14 rounded-2xl bg-orange-600/10 border border-orange-500/20 flex items-center justify-center shadow-lg">
                                  <span className="font-black text-orange-500 text-lg italic">CL</span>
                               </div>
                               <div>
                                  <h4 className="text-lg font-black text-white italic">Anthropic Claude 3.5 Sonnet</h4>
                                  <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-black italic">Primary Content Generation Engine</p>
                               </div>
                            </div>
                            <div className="w-12 h-7 bg-primary rounded-full relative cursor-pointer shadow-2xl">
                               <div className="absolute right-1.5 top-1.5 w-4 h-4 bg-white rounded-full transition-all" />
                            </div>
                         </div>
                         <div className="relative group">
                            <input 
                              type={showKey ? "text" : "password"} 
                              value="sk-ant-api03-abcdefg-123456789-qwerty-keyboard"
                              readOnly
                              className="w-full bg-zinc-900 border border-white/5 rounded-2xl px-6 py-6 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all text-white font-mono shadow-inner pr-16"
                            />
                            <button 
                               onClick={() => setShowKey(!showKey)}
                               className="absolute right-6 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-white transition-all transform hover:scale-110"
                            >
                               {showKey ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                            </button>
                         </div>
                      </div>

                      {/* OpenAI */}
                      <div className="space-y-8 p-10 bg-zinc-950 border border-white/5 rounded-[2.5rem] shadow-inner opacity-40 grayscale group-hover:opacity-100 hover:grayscale-0 transition-all cursor-not-allowed">
                         <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                               <div className="w-14 h-14 rounded-2xl bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center shadow-lg">
                                  <span className="font-black text-emerald-500 text-lg italic">GPT</span>
                               </div>
                               <div>
                                  <h4 className="text-lg font-black text-white italic">OpenAI GPT-4o</h4>
                                  <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-black italic">Schema & Entity Mapping Layer</p>
                                </div>
                            </div>
                            <div className="w-12 h-7 bg-zinc-800 rounded-full relative cursor-pointer">
                               <div className="absolute left-1.5 top-1.5 w-4 h-4 bg-zinc-600 rounded-full" />
                            </div>
                         </div>
                      </div>
                   </div>

                   <div className="bg-amber-500/5 border border-amber-500/10 p-8 rounded-3xl flex items-center gap-6">
                        <div className="w-12 h-12 rounded-2xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                            <ShieldAlert className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-xs font-black text-amber-500 uppercase tracking-widest mb-1">Satellite Synchronization</p>
                            <p className="text-[10px] text-zinc-500 font-medium leading-relaxed">System keys are globally encrypted via the Supabase Vault. Changes may take up to 60 seconds to propagate to the Edge Network.</p>
                        </div>
                   </div>
                </div>

                <div className="flex justify-end gap-4 pb-20">
                    <button className="bg-zinc-900 text-zinc-600 hover:text-white font-black px-12 py-5 rounded-2.5xl text-xs uppercase tracking-widest transition-all">
                       Regenerate Webhooks
                    </button>
                    <button className="bg-primary text-white font-black px-12 py-5 rounded-2.5xl text-sm shadow-2xl shadow-primary/30 flex items-center gap-2 hover:scale-105 active:scale-95 transition-all">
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
