"use client";

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ChevronLeft } from 'lucide-react';
import type { TemplateArticlePageProps } from '@/modules/templates/shared/types';
import ArticleRenderer from '@/modules/templates/shared/ArticleRenderer';
import MinimalLayout from './Layout';

export default function MinimalArticlePage({ workspace, article, workspaceId }: TemplateArticlePageProps) {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (h > 0) setScrollProgress((window.scrollY / h) * 100);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <MinimalLayout workspace={workspace}>
      {/* Thin progress line */}
      <div
        className="fixed top-16 left-0 h-px z-[60] transition-all duration-300"
        style={{ width: `${scrollProgress}%`, backgroundColor: workspace.brand_color }}
      />

      <div className="pb-32">
        <Link
          href={`/pub/${workspaceId}`}
          className="inline-flex items-center gap-1.5 text-sm text-zinc-400 hover:text-zinc-900 transition-colors mb-16"
        >
          <ChevronLeft className="w-4 h-4" />
          Back
        </Link>

        {/* Article Header — Clean, typographic */}
        <header className="mb-16 space-y-6">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-zinc-400">
            <span className="font-medium" style={{ color: workspace.brand_color }}>
              {article.category}
            </span>
            <span className="w-1 h-1 bg-zinc-300 rounded-full" />
            <span>
              {new Date(article.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
            </span>
            <span className="w-1 h-1 bg-zinc-300 rounded-full" />
            <span>{article.reading_time}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 leading-[1.15]">
            {article.title}
          </h1>

          <p className="text-xl text-zinc-500 leading-relaxed">
            {article.description}
          </p>

          <div className="flex items-center gap-3 pt-4 border-t border-zinc-100">
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
              style={{ backgroundColor: workspace.brand_color }}
            >
              {workspace.brand_name.charAt(0)}
            </div>
            <span className="text-sm font-medium text-zinc-700">{workspace.brand_name}</span>
          </div>
        </header>

        {/* Body — Maximum readability */}
        <article className="prose prose-zinc prose-lg prose-p:text-zinc-600 prose-p:leading-[1.8] prose-h2:text-2xl prose-h2:font-bold prose-h2:tracking-tight prose-h2:mt-16 prose-h2:mb-6 max-w-none">
          <ArticleRenderer content={article.content} workspace={workspace} article={article} />
        </article>

        {/* End */}
        <div className="mt-20 pt-8 border-t border-zinc-100 text-center">
          <Link
            href={`/pub/${workspaceId}`}
            className="text-sm text-zinc-400 hover:text-[var(--brand-primary)] transition-colors"
          >
            ← Read more articles
          </Link>
        </div>
      </div>
    </MinimalLayout>
  );
}
