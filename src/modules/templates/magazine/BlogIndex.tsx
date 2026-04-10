"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Clock, Rocket } from 'lucide-react';
import type { TemplateBlogIndexProps, Article } from '@/modules/templates/shared/types';
import { TagPills, TagFilter, filterByTag } from '@/modules/templates/shared/Tags';
import { usePagination } from '@/modules/templates/shared/usePagination';
import LoadMoreButton from '@/modules/templates/shared/LoadMore';
import { useBlogUrl } from '@/modules/templates/shared/blogUrl';
import MagazineLayout from './Layout';

export default function MagazineBlogIndex({ workspace, articles, workspaceId, domain }: TemplateBlogIndexProps) {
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

  const featured = filtered[0];
  const secondary = filtered.slice(1, 3);
  const rest = filtered.slice(3);
  const { visible: visibleRest, hasMore, remaining, loadMore } = usePagination(rest);
  const { article: articleUrl, useAnchor } = useBlogUrl(workspaceId, domain);
  const ArticleLink = ({ href, slug, className, children }: { href: string; slug: string; className?: string; children: React.ReactNode }) =>
    useAnchor
      ? <a href={href} className={className}>{children}</a>
      : <Link href={href} className={className}>{children}</Link>;

  return (
    <MagazineLayout workspace={workspace} onSearch={setSearchQuery}>
      <div className="space-y-16">

        {/* Tag Filter */}
        {articles.length > 0 && (
          <TagFilter articles={articles} activeTag={activeTag} onTagChange={setActiveTag} brandColor={workspace.brand_color} />
        )}

        {/* Hero Grid */}
        {filtered.length > 0 ? (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <ArticleLink href={articleUrl(featured.slug)} slug={featured.slug} className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-zinc-900 aspect-[4/3] flex items-end p-6 sm:p-10 text-white">
              {featured.cover_image ? (
                featured.cover_image.startsWith('data:') ? (
                  <img src={featured.cover_image} alt={featured.cover_image_alt || featured.title} className="absolute inset-0 w-full h-full object-cover" />
                ) : (
                  <img src={featured.cover_image} alt={featured.cover_image_alt || featured.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                )
              ) : (
                <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-700" style={{ backgroundColor: workspace.brand_color }} role="img" aria-label={featured.title} />
              )}
              <div className="absolute inset-x-0 bottom-0 h-3/4 bg-gradient-to-t from-black/90 to-transparent z-10" />
              <div className="relative z-20 space-y-3">
                <span className="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest" style={{ backgroundColor: workspace.brand_color }}>
                  {featured.category}
                </span>
                <h2 className="text-xl sm:text-3xl font-bold tracking-tight leading-tight">{featured.title}</h2>
                <p className="text-zinc-400 text-sm line-clamp-2 hidden sm:block">{featured.description}</p>
                <div className="flex items-center gap-4 pt-2 text-xs text-zinc-500">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{featured.reading_time}</span>
                </div>
              </div>
            </ArticleLink>

            <div className="grid grid-rows-2 gap-6">
              {secondary.map((article: Article) => (
                <ArticleLink key={article.id} href={articleUrl(article.slug)} slug={article.slug} className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-zinc-200 flex items-end p-5 sm:p-8 text-zinc-900">
                  {article.cover_image ? (
                    article.cover_image.startsWith('data:') ? (
                      <img src={article.cover_image} alt={article.cover_image_alt || article.title} className="absolute inset-0 w-full h-full object-cover" />
                    ) : (
                      <img src={article.cover_image} alt={article.cover_image_alt || article.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                    )
                  ) : (
                    <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-700" style={{ backgroundColor: workspace.brand_color }} role="img" aria-label={article.title} />
                  )}
                  <div className="relative z-10 space-y-2">
                    <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-500">{article.category}</span>
                    <h3 className="text-base sm:text-xl font-bold tracking-tight leading-snug group-hover:text-[var(--brand-primary)] transition-colors">{article.title}</h3>
                    <div className="flex items-center gap-3 text-xs text-zinc-500">
                      <span>{new Date(article.published_at).toLocaleDateString()}</span>
                      <span className="w-1 h-1 bg-zinc-400 rounded-full" />
                      <span>{article.reading_time}</span>
                    </div>
                  </div>
                </ArticleLink>
              ))}
              {secondary.length < 2 && (
                <div className="rounded-3xl bg-zinc-100 border-2 border-dashed border-zinc-200 flex items-center justify-center">
                  <p className="text-sm text-zinc-400 font-medium">More coming soon</p>
                </div>
              )}
            </div>
          </section>
        ) : (
          <div className="py-32 bg-white rounded-3xl border-2 border-dashed border-zinc-200 flex flex-col items-center justify-center text-center px-6">
            <Rocket className="w-12 h-12 text-zinc-200 mb-6" />
            <h2 className="text-2xl font-bold text-zinc-900 mb-2">No Articles Yet</h2>
            <p className="text-sm text-zinc-400 max-w-sm">Publish your first article to see it here.</p>
          </div>
        )}

        {rest.length > 0 && (
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-bold text-zinc-900 shrink-0">Latest Stories</h2>
            <div className="h-px flex-1 bg-zinc-200" />
          </div>
        )}

        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {visibleRest.map((article: Article) => (
            <ArticleLink key={article.id} href={articleUrl(article.slug)} slug={article.slug} className="group bg-white rounded-2xl overflow-hidden border border-zinc-100 hover:border-zinc-300 hover:shadow-lg transition-all">
              <div className="aspect-[16/9] bg-zinc-100 relative overflow-hidden">
                {article.cover_image ? (
                  article.cover_image.startsWith('data:') ? (
                    <img src={article.cover_image} alt={article.cover_image_alt || article.title} className="absolute inset-0 w-full h-full object-cover" />
                  ) : (
                    <img src={article.cover_image} alt={article.cover_image_alt || article.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  )
                ) : (
                  <div className="absolute inset-0 group-hover:scale-105 transition-transform duration-500" style={{ backgroundColor: workspace.brand_color }} role="img" aria-label={article.title} />
                )}
                <div className="absolute top-3 left-3">
                  <span className="px-2.5 py-1 bg-white/90 backdrop-blur rounded-full text-[9px] font-bold uppercase tracking-widest text-zinc-700">{article.category}</span>
                </div>
              </div>
              <div className="p-6 space-y-3">
                <h3 className="text-base font-bold text-zinc-900 leading-snug group-hover:text-[var(--brand-primary)] transition-colors line-clamp-2">{article.title}</h3>
                <p className="text-sm text-zinc-500 line-clamp-2 leading-relaxed">{article.description}</p>
                <TagPills tags={article.tags} brandColor={workspace.brand_color} />
                <div className="flex items-center justify-between pt-2">
                  <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest">{new Date(article.published_at).toLocaleDateString()}</span>
                  <ArrowUpRight className="w-4 h-4 text-zinc-400 group-hover:text-[var(--brand-primary)] transition-colors" />
                </div>
              </div>
            </ArticleLink>
          ))}
        </section>

        <LoadMoreButton hasMore={hasMore} remaining={remaining} onClick={loadMore} brandColor={workspace.brand_color} />
      </div>
    </MagazineLayout>
  );
}
