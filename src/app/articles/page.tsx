"use client";

import React, { useState } from 'react';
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
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const articles = [
  { id: 1, title: "The Future of AI Search Optimization", status: "Published", engine: "GEO+SEO", visibility: 89, date: "Apr 03, 2026" },
  { id: 2, title: "10 Reasons Your Brand Needs to Target Perplexity", status: "Published", engine: "GEO", visibility: 72, date: "Apr 02, 2026" },
  { id: 3, title: "Modern Content Pipeline Architecture", status: "Draft", engine: "SEO", visibility: 0, date: "Apr 01, 2026" },
  { id: 4, title: "How RAG is Changing Content Marketing", status: "Processing", engine: "GEO+SEO", visibility: 45, date: "Mar 31, 2026" },
  { id: 5, title: "Advanced Technical SEO for AI Assistants", status: "Published", engine: "GEO+SEO", visibility: 94, date: "Mar 30, 2026" },
];

export default function ArticlesPage() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [topic, setTopic] = useState("");

  const { push } = useRouter();

  const handleGenerate = () => {
    if (!topic) return;
    push(`/articles/preview?topic=${encodeURIComponent(topic)}`);
  };

  return (
    <div className="space-y-8 relative">
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white">Content Pipeline</h1>
          <p className="text-zinc-400 mt-1">Manage and optimize your AI-first content engine.</p>
        </div>
        <button 
          onClick={() => setIsGenerating(true)}
          className="bg-primary hover:bg-primary/90 text-white px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 self-start transition-all shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]"
        >
          <Sparkles className="w-4 h-4" />
          <span>Generate New Article</span>
        </button>
      </section>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-primary transition-colors" />
          <input 
            type="text" 
            placeholder="Search articles, keywords, topics..."
            className="w-full bg-zinc-900/50 border border-white/5 rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary/50 transition-all"
          />
        </div>
        <div className="flex items-center gap-3 w-full md:w-auto">
           <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-zinc-900 border border-white/5 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-zinc-800 transition-all text-zinc-300">
             <Filter className="w-4 h-4" />
             Filter
           </button>
           <button className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-zinc-900 border border-white/5 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-zinc-800 transition-all text-zinc-300">
             Sort: Newest
           </button>
        </div>
      </div>

      <div className="bg-zinc-900/30 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-sm shadow-2xl">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/5 bg-white/[0.02]">
              <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-widest">Article Title</th>
              <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-widest hidden sm:table-cell">Optimization</th>
              <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-widest">Visibility</th>
              <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-widest hidden lg:table-cell">Date</th>
              <th className="px-6 py-4 text-xs font-bold text-zinc-500 uppercase tracking-widest text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {articles.map((article) => (
              <tr key={article.id} className="hover:bg-white/[0.01] transition-all group">
                <td className="px-6 py-4">
                  <div className="flex flex-col">
                    <span className="text-sm font-bold text-white group-hover:text-primary transition-colors cursor-pointer">{article.title}</span>
                    <div className={cn(
                      "mt-1.5 text-[10px] font-bold px-2 py-0.5 rounded-md self-start border",
                      article.status === 'Published' ? "bg-emerald-500/5 text-emerald-500 border-emerald-500/20" :
                      article.status === 'Processing' ? "bg-orange-500/5 text-orange-500 border-orange-500/20" :
                      "bg-zinc-800 text-zinc-500 border-white/5"
                    )}>
                      {article.status}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 hidden sm:table-cell">
                   <div className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      <span className="text-xs font-medium text-zinc-400">{article.engine}</span>
                   </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-1.5 w-16 bg-zinc-800 rounded-full overflow-hidden">
                       <div className="h-full bg-primary" style={{ width: `${article.visibility}%` }} />
                    </div>
                    <span className="text-xs font-bold text-white">{article.visibility}%</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-xs text-zinc-500 font-medium hidden lg:table-cell">
                  {article.date}
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button className="p-2 text-zinc-500 hover:text-white hover:bg-white/5 rounded-lg transition-all"><Eye className="w-4 h-4" /></button>
                    <button className="p-2 text-zinc-500 hover:text-white hover:bg-white/5 rounded-lg transition-all"><Edit3 className="w-4 h-4" /></button>
                    <button className="p-2 text-zinc-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-all"><Trash2 className="w-4 h-4" /></button>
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
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-2xl glass-card rounded-[2.5rem] p-10 border-primary/30 shadow-[0_0_50px_-12px_rgba(255,100,50,0.25)]"
            >
              <button 
                onClick={() => setIsGenerating(false)}
                className="absolute right-8 top-8 text-zinc-500 hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-2xl bg-primary flex items-center justify-center animate-pulse shadow-lg shadow-primary/20">
                  <BrainCircuit className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">AI Content Engine</h2>
                  <p className="text-zinc-500">Optimizing for GEO, SEO, and Entity Discovery.</p>
                </div>
              </div>

              <div className="space-y-6">
                 <div>
                   <label className="block text-sm font-bold text-zinc-400 mb-3 ml-1">What is your article topic or primary keyword?</label>
                   <div className="relative group">
                     <Wand2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary opacity-50 group-focus-within:opacity-100 transition-opacity" />
                     <input 
                       autoFocus
                       type="text" 
                       value={topic}
                       onChange={(e) => setTopic(e.target.value)}
                       placeholder="e.g. The impact of generative AI on SaaS marketing in 2026"
                       className="w-full bg-zinc-950 border-2 border-white/5 rounded-2xl pl-12 pr-6 py-4 text-lg focus:outline-none focus:border-primary/50 transition-all font-medium text-white placeholder:text-zinc-700"
                     />
                   </div>
                 </div>

                 <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 border border-white/5 p-4 rounded-xl">
                       <span className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Structure</span>
                       <span className="text-xs font-semibold text-white">2,500+ Words, 8+ FAQs</span>
                    </div>
                    <div className="bg-white/5 border border-white/5 p-4 rounded-xl">
                       <span className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-2">Goal</span>
                       <span className="text-xs font-semibold text-white">Target AI Search Citations</span>
                    </div>
                 </div>

                 <div className="pt-4 flex flex-col gap-4">
                   <button 
                     onClick={handleGenerate}
                     className="w-full bg-primary hover:bg-primary/90 text-white font-bold py-5 rounded-2xl text-lg shadow-xl shadow-primary/20 flex items-center justify-center gap-3 transition-all active:scale-95"
                   >
                     <Rocket className="w-6 h-6" />
                     <span>Forge Article Pipeline</span>
                   </button>
                   <p className="text-center text-[10px] text-zinc-600 px-8">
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
