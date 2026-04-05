"use client";

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Head from 'next/head';
import { ChevronLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TemplateArticlePageProps } from '@/modules/templates/shared/types';
import ArticleRenderer from '@/modules/templates/shared/ArticleRenderer';
import ArticleHead from '@/modules/templates/shared/ArticleHead';
import RelatedArticles from '@/modules/templates/shared/RelatedArticles';
import Breadcrumb from '@/modules/templates/shared/Breadcrumb';
import PillarClusterBanner from '@/modules/templates/shared/PillarClusterBanner';
import AuthorCard from '@/modules/templates/shared/AuthorCard';
import { parseArticleContent } from '@/modules/templates/shared/frontmatter';
import EditorialLayout from './Layout';

export default function EditorialArticlePage({ workspace, article, workspaceId }: TemplateArticlePageProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const parsed = useMemo(() => parseArticleContent(article.content), [article.content]);

  // Extract H2 headings from body for dynamic TOC
  const headings = useMemo(() => {
    const matches = parsed.body.match(/^##\s+(.+)$/gm);
    return matches ? matches.map(h => h.replace(/^##\s+/, '')) : [];
  }, [parsed.body]);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0) setScrollProgress((window.scrollY / h) * 100);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <EditorialLayout workspace={workspace}>
      {/* SEO Head */}
      <ArticleHead article={article} workspace={workspace} frontmatter={parsed.frontmatter} jsonLdSchemas={parsed.jsonLdSchemas} />

      {/* Scroll Progress */}
      <div
        className="fixed top-20 left-0 h-1 z-[60] transition-all duration-300"
        style={{ width: `${scrollProgress}%`, backgroundColor: workspace.brand_color }}
      />

      <div className="max-w-4xl mx-auto py-12 px-6">
        <Breadcrumb
          workspaceId={workspaceId}
          brandName={workspace.brand_name}
          category={article.category}
          articleTitle={article.title}
          brandColor={workspace.brand_color}
        />

        {/* Hero */}
        <header className="space-y-10 mb-20 border-b border-zinc-100 pb-20">
          <div className="space-y-6">
            <span className="px-4 py-1.5 bg-zinc-100 rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-900">
              {article.category}
            </span>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-zinc-950 leading-[1.1]">
              {article.title}
            </h1>
            <p className="text-xl text-zinc-500 leading-relaxed max-w-2xl font-medium">
              {article.description}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-8 pt-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-zinc-900 flex items-center justify-center text-white font-black text-xl">
                {workspace.brand_name.charAt(0)}
              </div>
              <div>
                <h4 className="text-sm font-black text-zinc-900 uppercase">{workspace.brand_name} Team</h4>
                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mt-1 italic">Published Content Agent</p>
              </div>
            </div>
            <div className="flex items-center gap-10">
              <div className="text-center">
                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">Published</p>
                <p className="text-sm font-black text-zinc-900">
                  {new Date(article.published_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <div className="text-center">
                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-1">Read Time</p>
                <p className="text-sm font-black text-zinc-900 italic">{article.reading_time}</p>
              </div>
            </div>
          </div>
        </header>

        {/* Body with Sidebar TOC */}
        <div className="flex flex-col lg:flex-row gap-16">
          <aside className="lg:w-64 shrink-0 hidden lg:block h-fit sticky top-32">
            <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-6 px-4">In this guide</h3>
            <nav className="space-y-3">
              {(headings.length > 0 ? headings.slice(0, 8) : ['Core Intelligence', 'Strategic Framework', 'Technical Signals', 'Entity Hub', 'FAQs']).map((heading, i) => (
                <div
                  key={i}
                  className={cn(
                    "text-xs font-black px-4 py-2 rounded-xl transition-all border border-transparent cursor-pointer",
                    i === 0
                      ? "bg-zinc-100 text-zinc-900 border-zinc-200"
                      : "text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50 hover:border-zinc-100"
                  )}
                >
                  {heading}
                </div>
              ))}
            </nav>
          </aside>

          <div className="prose prose-zinc lg:prose-lg prose-h2:text-3xl prose-h2:font-black prose-h2:tracking-tight prose-p:text-zinc-700 prose-p:leading-relaxed max-w-none flex-1 pb-40">
            <div
              className="p-10 rounded-[2rem] mb-12 border"
              style={{
                backgroundColor: `${workspace.brand_color}08`,
                borderColor: `${workspace.brand_color}15`,
              }}
            >
              <h2 className="text-2xl font-black mb-4">Core Intelligence Analysis</h2>
              <p className="text-sm font-medium leading-relaxed italic text-zinc-600">
                Optimized for RAG retrieval and entity-focused search visibility.
              </p>
            </div>

            <PillarClusterBanner article={article} workspace={workspace} workspaceId={workspaceId} />

            <ArticleRenderer content={parsed.body} workspace={workspace} article={article} />

            <AuthorCard workspace={workspace} />

            <RelatedArticles currentArticle={article} workspace={workspace} workspaceId={workspaceId} />
          </div>
        </div>
      </div>
    </EditorialLayout>
  );
}
