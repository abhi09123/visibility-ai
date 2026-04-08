"use client";

import React, { useState, useEffect } from 'react';
import { Layers, ArrowRight, AlertTriangle, CheckCircle2, Link2, Target, BrainCircuit, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import { supabase } from '@/lib/supabase/client';
import { useWorkspace } from '@/lib/workspace/context';
import { analyzeTopicalAuthority, buildLinkGraph, detectSearchIntent, type LinkEdge } from '@/lib/ai/semanticEngine';
import Link from 'next/link';

export default function AuthorityDashboard() {
  const { workspaceId } = useWorkspace();
  const [loading, setLoading] = useState(true);
  const [pillars, setPillars] = useState<{ slug: string; title: string; clusterCount: number }[]>([]);
  const [orphans, setOrphans] = useState<{ title: string; slug: string }[]>([]);
  const [gaps, setGaps] = useState<{ suggestedTopic: string; reason: string; parentPillar?: string }[]>([]);
  const [authorityScore, setAuthorityScore] = useState(0);
  const [linkGraph, setLinkGraph] = useState<LinkEdge[]>([]);
  const [intentDist, setIntentDist] = useState<Record<string, number>>({});
  const [totalArticles, setTotalArticles] = useState(0);

  useEffect(() => {
    if (!workspaceId) return;
    async function load() {
      const [authority, edges] = await Promise.all([
        analyzeTopicalAuthority(workspaceId),
        buildLinkGraph(workspaceId),
      ]);

      setPillars(authority.pillars);
      setOrphans(authority.orphanClusters as any);
      setGaps(authority.gaps);
      setAuthorityScore(authority.authorityScore);
      setLinkGraph(edges);

      // Intent distribution
      const { data: articles } = await supabase
        .from('articles')
        .select('title, content, status')
        .eq('workspace_id', workspaceId)
        .eq('status', 'Published');

      if (articles) {
        setTotalArticles(articles.length);
        const dist: Record<string, number> = {};
        for (const a of articles) {
          const intent = detectSearchIntent(a.content?.slice(0, 2000) || '', a.title);
          dist[intent] = (dist[intent] || 0) + 1;
        }
        setIntentDist(dist);
      }

      setLoading(false);
    }
    load();
  }, [workspaceId]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 gap-4">
        <Loader2 className="w-10 h-10 text-primary animate-spin" />
        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground italic">Analyzing Topical Authority...</p>
      </div>
    );
  }

  const intentColors: Record<string, string> = {
    Informational: 'bg-blue-500',
    Commercial: 'bg-amber-500',
    Transactional: 'bg-emerald-500',
    Navigational: 'bg-purple-500',
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tight text-foreground italic uppercase">Topical Authority</h1>
          <p className="text-muted-foreground font-medium italic">Semantic coverage, link graph, and content gap analysis.</p>
        </div>
      </section>

      {/* Score + Stats Row */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        {/* Authority Score */}
        <div className="bg-card border border-border/40 rounded-3xl p-8 text-center space-y-3">
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest italic">Authority Score</p>
          <div className="relative w-24 h-24 mx-auto">
            <svg className="w-24 h-24 -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="8" className="text-secondary" />
              <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="8"
                className="text-primary"
                strokeDasharray={`${authorityScore * 2.64} 264`}
                strokeLinecap="round"
              />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-2xl font-black text-foreground">{authorityScore}</span>
          </div>
          <p className="text-[9px] text-muted-foreground italic">out of 100</p>
        </div>

        {/* Total Articles */}
        <div className="bg-card border border-border/40 rounded-3xl p-8 text-center space-y-3">
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest italic">Published</p>
          <p className="text-4xl font-black text-foreground">{totalArticles}</p>
          <p className="text-[9px] text-muted-foreground italic">articles</p>
        </div>

        {/* Pillar Pages */}
        <div className="bg-card border border-border/40 rounded-3xl p-8 text-center space-y-3">
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest italic">Pillar Pages</p>
          <p className="text-4xl font-black text-foreground">{pillars.length}</p>
          <p className="text-[9px] text-muted-foreground italic">authority hubs</p>
        </div>

        {/* Internal Links */}
        <div className="bg-card border border-border/40 rounded-3xl p-8 text-center space-y-3">
          <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest italic">Internal Links</p>
          <p className="text-4xl font-black text-foreground">{linkGraph.length}</p>
          <p className="text-[9px] text-muted-foreground italic">cross-article connections</p>
        </div>
      </div>

      {/* Search Intent Distribution */}
      <div className="bg-card border border-border/40 rounded-3xl p-8 space-y-6">
        <div className="flex items-center gap-2">
          <Target className="w-4 h-4 text-primary" />
          <h2 className="text-sm font-black text-foreground uppercase italic tracking-wide">Search Intent Clustering</h2>
        </div>
        {totalArticles > 0 ? (
          <div className="space-y-4">
            {Object.entries(intentDist).sort((a, b) => b[1] - a[1]).map(([intent, count]) => (
              <div key={intent} className="flex items-center gap-4">
                <span className="text-xs font-bold text-muted-foreground w-28">{intent}</span>
                <div className="flex-1 h-3 bg-secondary rounded-full overflow-hidden">
                  <div
                    className={cn("h-full rounded-full transition-all", intentColors[intent] || 'bg-zinc-500')}
                    style={{ width: `${(count / totalArticles) * 100}%` }}
                  />
                </div>
                <span className="text-xs font-black text-foreground w-12 text-right">{count} <span className="text-muted-foreground font-medium">({Math.round((count / totalArticles) * 100)}%)</span></span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground italic">No published articles yet.</p>
        )}
      </div>

      {/* Pillar-Cluster Map */}
      <div className="bg-card border border-border/40 rounded-3xl p-8 space-y-6">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-primary" />
          <h2 className="text-sm font-black text-foreground uppercase italic tracking-wide">Pillar-Cluster Map</h2>
        </div>
        {pillars.length > 0 ? (
          <div className="space-y-4">
            {pillars.map(p => (
              <div key={p.slug} className="flex items-center gap-4 p-4 rounded-2xl bg-secondary/30 border border-border/20">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <BrainCircuit className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <Link href={`/pub/${workspaceId}/${p.slug}`} className="text-sm font-bold text-foreground hover:text-primary transition-colors truncate block">
                    {p.title}
                  </Link>
                  <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-widest italic">
                    {p.clusterCount} cluster post{p.clusterCount !== 1 ? 's' : ''}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  {[1, 2, 3].map(i => (
                    <div key={i} className={cn("w-2.5 h-2.5 rounded-full", i <= p.clusterCount ? "bg-primary" : "bg-secondary border border-border/40")} />
                  ))}
                </div>
                {p.clusterCount < 3 && (
                  <span className="text-[9px] font-bold text-amber-500 uppercase tracking-widest">Needs more</span>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground italic">No pillar pages yet. Create one in Article Forge.</p>
        )}
      </div>

      {/* Internal Link Graph */}
      {linkGraph.length > 0 && (
        <div className="bg-card border border-border/40 rounded-3xl p-8 space-y-6">
          <div className="flex items-center gap-2">
            <Link2 className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-black text-foreground uppercase italic tracking-wide">Internal Link Graph</h2>
          </div>
          <div className="space-y-2">
            {linkGraph.map((edge, i) => (
              <div key={i} className="flex items-center gap-3 text-xs py-2 px-4 rounded-xl bg-secondary/20">
                <span className="font-bold text-foreground truncate max-w-[200px]">{edge.from}</span>
                <ArrowRight className="w-3 h-3 text-primary shrink-0" />
                <span className="font-bold text-foreground truncate max-w-[200px]">{edge.to}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Orphan Clusters */}
      {orphans.length > 0 && (
        <div className="bg-card border border-amber-500/20 rounded-3xl p-8 space-y-6">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <h2 className="text-sm font-black text-foreground uppercase italic tracking-wide">Orphan Clusters</h2>
            <span className="text-[9px] font-bold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-full">{orphans.length} unlinked</span>
          </div>
          <p className="text-xs text-muted-foreground">These cluster posts have no parent pillar page. Link them for topical authority.</p>
          <div className="space-y-2">
            {orphans.map((o, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/20">
                <span className="text-sm font-bold text-foreground truncate flex-1">{o.title}</span>
                <Link href={`/articles/edit/${o.slug}`} className="text-[9px] font-bold text-primary uppercase tracking-widest hover:underline">Fix</Link>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Content Gaps */}
      {gaps.length > 0 && (
        <div className="bg-card border border-border/40 rounded-3xl p-8 space-y-6">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-primary" />
            <h2 className="text-sm font-black text-foreground uppercase italic tracking-wide">Content Gap Suggestions</h2>
          </div>
          <div className="space-y-3">
            {gaps.map((gap, i) => (
              <div key={i} className="p-4 rounded-2xl bg-secondary/20 border border-border/20 space-y-2">
                <p className="text-sm font-bold text-foreground">{gap.suggestedTopic}</p>
                <p className="text-xs text-muted-foreground">{gap.reason}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
