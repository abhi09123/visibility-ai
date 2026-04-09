"use client";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, Rocket } from 'lucide-react';
import type { TemplateBlogIndexProps, Article } from '@/modules/templates/shared/types';
import { TagPills, TagFilter, filterByTag } from '@/modules/templates/shared/Tags';
import { usePagination } from '@/modules/templates/shared/usePagination';
import LoadMoreButton from '@/modules/templates/shared/LoadMore';
import { useBlogUrl } from '@/modules/templates/shared/blogUrl';
import EditorialLayout from './Layout';

export default function EditorialBlogIndex({ workspace, articles, workspaceId, domain }: TemplateBlogIndexProps) {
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
  const ArticleLink = ({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) =>
    useAnchor
      ? <a href={href} className={className}>{children}</a>
      : <Link href={href} className={className}>{children}</Link>;

  // DEBUG — remove after testing
  const debugUrl = filtered[0] ? articleUrl(filtered[0].slug) : 'no-articles';

  return (
    <EditorialLayout workspace={workspace} onSearch={setSearchQuery}>
      {/* DEBUG BAR */}
      <div style={{background:'red',color:'white',padding:'8px',fontSize:'11px',fontFamily:'monospace',wordBreak:'break-all'}}>
        domain={domain||'none'} | useAnchor={String(useAnchor)} | link={debugUrl}
      </div>
      <div className="space-y-20">

        {/* Featured Hero */}
        {filtered.length > 0 ? (
          <section className="relative group overflow-hidden rounded-2xl sm:rounded-[2.5rem] bg-zinc-900 aspect-[4/3] sm:aspect-[16/9] lg:aspect-[21/9] flex items-end p-6 sm:p-10 lg:p-12 text-white">
            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/80 to-transparent z-10" />
            <div className="relative z-20 max-w-2xl space-y-4">
              <span
                className="px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest"
                style={{ backgroundColor: workspace.brand_color }}
              >
                Featured Insight
              </span>
              <h1 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
                {filtered[0].title}
              </h1>
              <p className="text-zinc-400 text-base sm:text-lg line-clamp-2 leading-relaxed hidden sm:block">
                {filtered[0].description}
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6">
                <ArticleLink
                  href={articleUrl(filtered[0].slug)}
                  className="bg-white text-black px-8 py-3 rounded-full text-sm font-black hover:opacity-90 transition-all active:scale-95"
                >
                  Read the Guide
                </ArticleLink>
                <div className="flex items-center gap-2 text-xs font-bold text-zinc-400">
                  <Clock className="w-4 h-4" />
                  <span>{filtered[0].reading_time}</span>
                </div>
              </div>
            </div>
          </section>
        ) : (
          <div className="py-32 bg-zinc-50 rounded-[3rem] border-2 border-dashed border-zinc-100 flex flex-col items-center justify-center text-center px-6">
            <Rocket className="w-12 h-12 text-zinc-200 mb-6" />
            <h2 className="text-2xl font-black text-zinc-900 tracking-tight mb-2">No Articles Yet</h2>
            <p className="text-sm font-medium text-zinc-400 max-w-sm">Use the Article Forge to publish your first guide.</p>
          </div>
        )}

        {/* Tag Filter + Category Bar */}
        {articles.length > 0 && (
          <div className="space-y-6">
            <TagFilter articles={articles} activeTag={activeTag} onTagChange={setActiveTag} brandColor={workspace.brand_color} />
            <div className="flex items-center gap-4 sm:gap-10 border-b border-zinc-100 pb-8 overflow-x-auto">
              {['All', ...new Set(filtered.map((a: Article) => a.category))].map((cat: string, i: number) => (
                <span
                  key={cat}
                  className={
                    i === 0
                      ? "text-sm font-black text-black border-b-2 border-black pb-8"
                      : "text-sm font-bold text-zinc-400 hover:text-zinc-900 cursor-pointer transition-colors"
                  }
                >
                  {cat}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Article Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {visible.map((article: Article) => (
            <ArticleLink key={article.id} href={articleUrl(article.slug)} className="group">
              <div className="aspect-[16/10] bg-zinc-100 rounded-[2rem] overflow-hidden mb-6 relative">
                {article.cover_image ? (
                  article.cover_image.startsWith('data:') ? (
                    <div className="absolute inset-0" style={{ background: `url('${article.cover_image}') center/cover no-repeat` }} />
                  ) : (
                    <img src={article.cover_image} alt={article.cover_image_alt || article.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  )
                ) : (
                  <div className="absolute inset-0 bg-zinc-200 group-hover:scale-105 transition-transform duration-700" />
                )}
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-[9px] font-black uppercase tracking-widest text-zinc-900">
                    {article.category}
                  </span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-[10px] font-black text-zinc-400 uppercase tracking-widest">
                  <span>{new Date(article.published_at).toLocaleDateString()}</span>
                  <span className="w-1 h-1 bg-zinc-300 rounded-full" />
                  <span>{article.reading_time}</span>
                </div>
                <h3 className="text-xl font-black text-zinc-900 leading-tight group-hover:text-[var(--brand-primary)] transition-colors">
                  {article.title}
                </h3>
                <p className="text-sm text-zinc-500 leading-relaxed line-clamp-2">
                  {article.description}
                </p>
                <TagPills tags={article.tags} brandColor={workspace.brand_color} />
                <div className="pt-2 flex items-center gap-2 text-xs font-black text-zinc-900 group-hover:gap-4 transition-all">
                  Read Full Insight
                  <ArrowRight className="w-4 h-4" style={{ color: workspace.brand_color }} />
                </div>
              </div>
            </ArticleLink>
          ))}
        </section>

        <LoadMoreButton hasMore={hasMore} remaining={remaining} onClick={loadMore} brandColor={workspace.brand_color} />
      </div>
    </EditorialLayout>
  );
}
