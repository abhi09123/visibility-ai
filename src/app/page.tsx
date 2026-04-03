"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  Search, 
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
        <h1 className="text-3xl font-bold tracking-tight text-white">AI Visibility Overview</h1>
        <p className="text-zinc-400 mt-1">Real-time performance of your content across generative engines.</p>
      </section>

      {/* Main Scorcard */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -z-10 rounded-full" />
        
        <div className="flex-1 space-y-4 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold">
            <Zap className="w-3 h-3" />
            <span>AI Visibility Score</span>
          </div>
          <h2 className="text-6xl font-bold tracking-tighter">84.5<span className="text-zinc-700 text-3xl">/100</span></h2>
          <p className="text-zinc-400 max-w-sm">Your brand is currently cited in 84% of high-intent queries related to your primary entities.</p>
          <div className="flex items-center gap-4 pt-2 justify-center md:justify-start">
            <button className="bg-white text-black font-semibold px-6 py-2.5 rounded-xl text-sm hover:bg-zinc-200 transition-colors">
              View Insights
            </button>
            <button className="text-zinc-400 hover:text-white transition-colors text-sm font-medium">
              See Citation Logs
            </button>
          </div>
        </div>

        <div className="w-full md:w-auto grid grid-cols-2 gap-4">
          <div className="bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col min-w-[140px]">
             <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Growth</span>
             <span className="text-2xl font-bold text-emerald-500">+24%</span>
             <span className="text-[10px] text-zinc-600 mt-1">Vs last 30 days</span>
          </div>
          <div className="bg-white/5 border border-white/5 rounded-2xl p-4 flex flex-col min-w-[140px]">
             <span className="text-zinc-500 text-xs font-semibold uppercase tracking-wider">Top Engine</span>
             <span className="text-2xl font-bold">Perplexity</span>
             <span className="text-[10px] text-zinc-600 mt-1">62% of citations</span>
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
            className="p-6 bg-zinc-900/50 border border-white/5 rounded-2xl hover:bg-zinc-900/80 transition-colors group cursor-default"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={cn("p-2 rounded-lg bg-zinc-800 group-hover:bg-zinc-700 transition-colors", stat.color)}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className="text-emerald-500 text-sm font-bold">{stat.change}</span>
            </div>
            <div>
              <p className="text-zinc-500 text-sm font-medium">{stat.name}</p>
              <h3 className="text-2xl font-bold text-white mt-1">{stat.value}</h3>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Articles */}
        <div className="lg:col-span-2 space-y-4">
           <div className="flex items-center justify-between">
              <h3 className="text-xl font-bold">Recent Pipeline Activity</h3>
              <button className="text-primary text-sm font-semibold hover:underline">View All</button>
           </div>
           
           <div className="bg-zinc-900/30 border border-white/5 rounded-2xl overflow-hidden">
              <div className="grid grid-cols-1 divide-y divide-white/5">
                {recentArticles.map((article) => (
                  <div key={article.title} className="p-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors group">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-lg bg-zinc-800 flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5 text-zinc-500" />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white group-hover:text-primary transition-colors truncate max-w-[200px] sm:max-w-xs">{article.title}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] text-zinc-600 font-medium">{article.channel}</span>
                          <span className="w-1 h-1 rounded-full bg-zinc-800" />
                          <span className="text-[10px] text-zinc-600 font-medium">{article.date}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-6">
                      <div className="hidden sm:flex flex-col items-end">
                        <span className="text-xs font-bold text-white">{article.citations}</span>
                        <span className="text-[10px] text-zinc-600">Citations</span>
                      </div>
                      <div className={cn(
                        "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
                        article.status === 'Published' ? "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20" :
                        article.status === 'Processing' ? "bg-orange-500/10 text-orange-500 border border-orange-500/20" :
                        "bg-zinc-800 text-zinc-500 border border-white/5"
                      )}>
                        {article.status}
                      </div>
                      <button className="text-zinc-600 hover:text-white transition-colors">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
           </div>
        </div>

        {/* Visibility Breakdown */}
        <div className="space-y-4">
          <h3 className="text-xl font-bold">Visibility Breakdown</h3>
          <div className="p-6 bg-zinc-900 border border-white/5 rounded-2xl h-full space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-400">Search Engines (SEO)</span>
                <span className="font-bold text-white">92%</span>
              </div>
              <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-emerald-500 w-[92%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-400">Generative AI (GEO)</span>
                <span className="font-bold text-white">76%</span>
              </div>
              <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-primary w-[76%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-400">Social Discovery</span>
                <span className="font-bold text-white">45%</span>
              </div>
              <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 w-[45%]" />
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 text-center">
              <p className="text-xs text-zinc-500 italic">"Focus on long-tail entity queries to boost GEO score by +15%."</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
