import React from 'react';
import Link from 'next/link';
import { ChevronLeft, Clock } from 'lucide-react';
import type { TemplateArticlePageProps } from '@/modules/templates/shared/types';
import ArticleRenderer from '@/modules/templates/shared/ArticleRenderer';
import ArticleHead from '@/modules/templates/shared/ArticleHead';
import RelatedArticles from '@/modules/templates/shared/RelatedArticles';
import Breadcrumb from '@/modules/templates/shared/Breadcrumb';
import PillarClusterBanner from '@/modules/templates/shared/PillarClusterBanner';
import AuthorCard from '@/modules/templates/shared/AuthorCard';
import { ScrollProgress } from '@/modules/templates/shared/ScrollProgress';
import { parseArticleContent } from '@/modules/templates/shared/frontmatter';
import MagazineLayout from './Layout';

export default function MagazineArticlePage({ workspace, article, workspaceId, domain }: TemplateArticlePageProps) {
  const parsed = parseArticleContent(article.content);

  return (
    <MagazineLayout workspace={workspace}>
      <ArticleHead article={article} workspace={workspace} frontmatter={parsed.frontmatter} jsonLdSchemas={parsed.jsonLdSchemas} />
      <ScrollProgress color={workspace.brand_color} />

      {/* Full-bleed Hero Banner */}
      <div className="-mx-6 -mt-12 mb-8 sm:mb-16">
        <div className="relative bg-zinc-900 aspect-[4/3] sm:aspect-[16/7] lg:aspect-[21/7] flex items-end overflow-hidden">
          {article.cover_image ? (
            article.cover_image.startsWith('data:') ? (
              <img src={article.cover_image} alt={article.cover_image_alt || article.title} className="absolute inset-0 w-full h-full object-cover" />
            ) : (
              <img src={article.cover_image} alt={article.cover_image_alt || article.title} className="absolute inset-0 w-full h-full object-cover" />
            )
          ) : (
            <div className="absolute inset-0" style={{ backgroundColor: workspace.brand_color }} role="img" aria-label={article.title} />
          )}
          <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-zinc-900 to-transparent z-10" />
          <div className="relative z-20 w-full mx-auto px-6 pb-8 sm:pb-16 space-y-3 sm:space-y-4">
            <Breadcrumb workspaceId={workspaceId} brandName={workspace.brand_name} category={article.category} articleTitle={article.title} brandColor={workspace.brand_color} />
            <span className="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-widest text-white" style={{ backgroundColor: workspace.brand_color }}>
              {article.category}
            </span>
            <h1 className="text-2xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white leading-[1.1]" data-speakable="true">
              {article.title}
            </h1>
            <p className="text-base sm:text-lg text-zinc-400 max-w-2xl leading-relaxed hidden sm:block">{article.description}</p>
            <div className="flex flex-wrap items-center gap-4 sm:gap-8 pt-4 sm:pt-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: workspace.brand_color }}>
                  {workspace.brand_name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{workspace.brand_name}</p>
                  <p className="text-xs text-zinc-500">{new Date(article.published_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-zinc-500">
                <Clock className="w-3.5 h-3.5" />
                {article.reading_time}
              </div>
            </div>
          </div>
        </div>
      </div>

      <article className="w-full pb-40 px-2">
        <PillarClusterBanner article={article} workspace={workspace} workspaceId={workspaceId} domain={domain} />
        <ArticleRenderer content={parsed.body} workspace={workspace} article={article} />
        <AuthorCard workspace={workspace} />
        <RelatedArticles currentArticle={article} workspace={workspace} workspaceId={workspaceId} domain={domain} />

        <div className="mt-20 pt-10 border-t border-zinc-200 flex items-center justify-between">
          <Link href={domain ? '/' : `/pub/${workspaceId}`} className="text-sm font-bold hover:text-zinc-900 transition-colors flex items-center gap-2">
            <ChevronLeft className="w-4 h-4" />
            Back to all articles
          </Link>
          <div className="flex items-center gap-3">
            <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(`https://${domain || 'gustoov.com'}/${article.slug}`)}&text=${encodeURIComponent(article.title)}`} target="_blank" rel="noopener noreferrer" className="text-xs font-bold px-4 py-2 rounded-full border border-zinc-200 hover:bg-zinc-50 transition-colors">Share on X</a>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://${domain || 'gustoov.com'}/${article.slug}`)}`} target="_blank" rel="noopener noreferrer" className="text-xs font-bold px-4 py-2 rounded-full border border-zinc-200 hover:bg-zinc-50 transition-colors">Share on LinkedIn</a>
          </div>
        </div>
      </article>
    </MagazineLayout>
  );
}
