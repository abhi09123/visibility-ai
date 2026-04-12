"use client";

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreVertical, 
  Eye, 
  Edit3, 
  Trash2, 
  Sparkles,
  ArrowUpRight,
  BrainCircuit,
  Wand2,
  Rocket,
  X,
  Loader2,
  Users,
  Target,
  Layers,
  Volume2,
  Hash,
  MousePointerClick,
  Link2,
  ImageIcon
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase/client';
import { useWorkspace } from '@/lib/workspace/context';

export default function ArticlesPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [loading, setLoading] = useState(true);
  const [articles, setArticles] = useState<any[]>([]);
  
  // New Generation Parameters
  const [topic, setTopic] = useState("");
  const [persona, setPersona] = useState("Intermediate");
  const [intent, setIntent] = useState("Informational");
  const [clusterType, setClusterType] = useState("Pillar Page");
  const [tone, setTone] = useState("Professional");
  const [wordCount, setWordCount] = useState("~2,500 (Standard)");
  const [ctaText, setCtaText] = useState("");
  const [ctaLink, setCtaLink] = useState("");
  const [ctaDescription, setCtaDescription] = useState("");
  const [secondaryKeywords, setSecondaryKeywords] = useState("");
  const [tags, setTags] = useState("");
  const [parentPillar, setParentPillar] = useState("");
  const [callouts, setCallouts] = useState("");
  const [pillarArticles, setPillarArticles] = useState<any[]>([]);

  const [deleteSlug, setDeleteSlug] = useState<string | null>(null);
  const [refreshingCovers, setRefreshingCovers] = useState(false);
  const [refreshProgress, setRefreshProgress] = useState({ done: 0, total: 0 });

  const { workspaceId } = useWorkspace();
  const { push } = useRouter();

  useEffect(() => {
    if (!workspaceId) return;
    async function fetchArticles() {
      setLoading(true);
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .eq('workspace_id', workspaceId)
        .order('created_at', { ascending: false });
      
      if (!error && data) {
        setArticles(data);
        setPillarArticles(data.filter((a: any) => a.cluster_type === 'Pillar Page'));
      }
      setLoading(false);
    }
    fetchArticles();
  }, [workspaceId]);

  const handleDelete = async (slug: string) => {
    const { error } = await supabase.from('articles').delete().eq('slug', slug);
    if (!error) setArticles(prev => prev.filter(a => a.slug !== slug));
    setDeleteSlug(null);
  };

  const handleGenerate = () => {
    if (!topic) return;
    const query = new URLSearchParams({
      topic,
      persona,
      intent,
      cluster: clusterType,
      tone,
      wordCount,
      ctaText,
      ctaLink,
      ctaDescription,
      keywords: secondaryKeywords,
      tags,
      parentPillar,
      callouts,
    }).toString();
    push(`/articles/preview?${query}`);
  };

  const handleRefreshCovers = async () => {
    if (!workspaceId || refreshingCovers) return;

    const toRefresh = articles.filter(a =>
      !a.cover_image || a.cover_image.startsWith('data:') || a.cover_image.includes('.svg')
    );

    if (toRefresh.length === 0) {
      alert('All articles already have photo cover images.');
      return;
    }

    setRefreshingCovers(true);
    setRefreshProgress({ done: 0, total: toRefresh.length });

    const { generateCoverImage } = await import('@/modules/templates/shared/coverImage');

    for (let i = 0; i < toRefresh.length; i++) {
      const article = toRefresh[i];
      try {
        const cover = await generateCoverImage({
          title: article.title,
          category: article.category || 'Blog',
          brandName: article.brand_name || 'AI Gustoov',
          brandColor: '#FF6600',
          slug: article.slug,
          workspaceId,
        });

        // Only update if we got a real URL (not data: or svg)
        if (cover.url && !cover.url.startsWith('data:')) {
          await supabase
            .from('articles')
            .update({ cover_image: cover.url, cover_image_alt: cover.alt })
            .eq('slug', article.slug);

          setArticles(prev => prev.map(a =>
            a.slug === article.slug ? { ...a, cover_image: cover.url, cover_image_alt: cover.alt } : a
          ));
        }
      } catch {
        // Skip failed articles
      }

      setRefreshProgress({ done: i + 1, total: toRefresh.length });

      // Small delay to respect Unsplash rate limits (50 req/hour)
      if (i < toRefresh.length - 1) {
        await new Promise(r => setTimeout(r, 1500));
      }
    }

    setRefreshingCovers(false);
  };

  return (
    <div className="space-y-10 relative">
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tight text-foreground italic uppercase font-black">Article Forge</h1>
          <p className="text-muted-foreground font-medium italic">Manage and optimize your AI-first content engine.</p>
        </div>
        <div className="flex items-center gap-3 self-start">
          <button
            onClick={handleRefreshCovers}
            disabled={refreshingCovers || loading}
            className="bg-card border border-border/40 text-muted-foreground hover:text-foreground px-6 py-4 rounded-2xl text-[10px] font-black flex items-center gap-3 transition-all hover:bg-secondary disabled:opacity-50 uppercase italic tracking-widest"
          >
            {refreshingCovers ? (
              <><Loader2 className="w-4 h-4 animate-spin" /> {refreshProgress.done}/{refreshProgress.total}</>
            ) : (
              <><ImageIcon className="w-4 h-4" /> Refresh Covers</>
            )}
          </button>
          <button 
            onClick={() => setIsGenerating(true)}
            className="bg-primary hover:bg-primary/95 text-white px-8 py-4 rounded-2xl text-sm font-black flex items-center gap-3 transition-all shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] uppercase italic tracking-widest relative z-10"
          >
            <Sparkles className="w-5 h-5" />
            <span>Generate New Article</span>
          </button>
        </div>
      </section>

      <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
        <div className="relative w-full md:w-[28rem] group">
          <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search articles, keywords, topics..."
            className="w-full bg-card border border-border/40 rounded-[1.5rem] pl-14 pr-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all font-medium text-foreground shadow-sm italic"
          />
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
           <button className="flex-1 md:flex-none flex items-center justify-center gap-3 bg-card border border-border/40 px-6 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest italic hover:bg-secondary transition-all text-muted-foreground">
             <Filter className="w-4 h-4" />
             Filter
           </button>
           <button className="flex-1 md:flex-none flex items-center justify-center gap-3 bg-card border border-border/40 px-6 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest italic hover:bg-secondary transition-all text-muted-foreground">
             Sort: Newest
           </button>
        </div>
      </div>

      <div className="bg-card border border-border/40 rounded-[2.5rem] overflow-hidden shadow-2xl relative">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-border/20 bg-secondary/30">
              <th className="px-8 py-6 text-[10px] font-black text-muted-foreground uppercase tracking-widest italic">Article Title</th>
              <th className="px-8 py-6 text-[10px] font-black text-muted-foreground uppercase tracking-widest italic hidden sm:table-cell text-center">Optimization</th>
              <th className="px-8 py-6 text-[10px] font-black text-muted-foreground uppercase tracking-widest italic">Visibility</th>
              <th className="px-8 py-6 text-[10px] font-black text-muted-foreground uppercase tracking-widest italic hidden lg:table-cell">Date</th>
              <th className="px-8 py-6 text-[10px] font-black text-muted-foreground uppercase tracking-widest italic text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/20">
            {loading ? (
              <tr>
                <td colSpan={5} className="px-8 py-20 text-center">
                   <div className="flex flex-col items-center gap-4">
                      <Loader2 className="w-10 h-10 text-primary animate-spin" />
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground italic">Decrypting Intelligence Hub...</p>
                   </div>
                </td>
              </tr>
            ) : articles.length === 0 ? (
               <tr>
                <td colSpan={5} className="px-8 py-20 text-center">
                   <div className="flex flex-col items-center gap-4">
                      <BrainCircuit className="w-12 h-12 text-muted-foreground opacity-20" />
                      <p className="text-sm font-black text-muted-foreground italic uppercase">Your Pipeline is silent.</p>
                      <button onClick={() => setIsGenerating(true)} className="text-primary text-[10px] font-black uppercase tracking-widest hover:underline italic">Forge Your First Article</button>
                   </div>
                </td>
              </tr>
            ) : articles.map((article) => (
              <tr key={article.id} className="hover:bg-secondary/40 transition-all group">
                <td className="px-8 py-6">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-base font-black text-foreground group-hover:text-primary transition-colors cursor-pointer uppercase tracking-tight italic">{article.title}</span>
                    <div className={cn(
                      "text-[10px] font-black px-3 py-1 rounded-xl self-start border uppercase tracking-widest italic",
                      article.status === 'Published' || !article.status ? "bg-emerald-500/10 text-emerald-500 border-emerald-500/20" :
                      article.status === 'Processing' ? "bg-orange-500/10 text-orange-500 border-orange-500/20" :
                      "bg-muted text-muted-foreground border-border/40"
                    )}>
                      {article.status || 'Published'}
                    </div>
                  </div>
                </td>
                <td className="px-8 py-6 hidden sm:table-cell text-center">
                   <div className="flex items-center gap-2 justify-center">
                      <div className="w-2 h-2 rounded-full bg-primary shadow-sm" />
                      <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest italic">{article.engine || 'GEO+SEO'}</span>
                   </div>
                </td>
                <td className="px-8 py-6">
                  <div className="flex items-center gap-4">
                    <div className="flex-1 h-2.5 w-24 bg-secondary rounded-full overflow-hidden shadow-inner border border-border/20">
                       <div className="h-full bg-primary rounded-full shadow-[0_0_10px_rgba(255,102,0,0.5)]" style={{ width: `${article.visibility_score || 85}%` }} />
                    </div>
                    <span className="text-sm font-black text-foreground italic">{article.visibility_score || 85}%</span>
                  </div>
                </td>
                <td className="px-8 py-6 text-sm text-muted-foreground/60 font-medium hidden lg:table-cell">
                   {new Date(article.created_at).toLocaleDateString()}
                </td>
                <td className="px-8 py-6 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <button onClick={() => push(`/pub/${workspaceId}/${article.slug}`)} className="p-3 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-2xl transition-all"><Eye className="w-5 h-5" /></button>
                    <button onClick={() => push(`/articles/edit/${article.slug}`)} className="p-3 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-2xl transition-all"><Edit3 className="w-5 h-5" /></button>
                    <button onClick={() => setDeleteSlug(article.slug)} className="p-3 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all"><Trash2 className="w-5 h-5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deleteSlug && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDeleteSlug(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative bg-card border border-border rounded-2xl p-8 max-w-sm w-full text-center space-y-5 shadow-2xl"
            >
              <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center mx-auto">
                <Trash2 className="w-6 h-6 text-red-500" />
              </div>
              <h3 className="text-lg font-black text-foreground uppercase italic">Delete Article?</h3>
              <p className="text-sm text-muted-foreground">This action cannot be undone. The article will be permanently removed.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteSlug(null)} className="flex-1 py-3 rounded-xl border border-border text-sm font-bold text-muted-foreground hover:bg-secondary transition-all">
                  Cancel
                </button>
                <button onClick={() => handleDelete(deleteSlug)} className="flex-1 py-3 rounded-xl bg-red-500 text-white text-sm font-bold hover:bg-red-600 transition-all">
                  Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Generation Modal */}
      <AnimatePresence>
        {isGenerating && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 shadow-2xl">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsGenerating(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl bg-card rounded-[3rem] p-10 border border-border pb-16 shadow-[0_0_100px_-20px_rgba(0,0,0,0.3)] dark:shadow-[0_0_50px_-12px_rgba(255,100,50,0.25)] overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Decorative Background Icon */}
              <div className="absolute top-0 right-0 p-12 opacity-5 translate-x-1/2 -translate-y-1/2 pointer-events-none">
                  <BrainCircuit className="w-64 h-64 text-primary" />
              </div>

              {/* Close Button */}
              <button 
                onClick={() => setIsGenerating(false)}
                className="absolute right-8 top-8 text-muted-foreground hover:text-foreground transition-all z-20"
              >
                <X className="w-6 h-6" />
              </button>

              {/* Header */}
              <div className="flex items-center gap-6 mb-8 relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center animate-pulse shadow-2xl shadow-primary/30">
                  <BrainCircuit className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-black tracking-tight text-foreground uppercase italic">Article Forge v2</h2>
                  <p className="text-muted-foreground font-medium uppercase text-[10px] tracking-widest italic">Configuring Neural Parameters...</p>
                </div>
              </div>

              {/* Form Content - Scrollable if needed */}
              <div className="flex-1 overflow-y-auto pr-2 space-y-8 relative z-10 custom-scrollbar">
                 {/* Topic Input */}
                 <div>
                   <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-3 ml-1 flex items-center gap-2">
                     <Wand2 className="w-3 h-3 text-primary" />
                     Primary Topic / Keyword
                   </label>
                   <input 
                     autoFocus
                     type="text" 
                     value={topic}
                     onChange={(e) => setTopic(e.target.value)}
                     placeholder="The future of SEO in 2026..."
                     className="w-full bg-secondary border border-border/40 rounded-2xl px-6 py-4 text-lg focus:outline-none focus:border-primary/50 transition-all font-bold text-foreground placeholder:text-muted-foreground/30 shadow-inner italic"
                   />
                 </div>

                 {/* Advanced Parameters Grid */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    {/* Persona Selector */}
                    <div>
                      <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-3 ml-1 flex items-center gap-2">
                        <Users className="w-3 h-3 text-primary" />
                        Target Audience
                      </label>
                      <select 
                        value={persona}
                        onChange={(e) => setPersona(e.target.value)}
                        className="w-full bg-secondary border border-border/40 rounded-xl px-4 py-3 text-sm font-bold text-foreground focus:outline-none focus:border-primary/50 italic appearance-none"
                      >
                        <option>Beginner</option>
                        <option>Intermediate</option>
                        <option>Expert</option>
                      </select>
                    </div>

                    {/* Intent Selector */}
                    <div>
                      <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-3 ml-1 flex items-center gap-2">
                        <Target className="w-3 h-3 text-primary" />
                        Search Intent
                      </label>
                      <select 
                        value={intent}
                        onChange={(e) => setIntent(e.target.value)}
                        className="w-full bg-secondary border border-border/40 rounded-xl px-4 py-3 text-sm font-bold text-foreground focus:outline-none focus:border-primary/50 italic appearance-none"
                      >
                        <option>Informational</option>
                        <option>Commercial</option>
                        <option>Transactional</option>
                        <option>Navigational</option>
                      </select>
                    </div>
                 </div>

                 {/* Cluster Selection */}
                 <div>
                   <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-3 ml-1 flex items-center gap-2">
                     <Layers className="w-3 h-3 text-primary" />
                     Content Hierarchy
                   </label>
                   <div className="grid grid-cols-2 gap-4">
                      {['Pillar Page', 'Cluster Post'].map((type) => (
                        <button
                          key={type}
                          onClick={() => setClusterType(type)}
                          className={cn(
                            "px-6 py-4 rounded-xl border font-black text-[10px] uppercase tracking-widest italic transition-all",
                            clusterType === type 
                              ? "bg-primary text-white border-primary shadow-lg shadow-primary/20" 
                              : "bg-secondary border-border/40 text-muted-foreground hover:border-primary/20"
                          )}
                        >
                          {type}
                        </button>
                      ))}
                   </div>
                 </div>

                 {/* Tone & Word Count Row */}
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                    <div>
                      <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-3 ml-1 flex items-center gap-2">
                        <Volume2 className="w-3 h-3 text-primary" />
                        Tone of Voice
                      </label>
                      <select 
                        value={tone}
                        onChange={(e) => setTone(e.target.value)}
                        className="w-full bg-secondary border border-border/40 rounded-xl px-4 py-3 text-sm font-bold text-foreground focus:outline-none focus:border-primary/50 italic appearance-none"
                      >
                        <option>Professional</option>
                        <option>Casual</option>
                        <option>Technical</option>
                        <option>Friendly</option>
                        <option>Authoritative</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-3 ml-1 flex items-center gap-2">
                        <Hash className="w-3 h-3 text-primary" />
                        Word Count
                      </label>
                      <select 
                        value={wordCount}
                        onChange={(e) => setWordCount(e.target.value)}
                        className="w-full bg-secondary border border-border/40 rounded-xl px-4 py-3 text-sm font-bold text-foreground focus:outline-none focus:border-primary/50 italic appearance-none"
                      >
                        <option>~1,000 (Short)</option>
                        <option>~2,500 (Standard)</option>
                        <option>~4,000 (Deep Dive)</option>
                      </select>
                    </div>
                 </div>

                 {/* Secondary Keywords */}
                 <div>
                   <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-3 ml-1 flex items-center gap-2">
                     <Hash className="w-3 h-3 text-primary" />
                     Secondary Keywords (Optional)
                   </label>
                   <input 
                     type="text" 
                     value={secondaryKeywords}
                     onChange={(e) => setSecondaryKeywords(e.target.value)}
                     placeholder="keyword1, keyword2, keyword3..."
                     className="w-full bg-secondary border border-border/40 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-primary/50 transition-all font-medium text-foreground placeholder:text-muted-foreground/30 shadow-inner italic"
                   />
                 </div>

                 {/* CTA Configuration */}
                 <div className="bg-secondary/50 border border-border/40 rounded-2xl p-6 space-y-5">
                   <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic flex items-center gap-2">
                     <MousePointerClick className="w-3 h-3 text-primary" />
                     In-Article Call to Action
                   </label>
                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                     <div>
                       <label className="block text-[9px] font-bold text-muted-foreground/50 uppercase tracking-widest mb-2 ml-1">Button Text</label>
                       <input 
                         type="text" 
                         value={ctaText}
                         onChange={(e) => setCtaText(e.target.value)}
                         placeholder="Book a Demo"
                         className="w-full bg-background border border-border/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-all font-bold text-foreground placeholder:text-muted-foreground/20 italic"
                       />
                     </div>
                     <div>
                       <label className="block text-[9px] font-bold text-muted-foreground/50 uppercase tracking-widest mb-2 ml-1">Button Link</label>
                       <input 
                         type="text" 
                         value={ctaLink}
                         onChange={(e) => setCtaLink(e.target.value)}
                         placeholder="https://..."
                         className="w-full bg-background border border-border/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-all font-mono text-muted-foreground placeholder:text-muted-foreground/20"
                       />
                     </div>
                   </div>
                   <div>
                     <label className="block text-[9px] font-bold text-muted-foreground/50 uppercase tracking-widest mb-2 ml-1">CTA Description</label>
                     <input 
                       type="text" 
                       value={ctaDescription}
                       onChange={(e) => setCtaDescription(e.target.value)}
                       placeholder="Ready to take the next step? Explore how we can help..."
                       className="w-full bg-background border border-border/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-all font-medium text-foreground placeholder:text-muted-foreground/20 italic"
                     />
                   </div>
                   <p className="text-[9px] text-muted-foreground/40 italic font-medium">Appears as a styled CTA block at ~60% scroll depth in the published article. Leave blank to use branding defaults.</p>
                 </div>

                 {/* Callout Messages */}
                 <div>
                   <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-3 ml-1 flex items-center gap-2">
                     <Sparkles className="w-3 h-3 text-primary" />
                     Callout Messages (Optional)
                   </label>
                   <textarea
                     value={callouts}
                     onChange={(e) => setCallouts(e.target.value)}
                     placeholder={"87% of brands now prioritize GEO over traditional SEO. [Gartner, 2025]\nAlways test your schema markup before deploying to production.\nThe best time to start optimizing for AI search is now."}
                     rows={3}
                     className="w-full bg-secondary border border-border/40 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-primary/50 transition-all font-medium text-foreground placeholder:text-muted-foreground/30 shadow-inner italic resize-none"
                   />
                   <p className="text-[9px] text-muted-foreground/40 italic font-medium mt-2 ml-1">One per line. Injected as styled callout blocks throughout the article.</p>
                 </div>

                 {/* Tags */}
                 <div>
                   <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-3 ml-1 flex items-center gap-2">
                     <Hash className="w-3 h-3 text-primary" />
                     Tags
                   </label>
                   <input 
                     type="text" 
                     value={tags}
                     onChange={(e) => setTags(e.target.value)}
                     placeholder="seo, ai-search, geo, content-strategy..."
                     className="w-full bg-secondary border border-border/40 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:border-primary/50 transition-all font-medium text-foreground placeholder:text-muted-foreground/30 shadow-inner italic"
                   />
                   <p className="text-[9px] text-muted-foreground/40 italic font-medium mt-2 ml-1">Comma-separated. Used for filtering and article:tag meta.</p>
                 </div>

                 {/* Pillar Parent (only for Cluster Posts) */}
                 {clusterType === 'Cluster Post' && pillarArticles.length > 0 && (
                   <div>
                     <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-3 ml-1 flex items-center gap-2">
                       <Link2 className="w-3 h-3 text-primary" />
                       Link to Pillar Page
                     </label>
                     <select
                       value={parentPillar}
                       onChange={(e) => setParentPillar(e.target.value)}
                       className="w-full bg-secondary border border-border/40 rounded-xl px-4 py-3 text-sm font-bold text-foreground focus:outline-none focus:border-primary/50 italic appearance-none"
                     >
                       <option value="">None (Standalone)</option>
                       {pillarArticles.map((a: any) => (
                         <option key={a.slug} value={a.slug}>{a.title}</option>
                       ))}
                     </select>
                     <p className="text-[9px] text-muted-foreground/40 italic font-medium mt-2 ml-1">Links this cluster post to a pillar page for topical authority.</p>
                   </div>
                 )}
              </div>

              {/* Footer Actions */}
              <div className="pt-10 flex flex-col gap-4 relative z-10">
                <button 
                  onClick={handleGenerate}
                  className="w-full bg-primary hover:bg-primary/95 text-white font-black py-4 rounded-2xl text-base shadow-xl shadow-primary/30 flex items-center justify-center gap-3 transition-all active:scale-95 uppercase italic tracking-widest"
                >
                  <Rocket className="w-5 h-5" />
                  <span>Forge Intelligence Payload</span>
                </button>
                <p className="text-center text-[9px] text-muted-foreground px-12 font-bold uppercase tracking-wider leading-relaxed italic">
                  Configuring Claude 3.5 Sonnet Optimization Layer
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
