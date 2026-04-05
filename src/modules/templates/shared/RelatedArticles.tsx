"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import type { Article, WorkspaceConfig } from './types';

interface RelatedArticlesProps {
  currentArticle: Article;
  workspace: WorkspaceConfig;
  workspaceId: string;
}

export default function RelatedArticles({ currentArticle, workspace, workspaceId }: RelatedArticlesProps) {
  const [articles, setArticles] = useState<Article[]>([]);

  useEffect(() => {
    async function fetch() {
      // Try same category first
      const { data } = await supabase
        .from('articles')
        .select('id, title, slug, description, category, published_at, reading_time')
        .eq('workspace_id', workspaceId)
        .neq('slug', currentArticle.slug)
        .order('published_at', { ascending: false })
        .limit(6);

      if (data) {
        // Prioritize same category, then fill with others
        const sameCategory = data.filter((a: Article) => a.category === currentArticle.category);
        const others = data.filter((a: Article) => a.category !== currentArticle.category);
        setArticles([...sameCategory, ...others].slice(0, 3));
      }
    }
    fetch();
  }, [currentArticle.slug, currentArticle.category, workspaceId]);

  if (articles.length === 0) return null;

  return (
    <div className="mt-20 pt-12 border-t border-zinc-200">
      <h3 className="text-lg font-bold text-zinc-900 mb-8">Continue Reading</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {articles.map((article: Article) => (
          <Link
            key={article.id}
            href={`/pub/${workspaceId}/${article.slug}`}
            className="group block"
          >
            <span
              className="text-[10px] font-bold uppercase tracking-widest"
              style={{ color: workspace.brand_color }}
            >
              {article.category}
            </span>
            <h4 className="text-base font-bold text-zinc-900 mt-2 leading-snug group-hover:text-[var(--brand-primary)] transition-colors line-clamp-2">
              {article.title}
            </h4>
            <p className="text-sm text-zinc-500 mt-2 line-clamp-2 leading-relaxed">
              {article.description}
            </p>
            <div className="flex items-center gap-1.5 mt-3 text-xs font-bold text-zinc-400 group-hover:gap-3 transition-all">
              Read more
              <ArrowRight className="w-3 h-3" />
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
