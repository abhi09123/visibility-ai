"use client";

import React from 'react';
import { useParams } from 'next/navigation';
import HostedBlogLayout from '@/components/blog/HostedBlogLayout';
import Link from 'next/link';
import { 
  ArrowRight, 
  Clock, 
  User, 
  TrendingUp,
  Search,
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';

// Mock workspace data - in a real SaaS this comes from your Prisma database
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

// Mock articles - in a real SaaS this comes from your Prisma database
const mockArticles = [
  {
    title: "Generative Engine Optimization: Proven GEO Guide 2026",
    description: "Generative engine optimization is reshaping SEO. Discover how GEO strategies build long-term search visibility.",
    slug: "generative-engine-optimization-guide-2026",
    date: "2026-04-03",
    author: "LLM Intel Team",
    category: "AI SEO",
    readingTime: "12 min read"
  },
  {
    title: "How to Optimize Content for ChatGPT and Perplexity",
    description: "Learn the specific RAG-stack and entity-first techniques needed to rank in AI search results.",
    slug: "optimize-content-for-chatgpt",
    date: "2026-03-28",
    author: "Strategy Team",
    category: "Search Strategy",
    readingTime: "10 min read"
  }
];

export default function HostedBlogIndex() {
  const { workspaceId } = useParams();
  const workspace = workspaces[workspaceId as string] || workspaces['workspace-1'];

  return (
    <HostedBlogLayout 
      brandName={workspace.name} 
      brandColor={workspace.color}
      motto={workspace.motto}
    >
      <div className="space-y-20">
        
        {/* Featured Section */}
        <section className="relative group cursor-pointer overflow-hidden rounded-[2.5rem] bg-zinc-900 aspect-[21/9] flex items-end p-12 text-white">
           <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 to-transparent z-10" />
           <div className="relative z-20 max-w-2xl space-y-4">
              <span className="px-3 py-1 bg-[var(--brand-primary)] rounded-full text-[10px] font-black uppercase tracking-widest">Featured Insight</span>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                 {mockArticles[0].title}
              </h1>
              <p className="text-zinc-400 text-lg line-clamp-2 leading-relaxed">
                 {mockArticles[0].description}
              </p>
              <div className="pt-4 flex items-center gap-6">
                 <Link href={`/pub/${workspaceId}/${mockArticles[0].slug}`} className="bg-white text-black px-8 py-3 rounded-full text-sm font-black hover:bg-[var(--brand-primary)] hover:text-white transition-all active:scale-95">
                    Read the Guide
                 </Link>
                 <div className="flex items-center gap-2 text-xs font-bold text-zinc-400">
                    <Clock className="w-4 h-4" />
                    <span>{mockArticles[0].readingTime}</span>
                 </div>
              </div>
           </div>
        </section>

        {/* Categories Bar */}
        <div className="flex items-center justify-between border-b border-zinc-100 pb-8">
           <div className="flex items-center gap-10">
              {['All Strategy', 'AI Search', 'GEO Guides', 'Technical SEO', 'Future Tech'].map((cat, i) => (
                 <span key={cat} className={i === 0 ? "text-sm font-black text-black border-b-2 border-black pb-8" : "text-sm font-bold text-zinc-400 hover:text-[var(--brand-primary)] cursor-pointer transition-colors"}>
                    {cat}
                 </span>
              ))}
           </div>
           <button className="flex items-center gap-2 text-sm font-black text-zinc-900 group">
              View All Content
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
           </button>
        </div>

        {/* Main Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {mockArticles.map((article, i) => (
               <Link key={i} href={`/pub/${workspaceId}/${article.slug}`} className="group cursor-pointer">
                  <div className="aspect-[16/10] bg-zinc-100 rounded-[2rem] overflow-hidden mb-6 relative">
                     <div className="absolute inset-0 bg-zinc-200 animate-pulse group-hover:scale-105 transition-transform duration-700" />
                     <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-[9px] font-black uppercase tracking-widest text-zinc-900">
                           {article.category}
                        </span>
                     </div>
                  </div>
                  <div className="space-y-4">
                     <div className="flex items-center gap-3 text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                        <Calendar className="w-3 h-3" />
                        <span>{article.date}</span>
                        <span className="w-1 h-1 bg-zinc-300 rounded-full" />
                        <span>{article.readingTime}</span>
                     </div>
                     <h3 className="text-xl font-black text-zinc-900 leading-tight group-hover:text-[var(--brand-primary)] transition-colors">
                        {article.title}
                     </h3>
                     <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2">
                        {article.description}
                     </p>
                     <div className="pt-2 flex items-center gap-2 text-xs font-black text-zinc-900 group-hover:gap-4 transition-all">
                        Read Full Insight
                        <ArrowRight className="w-4 h-4 text-[var(--brand-primary)]" />
                     </div>
                  </div>
               </Link>
            ))}
        </section>

      </div>
    </HostedBlogLayout>
  );
}

function Calendar({ className }: { className: string }) {
  return <TrendingUp className={className} />;
}
