"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart, 
  Activity, 
  ArrowUp, 
  ArrowDown,
  ArrowUpRight,
  Globe,
  Bot,
  MessageSquare,
  Zap,
  Target
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AnalyticsPage() {
  return (
    <div className="space-y-10 pb-20">
      <section>
        <h1 className="text-3xl font-bold tracking-tight text-white">AI Citation Analytics</h1>
        <p className="text-zinc-400 mt-1">Deep insights into how LLMs and Generative Engines perceive your brand.</p>
      </section>

      {/* Primary Chart Area Mockup */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card rounded-[2rem] p-8 min-h-[400px] flex flex-col"
      >
        <div className="flex items-center justify-between mb-8">
           <div>
             <h2 className="text-xl font-bold flex items-center gap-2">
               <TrendingUp className="w-5 h-5 text-primary" />
               Visibility Velocity
             </h2>
             <p className="text-sm text-zinc-500">Cumulative visibility across ChatGPT, Perplexity, and Claude.</p>
           </div>
           <div className="flex bg-zinc-900 rounded-xl p-1 gap-1">
             {['7D', '30D', '90D', 'All'].map((t) => (
               <button key={t} className={cn(
                 "px-4 py-1.5 rounded-lg text-xs font-bold transition-all",
                 t === '30D' ? "bg-primary text-white" : "text-zinc-500 hover:text-white"
               )}>{t}</button>
             ))}
           </div>
        </div>

        {/* Visual Chart Placeholder */}
        <div className="flex-1 flex items-end justify-between gap-2 pt-10">
           {[45, 62, 58, 75, 92, 84, 98, 110, 95, 120, 145, 160].map((h, i) => (
             <div key={i} className="flex-1 flex flex-col items-center group cursor-pointer">
                <div 
                  className="w-full bg-primary/20 hover:bg-primary transition-all rounded-t-lg relative"
                  style={{ height: `${h}px` }}
                >
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white text-black px-2 py-1 rounded text-[10px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    +{h}%
                  </div>
                </div>
                <span className="text-[10px] text-zinc-600 mt-3 hidden md:block">0{i+1}/04</span>
             </div>
           ))}
        </div>
      </motion.div>

      {/* Grid: Engine Breakdown & Entity Coverage */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Engine Breakdown */}
        <div className="glass-card rounded-3xl p-8 space-y-6">
           <h3 className="text-lg font-bold flex items-center gap-2">
             <Bot className="w-5 h-5 text-blue-500" />
             Engine Share
           </h3>
           <div className="space-y-4">
              {[
                { name: 'Perplexity AI', share: 45, color: 'bg-emerald-500' },
                { name: 'ChatGPT-4o / SearchGPT', share: 32, color: 'bg-primary' },
                { name: 'Claude Opus (Artifacts)', share: 15, color: 'bg-blue-500' },
                { name: 'Google Gemini', share: 8, color: 'bg-purple-500' },
              ].map((engine) => (
                <div key={engine.name}>
                   <div className="flex justify-between text-sm mb-2">
                      <span className="text-zinc-400 font-medium">{engine.name}</span>
                      <span className="text-white font-bold">{engine.share}%</span>
                   </div>
                   <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${engine.share}%` }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className={cn("h-full", engine.color)} 
                      />
                   </div>
                </div>
              ))}
           </div>
        </div>

        {/* Entity Coverage */}
        <div className="glass-card rounded-3xl p-8 space-y-6">
           <h3 className="text-lg font-bold flex items-center gap-2">
             <Target className="w-5 h-5 text-orange-500" />
             Top Target Entities
           </h3>
           <div className="space-y-3">
              {[
                { entity: 'Content Pipeline', rank: 1, score: 98 },
                { entity: 'AI Readiness', rank: 2, score: 92 },
                { entity: 'GEO Strategy', rank: 4, score: 84 },
                { entity: 'Knowledge Graph', rank: 12, score: 65 },
                { entity: 'RAG Optimization', rank: 18, score: 42 },
              ].map((e) => (
                <div key={e.entity} className="flex items-center justify-between p-3 bg-white/[0.02] border border-white/5 rounded-xl hover:border-white/20 transition-all cursor-default">
                   <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center text-[10px] font-bold">
                        #{e.rank}
                      </div>
                      <span className="text-sm font-semibold">{e.entity}</span>
                   </div>
                   <div className="flex items-center gap-2">
                      <span className={cn(
                        "text-xs font-bold",
                        e.score > 80 ? "text-emerald-500" : e.score > 50 ? "text-orange-500" : "text-zinc-500"
                      )}>{e.score}% Owned</span>
                      <ArrowUp className="w-3 h-3 text-emerald-500" />
                   </div>
                </div>
              ))}
           </div>
           <button className="w-full py-3 text-sm font-bold text-zinc-500 hover:text-white transition-colors">
             Manage Entity List
           </button>
        </div>
      </div>

      {/* Citation Log Card */}
      <div className="glass-card rounded-3xl p-0 overflow-hidden">
         <div className="p-6 border-b border-white/5 flex items-center justify-between">
            <h3 className="text-lg font-bold flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-purple-500" />
              Live Citation Discovery
            </h3>
            <span className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-[10px] font-bold animate-pulse">
               LIVE MONITORING
            </span>
         </div>
         <div className="divide-y divide-white/5">
            {[
              { query: "How to automate content for LLMs?", engine: "Perplexity", confidence: 98, date: "4 min ago" },
              { query: "Best practices for RAG-optimized blog posts", engine: "ChatGPT", confidence: 92, date: "12 min ago" },
              { query: "Modern visibility infrastructure providers", engine: "Claude", confidence: 85, date: "1 hour ago" },
              { query: "AI-first content operating systems of 2026", engine: "SearchGPT", confidence: 95, date: "3 hours ago" },
            ].map((log, i) => (
              <div key={i} className="p-4 flex items-center justify-between hover:bg-white/[0.01] transition-all">
                 <div className="flex items-center gap-4">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
                    <div>
                      <p className="text-sm font-medium text-white italic">"{log.query}"</p>
                      <div className="flex items-center gap-2 mt-1">
                         <span className="text-[10px] text-zinc-600 font-bold uppercase tracking-widest">{log.engine}</span>
                         <div className="w-1 h-1 rounded-full bg-zinc-800" />
                         <span className="text-[10px] text-zinc-500">{log.date}</span>
                      </div>
                    </div>
                 </div>
                 <div className="text-right">
                    <span className="block text-xs font-bold text-white">{log.confidence}% Match</span>
                    <span className="text-[10px] text-zinc-600">Citation Confirmed</span>
                 </div>
              </div>
            ))}
         </div>
         <div className="p-4 bg-white/[0.02] text-center">
            <button className="text-xs font-bold text-primary flex items-center gap-2 mx-auto hover:gap-3 transition-all">
               Open Citation Intelligence Dashboard
               <ArrowUpRight className="w-3 h-3" />
            </button>
         </div>
      </div>
    </div>
  );
}
