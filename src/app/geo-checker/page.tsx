"use client";

import React, { useState, useCallback } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Loader2,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Rocket,
  ArrowRight,
  Globe,
  Brain,
  ClipboardPaste,
  Zap,
  ShieldCheck,
  FileText,
  BarChart3,
  MessageSquare,
  Fingerprint,
  Layers,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type InputMode = 'url' | 'paste';

interface AuditItem {
  label: string;
  status: 'pass' | 'warn' | 'fail';
  detail: string;
  category: 'seo' | 'geo';
}

interface CheckResult {
  url: string;
  title: string;
  metaDescription: string;
  topic: string;
  wordCount: number;
  score: number;
  items: AuditItem[];
}

const METRIC_ICONS: Record<string, React.ElementType> = {
  'Word Count': FileText,
  'Readability': BarChart3,
  'Primary Keyword': Search,
  'Heading Structure': Layers,
  'FAQ Section': MessageSquare,
  'Avg Sentence Length': FileText,
  'Passage Independence': Layers,
  'Citation Readiness': Zap,
  'Entity Density': Fingerprint,
  'Source Citations': FileText,
  'Question Headings': Search,
  'Answer Confidence': ShieldCheck,
};

export default function GeoCheckerPage() {
  const [inputMode, setInputMode] = useState<InputMode>('url');
  const [url, setUrl] = useState('');
  const [pastedContent, setPastedContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<CheckResult | null>(null);

  const handleCheck = useCallback(async () => {
    const input = inputMode === 'url' ? url.trim() : pastedContent.trim();
    if (!input) return;

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const res = await fetch('/api/geo-check', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(
          inputMode === 'url' ? { url: input } : { content: input }
        ),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || 'Something went wrong');
      } else {
        setResult(data);
      }
    } catch (err: any) {
      setError(err.message || 'Network error');
    }

    setLoading(false);
  }, [inputMode, url, pastedContent]);

  const seoItems = result?.items.filter(i => i.category === 'seo') || [];
  const geoItems = result?.items.filter(i => i.category === 'geo') || [];

  const scoreColor = result
    ? result.score >= 75 ? 'text-emerald-500' : result.score >= 45 ? 'text-amber-500' : 'text-red-500'
    : '';
  const scoreBg = result
    ? result.score >= 75 ? 'bg-emerald-500' : result.score >= 45 ? 'bg-amber-500' : 'bg-red-500'
    : '';

  return (
    <div className="min-h-screen bg-[#070708] text-white">
      {/* Nav */}
      <nav className="border-b border-white/5 py-4 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/landing" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center">
              <Rocket className="w-4 h-4 text-white" />
            </div>
            <span className="text-base font-black tracking-tighter uppercase italic">
              AI <span className="text-orange-500">Gustoov</span>
            </span>
          </Link>
          <Link
            href="/auth"
            className="bg-orange-500 hover:bg-orange-400 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest italic transition-all"
          >
            Sign Up Free
          </Link>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-16 space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] font-black uppercase tracking-widest italic">
            <Globe className="w-3 h-3" />
            Free Tool — No Login Required
          </div>
          <h1 className="text-4xl md:text-6xl font-black tracking-tighter uppercase italic leading-tight">
            GEO <span className="text-orange-500">Checker</span>
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
            Check if your content is optimized for AI search engines like ChatGPT, Perplexity, Claude, and Gemini.
            12-metric audit across SEO and Generative Engine Optimization.
          </p>
        </div>

        {/* Input */}
        <div className="max-w-2xl mx-auto space-y-4">
          {/* Mode Toggle */}
          <div className="flex justify-center">
            <div className="flex bg-zinc-900 rounded-xl p-1 gap-1 border border-white/5">
              <button
                onClick={() => setInputMode('url')}
                className={cn(
                  'flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold transition-all',
                  inputMode === 'url' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'
                )}
              >
                <Globe className="w-3.5 h-3.5" />
                Check URL
              </button>
              <button
                onClick={() => setInputMode('paste')}
                className={cn(
                  'flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold transition-all',
                  inputMode === 'paste' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'
                )}
              >
                <ClipboardPaste className="w-3.5 h-3.5" />
                Paste Content
              </button>
            </div>
          </div>

          {inputMode === 'url' ? (
            <div className="flex gap-3">
              <div className="flex-1 relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-zinc-600" />
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleCheck()}
                  placeholder="https://yourblog.com/your-article"
                  className="w-full bg-zinc-900 border border-white/10 rounded-2xl pl-14 pr-6 py-5 text-base focus:outline-none focus:border-orange-500/50 transition-all font-medium text-white placeholder:text-zinc-600"
                />
              </div>
              <button
                onClick={handleCheck}
                disabled={!url.trim() || loading}
                className="bg-orange-500 hover:bg-orange-400 text-white px-8 rounded-2xl font-black text-sm uppercase italic tracking-widest transition-all disabled:opacity-50 shrink-0"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Check'}
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <textarea
                value={pastedContent}
                onChange={(e) => setPastedContent(e.target.value)}
                placeholder="Paste your article content here..."
                rows={8}
                className="w-full bg-zinc-900 border border-white/10 rounded-2xl px-6 py-5 text-sm focus:outline-none focus:border-orange-500/50 transition-all font-mono text-white placeholder:text-zinc-600 resize-none leading-relaxed"
              />
              <button
                onClick={handleCheck}
                disabled={!pastedContent.trim() || loading}
                className="w-full bg-orange-500 hover:bg-orange-400 text-white py-4 rounded-2xl font-black text-sm uppercase italic tracking-widest transition-all disabled:opacity-50"
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2"><Loader2 className="w-5 h-5 animate-spin" /> Analyzing...</span>
                ) : (
                  <span className="flex items-center justify-center gap-2"><Brain className="w-5 h-5" /> Run GEO Audit</span>
                )}
              </button>
            </div>
          )}

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-sm text-red-400 text-center"
            >
              {error}
            </motion.div>
          )}
        </div>

        {/* Results */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Score Hero */}
              <div className="bg-zinc-900/60 border border-white/5 rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center gap-10">
                <div className="relative w-36 h-36 shrink-0">
                  <svg className="w-36 h-36 -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="6" className="text-zinc-800" />
                    <circle
                      cx="50" cy="50" r="42" fill="none" strokeWidth="6" strokeLinecap="round"
                      className={scoreBg}
                      strokeDasharray={`${result.score * 2.64} 264`}
                    />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={cn("text-4xl font-black", scoreColor)}>{result.score}</span>
                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">/100</span>
                  </div>
                </div>

                <div className="flex-1 space-y-3 text-center md:text-left">
                  <h2 className="text-2xl font-black tracking-tight text-white">
                    {result.score >= 75 ? 'Strong GEO Signal' : result.score >= 45 ? 'Needs Improvement' : 'Weak AI Visibility'}
                  </h2>
                  {result.title && (
                    <p className="text-sm text-zinc-400 font-medium truncate max-w-lg">{result.title}</p>
                  )}
                  <p className="text-xs text-zinc-500">
                    {result.wordCount.toLocaleString()} words analyzed
                    {result.url && <> · <span className="text-zinc-600 font-mono">{result.url}</span></>}
                  </p>
                  <div className="flex items-center gap-6 pt-2 justify-center md:justify-start">
                    <div className="flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                      <span className="text-xs font-bold text-zinc-400">{result.items.filter(i => i.status === 'pass').length} passed</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-500" />
                      <span className="text-xs font-bold text-zinc-400">{result.items.filter(i => i.status === 'warn').length} warnings</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <XCircle className="w-3.5 h-3.5 text-red-500" />
                      <span className="text-xs font-bold text-zinc-400">{result.items.filter(i => i.status === 'fail').length} failed</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Metric Grids */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* SEO Metrics */}
                <div className="space-y-4">
                  <h3 className="text-sm font-black text-zinc-400 uppercase tracking-widest italic px-2 flex items-center gap-2">
                    <Search className="w-4 h-4 text-orange-500" />
                    SEO Signals
                  </h3>
                  <div className="bg-zinc-900/60 border border-white/5 rounded-2xl divide-y divide-white/5">
                    {seoItems.map(item => (
                      <MetricRow key={item.label} item={item} />
                    ))}
                  </div>
                </div>

                {/* GEO Metrics */}
                <div className="space-y-4">
                  <h3 className="text-sm font-black text-zinc-400 uppercase tracking-widest italic px-2 flex items-center gap-2">
                    <Brain className="w-4 h-4 text-orange-500" />
                    GEO Signals (AI Search)
                  </h3>
                  <div className="bg-zinc-900/60 border border-white/5 rounded-2xl divide-y divide-white/5">
                    {geoItems.map(item => (
                      <MetricRow key={item.label} item={item} />
                    ))}
                  </div>
                </div>
              </div>

              {/* CTA */}
              <div className="bg-orange-500/5 border border-orange-500/20 rounded-[2.5rem] p-10 text-center space-y-5">
                <h3 className="text-2xl font-black tracking-tight uppercase italic">
                  Fix These Issues <span className="text-orange-500">Automatically</span>
                </h3>
                <p className="text-zinc-400 max-w-lg mx-auto leading-relaxed">
                  AI Gustoov generates and optimizes blog content with 120+ SEO and GEO signals built in.
                  Passage splitting, entity extraction, citation formatting, 7 JSON-LD schemas — all automatic.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                  <Link
                    href="/auth"
                    className="bg-orange-500 hover:bg-orange-400 text-white px-10 py-4 rounded-2xl font-black text-sm uppercase italic tracking-widest transition-all flex items-center gap-2"
                  >
                    Start Free <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/optimize"
                    className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-10 py-4 rounded-2xl font-black text-sm uppercase italic tracking-widest transition-all"
                  >
                    Try GEO Optimizer
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Explainer (shown when no result) */}
        {!result && !loading && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            {[
              { icon: Layers, title: 'Passage Independence', desc: 'Are your paragraphs self-contained for AI retrieval? RAG systems extract 150-200 word chunks.' },
              { icon: ShieldCheck, title: 'Answer Confidence', desc: 'Hedging language like "maybe" or "it seems" weakens AI citation probability.' },
              { icon: Fingerprint, title: 'Entity Density', desc: 'Named entities (brands, products, concepts) help AI engines understand and cite your content.' },
            ].map(f => (
              <div key={f.title} className="bg-zinc-900/40 border border-white/5 rounded-2xl p-8 space-y-4">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
                  <f.icon className="w-5 h-5 text-orange-500" />
                </div>
                <h4 className="text-sm font-black uppercase italic tracking-tight">{f.title}</h4>
                <p className="text-xs text-zinc-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8 px-6 mt-20">
        <div className="max-w-5xl mx-auto flex items-center justify-between text-xs text-zinc-600">
          <span>© {new Date().getFullYear()} AI Gustoov</span>
          <div className="flex gap-6">
            <Link href="/landing" className="hover:text-zinc-400 transition-colors">Home</Link>
            <Link href="/auth" className="hover:text-zinc-400 transition-colors">Sign Up</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

function MetricRow({ item }: { item: AuditItem }) {
  const Icon = METRIC_ICONS[item.label] || FileText;
  return (
    <div className="flex items-center gap-4 px-5 py-4">
      {item.status === 'pass' && <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />}
      {item.status === 'warn' && <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0" />}
      {item.status === 'fail' && <XCircle className="w-4 h-4 text-red-500 shrink-0" />}
      <Icon className="w-4 h-4 text-zinc-600 shrink-0" />
      <div className="flex-1 min-w-0">
        <span className="text-xs font-bold text-white">{item.label}</span>
        <p className="text-[10px] text-zinc-500 mt-0.5 truncate">{item.detail}</p>
      </div>
    </div>
  );
}
