"use client";

import React, { useState, useEffect } from 'react';
import { 
  Palette,
  Layout,
  Plus,
  Save,
  Rocket,
  ShieldCheck,
  Globe,
  Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase/client';

export default function BrandingHub() {
  const [isSaving, setIsSaving] = useState(false);

  // Whitelabeling State
  const [brandColor, setBrandColor] = useState("#FF6600");
  const [headerColor, setHeaderColor] = useState("#ffffff");
  const [brandName, setBrandName] = useState("Visibility AI Agency");
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [menuItems, setMenuItems] = useState([
    { label: 'Home', href: '/' },
    { label: 'Resources', href: '#' },
    { label: 'About', href: '#' }
  ]);

  // 1. Fetch Branding from Cloud on mount
  useEffect(() => {
    async function loadBranding() {
      const { data, error } = await supabase
        .from('workspaces')
        .select('*')
        .eq('id', 'workspace-1')
        .single();
      
      if (!error && data) {
        setBrandColor(data.brand_color || "#FF6600");
        setHeaderColor(data.header_color || "#ffffff");
        setBrandName(data.brand_name || "Visibility AI Agency");
        setLogoPreview(data.logo_url);
        if (data.menu_config) setMenuItems(data.menu_config);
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
      header_color: headerColor,
      brand_name: brandName, 
      logo_url: logoPreview,
      menu_config: menuItems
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
    <div className="max-w-7xl mx-auto space-y-12 pb-20">
      <section>
        <div className="flex items-center gap-4 mb-2">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-xl shadow-primary/10">
                <Palette className="w-6 h-6" />
            </div>
            <h1 className="text-4xl font-black tracking-tight text-white uppercase italic">Agency Branding Hub</h1>
        </div>
        <p className="text-zinc-400 max-w-2xl leading-relaxed">Design your client's front-end experience. Customize your logo, color palette, and navigation menus for the hosted blog solution.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-12">
            {/* Visual Identity Section */}
            <div className="glass-card rounded-[3rem] p-12 border-white/5 shadow-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Palette className="w-32 h-32 text-primary" />
                </div>
                
                <div className="flex items-center gap-8 mb-16 pb-12 border-b border-white/5 relative z-10">
                    <div className="w-24 h-24 rounded-3xl bg-zinc-900 border border-white/10 flex items-center justify-center relative group/logo overflow-hidden shadow-2xl">
                        {logoPreview ? (
                            <img src={logoPreview} alt="Logo Preview" className="w-full h-full object-contain p-3" />
                        ) : (
                            <Plus className="w-10 h-10 text-primary animate-pulse" />
                        )}
                        <input 
                            type="file" 
                            className="absolute inset-0 opacity-0 cursor-pointer z-20"
                            onChange={handleLogoUpload}
                            accept="image/*"
                        />
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover/logo:opacity-100 transition-opacity pointer-events-none">
                            <span className="text-[10px] font-black text-white tracking-widest uppercase">Update Logo</span>
                        </div>
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Visual Identity</h2>
                        <p className="text-zinc-500 text-sm">Define your primary brand marks and master color palette.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
                    <div className="space-y-8">
                        <div>
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-4 px-1 italic">Master Brand Color</label>
                            <div className="flex items-center gap-4 bg-zinc-950 border border-white/5 p-2 rounded-2.5xl h-20 shadow-inner">
                                <div className="relative w-14 h-14 shrink-0">
                                    <div className="w-full h-full rounded-2xl shadow-2xl border border-white/10 ring-4 ring-black" style={{ backgroundColor: brandColor }} />
                                    <input 
                                        type="color" 
                                        value={brandColor}
                                        onChange={(e) => setBrandColor(e.target.value)}
                                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" 
                                    />
                                </div>
                                <input 
                                    type="text" 
                                    value={brandColor} 
                                    onChange={(e) => setBrandColor(e.target.value)}
                                    className="bg-transparent text-lg font-mono text-white focus:outline-none w-full font-black px-4 uppercase tracking-tighter" 
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-4 px-1 italic">Navigation Header BG</label>
                            <div className="flex items-center gap-4 bg-zinc-950 border border-white/5 p-2 rounded-2.5xl h-20 shadow-inner">
                                <div className="relative w-14 h-14 shrink-0">
                                    <div className="w-full h-full rounded-2xl shadow-2xl border border-white/10 ring-4 ring-black" style={{ backgroundColor: headerColor }} />
                                    <input 
                                        type="color" 
                                        value={headerColor}
                                        onChange={(e) => setHeaderColor(e.target.value)}
                                        className="absolute inset-0 opacity-0 cursor-pointer w-full h-full" 
                                    />
                                </div>
                                <input 
                                    type="text" 
                                    value={headerColor} 
                                    onChange={(e) => setHeaderColor(e.target.value)}
                                    className="bg-transparent text-lg font-mono text-white focus:outline-none w-full font-black px-4 uppercase tracking-tighter" 
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                         <div>
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-4 px-1 italic">Agency Name</label>
                            <input 
                                type="text" 
                                value={brandName} 
                                onChange={(e) => setBrandName(e.target.value)}
                                className="w-full h-20 bg-zinc-950 border border-white/5 rounded-2.5xl px-8 text-xl font-black text-white focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all shadow-inner" 
                            />
                        </div>
                        <div>
                            <label className="text-[10px] font-black text-zinc-500 uppercase tracking-widest block mb-4 px-1 italic">Typography Choice</label>
                            <div className="h-20 bg-zinc-950 border border-white/5 rounded-2.5xl flex items-center px-8">
                                <select className="w-full bg-transparent text-sm font-black text-white focus:outline-none appearance-none cursor-pointer">
                                    <option>INTER (MODERN SANS)</option>
                                    <option>OUTFIT (PREMIUM GEOMETRIC)</option>
                                    <option>PLAYFAIR (LUXURY SERIF)</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation Layout Editor */}
            <div className="glass-card rounded-[3rem] p-12 border-white/5 shadow-2xl">
                 <div className="flex items-center justify-between mb-12">
                    <div>
                        <h2 className="text-2xl font-black text-white uppercase tracking-tighter">Navigation Engine</h2>
                        <p className="text-zinc-500 text-sm">Configure the main menu links for your hosted blog ecosystem.</p>
                    </div>
                    <button 
                        onClick={() => setMenuItems([...menuItems, { label: 'New Link', href: '#' }])}
                        className="bg-primary/10 text-primary border border-primary/20 px-6 py-3 rounded-2xl text-[10px] font-black tracking-widest hover:bg-primary hover:text-white transition-all uppercase italic"
                    >
                        + Add Custom Link
                    </button>
                 </div>

                 <div className="space-y-4">
                    {menuItems.map((item, idx) => (
                        <motion.div 
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            key={idx} 
                            className="flex items-center gap-6 group bg-zinc-950/50 p-4 rounded-3xl border border-white/5 hover:border-primary/20 transition-all"
                        >
                            <div className="w-12 h-12 rounded-2xl bg-zinc-900 border border-white/5 flex items-center justify-center text-zinc-600 font-black">
                                {idx + 1}
                            </div>
                            <div className="flex-1 grid grid-cols-2 gap-8">
                                <div className="space-y-1">
                                    <label className="text-[8px] font-black text-zinc-700 uppercase tracking-widest">Link Label</label>
                                    <input 
                                        type="text" 
                                        value={item.label}
                                        onChange={(e) => {
                                            const newMenu = [...menuItems];
                                            newMenu[idx].label = e.target.value;
                                            setMenuItems(newMenu);
                                        }}
                                        className="w-full bg-transparent text-sm font-bold text-white focus:outline-none"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[8px] font-black text-zinc-700 uppercase tracking-widest text-right block pr-1">Destination URL</label>
                                    <input 
                                        type="text" 
                                        value={item.href}
                                        onChange={(e) => {
                                            const newMenu = [...menuItems];
                                            newMenu[idx].href = e.target.value;
                                            setMenuItems(newMenu);
                                        }}
                                        className="w-full bg-transparent text-[10px] font-mono text-primary focus:outline-none text-right"
                                    />
                                </div>
                            </div>
                            <button 
                                onClick={() => setMenuItems(menuItems.filter((_, i) => i !== idx))}
                                className="p-4 text-zinc-800 hover:text-red-500 transition-colors"
                            >
                                <Layout className="w-5 h-5" />
                            </button>
                        </motion.div>
                    ))}
                 </div>
            </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
             {/* Sticky Control Panel */}
             <div className="sticky top-24 space-y-8">
                <div className="glass-card rounded-[2.5rem] p-10 border-white/5 shadow-2xl bg-primary/5">
                    <h3 className="text-lg font-black text-white italic mb-6">Deployment Engine</h3>
                    <div className="space-y-6 mb-12">
                        <div className="flex items-center gap-4">
                            <div className={cn("w-3 h-3 rounded-full shadow-[0_0_10px_rgba(34,197,94,0.5)]", "bg-emerald-500")} />
                            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Supabase Cloud Connected</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-3 h-3 bg-primary rounded-full animate-pulse shadow-[0_0_10px_rgba(255,102,0,0.5)]" />
                            <span className="text-[10px] font-black text-zinc-400 uppercase tracking-widest">Article Forge Synchronized</span>
                        </div>
                    </div>

                    <button 
                        onClick={saveWorkspaceConfig}
                        disabled={isSaving}
                        className="w-full bg-primary hover:bg-primary/90 text-white font-black px-8 py-6 rounded-2.5xl text-sm shadow-2xl shadow-primary/30 flex items-center justify-center gap-3 transition-all active:scale-95 group disabled:opacity-50"
                    >
                        {isSaving ? (
                            <Loader2 className="w-5 h-5 animate-spin" />
                        ) : (
                            <Rocket className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
                        )}
                        {isSaving ? "Syncing Identity..." : "Save Identity Deployment"}
                    </button>
                    
                    <button className="w-full mt-4 text-zinc-600 hover:text-white text-[10px] font-black uppercase tracking-widest transition-colors py-4">Discard Local Changes</button>
                </div>

                <div className="bg-zinc-950 border border-white/5 rounded-[2.5rem] p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <ShieldCheck className="w-5 h-5 text-emerald-500" />
                        <h4 className="text-xs font-black text-white uppercase italic">Active Security</h4>
                    </div>
                    <p className="text-[10px] text-zinc-500 font-medium leading-relaxed mb-6">Your branding configuration is protected by Row Level Security (RLS) on the Supabase Global Edge.</p>
                    <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                        <div className="w-full h-full bg-emerald-500/30" />
                    </div>
                </div>
             </div>
        </div>
      </div>
    </div>
  );
}
