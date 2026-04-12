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
  ChevronDown,
  Code,
  Eye,
  TrendingUp,
  Target,
  BookOpen,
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

const FAQS = [
  {
    q: 'What is a GEO checker?',
    a: 'A GEO checker is a tool that audits your content for Generative Engine Optimization (GEO) signals. It analyzes whether your blog posts and web pages are structured to be found, retrieved, and cited by AI search engines like ChatGPT, Perplexity, Claude, and Google Gemini. Unlike traditional SEO audits that focus on keyword density and backlinks, a GEO checker evaluates passage independence, citation readiness, entity density, answer confidence, and other signals that AI retrieval systems prioritize.',
  },
  {
    q: 'What is Generative Engine Optimization (GEO)?',
    a: 'Generative Engine Optimization (GEO) is the practice of structuring web content so that AI-powered search engines can retrieve, understand, and cite it in their generated answers. AI engines like ChatGPT, Perplexity, and Gemini use Retrieval-Augmented Generation (RAG) to pull passages from web pages and synthesize answers. GEO ensures your content is formatted in self-contained passages, uses definitive language, includes source citations, and contains entity-rich text that AI systems can confidently quote.',
  },
  {
    q: 'How is GEO different from traditional SEO?',
    a: 'Traditional SEO optimizes for search engine result pages (SERPs) — rankings, click-through rates, and organic traffic from Google and Bing. GEO optimizes for AI-generated answers — getting your content cited by ChatGPT, Perplexity, Claude, and Gemini. SEO focuses on keywords, backlinks, and page speed. GEO focuses on passage independence (self-contained 150-word blocks), citation-ready formatting, entity disambiguation, question-format headings, and answer confidence. Both are essential in 2026 — you need SEO for Google and GEO for AI search.',
  },
  {
    q: 'What metrics does this free GEO checker analyze?',
    a: 'This GEO checker analyzes 12 metrics across two categories. SEO signals: word count, readability (Flesch score), primary keyword presence, heading structure, FAQ section detection, and average sentence length. GEO signals: passage independence (% of paragraphs under 200 words for RAG retrieval), citation readiness (bold definitive statements AI can quote), entity density (named entities like brands and concepts), source citations ([Source, Year] format), question headings (H2s phrased as questions for PAA and AI citations), and answer confidence (detection of hedging language that weakens AI citation probability).',
  },
  {
    q: 'Why does passage independence matter for AI search?',
    a: 'AI search engines use Retrieval-Augmented Generation (RAG) to find and extract relevant passages from web pages. RAG systems work best with self-contained text blocks of 150-200 words that can be understood without surrounding context. If your paragraphs are 400+ words with multiple topics mixed together, AI systems struggle to extract clean, quotable passages. The GEO checker measures what percentage of your paragraphs are RAG-retrieval ready — meaning they are under 200 words and independently meaningful.',
  },
  {
    q: 'What is citation readiness and why does it matter?',
    a: 'Citation readiness measures how many bold, definitive statements your content contains that AI engines can directly quote in their generated answers. AI systems like Perplexity and ChatGPT prefer to cite content that makes clear, authoritative claims rather than vague or hedged statements. The GEO checker counts bold definitive statements (text wrapped in **bold** that is 15+ characters) as citation-ready passages. More citation-ready passages means higher probability of being quoted by AI search engines.',
  },
  {
    q: 'How does hedging language affect AI citations?',
    a: 'Hedging language — phrases like "it seems," "possibly," "perhaps," "maybe," "might be," and "could be" — signals uncertainty to AI retrieval systems. When an AI engine is choosing between two sources to cite, it will prefer the one that makes confident, definitive claims over one that hedges. The GEO checker scans your content for 10+ common hedging patterns and flags them. Replacing hedging language with confident alternatives like "evidence indicates," "data confirms," and "research demonstrates" significantly improves your AI citation probability.',
  },
  {
    q: 'Can I use this GEO checker for free?',
    a: 'Yes. This GEO checker is completely free with no login required. You can check up to 5 URLs per minute. Paste any blog post URL or paste your content directly to get an instant 12-metric GEO audit with a score out of 100. For automated GEO optimization that fixes issues automatically — including passage splitting, citation formatting, entity extraction, and 7 JSON-LD schema injection — try AI Gustoov, the Content Operating System for SEO agencies.',
  },
  {
    q: 'Which AI search engines does GEO optimization target?',
    a: 'GEO optimization targets all major AI-powered search and answer engines: ChatGPT and SearchGPT (OpenAI), Perplexity AI, Google Gemini and AI Overviews (SGE), Claude (Anthropic), Microsoft Copilot (Bing AI), Apple Siri and Spotlight, and Meta AI. Each of these systems uses some form of retrieval-augmented generation to pull content from the web. Optimizing for GEO signals ensures your content is retrievable and citable across all of them.',
  },
  {
    q: 'How do I improve my GEO score?',
    a: 'To improve your GEO score: (1) Break long paragraphs into self-contained 150-word blocks for RAG retrieval. (2) Bold your key claims and definitions so AI can quote them. (3) Add [Source, Year] citations after factual claims. (4) Use full entity names on first mention — "Google Search Generative Experience (SGE)" not just "SGE." (5) Phrase H2 headings as questions to trigger People Also Ask and AI citations. (6) Remove hedging language and replace with confident phrasing. (7) Add a FAQ section with 8-10 Q&A pairs. AI Gustoov automates all of these optimizations.',
  },
];

export default function GeoCheckerPage() {
  const [inputMode, setInputMode] = useState<InputMode>('url');
  const [url, setUrl] = useState('');
  const [pastedContent, setPastedContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState<CheckResult | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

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
      if (!res.ok) setError(data.error || 'Something went wrong');
      else setResult(data);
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

  // JSON-LD schemas
  const faqSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": FAQS.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": { "@type": "Answer", "text": f.a },
    })),
  });

  const webAppSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "AI Gustoov GEO Checker",
    "url": "https://gustoov.com/geo-checker",
    "applicationCategory": "SEO Tool",
    "operatingSystem": "Web",
    "offers": { "@type": "Offer", "price": "0", "priceCurrency": "USD" },
    "description": "Free GEO checker tool to audit content for AI search engine visibility. 12-metric SEO and GEO audit.",
    "creator": { "@type": "Organization", "name": "AI Gustoov", "url": "https://gustoov.com" },
  });

  const breadcrumbSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "AI Gustoov", "item": "https://gustoov.com" },
      { "@type": "ListItem", "position": 2, "name": "GEO Checker", "item": "https://gustoov.com/geo-checker" },
    ],
  });

  return (
    <div className="min-h-screen bg-[#070708] text-white">
      {/* JSON-LD Schemas */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: faqSchema }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: webAppSchema }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: breadcrumbSchema }} />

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
          <div className="flex items-center gap-4">
            <Link href="/landing" className="hidden sm:block text-[10px] font-black uppercase tracking-widest text-zinc-500 hover:text-white transition-colors italic">Features</Link>
            <Link href="/auth" className="bg-orange-500 hover:bg-orange-400 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest italic transition-all">
              Start Free
            </Link>
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-16 space-y-20">

        {/* ═══ HERO ═══ */}
        <section className="text-center space-y-6" data-speakable="true">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-[10px] font-black uppercase tracking-widest italic">
            <Globe className="w-3 h-3" />
            Free Tool — No Login Required
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter uppercase italic leading-tight">
            Free GEO <span className="text-orange-500">Checker</span> Tool
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed">
            <strong className="text-white">Check if your content is optimized for AI search engines.</strong>{' '}
            This free GEO checker audits your blog posts and web pages across 12 SEO and Generative Engine Optimization (GEO) metrics — including passage independence, citation readiness, entity density, and answer confidence. Find out if ChatGPT, Perplexity, Claude, and Gemini can find and cite your content.
          </p>
        </section>

        {/* ═══ TOOL INPUT ═══ */}
        <section id="checker" className="max-w-2xl mx-auto space-y-4">
          <div className="flex justify-center">
            <div className="flex bg-zinc-900 rounded-xl p-1 gap-1 border border-white/5">
              <button
                onClick={() => setInputMode('url')}
                className={cn(
                  'flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold transition-all',
                  inputMode === 'url' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'
                )}
              >
                <Globe className="w-3.5 h-3.5" /> Check URL
              </button>
              <button
                onClick={() => setInputMode('paste')}
                className={cn(
                  'flex items-center gap-2 px-5 py-2.5 rounded-lg text-xs font-bold transition-all',
                  inputMode === 'paste' ? 'bg-zinc-800 text-white' : 'text-zinc-500 hover:text-zinc-300'
                )}
              >
                <ClipboardPaste className="w-3.5 h-3.5" /> Paste Content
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
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-sm text-red-400 text-center"
            >
              {error}
            </motion.div>
          )}
        </section>

        {/* ═══ RESULTS ═══ */}
        <AnimatePresence>
          {result && (
            <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
              {/* Score Hero */}
              <div className="bg-zinc-900/60 border border-white/5 rounded-[2.5rem] p-10 flex flex-col md:flex-row items-center gap-10">
                <div className="relative w-36 h-36 shrink-0">
                  <svg className="w-36 h-36 -rotate-90" viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" strokeWidth="6" className="text-zinc-800" />
                    <circle cx="50" cy="50" r="42" fill="none" strokeWidth="6" strokeLinecap="round" className={scoreBg} strokeDasharray={`${result.score * 2.64} 264`} />
                  </svg>
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className={cn("text-4xl font-black", scoreColor)}>{result.score}</span>
                    <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">/100</span>
                  </div>
                </div>
                <div className="flex-1 space-y-3 text-center md:text-left">
                  <h2 className="text-2xl font-black tracking-tight">
                    {result.score >= 75 ? 'Strong GEO Signal' : result.score >= 45 ? 'Needs GEO Improvement' : 'Weak AI Visibility'}
                  </h2>
                  {result.title && <p className="text-sm text-zinc-400 font-medium truncate max-w-lg">{result.title}</p>}
                  <p className="text-xs text-zinc-500">{result.wordCount.toLocaleString()} words analyzed{result.url && <> · <span className="font-mono text-zinc-600">{result.url}</span></>}</p>
                  <div className="flex items-center gap-6 pt-2 justify-center md:justify-start">
                    <div className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /><span className="text-xs font-bold text-zinc-400">{result.items.filter(i => i.status === 'pass').length} passed</span></div>
                    <div className="flex items-center gap-1.5"><AlertTriangle className="w-3.5 h-3.5 text-amber-500" /><span className="text-xs font-bold text-zinc-400">{result.items.filter(i => i.status === 'warn').length} warnings</span></div>
                    <div className="flex items-center gap-1.5"><XCircle className="w-3.5 h-3.5 text-red-500" /><span className="text-xs font-bold text-zinc-400">{result.items.filter(i => i.status === 'fail').length} failed</span></div>
                  </div>
                </div>
              </div>

              {/* Metric Grids */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="text-sm font-black text-zinc-400 uppercase tracking-widest italic px-2 flex items-center gap-2"><Search className="w-4 h-4 text-orange-500" /> SEO Signals</h3>
                  <div className="bg-zinc-900/60 border border-white/5 rounded-2xl divide-y divide-white/5">
                    {seoItems.map(item => <MetricRow key={item.label} item={item} />)}
                  </div>
                </div>
                <div className="space-y-4">
                  <h3 className="text-sm font-black text-zinc-400 uppercase tracking-widest italic px-2 flex items-center gap-2"><Brain className="w-4 h-4 text-orange-500" /> GEO Signals (AI Search)</h3>
                  <div className="bg-zinc-900/60 border border-white/5 rounded-2xl divide-y divide-white/5">
                    {geoItems.map(item => <MetricRow key={item.label} item={item} />)}
                  </div>
                </div>
              </div>

              {/* Mid-page CTA */}
              <div className="bg-orange-500/5 border border-orange-500/20 rounded-[2rem] p-8 text-center space-y-4">
                <h3 className="text-xl font-black tracking-tight uppercase italic">Fix These Issues <span className="text-orange-500">Automatically</span></h3>
                <p className="text-sm text-zinc-400 max-w-lg mx-auto">AI Gustoov runs 120+ SEO and GEO optimizations on every article — passage splitting, entity extraction, citation formatting, 7 JSON-LD schemas, and auto-publishing to your custom domain.</p>
                <Link href="/auth" className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white px-8 py-3 rounded-2xl font-black text-sm uppercase italic tracking-widest transition-all">
                  Start Free — No Card <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* ═══ WHAT IS GEO — CONTENT SECTION ═══ */}
        <section className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase italic">
              What Is a <span className="text-orange-500">GEO Checker</span>?
            </h2>
            <p className="text-zinc-400 max-w-3xl mx-auto leading-relaxed">
              <strong className="text-white">A GEO checker is a content audit tool designed for the AI search era.</strong>{' '}
              Traditional SEO tools measure keyword density, backlinks, and page speed — signals that matter for Google&apos;s organic results. A GEO checker measures a different set of signals: the ones that determine whether AI search engines like ChatGPT, Perplexity, Claude, and Gemini can find, retrieve, and cite your content in their generated answers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-zinc-900/40 border border-white/5 rounded-2xl p-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center border border-blue-500/20">
                  <Search className="w-5 h-5 text-blue-500" />
                </div>
                <h3 className="text-sm font-black uppercase italic tracking-tight">Traditional SEO</h3>
              </div>
              <p className="text-sm text-zinc-500 leading-relaxed">Optimizes for Google SERPs. Focuses on keyword placement, meta tags, backlink authority, page speed, and Core Web Vitals. Measures success by organic rankings and click-through rates.</p>
            </div>
            <div className="bg-zinc-900/40 border border-orange-500/20 rounded-2xl p-8 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center border border-orange-500/20">
                  <Brain className="w-5 h-5 text-orange-500" />
                </div>
                <h3 className="text-sm font-black uppercase italic tracking-tight text-orange-500">GEO (AI Search)</h3>
              </div>
              <p className="text-sm text-zinc-400 leading-relaxed">Optimizes for AI-generated answers. Focuses on passage independence, citation-ready formatting, entity density, answer confidence, and structured data. Measures success by AI citations and retrieval rate.</p>
            </div>
          </div>
        </section>

        {/* ═══ 12 METRICS EXPLAINED ═══ */}
        <section className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase italic">
              12 Metrics This <span className="text-orange-500">GEO Checker</span> Audits
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Every URL you check is analyzed across 6 SEO signals and 6 GEO signals — the complete picture of your content&apos;s visibility in both traditional and AI search.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: FileText, title: 'Word Count', desc: 'Long-form content (1,500+ words) consistently outperforms thin content in both Google rankings and AI retrieval depth.', cat: 'SEO' },
              { icon: BarChart3, title: 'Readability', desc: 'Flesch-Kincaid scoring ensures your content matches your audience level. AI engines prefer clear, well-structured prose.', cat: 'SEO' },
              { icon: Target, title: 'Keyword Presence', desc: 'Primary keyword in title, headings, and body text. Both Google and AI engines use keyword signals for topic matching.', cat: 'SEO' },
              { icon: Layers, title: 'Heading Structure', desc: 'H2/H3 hierarchy creates scannable sections. AI retrieval systems use headings to identify and extract topic segments.', cat: 'SEO' },
              { icon: MessageSquare, title: 'FAQ Detection', desc: 'FAQ sections trigger FAQPage schema and provide direct Q&A pairs that AI engines can quote verbatim.', cat: 'SEO' },
              { icon: BookOpen, title: 'Sentence Length', desc: 'Average words per sentence. Short, declarative sentences are easier for AI to parse and cite accurately.', cat: 'SEO' },
              { icon: Layers, title: 'Passage Independence', desc: 'Self-contained 150-word blocks that RAG systems can retrieve independently. The most critical GEO signal.', cat: 'GEO' },
              { icon: Zap, title: 'Citation Readiness', desc: 'Bold definitive statements that AI engines can directly quote. More quotable passages = higher citation probability.', cat: 'GEO' },
              { icon: Fingerprint, title: 'Entity Density', desc: 'Named entities (brands, products, technologies, concepts) help AI engines understand context and build knowledge graphs.', cat: 'GEO' },
              { icon: FileText, title: 'Source Citations', desc: '[Source, Year] citation format that AI engines are trained to recognize and trust as authoritative references.', cat: 'GEO' },
              { icon: Search, title: 'Question Headings', desc: 'H2s phrased as questions trigger People Also Ask boxes and AI citation matching for conversational queries.', cat: 'GEO' },
              { icon: ShieldCheck, title: 'Answer Confidence', desc: 'Detection of hedging language ("maybe," "it seems") that signals uncertainty and reduces AI citation probability.', cat: 'GEO' },
            ].map((m, idx) => (
              <div key={m.title} className="bg-zinc-900/40 border border-white/5 rounded-2xl p-6 space-y-3 hover:border-orange-500/20 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-xl bg-zinc-800 border border-white/10 flex items-center justify-center">
                    <m.icon className="w-4 h-4 text-orange-500" />
                  </div>
                  <span className={cn("text-[9px] font-black uppercase tracking-widest", m.cat === 'GEO' ? 'text-orange-500' : 'text-blue-500')}>{m.cat}</span>
                </div>
                <h4 className="text-sm font-black uppercase italic tracking-tight">{m.title}</h4>
                <p className="text-xs text-zinc-500 leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ HOW TO IMPROVE ═══ */}
        <section className="space-y-8">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase italic">
              How to Improve Your <span className="text-orange-500">GEO Score</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              { step: '01', title: 'Split Long Paragraphs', desc: 'Break any paragraph over 200 words into self-contained 150-word blocks. Each block should make sense independently — this is how RAG retrieval works.', icon: Layers },
              { step: '02', title: 'Bold Your Key Claims', desc: 'Wrap your most important statements in **bold**. AI engines scan for definitive, quotable passages. Bold text signals "this is the answer."', icon: Zap },
              { step: '03', title: 'Add Source Citations', desc: 'Format factual claims as: "[Claim]. [Source, Year]." AI engines are trained to prioritize content with verifiable citations.', icon: FileText },
              { step: '04', title: 'Use Full Entity Names', desc: 'Write "Google Search Generative Experience (SGE)" on first mention, not just "SGE." Entity disambiguation helps AI build accurate knowledge graphs.', icon: Fingerprint },
              { step: '05', title: 'Phrase Headings as Questions', desc: 'Convert "Understanding GEO" to "What Is Generative Engine Optimization?" Question headings trigger PAA boxes and AI citation matching.', icon: Search },
              { step: '06', title: 'Remove Hedging Language', desc: 'Replace "it seems like" with "evidence indicates." Replace "maybe" with "effectively." Confident language gets cited; uncertain language gets skipped.', icon: ShieldCheck },
            ].map(s => (
              <div key={s.step} className="flex gap-5 p-6 bg-zinc-900/40 border border-white/5 rounded-2xl hover:border-orange-500/20 transition-colors">
                <div className="text-3xl font-black text-orange-500/20 shrink-0 w-12">{s.step}</div>
                <div className="space-y-2">
                  <h4 className="text-sm font-black uppercase italic tracking-tight flex items-center gap-2">
                    <s.icon className="w-4 h-4 text-orange-500" /> {s.title}
                  </h4>
                  <p className="text-xs text-zinc-500 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA after how-to */}
          <div className="text-center space-y-4 pt-4">
            <p className="text-zinc-400 text-sm">Or let AI Gustoov do all of this automatically on every article.</p>
            <Link href="/auth" className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-400 text-white px-10 py-4 rounded-2xl font-black text-sm uppercase italic tracking-widest transition-all shadow-xl shadow-orange-500/20">
              Try AI Gustoov Free <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        {/* ═══ FAQ SECTION ═══ */}
        <section className="space-y-8" id="faq">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-4xl font-black tracking-tighter uppercase italic">
              Frequently Asked Questions About <span className="text-orange-500">GEO</span>
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">Everything you need to know about Generative Engine Optimization and how this free GEO checker works.</p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {FAQS.map((faq, idx) => (
              <div key={idx} className="bg-zinc-900/40 border border-white/5 rounded-2xl overflow-hidden hover:border-orange-500/20 transition-colors">
                <button
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full flex items-center justify-between px-6 py-5 text-left"
                >
                  <h3 className="text-sm font-bold text-white pr-4">{faq.q}</h3>
                  <ChevronDown className={cn("w-4 h-4 text-zinc-500 shrink-0 transition-transform", openFaq === idx && "rotate-180")} />
                </button>
                <AnimatePresence>
                  {openFaq === idx && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-5 text-sm text-zinc-400 leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </section>

        {/* ═══ FINAL CTA ═══ */}
        <section className="bg-gradient-to-br from-orange-500/10 to-orange-600/5 border border-orange-500/20 rounded-[3rem] p-12 md:p-16 text-center space-y-6 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-500/5 blur-[100px] rounded-full" />
          <div className="relative z-10 space-y-6">
            <h2 className="text-3xl md:text-5xl font-black tracking-tighter uppercase italic leading-tight">
              Stop Checking.<br /><span className="text-orange-500">Start Optimizing.</span>
            </h2>
            <p className="text-lg text-zinc-400 max-w-2xl mx-auto leading-relaxed">
              AI Gustoov is the Content Operating System that generates, optimizes, and publishes blog content with 120+ SEO and GEO signals built in. Every article gets passage splitting, entity extraction, citation formatting, 7 JSON-LD schemas, and auto-publishing to your custom domain.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/auth" className="w-full sm:w-auto bg-orange-500 hover:bg-orange-400 text-white px-12 py-5 rounded-3xl text-base font-black uppercase italic tracking-widest transition-all shadow-2xl shadow-orange-500/30 flex items-center justify-center gap-3">
                Start Free — No Card Required <ArrowRight className="w-5 h-5" />
              </Link>
              <Link href="/landing" className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white border border-white/10 px-12 py-5 rounded-3xl text-base font-black uppercase italic tracking-widest transition-all flex items-center justify-center gap-3">
                See All Features
              </Link>
            </div>
            <p className="text-xs text-zinc-600 pt-2">Used by SEO agencies managing 10+ client blogs. Multi-workspace. Custom domains. Auto-publish.</p>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 py-10 px-6 mt-20">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-zinc-600">
          <div className="flex items-center gap-2">
            <Rocket className="w-4 h-4 text-orange-500" />
            <span className="font-black uppercase italic tracking-tight">AI Gustoov</span>
            <span className="text-zinc-700">· The Content OS for AI Search</span>
          </div>
          <div className="flex gap-6">
            <Link href="/landing" className="hover:text-zinc-400 transition-colors">Home</Link>
            <Link href="/geo-checker" className="text-orange-500 font-bold">GEO Checker</Link>
            <Link href="/auth" className="hover:text-zinc-400 transition-colors">Sign Up</Link>
          </div>
          <span>© {new Date().getFullYear()} AI Gustoov. All rights reserved.</span>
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
