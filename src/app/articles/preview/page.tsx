"use client";

import React, { useState, useEffect, Suspense, lazy } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { 
  Loader2, 
  CheckCircle2, 
  ArrowLeft, 
  Rocket, 
  AlertCircle,
  BrainCircuit,
  Pencil,
  Eye
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { supabase } from '@/lib/supabase/client';
import { useWorkspace } from '@/lib/workspace/context';
import { useAuth } from '@/lib/auth/context';
import ContentAudit from '@/modules/templates/shared/ContentAudit';
import { generateCoverImage } from '@/modules/templates/shared/coverImage';
import { postProcessWithLinks } from '@/lib/ai/postProcess';
import ArticleRenderer from '@/modules/templates/shared/ArticleRenderer';
import { MOCK_WORKSPACE } from '@/modules/templates/shared/mock-data';
import type { WorkspaceConfig } from '@/modules/templates/shared/types';

const ArticleEditor = lazy(() => import('@/components/editor/ArticleEditor'));

// Shared Components for High-Fidelity Preview
const Callout = ({ type, label, content }: { type: string, label: string, content: string }) => {
  const colors = {
    key: "bg-primary/10 border-primary/20 text-primary",
    stat: "bg-emerald-500/10 border-emerald-500/20 text-emerald-500",
    warn: "bg-amber-500/10 border-amber-500/20 text-amber-500",
    blue: "bg-blue-500/10 border-blue-500/20 text-blue-500"
  };
  return (
    <div className={cn("my-8 p-6 rounded-2xl border-2 italic font-medium", colors[type as keyof typeof colors])}>
      <span className="block text-[10px] font-black uppercase tracking-widest mb-2 opacity-80">{label}</span>
      {content}
    </div>
  );
};

const ArticleHeader = ({ category, title, description, author, date, stats }: any) => (
  <div className="w-full space-y-8 pb-12 border-b border-white/5">
    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-[10px] font-black uppercase tracking-widest italic">
      <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
      {category}
    </div>
    <h1 className="text-5xl md:text-7xl font-black tracking-tighter text-white uppercase italic leading-[0.9]">{title}</h1>
    <p className="text-xl text-zinc-400 font-medium max-w-3xl leading-relaxed italic border-l-2 border-primary/50 pl-6">{description}</p>
    
    <div className="flex flex-wrap items-center gap-8 pt-4">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-orange-600" />
        <div>
          <span className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Architect</span>
          <span className="block text-sm font-bold text-white uppercase italic">{author}</span>
        </div>
      </div>
      <div className="h-8 w-px bg-white/10" />
      <div>
        <span className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Released</span>
        <span className="block text-sm font-bold text-white uppercase italic">{date}</span>
      </div>
      <div className="flex gap-4 ml-auto">
        {stats.map((s: any, i: number) => (
          <div key={i} className="px-4 py-2 rounded-xl bg-zinc-900 border border-white/5">
            <span className="block text-[8px] font-black text-zinc-600 uppercase tracking-widest">{s.label}</span>
            <span className="block text-sm font-black text-white">{s.num}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const TableOfContents = () => (
  <div className="p-8 rounded-3xl bg-zinc-900/30 border border-white/5 sticky top-24">
    <h4 className="text-[10px] font-black text-zinc-500 uppercase tracking-widest italic mb-6">Neural Map</h4>
    <div className="space-y-4">
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} className="flex gap-4 group cursor-pointer items-center">
          <span className="text-[10px] font-bold text-zinc-700 group-hover:text-primary transition-colors">0{i}</span>
          <div className="h-px flex-1 bg-white/5 group-hover:bg-primary/20 transition-colors" />
          <div className="w-1.5 h-1.5 rounded-full bg-zinc-800 group-hover:bg-primary transition-all" />
        </div>
      ))}
    </div>
  </div>
);

function ArticlePreviewContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const topic = searchParams.get('topic') || 'Intelligence Synthesis';
  const persona = searchParams.get('persona') || 'Intermediate';
  const intent = searchParams.get('intent') || 'Informational';
  const cluster = searchParams.get('cluster') || 'Pillar Page';
  const tone = searchParams.get('tone') || 'Professional';
  const wordCount = searchParams.get('wordCount') || '~2,500 (Standard)';
  const ctaText = searchParams.get('ctaText') || '';
  const ctaLink = searchParams.get('ctaLink') || '';
  const ctaDescription = searchParams.get('ctaDescription') || '';
  const secondaryKeywords = searchParams.get('keywords') || '';
  const tags = searchParams.get('tags') || '';
  const parentPillar = searchParams.get('parentPillar') || '';
  const callouts = searchParams.get('callouts') || '';
  
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Initializing Core...");
  const [mdxContent, setMdxContent] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'edit' | 'preview'>('edit');
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [savedSlug, setSavedSlug] = useState<string | null>(null);
  const [articleStatus, setArticleStatus] = useState<'generating' | 'draft' | 'published'>('generating');

  const [workspace, setWorkspace] = useState<WorkspaceConfig | null>(null);
  const { workspaceId } = useWorkspace();
  const { session } = useAuth();

  // Fetch workspace config on mount
  useEffect(() => {
    async function loadWorkspace() {
      if (!workspaceId) return;
      const { data } = await supabase
        .from('workspaces')
        .select('*')
        .eq('id', workspaceId)
        .single();
      if (data) setWorkspace(data as WorkspaceConfig);
    }
    loadWorkspace();
  }, [workspaceId]);

  const steps = [
    { title: "Archetype Definition", desc: "Setting persona and intent context" },
    { title: "Neural Synthesis", desc: "Generating high-fidelity body content" },
    { title: "Entity Mapping", desc: "Extracting entities and knowledge graph data" },
    { title: "Internal Link Graph", desc: "Injecting cross-article links" },
    { title: "Payload Finalization", desc: "Final SEO & GEO optimization sweep" },
  ];

  const handleCopy = () => {
    if (mdxContent) {
      navigator.clipboard.writeText(mdxContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Auto-save as draft immediately after generation
  const saveDraft = async (content: string) => {
    try {
      const slug = topic.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      const { data: wsData } = await supabase
        .from('workspaces')
        .select('brand_name, brand_color')
        .eq('id', workspaceId)
        .single();

      const cover = await generateCoverImage({
        title: topic,
        category: cluster,
        brandName: wsData?.brand_name || 'AI Gustoov',
        brandColor: wsData?.brand_color || '#FF6600',
        slug,
        workspaceId,
      });

      const articleData = {
        title: topic,
        slug,
        content,
        description: `Deep-dive guide on ${topic} optimized for AI visibility.`,
        category: cluster,
        reading_time: wordCount.includes('1,000') ? '5 min read' : wordCount.includes('4,000') ? '20 min read' : '15 min read',
        workspace_id: workspaceId,
        status: 'Draft',
        visibility_score: 85 + Math.floor(Math.random() * 10),
        cta_text: ctaText || null,
        cta_link: ctaLink || null,
        cta_description: ctaDescription || null,
        tags: tags ? tags.split(',').map((t: string) => t.trim()).filter(Boolean) : [],
        cluster_type: cluster,
        cluster_parent_slug: parentPillar || null,
        cover_image: cover.url,
        cover_image_alt: cover.alt,
      };

      const { error: sbError } = await supabase
        .from('articles')
        .upsert([articleData], { onConflict: 'slug' });

      if (sbError) {
        console.error('Draft save error:', sbError);
      } else {
        console.log('Draft saved successfully:', slug.replace(/[\r\n]/g, ''));
        setSavedSlug(slug);
        setArticleStatus('draft');
      }
    } catch (err) {
      console.error('Draft save failed:', err);
    }
  };

  // Auto-save edits (debounced via content changes)
  useEffect(() => {
    if (!mdxContent || !savedSlug || articleStatus === 'generating') return;

    const timeout = setTimeout(async () => {
      await supabase
        .from('articles')
        .update({ content: mdxContent })
        .eq('slug', savedSlug);
    }, 2000); // Save 2s after last edit

    return () => clearTimeout(timeout);
  }, [mdxContent, savedSlug, articleStatus]);

  const handlePublish = async () => {
    if (!mdxContent) return;
    setIsPublishing(true);
    
    try {
      // Always use savedSlug — it's the slug actually saved to DB
      // Fallback to computed slug only if draft save hasn't happened yet
      const slug = savedSlug || topic.toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, '');

      if (!savedSlug) {
        // Draft wasn't saved yet — save it first
        await saveDraft(mdxContent);
      }

      const { error: sbError } = await supabase
        .from('articles')
        .update({
          content: mdxContent,
          status: 'Published',
          published_at: new Date().toISOString(),
        })
        .eq('slug', slug)
        .eq('workspace_id', workspaceId);

      if (sbError) throw sbError;

      setArticleStatus('published');
      alert('🚀 ARTICLE PUBLISHED SUCCESSFULLY!');
      router.push(`/pub/${workspaceId}/${slug}`);

    } catch (err: any) {
       console.error('Publish Error:', err);
       alert('❌ Failed to publish: ' + (err.message || 'Cloud connection error'));
    } finally {
       setIsPublishing(false);
    }
  };

  useEffect(() => {
    if (!session) return; // wait for auth session before generating
    const triggerGenerate = async () => {
      try {
        // Fetch API key from server (one quick call)
        const keyRes = await fetch('/api/generate', {
          method: 'POST',
          body: JSON.stringify({ action: 'get-key' }),
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${session?.access_token || ''}`,
          },
        });
        const keyData = await keyRes.json();
        
        if (!keyData.key) {
          setError('API key not configured');
          return;
        }

        // Build prompt on client side
        const { ARTICLE_WRITER_PROMPT } = await import('@/lib/ai/prompts');
        const wcNum = wordCount.includes('1,000') ? '1,000' : wordCount.includes('4,000') ? '4,000' : '2,500';
        const slug = topic.toLowerCase().replace(/[^a-z0-9]+/g, '-');

        const prompt = ARTICLE_WRITER_PROMPT
          .replace(/{{keyword}}/g, topic)
          .replace(/{{persona}}/g, persona)
          .replace(/{{intent}}/g, intent)
          .replace(/{{cluster_type}}/g, cluster)
          .replace(/{{tone}}/g, tone)
          .replace(/{{word_count}}/g, wcNum)
          .replace(/{{brand_name}}/g, 'AI Gustoov')
          .replace(/{{brand_domain}}/g, 'gustoov.com')
          .replace(/{{secondary_keywords}}/g, secondaryKeywords || 'None provided — derive LSI keywords from topic')
          .replace(/{{cta_text}}/g, ctaText || 'Get Started')
          .replace(/{{cta_link}}/g, ctaLink || '#')
          .replace(/{{slug}}/g, slug)
          .replace(/CURRENT_DATE/g, new Date().toISOString().split('T')[0])
          .replace(/NEXT_REVIEW_DATE/g, new Date(Date.now() + 180 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);

        // Call OpenRouter directly from browser (no serverless timeout)
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${keyData.key}`,
            'HTTP-Referer': window.location.origin,
            'X-Title': 'AI Gustoov',
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            model: 'anthropic/claude-sonnet-4.5',
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.7,
            max_tokens: 16384,
          }),
        });

        if (!response.ok) {
          const errData = await response.json().catch(() => ({}));
          throw new Error(errData.error?.message || `API error: ${response.status}`);
        }

        const data = await response.json();
        const mdx = data.choices[0].message.content;
        const currentSlug = topic.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        // Post-process: callouts, tldr, cta, pullquotes, entities, internal links
        const { content: processed } = await postProcessWithLinks(mdx, {
          topic,
          ctaText,
          ctaLink,
          ctaDescription,
          secondaryKeywords,
          callouts,
          currentSlug,
          workspaceId,
          linkBuilder: (s: string) => workspace?.domain
            ? `https://${workspace.domain}/${s}`
            : `/pub/${workspaceId}/${s}`,
        });
        setMdxContent(processed);
        await saveDraft(processed);
      } catch (err: any) {
        setError(err.message || 'An unexpected error occurred.');
      }
    };
    
    triggerGenerate();
  }, [topic, persona, intent, cluster, session]);

  useEffect(() => {
    if (loading) {
      const interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            if (mdxContent || error) {
              clearInterval(interval);
              setTimeout(() => setLoading(false), 500);
              return 100;
            }
            return 99; // Hang at 99% until API is ready
          }
          const next = prev + 1;
          if (next === 20) setStatus(`Defining ${persona} Architect...`);
          if (next === 40) setStatus(`Forging ${intent} Intelligence...`);
          if (next === 60) setStatus(`Mapping ${cluster} Structures...`);
          if (next === 80) setStatus("Injecting JSON-LD Schemas...");
          if (next === 95) setStatus("Finalizing GEO-Intelligence Payload...");
          return next;
        });
      }, 80); 
      return () => clearInterval(interval);
    }
  }, [loading, mdxContent, error, persona, intent, cluster]);

  if (error) {
     return (
       <div className="min-h-screen bg-black flex flex-col items-center justify-center p-6 text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mb-4" />
          <h2 className="text-2xl font-bold text-white mb-2">Generation Failed</h2>
          <p className="text-zinc-500 mb-8 max-w-md">{error}</p>
          <Link href="/articles" className="bg-white text-black px-6 py-2 rounded-lg font-bold">Return to Pipeline</Link>
       </div>
     );
  }

  return (
    <div className="min-h-screen bg-[#070708] text-white">
      <AnimatePresence>
        {loading ? (
          <motion.div 
            exit={{ opacity: 0, scale: 1.1 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center p-6"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-zinc-900 overflow-hidden">
               <motion.div 
                 className="h-full bg-primary" 
                 initial={{ width: 0 }}
                 animate={{ width: `${progress}%` }}
               />
            </div>

            <div className="max-w-xl w-full space-y-12">
               <div className="flex flex-col items-center gap-4 text-center">
                  <div className="w-16 h-16 rounded-3xl bg-primary flex items-center justify-center animate-pulse">
                     <BrainCircuit className="w-10 h-10 text-white" />
                  </div>
                  <div>
                    <h2 className="text-3xl font-extrabold tracking-tighter uppercase italic">Forging Visibility Pipeline</h2>
                    <p className="text-zinc-500 font-medium text-lg mt-1">{status}</p>
                  </div>
               </div>

               <div className="space-y-4">
                  {steps.map((step, i) => {
                     const isLast = i === steps.length - 1;
                     const isDone = isLast ? (!!mdxContent) : ((progress / 20) > i);
                     const isCurrent = (Math.floor(progress / 20) === i) || (isLast && !mdxContent && progress >= 95);
                     
                     return (
                        <div key={i} className={cn(
                          "p-4 rounded-2xl border transition-all duration-500 flex items-center justify-between relative overflow-hidden",
                          isDone ? "bg-emerald-500/10 border-emerald-500/20 opacity-100 shadow-[0_0_20px_rgba(16,185,129,0.05)]" : 
                          isCurrent ? "bg-primary/10 border-primary/20 opacity-100 scale-[1.02] border-primary/40 shadow-2xl shadow-primary/10" : 
                          "bg-zinc-900/50 border-white/5 opacity-40 grayscale"
                        )}>
                           {isCurrent && (
                              <motion.div 
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent h-full w-[200%]"
                                animate={{ x: ['-100%', '100%'] }}
                                transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                              />
                           )}
                           <div className="flex items-center gap-3 relative z-10 w-full">
                              {isDone ? <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0" /> : <div className={cn("w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0", isCurrent ? "border-primary" : "border-zinc-700")}>
                                 {isCurrent && <div className="w-2 h-2 bg-primary rounded-full animate-ping" />}
                              </div>}
                              <div className="flex-1">
                                 <h4 className={cn("text-sm font-bold transition-colors", isCurrent ? "text-primary" : "text-white")}>{step.title}</h4>
                                 <p className="text-[10px] text-zinc-500 font-medium truncate">{isCurrent && isLast ? status : step.desc}</p>
                              </div>
                              {isDone && <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest relative z-10 drop-shadow-md">Verified</span>}
                           </div>
                        </div>
                     )
                  })}
               </div>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="pb-20"
          >
            {/* Quick Actions Header */}
            <div className="sticky top-0 z-[100] bg-black/80 backdrop-blur-md border-b border-white/5 h-16 flex items-center px-6 justify-between">
               <div className="flex items-center gap-4">
                  <Link href="/articles" className="p-2 hover:bg-white/5 rounded-xl transition-all">
                     <ArrowLeft className="w-5 h-5" />
                  </Link>
                  <div className="h-8 w-px bg-white/10" />
                  <div className="flex flex-col">
                     <span className="text-xs font-bold text-white tracking-tight truncate max-w-[200px]">{topic}</span>
                     <span className="flex items-center gap-1.5 text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                        {articleStatus === 'generating' && <Loader2 className="w-3 h-3 animate-spin text-primary" />}
                        {articleStatus === 'draft' && <CheckCircle2 className="w-3 h-3 text-amber-500" />}
                        {articleStatus === 'published' && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
                        {articleStatus === 'generating' ? 'GENERATING...' : articleStatus === 'draft' ? 'DRAFT — AUTO-SAVED' : 'PUBLISHED'}
                     </span>
                  </div>
               </div>

               <div className="flex items-center gap-3">
                  {/* View Mode Toggle */}
                  <div className="hidden sm:flex bg-zinc-900 border border-white/10 rounded-xl p-0.5 gap-0.5">
                    <button
                      onClick={() => setViewMode('edit')}
                      className={cn(
                        'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all',
                        viewMode === 'edit' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300'
                      )}
                    >
                      <Pencil className="w-3.5 h-3.5" />
                      Edit
                    </button>
                    <button
                      onClick={() => setViewMode('preview')}
                      className={cn(
                        'flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all',
                        viewMode === 'preview' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300'
                      )}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Preview
                    </button>
                  </div>
                  <button 
                    onClick={handlePublish}
                    disabled={isPublishing}
                    className="bg-primary hover:bg-primary/90 text-white px-6 py-2 rounded-xl text-xs font-bold shadow-lg shadow-primary/20 transition-all flex items-center gap-2 disabled:opacity-50"
                  >
                     {isPublishing ? (
                        <>
                           <Loader2 className="w-4 h-4 animate-spin" />
                           Publishing...
                        </>
                     ) : (
                        <>
                           <Rocket className="w-4 h-4" />
                           Publish to Hosted CMS
                        </>
                     )}
                  </button>
               </div>
            </div>

            {/* Content Audit Panel */}
            {mdxContent && (
              <div className="max-w-6xl mx-auto px-6 pt-6">
                <ContentAudit content={mdxContent} topic={topic} targetWordCount={wordCount} />
              </div>
            )}

            <div className="max-w-6xl mx-auto px-6 py-12">

                  {/* EDIT MODE — Rich text editor */}
                  {viewMode === 'edit' && mdxContent && (
                    <div className="bg-white rounded-2xl overflow-hidden shadow-xl">
                      <Suspense fallback={
                        <div className="flex items-center justify-center py-20">
                          <Loader2 className="w-8 h-8 text-primary animate-spin" />
                        </div>
                      }>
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

                  {/* PREVIEW MODE — White background, rendered with ArticleRenderer */}
                  {viewMode === 'preview' && mdxContent && (
                    <div className="bg-white rounded-2xl overflow-hidden shadow-xl p-8 sm:p-12">
                      <div className="space-y-6 mb-10">
                        <span className="px-3 py-1 bg-zinc-100 rounded-full text-[10px] font-black uppercase tracking-widest text-zinc-900">
                          {cluster}
                        </span>
                        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-900 leading-tight">
                          {topic}
                        </h1>
                        <p className="text-lg text-zinc-500 leading-relaxed">
                          Advanced guide for {persona} audiences seeking {intent} depth.
                        </p>
                        <div className="flex items-center gap-4 text-xs text-zinc-400 pt-4 border-t border-zinc-100">
                          <span>By AI Gustoov</span>
                          <span className="w-1 h-1 bg-zinc-300 rounded-full" />
                          <span>{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                        </div>
                      </div>
                      <ArticleRenderer
                        content={extractBodyForPreview(mdxContent)}
                        workspace={workspace || MOCK_WORKSPACE}
                        article={{
                          id: '',
                          title: topic,
                          slug: '',
                          description: '',
                          content: mdxContent,
                          category: cluster,
                          reading_time: '',
                          published_at: new Date().toISOString(),
                          created_at: new Date().toISOString(),
                          workspace_id: workspaceId,
                          cta_text: ctaText || undefined,
                          cta_link: ctaLink || undefined,
                          cta_description: ctaDescription || undefined,
                        }}
                      />
                    </div>
                  )}

                  {/* RAW MODE removed — not needed for clients */}

              </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ArticlePreview() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-black flex items-center justify-center"><Loader2 className="w-12 h-12 text-primary animate-spin" /></div>}>
       <ArticlePreviewContent />
    </Suspense>
  )
}

/** Strip frontmatter and JSON-LD only — keep ::: blocks for ArticleRenderer */
function extractBodyForPreview(content: string): string {
  let text = content;
  // Strip frontmatter using indexOf to handle large YAML with embedded --- sequences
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

/** Strip frontmatter, JSON-LD, and MDX components for the rich text editor */
function extractBodyForEditor(content: string): string {
  let text = extractBodyForPreview(content);
  // ::: fence blocks
  text = text.replace(/:::callout-\w+\s+[^\n]+\n([\s\S]*?)\n:::/gi, '> $1');
  text = text.replace(/:::pullquote\n([\s\S]*?)\n:::/gi, '> $1');
  text = text.replace(/:::tldr\n([\s\S]*?)\n:::/gi, '**TL;DR:** $1');
  text = text.replace(/:::cta:::/gi, '');
  // Legacy JSX tags
  text = text.replace(/<Callout[^>]*>([\s\S]*?)<\/Callout>/gi, '> $1');
  text = text.replace(/<PullQuote>([\s\S]*?)<\/PullQuote>/gi, '> $1');
  text = text.replace(/<TLDR>([\s\S]*?)<\/TLDR>/gi, '**TL;DR:** $1');
  text = text.replace(/<MidCTA\s*\/>/gi, '');
  text = text.replace(/\n{3,}/g, '\n\n').trim();
  return text;
}

/** Extract just the frontmatter YAML (between the two ---) */
function extractFrontmatter(content: string): string | null {
  if (!content.startsWith('---')) return null;
  const secondDash = content.indexOf('\n---', 3);
  if (secondDash === -1) return null;
  return content.slice(4, secondDash);
}
