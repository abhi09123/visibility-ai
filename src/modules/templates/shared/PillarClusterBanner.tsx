"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { BookOpen, ArrowRight, Layers } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { useBlogUrl } from './blogUrl';
import type { Article, WorkspaceConfig } from './types';

interface PillarClusterBannerProps {
  article: Article;
  workspace: WorkspaceConfig;
  workspaceId: string;
  domain?: string;
}

/**
 * Renders two things:
 * 1. On CLUSTER posts: "Part of the [Pillar Title] Guide" banner linking to parent
 * 2. On PILLAR pages: "Topics in this guide" section listing all cluster posts
 */
export default function PillarClusterBanner({ article, workspace, workspaceId, domain }: PillarClusterBannerProps) {
  const [pillarArticle, setPillarArticle] = useState<Article | null>(null);
  const [clusterArticles, setClusterArticles] = useState<Article[]>([]);
  const { article: articleUrl } = useBlogUrl(workspaceId, domain);

  useEffect(() => {
    async function fetch() {
      // If this is a cluster post, fetch its parent pillar
      if (article.cluster_parent_slug) {
        const { data } = await supabase
          .from('articles')
          .select('*')
          .eq('slug', article.cluster_parent_slug)
          .single();
        if (data) setPillarArticle(data as Article);
      }

      // If this is a pillar page, fetch all cluster posts linked to it
      if (article.cluster_type === 'Pillar Page') {
        const { data } = await supabase
          .from('articles')
          .select('id, title, slug, description, category, published_at, reading_time')
          .eq('cluster_parent_slug', article.slug)
          .order('published_at', { ascending: true });
        if (data) setClusterArticles(data as Article[]);
      }
    }
    fetch();
  }, [article.slug, article.cluster_parent_slug, article.cluster_type]);

  return (
    <>
      {/* Cluster Post → Link to parent pillar */}
      {pillarArticle && (
        <Link
          href={articleUrl(pillarArticle.slug)}
          className="flex items-center gap-3 my-8 p-4 sm:p-5 rounded-xl border transition-all hover:shadow-md group"
          style={{
            backgroundColor: `${workspace.brand_color}06`,
            borderColor: `${workspace.brand_color}20`,
          }}
        >
          <BookOpen className="w-5 h-5 shrink-0" style={{ color: workspace.brand_color }} />
          <div className="flex-1 min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">Part of the guide</p>
            <p className="text-sm font-bold text-zinc-900 truncate group-hover:text-[var(--brand-primary)] transition-colors">
              {pillarArticle.title}
            </p>
          </div>
          <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-[var(--brand-primary)] transition-colors shrink-0" />
        </Link>
      )}

      {/* Pillar Page → List all cluster posts */}
      {clusterArticles.length > 0 && (
        <div
          className="my-10 p-6 sm:p-8 rounded-2xl border"
          style={{
            backgroundColor: `${workspace.brand_color}04`,
            borderColor: `${workspace.brand_color}15`,
          }}
        >
          <div className="flex items-center gap-2 mb-5">
            <Layers className="w-4 h-4" style={{ color: workspace.brand_color }} />
            <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wide">
              Topics in this guide ({clusterArticles.length})
            </h3>
          </div>
          <div className="space-y-3">
            {clusterArticles.map((cluster: Article, i: number) => (
              <Link
                key={cluster.id}
                href={articleUrl(cluster.slug)}
                className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/80 transition-all group"
              >
                <span className="text-xs font-bold text-zinc-300 w-6 text-center">{i + 1}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-zinc-800 truncate group-hover:text-[var(--brand-primary)] transition-colors">
                    {cluster.title}
                  </p>
                  <p className="text-xs text-zinc-400 truncate">{cluster.description}</p>
                </div>
                <ArrowRight className="w-3.5 h-3.5 text-zinc-300 group-hover:text-[var(--brand-primary)] transition-colors shrink-0" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
