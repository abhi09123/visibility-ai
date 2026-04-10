import React from 'react';
import Link from 'next/link';
import type { TemplateArticlePageProps } from '@/modules/templates/shared/types';
import ArticleRenderer from '@/modules/templates/shared/ArticleRenderer';
import ArticleHead from '@/modules/templates/shared/ArticleHead';
import RelatedArticles from '@/modules/templates/shared/RelatedArticles';
import Breadcrumb from '@/modules/templates/shared/Breadcrumb';
import PillarClusterBanner from '@/modules/templates/shared/PillarClusterBanner';
import AuthorCard from '@/modules/templates/shared/AuthorCard';
import { ScrollProgress } from '@/modules/templates/shared/ScrollProgress';
import { parseArticleContent } from '@/modules/templates/shared/frontmatter';
import MinimalLayout from './Layout';

export default function MinimalArticlePage({ workspace, article, workspaceId, domain }: TemplateArticlePageProps) {
  const parsed = parseArticleContent(article.content);

  return (
    <MinimalLayout workspace={workspace}>
      <ArticleHead article={article} workspace={workspace} frontmatter={parsed.frontmatter} jsonLdSchemas={parsed.jsonLdSchemas} />
      <ScrollProgress color={workspace.brand_color} />

      <div className="pb-32">
        <Breadcrumb workspaceId={workspaceId} brandName={workspace.brand_name} category={article.category} articleTitle={article.title} brandColor={workspace.brand_color} />

        <header className="mb-16 space-y-6">
          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs text-zinc-400">
            <span className="font-medium" style={{ color: workspace.brand_color }}>{article.category}</span>
            <span className="w-1 h-1 bg-zinc-300 rounded-full" />
            <span>{new Date(article.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
            <span className="w-1 h-1 bg-zinc-300 rounded-full" />
            <span>{article.reading_time}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 leading-[1.15]" data-speakable="true">
            {article.title}
          </h1>

          <p className="text-xl text-zinc-500 leading-relaxed">{article.description}</p>

          <div className="flex items-center gap-3 pt-4 border-t border-zinc-100">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{ backgroundColor: workspace.brand_color }}>
              {workspace.brand_name.charAt(0)}
            </div>
            <span className="text-sm font-medium text-zinc-700">{workspace.brand_name}</span>
          </div>
        </header>

        <article className="prose prose-zinc prose-lg prose-p:text-zinc-600 prose-p:leading-[1.8] prose-h2:text-2xl prose-h2:font-bold prose-h2:tracking-tight max-w-none">
          <PillarClusterBanner article={article} workspace={workspace} workspaceId={workspaceId} domain={domain} />
          <ArticleRenderer content={parsed.body} workspace={workspace} article={article} />
          <AuthorCard workspace={workspace} />
          <RelatedArticles currentArticle={article} workspace={workspace} workspaceId={workspaceId} domain={domain} />
        </article>

        <div className="mt-20 pt-8 border-t border-zinc-100 flex items-center justify-between">
          <Link href={domain ? '/' : `/pub/${workspaceId}`} className="text-sm text-zinc-400 hover:text-zinc-900 transition-colors">
            ← Read more articles
          </Link>
          <div className="flex items-center gap-3">
            <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`https://${domain || 'gustoov.com'}/${article.slug}`)}&text=${encodeURIComponent(article.title)}`} target="_blank" rel="noopener noreferrer" className="text-xs text-zinc-400 hover:text-zinc-900 transition-colors">Share on X</a>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://${domain || 'gustoov.com'}/${article.slug}`)}`} target="_blank" rel="noopener noreferrer" className="text-xs text-zinc-400 hover:text-zinc-900 transition-colors">Share on LinkedIn</a>
          </div>
        </div>
      </div>
    </MinimalLayout>
  );
}
