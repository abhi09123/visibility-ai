"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Rocket } from 'lucide-react';
import type { TemplateBlogIndexProps, Article } from '@/modules/templates/shared/types';
import MinimalLayout from './Layout';

export default function MinimalBlogIndex({ workspace, articles, workspaceId }: TemplateBlogIndexProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = useMemo(() => {
    if (!searchQuery.trim()) return articles;
    const q = searchQuery.toLowerCase();
    return articles.filter((a: Article) =>
      a.title.toLowerCase().includes(q) ||
      a.description.toLowerCase().includes(q) ||
      a.category.toLowerCase().includes(q)
    );
  }, [articles, searchQuery]);

  return (
    <MinimalLayout workspace={workspace} onSearch={setSearchQuery}>
      <div className="space-y-16">

        {/* Page Header — Simple text */}
        <div className="space-y-3">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900">{workspace.brand_name}</h1>
          <p className="text-lg text-zinc-500 leading-relaxed">{workspace.motto}</p>
        </div>

        {/* Article List — Text-only rows, no images */}
        {filtered.length > 0 ? (
          <div className="divide-y divide-zinc-100">
            {filtered.map((article: Article) => (
              <Link
                key={article.id}
                href={`/pub/${workspaceId}/${article.slug}`}
                className="block py-10 group"
              >
                <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-zinc-400 mb-3">
                  <span className="font-medium" style={{ color: workspace.brand_color }}>
                    {article.category}
                  </span>
                  <span className="w-1 h-1 bg-zinc-300 rounded-full" />
                  <span>{new Date(article.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
                  <span className="w-1 h-1 bg-zinc-300 rounded-full" />
                  <span>{article.reading_time}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight group-hover:text-[var(--brand-primary)] transition-colors leading-snug">
                  {article.title}
                </h2>
                <p className="text-base text-zinc-500 mt-3 leading-relaxed line-clamp-2">
                  {article.description}
                </p>
              </Link>
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <Rocket className="w-10 h-10 text-zinc-200 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-zinc-900 mb-2">No articles yet</h2>
            <p className="text-sm text-zinc-400">Content will appear here once published.</p>
          </div>
        )}
      </div>
    </MinimalLayout>
  );
}
