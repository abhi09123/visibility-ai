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
  ChevronRight,
  Rocket
} from 'lucide-react';
import { motion } from 'framer-motion';
import { supabase } from '@/lib/supabase/client';

// Mock workspace data - in a real SaaS this comes from your database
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

export default function HostedBlogIndex() {
  const { workspaceId } = useParams();
  const [articles, setArticles] = React.useState<any[]>([]);
  const [workspace, setWorkspace] = React.useState<any>(null);
  const [loading, setLoading] = React.useState(true);

  // 📡 Real-Time Cloud Fetch (Articles + Branding)
  React.useEffect(() => {
    async function fetchData() {
      // 1. Fetch Branding
      const { data: wsData } = await supabase
        .from('workspaces')
        .select('*')
        .eq('id', workspaceId || 'workspace-1')
        .single();
      
      if (wsData) setWorkspace(wsData);

      // 2. Fetch Articles
      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .order('published_at', { ascending: false });

      if (!error && data) {
         setArticles(data);
      }
      setLoading(false);
    }
    fetchData();
  }, [workspaceId]);

  if (loading || !workspace) {
    return <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
      <div className="w-12 h-12 border-4 border-zinc-100 border-t-primary rounded-full animate-spin mb-4" />
      <p className="text-sm font-black text-zinc-400 uppercase tracking-widest">Syncing Brand Payload...</p>
    </div>;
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
      <div className="space-y-20">
        
        {/* Featured Section - Latest Published Article */}
        {articles.length > 0 ? (
          <section className="relative group cursor-pointer overflow-hidden rounded-[2.5rem] bg-zinc-900 aspect-[21/9] flex items-end p-12 text-white">
             <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 to-transparent z-10" />
             <div className="relative z-20 max-w-2xl space-y-4">
                <span className="px-3 py-1 bg-[var(--brand-primary)] rounded-full text-[10px] font-black uppercase tracking-widest">Featured Insight</span>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight leading-tight">
                   {articles[0].title}
                </h1>
                <p className="text-zinc-400 text-lg line-clamp-2 leading-relaxed">
                   {articles[0].description}
                </p>
                <div className="pt-4 flex items-center gap-6">
                   <Link href={`/pub/${workspaceId}/${articles[0].slug}`} className="bg-white text-black px-8 py-3 rounded-full text-sm font-black hover:bg-[var(--brand-primary)] hover:text-white transition-all active:scale-95">
                      Read the Guide
                   </Link>
                   <div className="flex items-center gap-2 text-xs font-bold text-zinc-400">
                      <Clock className="w-4 h-4" />
                      <span>{articles[0].reading_time}</span>
                   </div>
                </div>
             </div>
          </section>
        ) : (
          <div className="py-32 bg-zinc-50 rounded-[3rem] border-2 border-dashed border-zinc-100 flex flex-col items-center justify-center text-center px-6">
             <Rocket className="w-12 h-12 text-zinc-200 mb-6" />
             <h2 className="text-2xl font-black text-zinc-900 tracking-tight mb-2">No Articles Forged Yet</h2>
             <p className="text-sm font-medium text-zinc-400 max-w-sm">Your cloud-native CMS is ready. Use the Article Forge to publish your first high-fidelity intelligence guide.</p>
             <Link href="/articles" className="mt-8 bg-zinc-900 text-white px-8 py-3 rounded-full text-sm font-bold hover:bg-primary transition-all">Go to Forge</Link>
          </div>
        )}

        {/* Categories Bar */}
        {articles.length > 0 && (
          <div className="flex items-center justify-between border-b border-zinc-100 pb-8">
            <div className="flex items-center gap-10">
                {['All Strategy', 'AI Search', 'GEO Guides', 'Technical SEO'].map((cat, i) => (
                  <span key={cat} className={i === 0 ? "text-sm font-black text-black border-b-2 border-black pb-8" : "text-sm font-bold text-zinc-400 hover:text-[var(--brand-primary)] cursor-pointer transition-colors"}>
                      {cat}
                  </span>
                ))}
            </div>
          </div>
        )}

        {/* Main Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 pb-40">
            {articles.map((article, i) => (
               <Link key={i} href={`/pub/${workspaceId}/${article.slug}`} className="group cursor-pointer">
                  <div className="aspect-[16/10] bg-zinc-100 rounded-[2rem] overflow-hidden mb-6 relative">
                     <div className="absolute inset-0 bg-zinc-200 group-hover:scale-105 transition-transform duration-700" />
                     <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-[9px] font-black uppercase tracking-widest text-zinc-900">
                           {article.category}
                        </span>
                     </div>
                  </div>
                  <div className="space-y-4">
                     <div className="flex items-center gap-3 text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(article.published_at).toLocaleDateString()}</span>
                        <span className="w-1 h-1 bg-zinc-300 rounded-full" />
                        <span>{article.reading_time}</span>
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
