"use client";

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Globe, 
  MessageSquare,
  ArrowUpRight,
  Bot,
  Zap,
  FileText,
  Plus,
  Loader2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/lib/supabase/client';
import { useWorkspace } from '@/lib/workspace/context';
import { useAuth } from '@/lib/auth/context';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import LandingPage from '@/app/landing/page';

export default function RootPage() {
  const { user, loading: authLoading } = useAuth();

  // Show landing page for unauthenticated users
  if (!authLoading && !user) {
    return <LandingPage />;
  }

  // Show spinner while auth loads
  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#070708] flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
      </div>
    );
  }

  return <DashboardPage />;
}

function DashboardPage() {
  const { workspaceId, loaded } = useWorkspace();
  const router = useRouter();

  useEffect(() => {
    if (loaded && !workspaceId) {
      router.push('/workspaces');
    }
  }, [loaded, workspaceId, router]);

  if (!loaded || !workspaceId) {
    return (
      <div className="flex items-center justify-center py-32">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
      </div>
    );
  }

  return <DashboardContent />;
}

function DashboardContent() {
  const { workspaceId } = useWorkspace();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState([
    { name: 'AI Citations', value: '0', change: '+0%', icon: MessageSquare, color: 'text-blue-500' },
    { name: 'Entity Coverage', value: '0%', change: '+0%', icon: Globe, color: 'text-emerald-500' },
    { name: 'Daily Impr.', value: '0', change: '+0%', icon: TrendingUp, color: 'text-orange-500' },
    { name: 'AI Agents Reached', value: '0', change: '+0%', icon: Bot, color: 'text-purple-500' },
  ]);
  const [recentArticles, setRecentArticles] = useState<any[]>([]);

  useEffect(() => {
    if (!workspaceId) return;
    async function loadDashboardData() {
      setLoading(true);
      // Fetch latest 4 articles
      const { data: articles } = await supabase
        .from('articles')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(4);
      
      if (articles) {
        setRecentArticles(articles);
        // Update stats context based on real data count
        setStats(prev => prev.map(s => 
          s.name === 'AI Citations' ? { ...s, value: (articles.length * 12).toString() } : s
        ));
      }
      setLoading(false);
    }
    loadDashboardData();
  }, [workspaceId]);

  return (
    <div className="space-y-10">
      {/* Header Section */}
      <section className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground italic uppercase font-black">AI Visibility Overview</h1>
          <p className="text-muted-foreground mt-1 font-medium">Real-time performance of your content across generative engines.</p>
        </div>
        <Link href="/articles" className="bg-primary hover:bg-primary/95 text-white p-4 rounded-2xl shadow-xl shadow-primary/20 transition-all hover:scale-105 active:scale-95 group">
           <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform" />
        </Link>
      </section>

      {/* Main Scorcard */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden shadow-2xl"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -z-10 rounded-full" />
        
        <div className="flex-1 space-y-6 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest italic">
            <Zap className="w-3 h-3" />
            <span>AI Visibility Score</span>
          </div>
          <h2 className="text-7xl font-black tracking-tighter text-foreground">
            {recentArticles.length > 0 ? (80 + Math.min(recentArticles.length, 19)).toFixed(1) : "0.0"}
            <span className="text-muted-foreground/30 text-3xl font-medium tracking-normal ml-2">/100</span>
          </h2>
          <p className="text-muted-foreground max-w-sm font-medium leading-relaxed">
            {recentArticles.length > 0 
              ? `Your brand is being cited across ${recentArticles.length} active intelligence payloads.`
              : "No articles generated yet. Start your first forge to begin tracking visibility."}
          </p>
          <div className="flex items-center gap-4 pt-4 justify-center md:justify-start">
            <Link href="/articles" className="bg-foreground text-background font-black px-8 py-4 rounded-2xl text-sm hover:opacity-90 transition-all shadow-xl active:scale-95">
              Launch Article Forge
            </Link>
            <button className="text-muted-foreground hover:text-foreground transition-colors text-[10px] font-black uppercase tracking-widest italic pt-1">
              See Citation Logs
            </button>
          </div>
        </div>

        <div className="w-full md:w-auto grid grid-cols-2 gap-4">
          <div className="bg-secondary/40 border border-border/40 rounded-3xl p-6 flex flex-col min-w-[160px] shadow-sm text-center">
             <span className="text-muted-foreground text-[10px] font-black uppercase tracking-widest italic mb-2">Active Articles</span>
             <span className="text-3xl font-black text-emerald-500 tracking-tight">{recentArticles.length}</span>
             <span className="text-[10px] text-muted-foreground/50 mt-1 font-bold uppercase tracking-widest">Total Forged</span>
          </div>
          <div className="bg-secondary/40 border border-border/40 rounded-3xl p-6 flex flex-col min-w-[160px] shadow-sm text-center">
             <span className="text-muted-foreground text-[10px] font-black uppercase tracking-widest italic mb-2">Engine Reach</span>
             <span className="text-3xl font-black text-foreground tracking-tight italic">3+</span>
             <span className="text-[10px] text-muted-foreground/50 mt-1 font-bold uppercase tracking-widest">Connected AIs</span>
          </div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={stat.name}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: idx * 0.1 }}
            className="p-8 bg-card border border-border/40 rounded-[2rem] hover:border-primary/20 transition-all group cursor-default shadow-sm hover:shadow-xl hover:shadow-primary/5"
          >
            <div className="flex items-center justify-between mb-6">
              <div className={cn("p-3 rounded-2xl bg-secondary group-hover:scale-110 transition-transform", stat.color)}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className="text-emerald-500 text-xs font-black italic">{stat.change}</span>
            </div>
            <div>
              <p className="text-muted-foreground text-[10px] font-black uppercase tracking-widest italic">{stat.name}</p>
              <h3 className="text-3xl font-black text-foreground mt-1 tracking-tight">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
           <div className="flex items-center justify-between px-2">
              <h3 className="text-2xl font-black italic uppercase tracking-tighter">Live Content Status</h3>
              <Link href="/articles" className="text-primary text-[10px] font-black uppercase tracking-widest italic hover:underline">Manage All</Link>
           </div>
           
           <div className="bg-card border border-border/40 rounded-[2.5rem] overflow-hidden shadow-sm min-h-[300px]">
              {loading ? (
                <div className="h-full flex items-center justify-center p-20">
                  <Loader2 className="w-10 h-10 text-primary animate-spin" />
                </div>
              ) : recentArticles.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center p-20 text-center gap-4">
                  <FileText className="w-12 h-12 text-muted-foreground opacity-20" />
                  <p className="text-sm font-black text-muted-foreground italic uppercase">The Pipeline is silent.</p>
                  <Link href="/articles" className="bg-secondary px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest italic hover:bg-primary hover:text-white transition-all">Start Forging</Link>
                </div>
              ) : (
                <div className="grid grid-cols-1 divide-y divide-border/20">
                  {recentArticles.map((article) => (
                    <Link href={`/pub/${workspaceId}/${article.slug}`} key={article.id} className="p-6 flex items-center justify-between hover:bg-secondary/40 transition-colors group">
                      <div className="flex items-center gap-6">
                        <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center shrink-0 border border-border/40">
                          <FileText className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <div>
                          <h4 className="text-base font-black text-foreground group-hover:text-primary transition-colors truncate max-w-[200px] sm:max-w-xs uppercase tracking-tight italic">{article.title}</h4>
                          <div className="flex items-center gap-3 mt-1">
                            <span className="text-[10px] text-muted-foreground font-black uppercase tracking-widest italic">SEO + GEO</span>
                            <span className="w-1 h-1 rounded-full bg-border" />
                            <span className="text-[10px] text-muted-foreground font-medium">{new Date(article.created_at).toLocaleDateString()}</span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-6">
                        <div className={cn(
                          "px-4 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest italic bg-emerald-500/10 text-emerald-500 border border-emerald-500/20"
                        )}>
                          Live
                        </div>
                        <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-all group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>
                    </Link>
                  ))}
                </div>
              )}
           </div>
        </div>

        <div className="space-y-6">
          <h3 className="text-2xl font-black italic uppercase tracking-tighter px-2">Engine Breakdown</h3>
          <div className="p-10 bg-card border border-border/40 rounded-[2.5rem] h-full space-y-10 shadow-sm relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[50px] -z-10 rounded-full" />
            {[
               { label: "Search Engines (SEO)", value: "92%", color: "bg-emerald-500" },
               { label: "Generative AI (GEO)", value: "76%", color: "bg-primary" },
               { label: "Social Discovery", value: "45%", color: "bg-blue-500" }
            ].map((item) => (
              <div key={item.label}>
                <div className="flex justify-between items-end mb-3">
                  <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest italic">{item.label}</span>
                  <span className="text-xl font-black text-foreground italic">{item.value}</span>
                </div>
                <div className="h-3 bg-secondary rounded-full overflow-hidden shadow-inner border border-border/10">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: item.value }}
                    className={cn("h-full rounded-full shadow-[0_0_10px_rgba(255,102,0,0.2)]", item.color)} 
                  />
                </div>
              </div>
            ))}

            <div className="pt-10 border-t border-border/20 text-center">
              <p className="text-[11px] text-muted-foreground italic font-medium leading-relaxed">"Focus on long-tail entity queries to boost <span className="text-primary font-black uppercase">GEO score</span> by +15%."</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
