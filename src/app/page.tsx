"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Globe, 
  MessageSquare,
  ArrowUpRight,
  MoreHorizontal,
  Bot,
  Zap,
  FileText
} from 'lucide-react';
import { cn } from '@/lib/utils';

const stats = [
  { name: 'AI Citations', value: '1,284', change: '+12.5%', icon: MessageSquare, color: 'text-blue-500' },
  { name: 'Entity Coverage', value: '84.2%', change: '+3.1%', icon: Globe, color: 'text-emerald-500' },
  { name: 'Daily Impr.', value: '42.1k', change: '+18.2%', icon: TrendingUp, color: 'text-orange-500' },
  { name: 'AI Agents Reached', value: '12', change: '+2', icon: Bot, color: 'text-purple-500' },
];

const recentArticles = [
  { title: "The Future of AI Search Optimization", status: "Published", date: "2 hours ago", citations: 24, channel: "WordPress" },
  { title: "How to Build a Modern Content Pipeline", status: "Processing", date: "5 hours ago", citations: 0, channel: "Webflow" },
  { title: "Generative Engine Optimization: A Complete Guide", status: "Published", date: "Yesterday", citations: 89, channel: "Shopify" },
  { title: "Why Your Brand Isn't Cited by ChatGPT", status: "Draft", date: "2 days ago", citations: 0, channel: "Git/MDX" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-10">
      {/* Header Section */}
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-foreground italic uppercase italic font-black">AI Visibility Overview</h1>
        <p className="text-muted-foreground mt-1 font-medium">Real-time performance of your content across generative engines.</p>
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
          <h2 className="text-7xl font-black tracking-tighter text-foreground">84.5<span className="text-muted-foreground/30 text-3xl font-medium tracking-normal ml-2">/100</span></h2>
          <p className="text-muted-foreground max-w-sm font-medium leading-relaxed">Your brand is currently cited in 84% of high-intent queries related to your primary entities.</p>
          <div className="flex items-center gap-4 pt-4 justify-center md:justify-start">
            <button className="bg-foreground text-background font-black px-8 py-4 rounded-2xl text-sm hover:opacity-90 transition-all shadow-xl active:scale-95">
              View Insights
            </button>
            <button className="text-muted-foreground hover:text-foreground transition-colors text-[10px] font-black uppercase tracking-widest italic pt-1">
              See Citation Logs
            </button>
          </div>
        </div>

        <div className="w-full md:w-auto grid grid-cols-2 gap-4">
          <div className="bg-secondary/40 border border-border/40 rounded-3xl p-6 flex flex-col min-w-[160px] shadow-sm">
             <span className="text-muted-foreground text-[10px] font-black uppercase tracking-widest italic mb-2">Growth</span>
             <span className="text-3xl font-black text-emerald-500 tracking-tight">+24%</span>
             <span className="text-[10px] text-muted-foreground/50 mt-1 font-bold uppercase tracking-widest">Vs last 30 days</span>
          </div>
          <div className="bg-secondary/40 border border-border/40 rounded-3xl p-6 flex flex-col min-w-[160px] shadow-sm">
             <span className="text-muted-foreground text-[10px] font-black uppercase tracking-widest italic mb-2">Top Engine</span>
             <span className="text-3xl font-black text-foreground tracking-tight italic">Perplexity</span>
             <span className="text-[10px] text-muted-foreground/50 mt-1 font-bold uppercase tracking-widest">62% of citations</span>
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
        {/* Recent Articles */}
        <div className="lg:col-span-2 space-y-6">
           <div className="flex items-center justify-between px-2">
              <h3 className="text-2xl font-black italic uppercase tracking-tighter">Recent Pipeline Activity</h3>
              <button className="text-primary text-[10px] font-black uppercase tracking-widest italic hover:underline">View All</button>
           </div>
           
           <div className="bg-card border border-border/40 rounded-[2.5rem] overflow-hidden shadow-sm">
              <div className="grid grid-cols-1 divide-y divide-border/20">
                {recentArticles.map((article) => (
                  <div key={article.title} className="p-6 flex items-center justify-between hover:bg-secondary/40 transition-colors group">
                    <div className="flex items-center gap-6">
                      <div className="w-12 h-12 rounded-2xl bg-secondary flex items-center justify-center shrink-0 border border-border/40">
                        <FileText className="w-6 h-6 text-muted-foreground" />
                      </div>
                      <div>
                        <h4 className="text-base font-black text-foreground group-hover:text-primary transition-colors truncate max-w-[200px] sm:max-w-xs uppercase tracking-tight">{article.title}</h4>
                        <div className="flex items-center gap-3 mt-1">
                          <span className="text-[10px] text-muted-foreground font-black uppercase tracking-widest italic">{article.channel}</span>
                          <span className="w-1 h-1 rounded-full bg-border" />
                          <span className="text-[10px] text-muted-foreground font-medium">{article.date}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="hidden sm:flex flex-col items-end">
                        <span className="text-sm font-black text-foreground">{article.citations}</span>
                        <span className="text-[10px] text-muted-foreground font-black uppercase italic">Citations</span>
                      </div>
                      <div className={cn(
                        "px-4 py-1 rounded-xl text-[10px] font-black uppercase tracking-widest italic",
                        article.status === 'Published' ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" :
                        article.status === 'Processing' ? "bg-orange-500/10 text-orange-500 border border-orange-500/20" :
                        "bg-muted text-muted-foreground border border-border/40"
                      )}>
                        {article.status}
                      </div>
                      <button className="text-muted-foreground hover:text-foreground transition-colors p-2">
                        <MoreHorizontal className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
           </div>
        </div>

        {/* Visibility Breakdown */}
        <div className="space-y-6">
          <h3 className="text-2xl font-black italic uppercase tracking-tighter px-2">Visibility Breakdown</h3>
          <div className="p-10 bg-card border border-border/40 rounded-[2.5rem] h-full space-y-10 shadow-sm">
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
                <div className="h-2.5 bg-secondary rounded-full overflow-hidden shadow-inner">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: item.value }}
                    className={cn("h-full rounded-full", item.color)} 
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
