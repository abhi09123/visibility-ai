"use client";

import React, { useState } from 'react';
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
  Plus,
  Globe,
  Layout,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase/client';
import { useEffect } from 'react';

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

  // New state for Whitelabeling - Initialized with default
  const [brandColor, setBrandColor] = useState("#FF6600");
  const [brandName, setBrandName] = useState("Visibility AI Agency");
  const [logoPreview, setLogoPreview] = useState<string | null>(null);

  // 1. Fetch Branding from Cloud on mount
  useEffect(() => {
    async function loadBranding() {
      const { data, error } = await supabase
        .from('workspaces')
        .select('*')
        .eq('id', 'workspace-1') // Simulation ID
        .single();
      
      if (!error && data) {
        setBrandColor(data.brand_color);
        setBrandName(data.brand_name);
        setLogoPreview(data.logo_url);
      }
    }
    loadBranding();
  }, []);

  // 2. Persistence handler - Cloud Handshake
  const saveWorkspaceConfig = async () => {
    setIsSaving(true);
    const config = { 
      id: 'workspace-1',
      brand_color: brandColor, 
      brand_name: brandName, 
      logo_url: logoPreview 
    };

    const { error } = await supabase
      .from('workspaces')
      .upsert([config], { onConflict: 'id' });

    if (!error) {
      alert("🚀 GLOBAL BRANDING SYNCED! Your Hosted Blog is now updated.");
    } else {
      alert("❌ Cloud Sync Failed: " + error.message);
    }
    setIsSaving(false);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setLogoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-10 pb-20">
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-white">System Settings</h1>
        <p className="text-zinc-400 mt-1">Configure your Visibility AI instance and content infrastructure.</p>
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
        <div className="flex-1 space-y-12">
           {activeSection === 'general' && (
             <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               className="space-y-10"
             >
                <div className="glass-card rounded-[2.5rem] p-12 border-white/5 shadow-2xl shadow-primary/5">
                   <div className="flex items-center justify-between mb-12 pb-12 border-b border-white/5">
                      <div className="flex items-center gap-6">
                         <div className="w-20 h-20 rounded-3xl bg-zinc-900 border border-white/10 flex items-center justify-center relative group overflow-hidden">
                            {logoPreview ? (
                              <img src={logoPreview} alt="Logo Preview" className="w-full h-full object-contain p-2" />
                            ) : (
                              <Plus className="w-8 h-8 text-primary shadow-[0_0_15px_rgba(255,102,0,0.4)] group-hover:scale-110 transition-all" />
                            )}
                            <input 
                              type="file" 
                              className="absolute inset-0 opacity-0 cursor-pointer z-20"
                              onChange={handleLogoUpload}
                              accept="image/*"
                            />
                            <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                               <span className="text-[10px] font-black text-white tracking-widest uppercase text-center px-2">CLICK TO UPLOAD</span>
                            </div>
                         </div>
                         <div>
                            <h2 className="text-2xl font-black text-white tracking-tight">Whitelabel Branding</h2>
                            <p className="text-zinc-500 text-sm mt-1 font-medium">Skin your hosted blog with custom colors, logos, and fonts.</p>
                         </div>
                      </div>
                      <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-xl">
                         <ShieldCheck className="w-4 h-4 text-emerald-500" />
                         <span className="text-[10px] font-black text-emerald-500 uppercase tracking-widest">Enterprise Ready</span>
                      </div>
                   </div>

                   <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
                      <div className="space-y-10">
                         {/* Brand Color & Type */}
                         <div className="space-y-8">
                            <div className="grid grid-cols-2 gap-8">
                               <div>
                                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-3 px-1">Primary Brand Color</label>
                                  <div className="flex items-center gap-4 bg-zinc-950 border border-white/5 p-3 rounded-2xl relative">
                                     <div className="w-10 h-10 rounded-xl shadow-lg" style={{ backgroundColor: brandColor }} />
                                     <input 
                                        type="text" 
                                        value={brandColor} 
                                        onChange={(e) => setBrandColor(e.target.value)}
                                        className="bg-transparent text-xs font-mono text-white focus:outline-none w-20 font-bold" 
                                     />
                                     <input 
                                       type="color" 
                                       value={brandColor}
                                       onChange={(e) => setBrandColor(e.target.value)}
                                       className="absolute inset-0 opacity-0 cursor-pointer w-full" 
                                     />
                                  </div>
                               </div>
                               <div>
                                  <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-3 px-1">Brand Typography</label>
                                  <select className="w-full bg-zinc-950 border border-white/5 p-4 rounded-2xl text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer">
                                     <option>Inter (Modern Sans)</option>
                                     <option>Outfit (Premium)</option>
                                     <option>Playfair Display (Serif)</option>
                                     <option>Roboto Mono (Technical)</option>
                                  </select>
                               </div>
                            </div>
                            <div>
                               <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-3 px-1">Managed Hosting (CMS Domain)</label>
                               <div className="relative group">
                                  <Globe className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600 group-focus-within:text-primary transition-colors" />
                                  <input 
                                    type="text" 
                                    defaultValue="blog.llm-intel.com"
                                    className="w-full bg-zinc-950 border border-white/5 rounded-2xl pl-14 pr-6 py-5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all font-bold text-white shadow-inner"
                                  />
                               </div>
                               
                               {/* DNS Configuration Panel */}
                               <div className="mt-6 bg-zinc-950 border border-white/5 rounded-3xl p-8 space-y-6">
                                  <div className="flex items-center justify-between border-b border-white/5 pb-6">
                                     <div>
                                        <h4 className="text-sm font-black text-white italic">DNS Configuration Required</h4>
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
                                        <span>Value (Points To)</span>
                                     </div>
                                     <div className="bg-zinc-900 border border-white/10 rounded-2xl p-4 grid grid-cols-3 gap-4 items-center group">
                                        <span className="text-xs font-mono text-primary font-bold">CNAME</span>
                                        <span className="text-xs font-mono text-white">blog</span>
                                        <div className="flex items-center justify-between">
                                           <span className="text-xs font-mono text-zinc-400">hosting.visibility.ai</span>
                                           <Plus className="w-3 h-3 text-zinc-700 group-hover:text-primary transition-colors cursor-pointer" />
                                        </div>
                                     </div>
                                  </div>

                                  <div className="flex items-center gap-3 mt-4 px-1">
                                     <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" />
                                     <p className="text-[10px] font-black text-amber-500/80 uppercase tracking-widest">Pending Verification (Propagation can take 24h)</p>
                                  </div>
                               </div>
                            </div>
                         </div>
                      </div>

                      <div className="space-y-10">
                         {/* Organization Details */}
                         <div className="grid grid-cols-2 gap-8">
                            <div>
                               <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-3 px-1">Organization Name</label>
                               <input 
                                 type="text" 
                                 value={brandName} 
                                 onChange={(e) => setBrandName(e.target.value)}
                                 className="w-full bg-zinc-950 border border-white/5 p-4 rounded-2xl text-xs font-bold text-white focus:outline-none transition-all shadow-inner" 
                               />
                            </div>
                            <div>
                               <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-3 px-1">Twitter Handle</label>
                               <input type="text" defaultValue="@visibility_ai" className="w-full bg-zinc-950 border border-white/5 p-4 rounded-2xl text-xs font-bold text-white focus:outline-none transition-all shadow-inner font-mono" />
                            </div>
                         </div>

                         {/* Toggle Settings */}
                         <div className="bg-zinc-950/50 p-8 rounded-3xl border border-white/5 space-y-6 backdrop-blur-md">
                            <h4 className="text-[10px] font-black text-primary uppercase tracking-widest mb-4">Host-Level SEO Automation</h4>
                            {[
                               { label: "Dynamic Sitemap (sitemap.xml)", active: true, desc: "Auto-rebuilds on every publish." },
                               { label: "AI Crawler Gatekeeping (robots.txt)", active: true, desc: "Blocks scrapers, allows citable bots." },
                               { label: "Image CDN & Optimization", active: false, desc: "Auto-convert to WebP & AVIF." }
                            ].map((setting, i) => (
                               <div key={i} className="flex items-center justify-between">
                                  <div>
                                     <p className="text-xs font-bold text-white">{setting.label}</p>
                                     <p className="text-[10px] text-zinc-600 mt-1">{setting.desc}</p>
                                  </div>
                                  <div className={cn(
                                     "w-10 h-5 rounded-full relative cursor-pointer shadow-inner transition-colors",
                                     setting.active ? "bg-primary" : "bg-zinc-800"
                                  )}>
                                     <div className={cn(
                                        "absolute top-1 w-3 h-3 bg-white rounded-full transition-all",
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
                   <button className="text-zinc-600 hover:text-white text-xs font-black uppercase tracking-widest transition-colors">Discard Changes</button>
                    <button 
                      onClick={saveWorkspaceConfig}
                      disabled={isSaving}
                      className="bg-primary hover:bg-primary/90 text-white font-black px-12 py-5 rounded-2.5xl text-sm shadow-2xl shadow-primary/30 flex items-center gap-3 transition-all active:scale-95 group disabled:opacity-50"
                    >
                       {isSaving ? (
                         <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                       ) : (
                         <Save className="w-5 h-5 group-hover:scale-110 transition-transform" />
                       )}
                       {isSaving ? "Syncing to Cloud..." : "Save Workspace Deployment"}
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
                <div className="glass-card rounded-[2rem] p-10 space-y-10 border-white/5">
                   <div className="space-y-2">
                      <h2 className="text-xl font-bold flex items-center gap-2">
                        <Rocket className="w-5 h-5 text-primary" />
                        Writer Pipeline Configuration
                      </h2>
                      <p className="text-sm text-zinc-500">Configure which LLMs handle article generation, frontmatter extraction, and entity analysis.</p>
                   </div>

                   <div className="space-y-10">
                      {/* Anthropic */}
                      <div className="space-y-6">
                         <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                               <div className="w-10 h-10 rounded-xl bg-orange-600/10 border border-orange-500/20 flex items-center justify-center p-2">
                                  <span className="font-bold text-orange-500 text-xs">CL</span>
                               </div>
                               <div>
                                  <h4 className="text-sm font-bold">Anthropic Claude 3.5 Sonnet</h4>
                                  <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-bold">Recommended for Article Forging</p>
                               </div>
                            </div>
                            <div className="flex items-center gap-4">
                               <button className="text-[10px] font-bold text-zinc-500 hover:text-white transition-all underline">LEARN MORE</button>
                               <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer shadow-inner">
                                  <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full transition-all" />
                                </div>
                            </div>
                         </div>
                         <div className="relative group">
                            <input 
                              type={showKey ? "text" : "password"} 
                              value="sk-ant-api03-abcdefg-123456789-qwerty-keyboard"
                              className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all text-white font-mono shadow-inner pr-12"
                            />
                            <button 
                               onClick={() => setShowKey(!showKey)}
                               className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-600 hover:text-white transition-all"
                            >
                               {showKey ? <EyeOffIcon className="w-5 h-5" /> : <EyeIcon className="w-5 h-5" />}
                            </button>
                         </div>
                      </div>

                      {/* OpenAI */}
                      <div className="space-y-6 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all">
                         <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                               <div className="w-10 h-10 rounded-xl bg-emerald-600/10 border border-emerald-500/20 flex items-center justify-center p-2">
                                  <span className="font-bold text-emerald-500 text-xs">GPT</span>
                               </div>
                               <div>
                                  <h4 className="text-sm font-bold">OpenAI GPT-4o</h4>
                                  <p className="text-[10px] text-zinc-600 uppercase tracking-widest font-bold">Recommended for Schema Mapping</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                               <div className="w-10 h-6 bg-zinc-800 rounded-full relative cursor-pointer">
                                  <div className="absolute left-1 top-1 w-4 h-4 bg-zinc-600 rounded-full" />
                               </div>
                            </div>
                         </div>
                         <div className="relative">
                            <input 
                               type="password" 
                               placeholder="sk-..."
                               className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-4 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all text-white font-mono shadow-inner"
                            />
                         </div>
                      </div>
                   </div>
                </div>

                <div className="flex justify-end gap-4">
                   <button className="bg-primary text-white font-bold px-12 py-3 rounded-xl text-sm shadow-xl shadow-primary/20 flex items-center gap-2 transition-all">
                      Update Keys
                   </button>
                </div>
             </motion.div>
           )}
        </div>
      </div>
    </div>
  );
}
