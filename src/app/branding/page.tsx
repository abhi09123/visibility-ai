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
  Loader2,
  Trash2,
  MoreHorizontal,
  Info,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase/client';
import Link from 'next/link';
import { TEMPLATE_REGISTRY, TEMPLATE_IDS } from '@/modules/templates';
import type { TemplateId } from '@/modules/templates';

export default function BrandingHub() {
  const [isSaving, setIsSaving] = useState(false);

  // Template State
  const [templateId, setTemplateId] = useState<TemplateId>('editorial');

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

  // Footer Specific State
  const [footerText, setFooterText] = useState("Empowering brands via Generative Engine Optimization.");
  const [footerLinks, setFooterLinks] = useState([
    { label: 'Terms', href: '#' },
    { label: 'Privacy', href: '#' },
    { label: 'Contact', href: '#' }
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
        if (data.template_id) setTemplateId(data.template_id);
        if (data.menu_config) setMenuItems(data.menu_config);
        
        // Load Footer Data
        if (data.footer_text) setFooterText(data.footer_text);
        if (data.footer_config) setFooterLinks(data.footer_config);
      }
    }
    loadBranding();
  }, []);

  // 2. Persistence handler - Cloud Handshake
  const saveWorkspaceConfig = async () => {
    setIsSaving(true);
    const config = { 
      id: 'workspace-1',
      template_id: templateId,
      brand_color: brandColor, 
      header_color: headerColor,
      brand_name: brandName, 
      logo_url: logoPreview,
      menu_config: menuItems,
      footer_text: footerText,
      footer_config: footerLinks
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
            <div className="w-12 h-12 rounded-2.5xl bg-primary/10 flex items-center justify-center text-primary border border-primary/20 shadow-xl shadow-primary/10 transition-transform hover:scale-105">
                <Palette className="w-7 h-7" />
            </div>
            <h1 className="text-4xl font-black tracking-tight text-foreground uppercase italic tracking-tighter">Agency Branding Hub</h1>
        </div>
        <p className="text-muted-foreground max-w-2xl leading-relaxed font-medium">Design your client's front-end experience. Customize your logo, color palette, header, and footer for the hosted blog solution.</p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8 space-y-12">

            {/* ═══ TEMPLATE SELECTOR — First section ═══ */}
            <div className="glass-card rounded-[3rem] p-12 border-border/40 shadow-2xl relative overflow-hidden group border">
                <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Layout className="w-32 h-32 text-primary" />
                </div>

                <div className="flex items-center justify-between mb-12 relative z-10">
                    <div>
                        <h2 className="text-2xl font-black text-foreground uppercase tracking-tighter italic">Blog Template</h2>
                        <p className="text-muted-foreground text-sm font-medium">Choose the layout structure for your hosted blog. All branding settings apply to the selected template.</p>
                    </div>
                    <Link
                        href="/preview-templates"
                        target="_blank"
                        className="bg-primary/10 text-primary border border-primary/20 px-6 py-4 rounded-2xl text-[10px] font-black tracking-widest hover:bg-primary hover:text-white transition-all uppercase italic shadow-lg shadow-primary/5 flex items-center gap-3"
                    >
                        <Eye className="w-4 h-4" />
                        Live Preview
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                    {TEMPLATE_IDS.map((id) => {
                        const t = TEMPLATE_REGISTRY[id];
                        const isActive = templateId === id;
                        return (
                            <button
                                key={id}
                                onClick={() => setTemplateId(id)}
                                className={cn(
                                    "relative p-8 rounded-[2rem] border-2 text-left transition-all group/card",
                                    isActive
                                        ? "border-primary bg-primary/5 shadow-xl shadow-primary/10"
                                        : "border-border/40 bg-card hover:border-primary/30 hover:shadow-lg"
                                )}
                            >
                                {/* Mini wireframe thumbnail */}
                                <div className="mb-6 aspect-[4/3] rounded-xl bg-secondary border border-border/40 overflow-hidden p-3">
                                    <TemplateThumbnail id={id} isActive={isActive} />
                                </div>

                                <h4 className={cn(
                                    "text-base font-black uppercase tracking-tight italic",
                                    isActive ? "text-primary" : "text-foreground"
                                )}>
                                    {t.name}
                                </h4>
                                <p className="text-[10px] text-muted-foreground mt-2 leading-relaxed font-medium">
                                    {t.description}
                                </p>

                                {isActive && (
                                    <div className="absolute top-4 right-4 w-7 h-7 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/30">
                                        <CheckCircle2 className="w-4 h-4 text-white" />
                                    </div>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Visual Identity Section */}
            <div className="glass-card rounded-[3rem] p-12 border-border/40 shadow-2xl relative overflow-hidden group border">
                <div className="absolute top-0 right-0 p-12 opacity-10 group-hover:opacity-20 transition-opacity">
                    <Palette className="w-32 h-32 text-primary" />
                </div>
                
                <div className="flex items-center gap-8 mb-16 pb-12 border-b border-border/20 relative z-10">
                    <div className="w-24 h-24 rounded-3xl bg-secondary border border-border/40 flex items-center justify-center relative group/logo overflow-hidden shadow-2xl">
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
                        <div className="absolute inset-0 bg-background/80 backdrop-blur-md flex items-center justify-center opacity-0 group-hover/logo:opacity-100 transition-opacity pointer-events-none">
                            <span className="text-[10px] font-black text-foreground tracking-widest uppercase italic">Update Logo</span>
                        </div>
                    </div>
                    <div>
                        <h2 className="text-2xl font-black text-foreground uppercase tracking-tighter italic">Visual Identity</h2>
                        <p className="text-muted-foreground text-sm font-medium">Define your primary brand marks and master color palette.</p>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
                    <div className="space-y-8">
                        <div>
                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block mb-4 px-1 italic">Master Brand Color</label>
                            <div className="flex items-center gap-4 bg-secondary border border-border/40 p-2 rounded-2.5xl h-20 shadow-inner">
                                <div className="relative w-14 h-14 shrink-0">
                                    <div className="w-full h-full rounded-2xl shadow-2xl border border-border/40 ring-4 ring-background" style={{ backgroundColor: brandColor }} />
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
                                    className="bg-transparent text-lg font-mono text-foreground focus:outline-none w-full font-black px-4 uppercase tracking-tighter" 
                                />
                            </div>
                        </div>

                        <div>
                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block mb-4 px-1 italic">Navigation Header BG</label>
                            <div className="flex items-center gap-4 bg-secondary border border-border/40 p-2 rounded-2.5xl h-20 shadow-inner">
                                <div className="relative w-14 h-14 shrink-0">
                                    <div className="w-full h-full rounded-2xl shadow-2xl border border-border/40 ring-4 ring-background" style={{ backgroundColor: headerColor }} />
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
                                    className="bg-transparent text-lg font-mono text-foreground focus:outline-none w-full font-black px-4 uppercase tracking-tighter" 
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-8">
                         <div>
                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block mb-4 px-1 italic">Agency Name</label>
                            <input 
                                type="text" 
                                value={brandName} 
                                onChange={(e) => setBrandName(e.target.value)}
                                className="w-full h-20 bg-secondary border border-border/40 rounded-2.5xl px-8 text-xl font-black text-foreground focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all shadow-inner italic" 
                            />
                        </div>
                        <div>
                            <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block mb-4 px-1 italic">Typography Choice</label>
                            <div className="h-20 bg-secondary border border-border/40 rounded-2.5xl flex items-center px-8 shadow-inner overflow-hidden">
                                <select className="w-full bg-transparent text-sm font-black text-foreground focus:outline-none appearance-none cursor-pointer uppercase italic">
                                    <option className="bg-background">INTER (MODERN SANS)</option>
                                    <option className="bg-background">OUTFIT (PREMIUM GEOMETRIC)</option>
                                    <option className="bg-background">PLAYFAIR (LUXURY SERIF)</option>
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation Layout Editor */}
            <div className="glass-card rounded-[3rem] p-12 border-border/40 shadow-2xl bg-secondary/5 border">
                 <div className="flex items-center justify-between mb-12 px-2">
                    <div>
                        <h2 className="text-2xl font-black text-foreground uppercase tracking-tighter italic">Navigation Engine (Header)</h2>
                        <p className="text-muted-foreground text-sm font-medium">Configure the main menu links for your hosted blog ecosystem.</p>
                    </div>
                    <button 
                        onClick={() => setMenuItems([...menuItems, { label: 'New Link', href: '#' }])}
                        className="bg-primary/10 text-primary border border-primary/20 px-8 py-4 rounded-2xl text-[10px] font-black tracking-widest hover:bg-primary hover:text-white transition-all uppercase italic shadow-lg shadow-primary/5"
                    >
                        + Add Header Link
                    </button>
                 </div>

                 <div className="space-y-4">
                    {menuItems.map((item, idx) => (
                        <motion.div 
                            layout
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            key={idx} 
                            className="flex items-center gap-6 group bg-card p-6 rounded-[2rem] border border-border/40 hover:border-primary/20 transition-all shadow-sm"
                        >
                            <div className="w-14 h-14 rounded-2xl bg-secondary border border-border/40 flex items-center justify-center text-muted-foreground font-black italic text-lg shadow-inner">
                                {idx + 1}
                            </div>
                            <div className="flex-1 grid grid-cols-2 gap-10">
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-widest italic">Link Label</label>
                                    <input 
                                        type="text" 
                                        value={item.label}
                                        onChange={(e) => {
                                            const newMenu = [...menuItems];
                                            newMenu[idx].label = e.target.value;
                                            setMenuItems(newMenu);
                                        }}
                                        className="w-full bg-transparent text-base font-black text-foreground focus:outline-none italic uppercase tracking-tight"
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-[10px] font-black text-muted-foreground/40 uppercase tracking-widest text-right block pr-1 italic">Destination URL</label>
                                    <input 
                                        type="text" 
                                        value={item.href}
                                        onChange={(e) => {
                                            const newMenu = [...menuItems];
                                            newMenu[idx].href = e.target.value;
                                            setMenuItems(newMenu);
                                        }}
                                        className="w-full bg-transparent text-xs font-mono text-primary focus:outline-none text-right font-bold"
                                    />
                                </div>
                            </div>
                            <button 
                                onClick={() => setMenuItems(menuItems.filter((_, i) => i !== idx))}
                                className="p-4 text-muted-foreground hover:text-red-500 transition-all transform hover:scale-110"
                            >
                                <Trash2 className="w-6 h-6" />
                            </button>
                        </motion.div>
                    ))}
                 </div>
            </div>

            {/* Footer Customization Section */}
            <div className="glass-card rounded-[3rem] p-12 border-border/40 shadow-2xl bg-secondary/5 border relative overflow-hidden">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                    <Info className="w-32 h-32 text-primary" />
                </div>
                
                 <div className="flex items-center justify-between mb-12 px-2 relative z-10">
                    <div>
                        <h2 className="text-2xl font-black text-foreground uppercase tracking-tighter italic">Footer Architecture</h2>
                        <p className="text-muted-foreground text-sm font-medium">Define your mission statement and secondary site navigation.</p>
                    </div>
                    <button 
                        onClick={() => setFooterLinks([...footerLinks, { label: 'New Footer Link', href: '#' }])}
                        className="bg-primary/10 text-primary border border-primary/20 px-8 py-4 rounded-2xl text-[10px] font-black tracking-widest hover:bg-primary hover:text-white transition-all uppercase italic shadow-lg shadow-primary/5"
                    >
                        + Add Footer Link
                    </button>
                 </div>

                 <div className="space-y-10 relative z-10">
                    <div>
                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block mb-4 px-1 italic">Footer Copyright / Mission Text</label>
                        <textarea 
                            value={footerText}
                            onChange={(e) => setFooterText(e.target.value)}
                            rows={3}
                            className="w-full bg-secondary border border-border/40 rounded-2.5xl p-8 text-sm font-medium text-foreground focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all shadow-inner leading-relaxed italic"
                            placeholder="Empowering brands via Generative Engine Optimization..."
                        />
                    </div>

                    <div className="space-y-4">
                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-widest block px-1 italic">Support & Legal Links</label>
                        {footerLinks.map((link, idx) => (
                            <div key={idx} className="flex items-center gap-6 bg-card p-6 rounded-[2rem] border border-border/40 group shadow-sm transition-all hover:border-primary/20">
                                <div className="flex-1 grid grid-cols-2 gap-10">
                                    <input 
                                        type="text" 
                                        value={link.label}
                                        onChange={(e) => {
                                            const newLinks = [...footerLinks];
                                            newLinks[idx].label = e.target.value;
                                            setFooterLinks(newLinks);
                                        }}
                                        className="bg-transparent text-base font-black text-foreground focus:outline-none italic uppercase tracking-tight"
                                        placeholder="Label"
                                    />
                                    <input 
                                        type="text" 
                                        value={link.href}
                                        onChange={(e) => {
                                            const newLinks = [...footerLinks];
                                            newLinks[idx].href = e.target.value;
                                            setFooterLinks(newLinks);
                                        }}
                                        className="bg-transparent text-xs font-mono text-primary focus:outline-none text-right font-bold"
                                        placeholder="URL"
                                    />
                                </div>
                                <button 
                                    onClick={() => setFooterLinks(footerLinks.filter((_, i) => i !== idx))}
                                    className="p-4 text-muted-foreground hover:text-red-500 transition-all"
                                >
                                    <Trash2 className="w-5 h-5" />
                                </button>
                            </div>
                        ))}
                    </div>
                 </div>
            </div>
        </div>

        <div className="lg:col-span-4 space-y-8">
             {/* Sticky Control Panel */}
             <div className="sticky top-24 space-y-8">
                <div className="glass-card rounded-[2.5rem] p-10 border-border/40 shadow-2xl bg-primary/5 relative overflow-hidden border">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                         <Rocket className="w-32 h-32 text-primary" />
                    </div>

                    <h3 className="text-lg font-black text-foreground italic mb-8 uppercase tracking-widest relative z-10">Deployment Engine</h3>
                    <div className="space-y-8 mb-12 relative z-10">
                        <div className="flex items-center gap-4">
                            <div className={cn("w-3 h-3 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.5)]", "bg-emerald-500")} />
                            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest italic">Supabase Cloud Connected</span>
                        </div>
                        <div className="flex items-center gap-4">
                            <div className="w-3 h-3 bg-primary rounded-full animate-pulse shadow-[0_0_15px_rgba(255,102,0,0.5)]" />
                            <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest italic tracking-tighter">Identity Services Active</span>
                        </div>
                    </div>

                    <button 
                        onClick={saveWorkspaceConfig}
                        disabled={isSaving}
                        className="w-full bg-primary hover:bg-primary/95 text-white font-black px-8 py-7 rounded-2.5xl text-base shadow-2xl shadow-primary/40 flex items-center justify-center gap-4 transition-all active:scale-95 group disabled:opacity-50 relative z-10 uppercase italic tracking-widest"
                    >
                        {isSaving ? (
                            <Loader2 className="w-6 h-6 animate-spin" />
                        ) : (
                            <Rocket className="w-6 h-6 group-hover:-translate-y-1 transition-transform" />
                        )}
                        {isSaving ? "Syncing Identity..." : "Save Identity"}
                    </button>
                    
                    <button className="w-full mt-4 text-muted-foreground hover:text-foreground text-[10px] font-black uppercase tracking-widest transition-colors py-4 italic">Discard Local Changes</button>
                </div>

                <div className="bg-secondary border border-border/40 rounded-[2.5rem] p-10 shadow-sm">
                    <div className="flex items-center gap-4 mb-6">
                        <ShieldCheck className="w-6 h-6 text-emerald-500" />
                        <h4 className="text-[10px] font-black text-foreground uppercase italic tracking-widest">Active Security</h4>
                    </div>
                    <p className="text-[10px] text-muted-foreground font-medium leading-relaxed mb-8 italic">Your full header/footer configuration is protected by Row Level Security (RLS) on the Supabase Global Edge.</p>
                    <div className="h-1.5 bg-background rounded-full overflow-hidden shadow-inner">
                        <div className="w-full h-full bg-emerald-500/40" />
                    </div>
                </div>
             </div>
        </div>
      </div>
    </div>
  );
}

/** Mini wireframe thumbnails for template cards */
function TemplateThumbnail({ id, isActive }: { id: TemplateId; isActive: boolean }) {
  const bar = isActive ? 'bg-primary/40' : 'bg-muted-foreground/20';
  const block = isActive ? 'bg-primary/20' : 'bg-muted-foreground/10';

  if (id === 'editorial') {
    return (
      <div className="w-full h-full flex flex-col gap-1.5">
        <div className={`h-2 w-full rounded-sm ${bar}`} />
        <div className={`flex-1 rounded-md ${block}`} />
        <div className="grid grid-cols-3 gap-1 flex-1">
          <div className={`rounded-sm ${block}`} />
          <div className={`rounded-sm ${block}`} />
          <div className={`rounded-sm ${block}`} />
        </div>
      </div>
    );
  }

  if (id === 'magazine') {
    return (
      <div className="w-full h-full flex flex-col gap-1.5">
        <div className={`h-2 w-full rounded-sm ${bar}`} />
        <div className="grid grid-cols-2 gap-1 flex-[2]">
          <div className={`rounded-md ${block}`} />
          <div className="flex flex-col gap-1">
            <div className={`flex-1 rounded-sm ${block}`} />
            <div className={`flex-1 rounded-sm ${block}`} />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1 flex-1">
          <div className={`rounded-sm ${block}`} />
          <div className={`rounded-sm ${block}`} />
          <div className={`rounded-sm ${block}`} />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col gap-1.5 px-3">
      <div className={`h-2 w-2/3 mx-auto rounded-sm ${bar}`} />
      <div className="flex-1 flex flex-col gap-2 justify-center">
        <div className={`h-1.5 w-full rounded-sm ${bar}`} />
        <div className={`h-1 w-4/5 rounded-sm ${block}`} />
        <div className="h-2" />
        <div className={`h-1.5 w-full rounded-sm ${bar}`} />
        <div className={`h-1 w-3/5 rounded-sm ${block}`} />
        <div className="h-2" />
        <div className={`h-1.5 w-full rounded-sm ${bar}`} />
        <div className={`h-1 w-4/5 rounded-sm ${block}`} />
      </div>
    </div>
  );
}
