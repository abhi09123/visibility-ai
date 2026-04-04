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
  Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase/client';

export default function ArticlesPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [loading, setLoading] = useState(true);
  const [articles, setArticles] = useState<any[]>([]);
  const [topic, setTopic] = useState("");

  const { push } = useRouter();

  // 1. Fetch Real Articles from Cloud
  useEffect(() => {
    async function fetchArticles() {
      setLoading(true);
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .order('created_at', { ascending: false });
      
      if (!error && data) {
        setArticles(data);
      }
      setLoading(false);
    }
    fetchArticles();
  }, []);

  const handleGenerate = () => {
    if (!topic) return;
    push(`/articles/preview?topic=${encodeURIComponent(topic)}`);
  };

  return (
    <div className="space-y-10 relative">
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tight text-foreground italic uppercase italic font-black">Article Forge</h1>
          <p className="text-muted-foreground font-medium italic">Manage and optimize your AI-first content engine.</p>
        </div>
        <button 
          onClick={() => setIsGenerating(true)}
          className="bg-primary hover:bg-primary/95 text-white px-8 py-4 rounded-2.5xl text-sm font-black flex items-center gap-3 self-start transition-all shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] uppercase italic tracking-widest relative z-10"
        >
          <Sparkles className="w-5 h-5" />
          <span>Generate New Article</span>
        </button>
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
                      <p className="text-sm font-black text-muted-foreground italic uppercase">Your Pipeline is empty.</p>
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
                    <button onClick={() => push(`/pub/workspace-1/${article.slug}`)} className="p-3 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-2xl transition-all"><Eye className="w-5 h-5" /></button>
                    <button className="p-3 text-muted-foreground hover:text-foreground hover:bg-secondary rounded-2xl transition-all"><Edit3 className="w-5 h-5" /></button>
                    <button className="p-3 text-muted-foreground hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all"><Trash2 className="w-5 h-5" /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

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
              className="relative w-full max-w-2xl bg-card rounded-[3rem] p-12 border border-border pb-16 shadow-[0_0_100px_-20px_rgba(0,0,0,0.3)] dark:shadow-[0_0_50px_-12px_rgba(255,100,50,0.25)] overflow-hidden"
            >
               <div className="absolute top-0 right-0 p-12 opacity-5 translate-x-1/2 -translate-y-1/2">
                   <BrainCircuit className="w-64 h-64 text-primary" />
               </div>

              <button 
                onClick={() => setIsGenerating(false)}
                className="absolute right-10 top-10 text-muted-foreground hover:text-foreground transition-all"
              >
                <X className="w-7 h-7" />
              </button>

              <div className="flex items-center gap-6 mb-10 relative z-10">
                <div className="w-16 h-16 rounded-2.5xl bg-primary flex items-center justify-center animate-pulse shadow-2xl shadow-primary/30">
                  <BrainCircuit className="w-10 h-10 text-white" />
                </div>
                <div>
                  <h2 className="text-3xl font-black tracking-tight text-foreground uppercase italic tracking-tighter">AI Content Engine</h2>
                  <p className="text-muted-foreground font-medium uppercase text-[10px] tracking-widest italic">Optimizing for GEO, SEO, and Entity Discovery.</p>
                </div>
              </div>

              <div className="space-y-8 relative z-10">
                 <div>
                   <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-4 ml-1">What is your article topic or primary keyword?</label>
                   <div className="relative group">
                     <Wand2 className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-primary opacity-50 group-focus-within:opacity-100 transition-all scale-90 group-focus-within:scale-100" />
                     <input 
                       autoFocus
                       type="text" 
                       value={topic}
                       onChange={(e) => setTopic(e.target.value)}
                       placeholder="e.g. The impact of generative AI on SaaS marketing"
                       className="w-full bg-secondary border-2 border-border/40 rounded-[1.5rem] pl-16 pr-8 py-5 text-xl focus:outline-none focus:border-primary/50 transition-all font-black text-foreground placeholder:text-muted-foreground/30 shadow-inner italic tracking-tight"
                     />
                   </div>
                 </div>

                 <div className="grid grid-cols-2 gap-6">
                    <div className="bg-secondary/40 border border-border/40 p-6 rounded-3xl shadow-sm">
                       <span className="block text-[8px] font-black text-muted-foreground uppercase tracking-widest italic mb-3">Structure</span>
                       <span className="text-sm font-black text-foreground italic uppercase">2,500+ Words, 8+ FAQs</span>
                    </div>
                    <div className="bg-secondary/40 border border-border/40 p-6 rounded-3xl shadow-sm">
                       <span className="block text-[8px] font-black text-muted-foreground uppercase tracking-widest italic mb-3">Goal</span>
                       <span className="text-sm font-black text-foreground italic uppercase tracking-widest">Target Citations</span>
                    </div>
                 </div>

                 <div className="pt-6 flex flex-col gap-6">
                   <button 
                     onClick={handleGenerate}
                     className="w-full bg-primary hover:bg-primary/95 text-white font-black py-6 rounded-[1.5rem] text-xl shadow-2xl shadow-primary/40 flex items-center justify-center gap-4 transition-all active:scale-95 uppercase italic tracking-widest"
                   >
                     <Rocket className="w-7 h-7" />
                     <span>Forge Article Pipeline</span>
                   </button>
                   <p className="text-center text-[10px] text-muted-foreground px-12 font-medium leading-relaxed italic">
                     This will generate a GEO-optimized MDX payload, inject 7 JSON-LD schemas, and prepare the content for redistribution. Estimated time: 45s.
                   </p>
                 </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
