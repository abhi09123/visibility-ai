import React from 'react';
import { cn } from '@/lib/utils';
import type { TemplateArticlePageProps } from '@/modules/templates/shared/types';
import ArticleRenderer from '@/modules/templates/shared/ArticleRenderer';
import ArticleHead from '@/modules/templates/shared/ArticleHead';
import RelatedArticles from '@/modules/templates/shared/RelatedArticles';
import Breadcrumb from '@/modules/templates/shared/Breadcrumb';
import PillarClusterBanner from '@/modules/templates/shared/PillarClusterBanner';
import AuthorCard from '@/modules/templates/shared/AuthorCard';
import { ScrollProgress } from '@/modules/templates/shared/ScrollProgress';
import { parseArticleContent } from '@/modules/templates/shared/frontmatter';
import EditorialLayout from './Layout';

export default function EditorialArticlePage({ workspace, article, workspaceId, domain }: TemplateArticlePageProps) {
  const parsed = parseArticleContent(article.content);
  const headings = (parsed.body.match(/^##\s+(.+)$/gm) || []).map(h => h.replace(/^##\s+/, ''));

  return (
    <EditorialLayout workspace={workspace}>
      <ArticleHead article={article} workspace={workspace} frontmatter={parsed.frontmatter} jsonLdSchemas={parsed.jsonLdSchemas} />
      <ScrollProgress color={workspace.brand_color} />

      <div className="w-full py-12 px-6">
        <Breadcrumb
          workspaceId={workspaceId}
          brandName={workspace.brand_name}
          category={article.category}
          articleTitle={article.title}
          brandColor={workspace.brand_color}
        />

        <header className="space-y-10 mb-20 border-b border-zinc-100 pb-20">
          <div className="space-y-6">
            <span className="px-4 py-1.5 bg-zinc-100 rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-900">
              {article.category}
            </span>
            <h1 className="text-5xl md:text-6xl font-black tracking-tight text-zinc-950 leading-[1.1]" data-speakable="true">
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
                <p className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mt-1 italic">Published Content</p>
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

        <div className="flex flex-col lg:flex-row gap-16">
          <aside className="lg:w-64 shrink-0 hidden lg:block h-fit sticky top-32">
            <h3 className="text-[10px] font-black text-zinc-400 uppercase tracking-widest mb-6 px-4">In this guide</h3>
            <nav className="space-y-3">
              {(headings.length > 0 ? headings.slice(0, 8) : ['Introduction', 'Key Concepts', 'Implementation', 'Best Practices', 'FAQs']).map((heading, i) => (
                <div
                  key={i}
                  className={cn(
                    "text-xs font-black px-4 py-2 rounded-xl border border-transparent",
                    i === 0 ? "bg-zinc-100 text-zinc-900 border-zinc-200" : "text-zinc-500"
                  )}
                >
                  {heading}
                </div>
              ))}
            </nav>
          </aside>

          <div className="max-w-none flex-1 pb-40">
            <PillarClusterBanner article={article} workspace={workspace} workspaceId={workspaceId} domain={domain} />
            <ArticleRenderer content={parsed.body} workspace={workspace} article={article} />
            <AuthorCard workspace={workspace} />
            <RelatedArticles currentArticle={article} workspace={workspace} workspaceId={workspaceId} domain={domain} />
          </div>
        </div>
      </div>
    </EditorialLayout>
  );
}
