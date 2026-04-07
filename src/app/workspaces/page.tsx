"use client";

import React, { useState } from 'react';
import { Building2, Plus, X, Trash2, ExternalLink } from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/lib/supabase/client';
import { useWorkspace } from '@/lib/workspace/context';
import { useAuth } from '@/lib/auth/context';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';

export default function WorkspacesPage() {
  const { workspaces, workspaceId, setWorkspaceId, refreshWorkspaces } = useWorkspace();
  const { user } = useAuth();
  const [showCreate, setShowCreate] = useState(false);
  const [name, setName] = useState('');
  const [color, setColor] = useState('#FF6600');
  const [domain, setDomain] = useState('');
  const [creating, setCreating] = useState(false);
  const router = useRouter();

  const handleCreate = async () => {
    if (!name.trim()) return;
    setCreating(true);

    const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

    const insertData: any = {
      id,
      brand_name: name.trim(),
      brand_color: color,
      domain: domain.trim() || null,
      template_id: 'editorial',
      header_color: '#000000',
      header_link_color: '#FFFFFF',
      header_cta_text: 'Get Started',
      header_cta_url: '#',
      header_cta_color: color,
      footer_color: '#000000',
      footer_link_color: '#FFFFFF',
      logo_url: null,
      locale: 'en_US',
      twitter_handle: '',
      author_name: '',
      author_bio: '',
      author_image: '',
      menu_config: [],
      footer_text: `© ${new Date().getFullYear()} ${name.trim()}`,
      footer_config: [],
    };

    // Add user_id if user is logged in
    if (user) insertData.user_id = user.id;

    const { error } = await supabase.from('workspaces').insert(insertData);

    if (error) {
      alert('Failed to create workspace: ' + error.message);
    } else {
      await refreshWorkspaces();
      setWorkspaceId(id);
      setShowCreate(false);
      setName('');
      setDomain('');
    }
    setCreating(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm(`Delete workspace "${workspaces.find(w => w.id === id)?.brand_name}"? This will NOT delete articles.`)) return;
    await supabase.from('workspaces').delete().eq('id', id);
    await refreshWorkspaces();
    if (workspaceId === id && workspaces.length > 1) {
      setWorkspaceId(workspaces.find(w => w.id !== id)!.id);
    }
  };

  return (
    <div className="space-y-10">
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tight text-foreground italic uppercase">Workspaces</h1>
          <p className="text-muted-foreground font-medium italic">Manage client blogs. Each workspace = one branded blog.</p>
        </div>
        <button
          onClick={() => setShowCreate(true)}
          className="bg-primary hover:bg-primary/95 text-white px-8 py-4 rounded-2xl text-sm font-black flex items-center gap-3 self-start transition-all shadow-xl shadow-primary/20 uppercase italic tracking-widest"
        >
          <Plus className="w-5 h-5" />
          New Workspace
        </button>
      </section>

      {/* Workspace Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {workspaces.map((ws) => (
          <div
            key={ws.id}
            className={cn(
              "bg-card border rounded-3xl p-6 space-y-4 transition-all cursor-pointer hover:shadow-lg group relative",
              ws.id === workspaceId ? "border-primary/40 shadow-lg shadow-primary/5" : "border-border/40"
            )}
            onClick={() => { setWorkspaceId(ws.id); router.push('/'); }}
          >
            {ws.id === workspaceId && (
              <div className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full bg-primary animate-pulse" />
            )}
            <div className="flex items-center gap-4">
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center text-lg font-black text-white"
                style={{ backgroundColor: ws.brand_color || '#FF6600' }}
              >
                {ws.brand_name?.charAt(0) || 'W'}
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="text-base font-black text-foreground truncate uppercase italic">{ws.brand_name}</h3>
                <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest italic">{ws.id}</p>
              </div>
            </div>

            {ws.domain && (
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <ExternalLink className="w-3 h-3" />
                <span className="truncate">{ws.domain}</span>
              </div>
            )}

            <div className="flex items-center justify-between pt-2 border-t border-border/20">
              <span className={cn(
                "text-[9px] font-black uppercase tracking-widest italic",
                ws.id === workspaceId ? "text-primary" : "text-muted-foreground"
              )}>
                {ws.id === workspaceId ? '● Active' : 'Switch →'}
              </span>
              <button
                onClick={(e) => { e.stopPropagation(); handleDelete(ws.id); }}
                className="p-2 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-xl transition-all opacity-0 group-hover:opacity-100"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {workspaces.length === 0 && (
        <div className="text-center py-20 space-y-4">
          <Building2 className="w-12 h-12 text-muted-foreground/20 mx-auto" />
          <p className="text-sm font-black text-muted-foreground italic uppercase">No workspaces yet</p>
          <button onClick={() => setShowCreate(true)} className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline italic">
            Create your first workspace
          </button>
        </div>
      )}

      {/* Create Modal */}
      <AnimatePresence>
        {showCreate && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setShowCreate(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-card border border-border rounded-3xl p-8 max-w-md w-full space-y-6 shadow-2xl"
            >
              <button onClick={() => setShowCreate(false)} className="absolute right-6 top-6 text-muted-foreground hover:text-foreground">
                <X className="w-5 h-5" />
              </button>

              <div>
                <h2 className="text-xl font-black text-foreground uppercase italic">New Workspace</h2>
                <p className="text-xs text-muted-foreground italic mt-1">One workspace per client blog.</p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-2">Brand Name *</label>
                  <input
                    autoFocus
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Acme Corp Blog"
                    className="w-full bg-secondary border border-border/40 rounded-xl px-4 py-3 text-sm font-bold text-foreground focus:outline-none focus:border-primary/50 italic"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-2">Brand Color</label>
                  <div className="flex items-center gap-3">
                    <input type="color" value={color} onChange={(e) => setColor(e.target.value)} className="w-10 h-10 rounded-lg border-0 cursor-pointer" />
                    <input value={color} onChange={(e) => setColor(e.target.value)} className="flex-1 bg-secondary border border-border/40 rounded-xl px-4 py-3 text-sm font-mono text-muted-foreground focus:outline-none focus:border-primary/50" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-2">Custom Domain (Optional)</label>
                  <input
                    value={domain}
                    onChange={(e) => setDomain(e.target.value)}
                    placeholder="blog.acmecorp.com"
                    className="w-full bg-secondary border border-border/40 rounded-xl px-4 py-3 text-sm font-mono text-muted-foreground focus:outline-none focus:border-primary/50"
                  />
                </div>
              </div>

              <button
                onClick={handleCreate}
                disabled={!name.trim() || creating}
                className="w-full bg-primary hover:bg-primary/90 text-white font-black py-3 rounded-xl text-sm transition-all disabled:opacity-50 uppercase italic tracking-widest"
              >
                {creating ? 'Creating...' : 'Create Workspace'}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
