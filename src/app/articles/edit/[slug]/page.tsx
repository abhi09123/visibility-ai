"use client";

import React, { useState, useEffect, Suspense, lazy, use } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, ArrowLeft, Rocket, Pencil, Eye, CheckCircle2, X, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { supabase } from '@/lib/supabase/client';
import { useWorkspace } from '@/lib/workspace/context';
import { postProcessArticle } from '@/lib/ai/postProcess';
import ContentAudit from '@/modules/templates/shared/ContentAudit';
import ArticleRenderer from '@/modules/templates/shared/ArticleRenderer';
import { MOCK_WORKSPACE } from '@/modules/templates/shared/mock-data';
import type { WorkspaceConfig } from '@/modules/templates/shared/types';

const ArticleEditor = lazy(() => import('@/components/editor/ArticleEditor'));

export default function EditArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const { workspaceId } = useWorkspace();
  const router = useRouter();
  const [article, setArticle] = useState<any>(null);
  const [mdxContent, setMdxContent] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');
  const [workspace, setWorkspace] = useState<WorkspaceConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [isPublishing, setIsPublishing] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'idle'>('idle');
  const [showAutoSaveTooltip, setShowAutoSaveTooltip] = useState(true);

  useEffect(() => {
    async function load() {
      const [{ data: art }, { data: ws }] = await Promise.all([
        supabase.from('articles').select('*').eq('slug', slug).single(),
        supabase.from('workspaces').select('*').eq('id', workspaceId).single(),
      ]);
      if (art) { setArticle(art); setMdxContent(art.content); }
      if (ws) setWorkspace(ws as WorkspaceConfig);
      setLoading(false);
    }
    load();
    const t = setTimeout(() => setShowAutoSaveTooltip(false), 5000);
    return () => clearTimeout(t);
  }, [slug]);

  // Auto-save edits
  useEffect(() => {
    if (!mdxContent || !article) return;
    setSaveStatus('saving');
    const timeout = setTimeout(async () => {
      await supabase.from('articles').update({ content: mdxContent }).eq('slug', slug);
      setSaveStatus('saved');
    }, 2000);
    return () => clearTimeout(timeout);
  }, [mdxContent, slug, article]);

  const [reprocessing, setReprocessing] = useState(false);

  const handleReprocess = async () => {
    if (!mdxContent || !article) return;
    setReprocessing(true);
    const processed = postProcessArticle(mdxContent, { topic: article.title });
    setMdxContent(processed);
    await supabase.from('articles').update({ content: processed }).eq('slug', slug);
    setReprocessing(false);
  };

  const handlePublish = async () => {
    if (!mdxContent) return;
    setIsPublishing(true);
    const { error } = await supabase
      .from('articles')
      .update({ content: mdxContent, status: 'Published', published_at: new Date().toISOString() })
      .eq('slug', slug);
    setIsPublishing(false);
    if (!error) {
      setArticle((a: any) => ({ ...a, status: 'Published' }));
      router.push(`/pub/${workspaceId}/${slug}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Loader2 className="w-12 h-12 text-primary animate-spin" />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-4">
        <p className="text-zinc-500 font-bold">Article not found</p>
        <Link href="/articles" className="bg-white text-black px-6 py-2 rounded-lg font-bold">Back</Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#070708] text-white pb-20">
      {/* Header */}
      <div className="sticky top-0 z-[100] bg-black/80 backdrop-blur-md border-b border-white/5 h-16 flex items-center px-6 justify-between">
        <div className="flex items-center gap-4">
          <Link href="/articles" className="p-2 hover:bg-white/5 rounded-xl transition-all">
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div className="h-8 w-px bg-white/10" />
          <div className="flex flex-col">
            <span className="text-xs font-bold text-white tracking-tight truncate max-w-[300px]">{article.title}</span>
            <span className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
              <CheckCircle2 className={cn("w-3 h-3", article.status === 'Published' ? 'text-emerald-500' : 'text-amber-500')} />
              {article.status || 'Draft'} {saveStatus === 'saving' ? '— Saving...' : saveStatus === 'saved' ? '— Saved' : ''}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex bg-zinc-900 border border-white/10 rounded-xl p-0.5 gap-0.5">
            <button onClick={() => setViewMode('edit')} className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all', viewMode === 'edit' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300')}>
              <Pencil className="w-3.5 h-3.5" /> Edit
            </button>
            <button onClick={() => setViewMode('preview')} className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all', viewMode === 'preview' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300')}>
              <Eye className="w-3.5 h-3.5" /> Preview
            </button>
          </div>
          <button
            onClick={handleReprocess}
            disabled={reprocessing}
            title="Re-inject callouts, TL;DR, CTA and GEO signals"
            className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold text-zinc-400 hover:text-white hover:bg-zinc-800 border border-white/10 transition-all disabled:opacity-50"
          >
            <RefreshCw className={cn('w-3.5 h-3.5', reprocessing && 'animate-spin')} />
            {reprocessing ? 'Processing...' : 'Re-process'}
          </button>
          {article.status !== 'Published' && (
            <button onClick={handlePublish} disabled={isPublishing} className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-xl text-xs font-bold shadow-lg shadow-primary/20 transition-all flex items-center gap-2 disabled:opacity-50">
              {isPublishing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Rocket className="w-4 h-4" />}
              {isPublishing ? 'Publishing...' : 'Publish'}
            </button>
          )}
        </div>
      </div>

      {/* Auto-save tooltip */}
      <AnimatePresence>
        {showAutoSaveTooltip && !loading && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[101] bg-zinc-900 border border-white/10 rounded-xl px-5 py-3 flex items-center gap-3 shadow-2xl"
          >
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-medium text-zinc-300">Your changes are auto-saved every 2 seconds</span>
            <button onClick={() => setShowAutoSaveTooltip(false)} className="text-zinc-600 hover:text-zinc-400 ml-1">
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Content Audit */}
      {mdxContent && (
        <div className="max-w-6xl mx-auto px-6 pt-6">
          <ContentAudit content={mdxContent} topic={article.title} targetWordCount="~2,500 (Standard)" />
        </div>
      )}

      <div className="max-w-6xl mx-auto px-6 py-12">
        {viewMode === 'edit' && mdxContent && (
          <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
            <Suspense fallback={<div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 text-primary animate-spin" /></div>}>
              <ArticleEditor
                markdown={extractBodyForEditor(mdxContent)}
                onChange={(val: string) => {
                  const fm = extractFrontmatter(mdxContent);
                  setMdxContent(fm ? `---\n${fm}\n---\n\n${val}` : val);
                }}
              />
            </Suspense>
          </div>
        )}

        {viewMode === 'preview' && mdxContent && (
          <div className="bg-white rounded-2xl overflow-hidden shadow-xl p-8 sm:p-12">
            <div className="space-y-6 mb-10">
              <span className="px-3 py-1 bg-zinc-100 rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-900">
                {article.category}
              </span>
              <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-900 leading-tight">{article.title}</h1>
              <p className="text-lg text-zinc-500 leading-relaxed">{article.description}</p>
            </div>
            <ArticleRenderer
              content={extractBodyForPreview(mdxContent)}
              workspace={workspace || MOCK_WORKSPACE}
              article={article}
            />
          </div>
        )}
      </div>
    </div>
  );
}

function extractBodyForPreview(content: string): string {
  let text = content;
  // Strip frontmatter — find the closing --- after the opening ---
  if (text.startsWith('---')) {
    const secondDash = text.indexOf('\n---', 3);
    if (secondDash !== -1) {
      text = text.slice(secondDash + 4);
    }
  }
  text = text.replace(/<script[\s\S]*?<\/script>/gi, '');
  text = text.replace(/<\/?section[^>]*>/gi, '');
  text = text.replace(/<div\s+id=["'](summary-section|key-takeaways)["'][^>]*>/gi, '');
  text = text.replace(/\n{3,}/g, '\n\n').trim();
  return text;
}

function extractBodyForEditor(content: string): string {
  let text = extractBodyForPreview(content);
  text = text.replace(/:::callout-\w+\s+[^\n]+\n([\s\S]*?)\n:::/gi, '> $1');
  text = text.replace(/:::pullquote\n([\s\S]*?)\n:::/gi, '> $1');
  text = text.replace(/:::tldr\n([\s\S]*?)\n:::/gi, '**TL;DR:** $1');
  text = text.replace(/:::cta:::/gi, '');
  text = text.replace(/<Callout[^>]*>([\s\S]*?)<\/Callout>/gi, '> $1');
  text = text.replace(/<PullQuote>([\s\S]*?)<\/PullQuote>/gi, '> $1');
  text = text.replace(/<TLDR>([\s\S]*?)<\/TLDR>/gi, '**TL;DR:** $1');
  text = text.replace(/<MidCTA\s*\/>/gi, '');
  text = text.replace(/\n{3,}/g, '\n\n').trim();
  return text;
}

function extractFrontmatter(content: string): string | null {
  if (!content.startsWith('---')) return null;
  const secondDash = content.indexOf('\n---', 3);
  if (secondDash === -1) return null;
  return content.slice(4, secondDash);
}
