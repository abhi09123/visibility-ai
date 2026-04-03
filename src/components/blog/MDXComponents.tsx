"use client";

import React from 'react';
import { 
  Info, 
  AlertTriangle, 
  BarChart3, 
  Lightbulb,
  Quote,
  CheckCircle2,
  ChevronRight,
  TrendingUp,
  Tag,
  Calendar,
  Clock,
  ExternalLink
} from 'lucide-react';
import { cn } from '@/lib/utils';

// --- MDX COMPONENTS ---

export const Callout = ({ type = 'info', label, content }: { type?: string, label?: string, content?: string }) => {
  const styles = {
    key: "bg-emerald-500/10 border-emerald-500/20 text-emerald-500",
    warn: "bg-orange-500/10 border-orange-500/20 text-orange-500",
    stat: "bg-primary/10 border-primary/20 text-primary",
    blue: "bg-blue-500/10 border-blue-500/20 text-blue-500",
  };
  
  const icons = {
    key: <Lightbulb className="w-5 h-5" />,
    warn: <AlertTriangle className="w-5 h-5" />,
    stat: <BarChart3 className="w-5 h-5" />,
    blue: <Info className="w-5 h-5" />,
  };

  return (
    <div className={cn("p-6 rounded-2xl border-l-4 my-8", styles[type as keyof typeof styles] || styles.blue)}>
      <div className="flex items-center gap-3 mb-2">
        {icons[type as keyof typeof icons] || icons.blue}
        <span className="font-bold uppercase tracking-widest text-xs">{label || type}</span>
      </div>
      <div className="text-white/90 leading-relaxed font-medium">
        {content}
      </div>
    </div>
  );
};

export const PullQuote = ({ children }: { children: React.ReactNode }) => (
  <div className="relative my-12 py-10 px-8 bg-zinc-900/30 border-y border-white/5 text-center">
    <Quote className="absolute top-4 left-4 w-10 h-10 text-primary opacity-20" />
    <blockquote className="text-2xl md:text-3xl font-bold tracking-tight text-white leading-tight italic">
      "{children}"
    </blockquote>
    <div className="mt-4 w-12 h-1 bg-primary mx-auto rounded-full" />
  </div>
);

export const StepList = ({ steps }: { steps: { title: string, text: string }[] }) => (
  <div className="space-y-6 my-10">
    {steps.map((step, i) => (
      <div key={i} className="flex gap-6 group">
        <div className="w-10 h-10 rounded-xl bg-zinc-900 border border-white/10 flex items-center justify-center shrink-0 font-bold text-primary group-hover:bg-primary group-hover:text-white transition-all">
          {i + 1}
        </div>
        <div className="space-y-1">
          <h4 className="text-lg font-bold text-white">{step.title}</h4>
          <p className="text-zinc-500 text-sm leading-relaxed">{step.text}</p>
        </div>
      </div>
    ))}
  </div>
);

export const StatGrid = ({ stats }: { stats: { num: string, label: string }[] }) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 my-10">
    {stats.map((stat, i) => (
      <div key={i} className="bg-zinc-900 border border-white/5 rounded-2xl p-6 text-center hover:bg-zinc-800/50 transition-all group">
        <div className="text-3xl font-bold text-white group-hover:text-primary transition-colors">{stat.num}</div>
        <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest mt-1">{stat.label}</div>
      </div>
    ))}
  </div>
);

// --- PREVIEW COMPONENTS ---

export const ArticleHeader = ({ title, description, category, author, date, stats }: any) => (
  <header className="py-20 flex flex-col items-center text-center max-w-4xl mx-auto space-y-6">
    <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full text-primary text-[10px] font-bold uppercase tracking-widest animate-in fade-in slide-in-from-top-4">
      <TrendingUp className="w-3 h-3" />
      {category}
    </div>
    <h1 className="text-4xl md:text-6xl font-extrabold tracking-tighter text-white leading-none animate-in fade-in slide-in-from-bottom-4 duration-500">
      {title}
    </h1>
    <p className="text-xl text-zinc-400 font-medium leading-relaxed max-w-2xl animate-in fade-in slide-in-from-bottom-6 duration-700">
      {description}
    </p>

    <div className="flex items-center gap-6 pt-4 text-sm text-zinc-500 font-medium">
       <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-zinc-800 border border-white/10 flex items-center justify-center font-bold text-[10px]">JD</div>
          {author}
       </div>
       <div className="flex items-center gap-2">
          <Calendar className="w-4 h-4" />
          {date}
       </div>
       <div className="flex items-center gap-2">
          <Clock className="w-4 h-4" />
          12 min read
       </div>
    </div>

    {stats && <StatGrid stats={stats} />}
  </header>
);

export const TableOfContents = () => (
  <div className="hidden lg:block sticky top-32 w-64 h-fit space-y-6 shrink-0">
    <h5 className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">On this page</h5>
    <nav className="space-y-4">
      {['Understanding AI Readiness', 'The GEO Framework', 'Entity Coverage vs Keywords', 'Speakable Schema Implementation', 'Final Verdict'].map((h, i) => (
        <a key={i} className="block text-sm text-zinc-500 hover:text-white transition-all font-medium border-l-2 border-transparent hover:border-primary pl-4">
          {h}
        </a>
      ))}
    </nav>
  </div>
);

export const MidCTA = () => (
    <div className="my-16 p-10 bg-zinc-950 border-2 border-primary/30 rounded-[2.5rem] relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] -z-10 rounded-full group-hover:scale-150 transition-transform duration-700" />
        <div className="relative space-y-6 text-center max-w-md mx-auto">
            <h3 className="text-2xl font-bold text-white tracking-tight">Track Your Brand in AI Search</h3>
            <p className="text-zinc-500 text-sm">Join 2,400+ teams optimizing for the generative era. Start building your visibility infrastructure today.</p>
            <div className="flex gap-4 justify-center">
                <button className="bg-primary text-white font-bold px-8 py-3 rounded-xl text-sm shadow-xl shadow-primary/20">Try It Free</button>
                <button className="bg-white/5 text-white font-bold px-8 py-3 rounded-xl text-sm border border-white/5">View Pricing</button>
            </div>
        </div>
    </div>
);
