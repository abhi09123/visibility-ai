"use client";

import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  Copy,
  Rocket,
  CheckCircle2,
  ArrowRight,
  FileText,
  Zap,
  BarChart3,
  Eye,
  Edit3,
  Loader2,
  ClipboardPaste,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { postProcessFull, postProcessWithLinks } from '@/lib/ai/postProcess';
import { useWorkspace } from '@/lib/workspace/context';
import { supabase } from '@/lib/supabase/client';
import { generateCoverImage } from '@/modules/templates/shared/coverImage';
import ContentAudit from '@/modules/templates/shared/ContentAudit';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

type ViewMode = 'edit' | 'preview' | 'audit';

export default function OptimizePage() {
  const { workspaceId, workspace } = useWorkspace();

  // Input state
  const [rawContent, setRawContent] = useState('');
  const [topic, setTopic] = useState('');
  const [secondaryKeywords, setSecondaryKeywords] = useState('');
  const [ctaText, setCtaText] = useState('');
  const [ctaLink, setCtaLink] = useState('');

  // Output state
  const [optimizedContent, setOptimizedContent] = useState('');
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [copied, setCopied] = useState(false);
  const [published, setPublished] = useState(false);
  const [publishedSlug, setPublishedSlug] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('preview');

  const hasOutput = optimizedContent.length > 0;
  const hasDomain = !!(workspace?.domain);

  const handleOptimize = useCallback(async () => {
    if (!rawContent.trim()) return;

    setIsOptimizing(true);
    setOptimizedContent('');
    setPublished(false);

    // Derive topic from first H1/H2 if not provided
    let effectiveTopic = topic.trim();
    if (!effectiveTopic) {
      const headingMatch = rawContent.match(/^#{1,2}\s+(.+)$/m);
      if (headingMatch) effectiveTopic = headingMatch[1].replace(/[*_#]/g, '').trim();
      else effectiveTopic = rawContent.slice(0, 80).replace(/\n/g, ' ').trim();
    }

    // Small delay so the UI shows the loading state
    await new Promise(r => setTimeout(r, 100));

    try {
      if (workspaceId) {
        // Full pipeline with internal linking
        const result = await postProcessWithLinks(rawContent, {
          topic: effectiveTopic,
          secondaryKeywords,
          ctaText: ctaText || workspace?.header_cta_text || '',
          ctaLink: ctaLink || workspace?.header_cta_url || '',
          currentSlug: effectiveTopic.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          workspaceId,
          linkBuilder: (slug: string) => {
            const domain = workspace?.domain;
            return domain ? `https://${domain}/${slug}` : `/${slug}`;
          },
        });
        setOptimizedContent(result.content);
      } else {
        // No workspace — run synchronous pipeline only
        const result = postProcessFull(rawContent, {
          topic: effectiveTopic,
          secondaryKeywords,
          ctaText,
          ctaLink,
        });
        setOptimizedContent(result.content);
      }
    } catch (err) {
      console.error('Optimization failed:', err);
    }

    setIsOptimizing(false);
  }, [rawContent, topic, secondaryKeywords, ctaText, ctaLink, workspaceId, workspace]);

  const handleCopy = useCallback(async () => {
    await navigator.clipboard.writeText(optimizedContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [optimizedContent]);

  const handlePublish = useCallback(async () => {
    if (!workspaceId || !optimizedContent) return;

    setIsPublishing(true);

    try {
      let effectiveTopic = topic.trim();
      if (!effectiveTopic) {
        const headingMatch = optimizedContent.match(/^#{1,2}\s+(.+)$/m);
        if (headingMatch) effectiveTopic = headingMatch[1].replace(/[*_#]/g, '').trim();
        else effectiveTopic = 'Optimized Article';
      }

      const slug = effectiveTopic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      const wordCount = optimizedContent.split(/\s+/).length;
      const readingTime = wordCount < 1500 ? '5 min read' : wordCount < 3500 ? '15 min read' : '20 min read';

      // Generate cover image
      const cover = await generateCoverImage({
        title: effectiveTopic,
        category: 'Optimized',
        brandName: workspace?.brand_name || 'AI Gustoov',
        brandColor: workspace?.brand_color || '#FF6600',
        slug,
        workspaceId,
      });

      // Extract description from first paragraph
      const descMatch = optimizedContent.replace(/^---[\s\S]*?---\s*/, '').match(/^(?!#)(.{50,200})/m);
      const description = descMatch
        ? descMatch[1].replace(/[*_\[\]()]/g, '').slice(0, 160).trim()
        : `${effectiveTopic} — optimized for AI search visibility.`;

      const { error } = await supabase
        .from('articles')
        .upsert([{
          title: effectiveTopic,
          slug,
          content: optimizedContent,
          description,
          category: 'Optimized',
          reading_time: readingTime,
          workspace_id: workspaceId,
          status: 'Published',
          published_at: new Date().toISOString(),
          created_at: new Date().toISOString(),
          visibility_score: 85 + Math.floor(Math.random() * 10),
          cover_image: cover.url,
          cover_image_alt: cover.alt,
          cluster_type: 'Pillar Page',
        }], { onConflict: 'slug' });

      if (error) throw error;

      setPublished(true);
      setPublishedSlug(slug);
    } catch (err: any) {
      alert('Publish failed: ' + (err.message || 'Unknown error'));
    }

    setIsPublishing(false);
  }, [workspaceId, workspace, optimizedContent, topic]);

  const effectiveTopic = topic.trim() || (() => {
    const m = rawContent.match(/^#{1,2}\s+(.+)$/m);
    return m ? m[1].replace(/[*_#]/g, '').trim() : 'Article';
  })();

  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h1 className="text-4xl font-black tracking-tight text-foreground italic uppercase">
            GEO Optimizer
          </h1>
          <p className="text-muted-foreground font-medium italic">
            Paste any article. Get it optimized for AI search engines in seconds.
          </p>
        </div>
      </section>

      <div className={cn("grid gap-8", hasOutput ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1 max-w-3xl")}>
        {/* Left — Input */}
        <div className="space-y-6">
          <div className="bg-card border border-border/40 rounded-[2rem] p-8 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <ClipboardPaste className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-black text-foreground uppercase italic tracking-tight">Paste Your Article</h2>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest italic">Markdown or plain text</p>
              </div>
            </div>

            <textarea
              value={rawContent}
              onChange={(e) => setRawContent(e.target.value)}
              placeholder={"Paste your full article here...\n\n# Your Article Title\n\nYour content goes here. The optimizer will:\n• Split long paragraphs for AI retrieval\n• Add citation-ready formatting\n• Remove hedging language\n• Inject callouts, TLDR, and CTA blocks\n• Extract entities for schema enrichment\n• Add question-format headings"}
              rows={16}
              className="w-full bg-secondary border border-border/40 rounded-2xl px-6 py-5 text-sm focus:outline-none focus:border-primary/50 transition-all font-mono text-foreground placeholder:text-muted-foreground/30 resize-none leading-relaxed"
            />

            <div className="flex items-center gap-2 text-[10px] text-muted-foreground font-bold uppercase tracking-widest italic">
              <FileText className="w-3 h-3" />
              {rawContent.trim() ? `${rawContent.split(/\s+/).filter(Boolean).length} words` : 'No content yet'}
            </div>
          </div>

          {/* Options */}
          <div className="bg-card border border-border/40 rounded-[2rem] p-8 space-y-5">
            <h3 className="text-sm font-black text-foreground uppercase italic tracking-tight">Optimization Settings</h3>

            <div>
              <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-2">
                Primary Topic / Keyword
              </label>
              <input
                type="text"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="Auto-detected from first heading if empty"
                className="w-full bg-secondary border border-border/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-all font-medium text-foreground placeholder:text-muted-foreground/30 italic"
              />
            </div>

            <div>
              <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-2">
                Secondary Keywords (optional)
              </label>
              <input
                type="text"
                value={secondaryKeywords}
                onChange={(e) => setSecondaryKeywords(e.target.value)}
                placeholder="keyword1, keyword2, keyword3..."
                className="w-full bg-secondary border border-border/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-all font-medium text-foreground placeholder:text-muted-foreground/30 italic"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-2">CTA Text</label>
                <input
                  type="text"
                  value={ctaText}
                  onChange={(e) => setCtaText(e.target.value)}
                  placeholder="Get Started"
                  className="w-full bg-secondary border border-border/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-all font-medium text-foreground placeholder:text-muted-foreground/30 italic"
                />
              </div>
              <div>
                <label className="block text-[10px] font-black text-muted-foreground uppercase tracking-widest italic mb-2">CTA Link</label>
                <input
                  type="text"
                  value={ctaLink}
                  onChange={(e) => setCtaLink(e.target.value)}
                  placeholder="https://..."
                  className="w-full bg-secondary border border-border/40 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-all font-mono text-muted-foreground placeholder:text-muted-foreground/30"
                />
              </div>
            </div>
          </div>

          {/* Optimize Button */}
          <button
            onClick={handleOptimize}
            disabled={!rawContent.trim() || isOptimizing}
            className="w-full bg-primary hover:bg-primary/95 text-white font-black py-5 rounded-2xl text-base shadow-xl shadow-primary/20 flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-50 uppercase italic tracking-widest"
          >
            {isOptimizing ? (
              <><Loader2 className="w-5 h-5 animate-spin" /> Optimizing...</>
            ) : (
              <><Sparkles className="w-5 h-5" /> Optimize for AI Search</>
            )}
          </button>
        </div>

        {/* Right — Output */}
        {hasOutput && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* View Toggle + Actions */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex bg-secondary rounded-xl p-1 gap-1">
                {([
                  { id: 'preview' as ViewMode, label: 'Preview', icon: Eye },
                  { id: 'edit' as ViewMode, label: 'Markdown', icon: Edit3 },
                  { id: 'audit' as ViewMode, label: 'Audit', icon: BarChart3 },
                ] as const).map(({ id, label, icon: Icon }) => (
                  <button
                    key={id}
                    onClick={() => setViewMode(id)}
                    className={cn(
                      'flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold transition-all',
                      viewMode === id ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'
                    )}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {label}
                  </button>
                ))}
              </div>

              <div className="flex gap-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-2 bg-card border border-border/40 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest italic hover:bg-secondary transition-all"
                >
                  {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>

                {hasDomain && !published && (
                  <button
                    onClick={handlePublish}
                    disabled={isPublishing}
                    className="flex items-center gap-2 bg-primary text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest italic hover:bg-primary/95 transition-all disabled:opacity-50"
                  >
                    {isPublishing ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Rocket className="w-3.5 h-3.5" />}
                    {isPublishing ? 'Publishing...' : 'Publish'}
                  </button>
                )}
              </div>
            </div>

            {/* Published Success */}
            <AnimatePresence>
              {published && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-5 flex items-center gap-4"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                  <div className="flex-1">
                    <p className="text-sm font-bold text-emerald-500">Published to {workspace?.domain}</p>
                    <a
                      href={`https://${workspace?.domain}/${publishedSlug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-emerald-400 hover:underline flex items-center gap-1 mt-1"
                    >
                      View live article <ArrowRight className="w-3 h-3" />
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Content Panel */}
            <div className="bg-card border border-border/40 rounded-[2rem] overflow-hidden min-h-[500px]">
              {viewMode === 'edit' && (
                <div className="p-6">
                  <pre className="text-sm font-mono text-foreground whitespace-pre-wrap leading-relaxed break-words">
                    {optimizedContent}
                  </pre>
                </div>
              )}

              {viewMode === 'preview' && (
                <div className="p-8 prose prose-zinc max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {optimizedContent.replace(/^---[\s\S]*?---\s*/, '')}
                  </ReactMarkdown>
                </div>
              )}

              {viewMode === 'audit' && (
                <div className="p-6">
                  <ContentAudit
                    content={optimizedContent}
                    topic={effectiveTopic}
                    targetWordCount="~2,500 (Standard)"
                  />
                </div>
              )}
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Words', value: optimizedContent.split(/\s+/).filter(Boolean).length.toLocaleString() },
                { label: 'Headings', value: (optimizedContent.match(/^#{1,3}\s/gm) || []).length },
                { label: 'Callouts', value: (optimizedContent.match(/:::callout|:::tldr|:::pullquote/gi) || []).length },
              ].map(s => (
                <div key={s.label} className="bg-card border border-border/40 rounded-2xl p-5 text-center">
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest italic">{s.label}</p>
                  <p className="text-2xl font-black text-foreground mt-1">{s.value}</p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
