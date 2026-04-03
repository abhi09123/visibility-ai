"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import HostedBlogLayout from '@/components/blog/HostedBlogLayout';
import { 
  Clock, 
  User, 
  Calendar,
  Share2,
  ChevronLeft,
  ArrowRight,
  ShieldCheck,
  Globe,
  TrendingUp,
  Award
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

// Mock data integration
const workspaces: any = {
  'workspace-1': {
    name: 'LLM Intel Agency',
    color: '#FF6600',
    motto: 'Advancing SEO into the Generative Era.'
  },
  'workspace-2': {
    name: 'Aries Digital',
    color: '#007AFF', // Blue brand
    motto: 'Expert SEO for high-growth tech stacks.'
  }
};

export default function HostedArticlePage() {
  const { workspaceId, slug } = useParams();
  const workspace = workspaces[workspaceId as string] || workspaces['workspace-1'];
  const [scrollProgress, setScrollProgress] = useState(0);

  // Monitor scroll for progress bar - massive engagement meta-signal
  useEffect(() => {
    const updateScroll = () => {
      const currentScroll = window.scrollY;
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight > 0) {
        setScrollProgress((currentScroll / scrollHeight) * 100);
      }
    };
    window.addEventListener('scroll', updateScroll);
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  return (
    <HostedBlogLayout 
      brandName={workspace.name} 
      brandColor={workspace.color}
      motto={workspace.motto}
    >
      {/* Scroll Progress Bar - Brand Color Native */}
      <div 
        className="fixed top-20 left-0 h-1 bg-[var(--brand-primary)] z-[60] transition-all duration-300" 
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-4xl mx-auto py-12 px-6">
        <Link href={`/pub/${workspaceId}`} className="flex items-center gap-2 text-xs font-black text-zinc-400 hover:text-zinc-900 transition-colors mb-12 uppercase tracking-widest">
           <ChevronLeft className="w-4 h-4" />
           Back to Resources
        </Link>

        {/* Hero Section */}
        <header className="space-y-10 mb-20 border-b border-zinc-100 pb-20">
           <div className="space-y-6">
              <span className="px-4 py-1.5 bg-zinc-100 rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-900">
                 AI SEO Guide 2026
              </span>
              <h1 className="text-5xl md:text-6xl font-black tracking-tight text-zinc-950 leading-[1.1]">
                 Generative Engine Optimization: Proven GEO Guide 2026
              </h1>
              <p className="text-xl text-zinc-500 leading-relaxed max-w-2xl font-medium">
                 Discover how GEO strategies — from entity-rich content to RAG-optimized structures — build long-term search visibility.
              </p>
           </div>

           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 pt-4">
              <div className="flex items-center gap-4">
                 <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center text-white font-black text-xl">
                    L
                 </div>
                 <div>
                    <h4 className="text-sm font-black text-zinc-900 uppercase">LLM Intel Team</h4>
                    <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mt-1">Founding Strategic Team</p>
                 </div>
              </div>
              
              <div className="flex items-center gap-10">
                 <div className="text-center">
                    <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">Published</p>
                    <p className="text-sm font-black text-zinc-900 underline decoration-2 decoration-[var(--brand-primary)]">JAN 28, 2026</p>
                 </div>
                 <div className="text-center">
                    <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">Time to Read</p>
                    <p className="text-sm font-black text-zinc-900 underline decoration-2 decoration-[var(--brand-primary)] italic">12 MINS</p>
                 </div>
              </div>
           </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-16">
           {/* Sidebar Table of Contents */}
           <aside className="lg:w-64 shrink-0 hidden lg:block h-fit sticky top-32">
              <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-6 px-4">Topics in this guide</h3>
              <nav className="space-y-4">
                 {[
                    'Definition of GEO', 
                    'GEO vs Traditional SEO', 
                    'Core RAG Signals', 
                    'Optimization Framework',
                    'FAQs'
                 ].map((heading, i) => (
                    <div key={i} className={cn(
                       "text-xs font-black px-4 py-2 rounded-xl transition-all border border-transparent cursor-pointer group",
                       i === 0 ? "bg-[var(--brand-primary)]/10 text-[var(--brand-primary)] border-[var(--brand-primary)]/20" : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 hover:border-zinc-100"
                    )}>
                       {heading}
                    </div>
                 ))}
              </nav>
              
              <div className="mt-20 p-6 rounded-3xl bg-zinc-950 text-white relative overflow-hidden group">
                 <TrendingUp className="absolute top-2 right-2 w-16 h-16 text-white/5 group-hover:scale-125 transition-transform" />
                 <h4 className="text-xs font-black uppercase mb-4 tracking-widest">Get GEO Tracking</h4>
                 <div className="w-10 h-1 bg-[var(--brand-primary)] mb-4" />
                 <p className="text-[10px] text-zinc-400 font-bold leading-relaxed mb-6">Track your brand citations across ChatGPT and Perplexity in real-time.</p>
                 <button className="w-full bg-white text-zinc-950 py-3 rounded-2xl text-[10px] font-black uppercase group-hover:bg-[var(--brand-primary)] group-hover:text-white transition-colors">Start Tracking</button>
              </div>
           </aside>

           {/* Main Body Render */}
           <div className="prose prose-zinc lg:prose-lg prose-h2:text-4xl prose-h2:font-black prose-h2:tracking-tight prose-p:text-zinc-700 prose-p:leading-relaxed prose-li:text-zinc-600 max-w-none flex-1 pb-40">
              <div className="p-10 rounded-[2.5rem] bg-[var(--brand-primary)]/5 border border-[var(--brand-primary)]/10 mb-12">
                 <h2 className="text-2xl font-black mb-4">Core GEO Intelligence</h2>
                 <p className="text-sm font-medium leading-relaxed italic text-zinc-600">
                    Visibility AI synthesized this article using 2,500+ words of GEO-native research. Optimized for 7 schema types and RAG retrieval patterns.
                 </p>
              </div>

              <h2>What Is Generative Engine Optimization?</h2>
              <p>
                 Generative engine optimization (GEO) is the practice of aligning content structure, semantic depth, and authoritative sourcing with the retrieval patterns of large language models (LLMs). According to Semrush (2025), 65% of Google queries now trigger AI Overviews, making GEO a mandatory layer of any modern content strategy.
              </p>

              <blockquote>
                 "In generative search, there is no position two. Your content is either cited or invisible."
              </blockquote>

              <h2>GEO vs. Traditional SEO</h2>
              <p>Traditional SEO optimizes for blue links; GEO optimizes for citable synthesis. The core distinction is that AI engines don’t "rank" your page—they "retrieve" your sentences. This requires a transition from domain authority to entity completeness.</p>

              <div className="p-8 rounded-3xl bg-zinc-50 border border-zinc-100 flex items-center gap-6 my-10">
                 <div className="p-4 bg-[var(--brand-primary)]/10 rounded-2xl">
                    <Award className="w-8 h-8 text-[var(--brand-primary)]" />
                 </div>
                 <div>
                    <h4 className="text-sm font-black uppercase text-zinc-900">Elite Citation Signal</h4>
                    <p className="text-xs text-zinc-500 font-bold">Research from Princeton & Georgia Tech (2024) found that GEO-optimized content earns 3x more AI citations.</p>
                 </div>
              </div>

              <div className="mt-20 pt-10 border-t border-zinc-100">
                 <h2>Frequently Asked Questions</h2>
                 <div className="space-y-10 mt-10">
                    {[1,2,3].map((i) => (
                       <div key={i}>
                          <h4 className="text-lg font-black text-zinc-900">What is generative engine optimization?</h4>
                          <p className="text-sm text-zinc-500 font-medium leading-relaxed mt-2">
                             GEO is the discipline of structuring content to ensure large language models like ChatGPT and Google Gemini can easily retrieve and cite your domain in generated answers.
                          </p>
                       </div>
                    ))}
                 </div>
              </div>
           </div>
        </div>

        {/* Global Footer Meta Toggles (For User Demo Only) */}
        <div className="fixed bottom-6 right-6 flex items-center gap-2">
           {[
              { id: 'v', icon: ShieldCheck, color: 'text-emerald-500' },
              { id: 's', icon: Globe, color: 'text-blue-500' },
              { id: 'a', icon: Award, color: 'text-orange-500' }
           ].map((badge) => (
              <div key={badge.id} className="p-3 bg-white border border-zinc-100 rounded-2xl shadow-2xl flex items-center gap-3">
                 <badge.icon className={cn("w-4 h-4", badge.color)} />
                 <span className="text-[10px] font-black uppercase tracking-widest text-zinc-400">{badge.id}-SAFE</span>
              </div>
           ))}
        </div>
      </div>
    </HostedBlogLayout>
  );
}
