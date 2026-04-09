"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { ChevronLeft, Clock, Share2 } from 'lucide-react';
import type { TemplateArticlePageProps } from '@/modules/templates/shared/types';
import ArticleRenderer from '@/modules/templates/shared/ArticleRenderer';
import ArticleHead from '@/modules/templates/shared/ArticleHead';
import RelatedArticles from '@/modules/templates/shared/RelatedArticles';
import Breadcrumb from '@/modules/templates/shared/Breadcrumb';
import PillarClusterBanner from '@/modules/templates/shared/PillarClusterBanner';
import AuthorCard from '@/modules/templates/shared/AuthorCard';
import { parseArticleContent } from '@/modules/templates/shared/frontmatter';
import MagazineLayout from './Layout';

export default function MagazineArticlePage({ workspace, article, workspaceId }: TemplateArticlePageProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const parsed = useMemo(() => parseArticleContent(article.content), [article.content]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0) setScrollProgress((window.scrollY / h) * 100);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <MagazineLayout workspace={workspace}>
      {/* SEO Head */}
      <ArticleHead article={article} workspace={workspace} frontmatter={parsed.frontmatter} jsonLdSchemas={parsed.jsonLdSchemas} />

      {/* Progress */}
      <div
        className="fixed top-16 left-0 h-0.5 z-[60] transition-all duration-300"
        style={{ width: `${scrollProgress}%`, backgroundColor: workspace.brand_color }}
      />

      {/* Full-bleed Hero Banner */}
      <div className="-mx-6 -mt-12 mb-8 sm:mb-16">
        <div className="relative bg-zinc-900 aspect-[4/3] sm:aspect-[16/7] lg:aspect-[21/7] flex items-end overflow-hidden">
          {article.cover_image ? (
            article.cover_image.startsWith('data:') ? (
              <div className="absolute inset-0" style={{ background: `url('${article.cover_image}') center/cover no-repeat` }} />
            ) : (
              <img src={article.cover_image} alt={article.cover_image_alt || article.title} className="absolute inset-0 w-full h-full object-cover" />
            )
          ) : (
            <div className="absolute inset-0" style={{ backgroundColor: workspace.brand_color }} />
          )}
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-zinc-900 to-transparent z-10" />
          <div className="relative z-20 max-w-4xl mx-auto px-6 pb-8 sm:pb-16 w-full space-y-3 sm:space-y-4">
            <Breadcrumb
              workspaceId={workspaceId}
              brandName={workspace.brand_name}
              category={article.category}
              articleTitle={article.title}
              brandColor={workspace.brand_color}
            />
            <span
              className="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest text-white"
              style={{ backgroundColor: workspace.brand_color }}
            >
              {article.category}
            </span>
            <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              {article.title}
            </h1>
            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed hidden sm:block">{article.description}</p>

            <div className="flex flex-wrap items-center gap-4 sm:gap-8 pt-4 sm:pt-6">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm"
                  style={{ backgroundColor: workspace.brand_color }}
                >
                  {workspace.brand_name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{workspace.brand_name}</p>
                  <p className="text-xs text-zinc-500">
                    {new Date(article.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Clock className="w-3.5 h-3.5" />
                {article.reading_time}
              </div>
              <button className="sm:ml-auto p-2.5 rounded-full bg-white/10 hover:bg-white/20 transition-colors text-white hidden sm:block">
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Article Body — Centered, no sidebar, immersive */}
      <article className="max-w-3xl mx-auto pb-40">
        <div className="prose prose-zinc lg:prose-lg prose-h2:text-3xl prose-h2:font-bold prose-p:text-zinc-600 prose-p:leading-relaxed max-w-none">
          <PillarClusterBanner article={article} workspace={workspace} workspaceId={workspaceId} />

          <ArticleRenderer content={parsed.body} workspace={workspace} article={article} />

          <AuthorCard workspace={workspace} />

          <RelatedArticles currentArticle={article} workspace={workspace} workspaceId={workspaceId} />
        </div>

        {/* Article Footer */}
        <div className="mt-20 pt-10 border-t border-zinc-200 flex items-center justify-between">
          <Link
            href={`/pub/${workspaceId}`}
            className="text-sm font-bold hover:text-[var(--brand-primary)] transition-colors flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to all articles
          </Link>
          <button
            className="text-white px-5 py-2.5 rounded-full text-xs font-bold transition-all"
            style={{ backgroundColor: workspace.brand_color }}
          >
            Share this article
          </button>
        </div>
      </article>
    </MagazineLayout>
  );
}
