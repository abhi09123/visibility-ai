"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Rocket } from 'lucide-react';
import type { TemplateBlogIndexProps, Article } from '@/modules/templates/shared/types';
import { TagPills, TagFilter, filterByTag } from '@/modules/templates/shared/Tags';
import { usePagination } from '@/modules/templates/shared/usePagination';
import LoadMoreButton from '@/modules/templates/shared/LoadMore';
import { useBlogUrl } from '@/modules/templates/shared/blogUrl';
import MinimalLayout from './Layout';

export default function MinimalBlogIndex({ workspace, articles, workspaceId, domain }: TemplateBlogIndexProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTag, setActiveTag] = useState('');

  const filtered = useMemo(() => {
    let result = articles;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter((a: Article) =>
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q)
      );
    }
    return filterByTag(result, activeTag);
  }, [articles, searchQuery, activeTag]);

  const { visible, hasMore, remaining, loadMore } = usePagination(filtered);
  const { article: articleUrl, useAnchor } = useBlogUrl(workspaceId, domain);

  const handleArticleClick = (e: React.MouseEvent, slug: string) => {
    if (useAnchor) { e.preventDefault(); window.location.href = articleUrl(slug); }
  };

  const ArticleLink = ({ href, slug, className, children }: { href: string; slug: string; className?: string; children: React.ReactNode }) => (
    <Link href={href} className={className} onClick={(e) => handleArticleClick(e, slug)}>{children}</Link>
  );

  return (
    <MinimalLayout workspace={workspace} onSearch={setSearchQuery}>
      <div className="space-y-16">

        <div className="space-y-3">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900">{workspace.brand_name}</h1>
          <p className="text-lg text-zinc-500 leading-relaxed">{workspace.motto}</p>
        </div>

        {articles.length > 0 && (
          <TagFilter articles={articles} activeTag={activeTag} onTagChange={setActiveTag} brandColor={workspace.brand_color} />
        )}

        {visible.length > 0 ? (
          <>
            <div className="divide-y divide-zinc-100">
              {visible.map((article: Article) => (
                <ArticleLink
                  key={article.id}
                  href={articleUrl(article.slug)}
                  slug={article.slug}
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
                  <TagPills tags={article.tags} brandColor={workspace.brand_color} />
                </ArticleLink>
              ))}
            </div>

            <LoadMoreButton hasMore={hasMore} remaining={remaining} onClick={loadMore} brandColor={workspace.brand_color} />
          </>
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
