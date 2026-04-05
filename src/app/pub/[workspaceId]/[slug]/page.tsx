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
  Award,
  Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { supabase } from '@/lib/supabase/client';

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
  const [article, setArticle] = useState<any>(null);
  const [workspace, setWorkspace] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  // 📡 Real-Time Cloud Fetch (Article + Branding)
  useEffect(() => {
    async function fetchData() {
      // 1. Fetch Article
      const { data: artData } = await supabase
        .from('articles')
        .select('*')
        .eq('slug', slug)
        .single();
      
      if (artData) setArticle(artData);

      // 2. Fetch Branding
      const { data: wsData } = await supabase
        .from('workspaces')
        .select('*')
        .eq('id', workspaceId || 'workspace-1')
        .single();
      
      if (wsData) setWorkspace(wsData);

      setLoading(false);
    }
    fetchData();
  }, [slug, workspaceId]);

  // Monitor scroll for progress bar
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

  if (loading || !workspace) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center">
         <Loader2 className="w-12 h-12 text-primary animate-spin mb-4" />
         <p className="text-sm font-black text-zinc-400 uppercase tracking-widest">Retrieving Forged Intelligence...</p>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
         <h2 className="text-4xl font-black text-zinc-900 mb-4 tracking-tighter">Article Not Found</h2>
         <p className="text-zinc-500 mb-8">This article has not been published to the cloud yet.</p>
         <Link href={`/pub/${workspaceId}`} className="bg-zinc-900 text-white px-8 py-3 rounded-full text-sm font-bold">Return to Blog Hub</Link>
      </div>
    );
  }

  return (
    <HostedBlogLayout 
      brandName={workspace.brand_name} 
      brandColor={workspace.brand_color}
      headerColor={workspace.header_color}
      logoUrl={workspace.logo_url}
      motto={workspace.motto}
      menuItems={workspace.menu_config}
      footerText={workspace.footer_text}
      footerLinks={workspace.footer_config}
    >
      {/* Scroll Progress Bar */}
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
                 {article.category}
              </span>
              <h1 className="text-5xl md:text-6xl font-black tracking-tight text-zinc-950 leading-[1.1]">
                 {article.title}
              </h1>
              <p className="text-xl text-zinc-500 leading-relaxed max-w-2xl font-medium">
                 {article.description}
              </p>
           </div>

           <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 pt-4">
              <div className="flex items-center gap-4">
                 <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center text-white font-black text-xl">
                    {workspace.name.charAt(0)}
                 </div>
                 <div>
                    <h4 className="text-sm font-black text-zinc-900 uppercase">{workspace.name} Team</h4>
                    <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mt-1 italic">Published Content Agent</p>
                 </div>
              </div>
              
              <div className="flex items-center gap-10">
                 <div className="text-center">
                    <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">Published</p>
                    <p className="text-sm font-black text-zinc-900 underline decoration-2 decoration-[var(--brand-primary)]">
                       {new Date(article.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                    </p>
                 </div>
                 <div className="text-center">
                    <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">Time to Read</p>
                    <p className="text-sm font-black text-zinc-900 underline decoration-2 decoration-[var(--brand-primary)] italic">{article.reading_time}</p>
                 </div>
              </div>
           </div>
        </header>

        <div className="flex flex-col lg:flex-row gap-16">
           {/* Sidebar Table of Contents Placeholder - Would parse from MDX in prod */}
           <aside className="lg:w-64 shrink-0 hidden lg:block h-fit sticky top-32">
              <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-6 px-4">Topics in this guide</h3>
              <nav className="space-y-4">
                 {[
                    'Core Intelligence', 
                    'Strategic Framework', 
                    'Technical Signals', 
                    'Entity Hub',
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
           </aside>

           {/* Main Body Render - Renders the actual MDX payload */}
           <div className="prose prose-zinc lg:prose-lg prose-h2:text-4xl prose-h2:font-black prose-h2:tracking-tight prose-p:text-zinc-700 prose-p:leading-relaxed prose-li:text-zinc-600 max-w-none flex-1 pb-40">
              <div className="p-10 rounded-[2.5rem] bg-[var(--brand-primary)]/5 border border-[var(--brand-primary)]/10 mb-12">
                 <h2 className="text-2xl font-black mb-4">Core Intelligence Analysis</h2>
                 <p className="text-sm font-medium leading-relaxed italic text-zinc-600">
                    Visibility AI synthesis engine output. Optimized for RAG retrieval and entity-focused search visibility.
                 </p>
              </div>

              <div className="whitespace-pre-wrap">
                 {/* Basic text rendering for now, could use next-mdx-remote in prod */}
                 {article.content.split('---').pop()?.trim()}
              </div>
           </div>
        </div>
      </div>
    </HostedBlogLayout>
  );
}
