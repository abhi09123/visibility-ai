"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { ArrowRight, Zap, Globe, Brain, Building2, Calendar, CheckCircle2, ChevronDown, Menu, X } from 'lucide-react';

export default function LandingPage() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const features = [
    { icon: Zap, title: 'AI Article Generation', desc: 'Claude Sonnet 4.5 generates 1,000–4,000 word articles with FAQs, callouts, TL;DR, and comparison tables in one shot.' },
    { icon: Brain, title: 'GEO Optimization Engine', desc: 'Every article is post-processed for AI retrieval — passage splitting, citation formatting, entity extraction, and question headings.' },
    { icon: Globe, title: '7 JSON-LD Schemas', desc: 'Organization, WebSite, WebPage, Article, FAQPage, BreadcrumbList, and Speakable schemas injected on every article — guaranteed.' },
    { icon: Calendar, title: 'Auto Publisher', desc: 'Queue topics, set a schedule, and let AI Gustoov publish fully optimized articles automatically via hourly cron jobs.' },
    { icon: Building2, title: 'Multi-Workspace', desc: 'Manage unlimited client blogs from one dashboard. Each workspace gets its own brand, domain, template, and content pipeline.' },
    { icon: CheckCircle2, title: 'Custom Domain Hosting', desc: 'Every workspace gets a hosted blog on your client\'s custom domain with dynamic sitemap.xml and AI crawler rules.' },
  ];

  const faqs = [
    { q: 'What is AI Gustoov?', a: 'AI Gustoov is a Content Operating System for SEO agencies. It generates AI-powered blog articles optimized for both traditional search engines and AI search engines like ChatGPT, Perplexity, Claude, and Gemini.' },
    { q: 'What is GEO (Generative Engine Optimization)?', a: 'GEO is the practice of structuring content to rank in AI-generated answers. AI Gustoov implements GEO signals including passage independence, citation-ready formatting, entity disambiguation, FAQPage schema, and Speakable schema for voice assistants.' },
    { q: 'How is AI Gustoov different from Jasper or Surfer SEO?', a: 'Jasper generates text. Surfer analyzes SERPs. AI Gustoov does both plus: injects 7 JSON-LD schemas, builds internal links, extracts entities, enforces GEO passage structure, hosts the blog on a custom domain, and auto-publishes on a schedule.' },
    { q: 'Can I manage multiple client blogs?', a: 'Yes. The multi-workspace system lets agencies manage unlimited client blogs from one dashboard. Each workspace has its own brand, color, domain, template, author, and content pipeline.' },
    { q: 'Which AI model does AI Gustoov use?', a: 'AI Gustoov uses Claude Sonnet 4.5 via OpenRouter, with 16,384 token output capacity — enabling full-length 4,000+ word articles with all required components in a single generation.' },
  ];

  return (
    <div className="min-h-screen bg-[#070708] text-white">

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/5' : ''}`}>
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/landing" className="text-lg font-black tracking-tight">
            AI <span className="text-orange-500">Gustoov</span>
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-sm text-zinc-400 hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="text-sm text-zinc-400 hover:text-white transition-colors">How It Works</a>
            <a href="#pricing" className="text-sm text-zinc-400 hover:text-white transition-colors">Pricing</a>
            <a href="#faq" className="text-sm text-zinc-400 hover:text-white transition-colors">FAQ</a>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <Link href="/auth" className="text-sm text-zinc-400 hover:text-white transition-colors">Sign In</Link>
            <Link href="/auth" className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-xl text-sm font-bold transition-all">
              Start Free
            </Link>
          </div>
          <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-zinc-400">
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden bg-black/95 border-t border-white/5 px-6 py-4 space-y-4">
            <a href="#features" onClick={() => setMenuOpen(false)} className="block text-sm text-zinc-400">Features</a>
            <a href="#how-it-works" onClick={() => setMenuOpen(false)} className="block text-sm text-zinc-400">How It Works</a>
            <a href="#pricing" onClick={() => setMenuOpen(false)} className="block text-sm text-zinc-400">Pricing</a>
            <a href="#faq" onClick={() => setMenuOpen(false)} className="block text-sm text-zinc-400">FAQ</a>
            <Link href="/auth" className="block bg-orange-500 text-white px-5 py-2 rounded-xl text-sm font-bold text-center">Start Free</Link>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-24 px-6 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,102,0,0.08)_0%,transparent_70%)]" />
        <div className="max-w-4xl mx-auto relative">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-bold uppercase tracking-widest mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            Content Infrastructure for the AI Search Era
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] mb-6">
            The Content OS Built<br />
            <span className="text-orange-500">for AI Search</span>
          </h1>
          <p className="text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed mb-10">
            AI Gustoov generates, optimizes, and publishes blog content that ranks in Google AND gets cited by ChatGPT, Perplexity, Claude, and Gemini — fully automated.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/auth" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-2xl text-base font-bold transition-all flex items-center gap-2 shadow-xl shadow-orange-500/20">
              Start Free — No Credit Card
              <ArrowRight className="w-5 h-5" />
            </Link>
            <a href="#how-it-works" className="text-zinc-400 hover:text-white px-8 py-4 rounded-2xl text-base font-medium transition-all border border-white/10 hover:border-white/20">
              See How It Works
            </a>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-500">
            <span>✓ 97% SEO/GEO checklist coverage</span>
            <span>✓ 7 programmatic JSON-LD schemas</span>
            <span>✓ Powered by Claude Sonnet 4.5</span>
            <span>✓ Multi-workspace agency ready</span>
          </div>
        </div>
      </section>

      {/* AI Engines Bar */}
      <section className="py-12 px-6 border-y border-white/5">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs text-zinc-600 uppercase tracking-widest font-bold mb-6">Content optimized for every AI engine</p>
          <div className="flex flex-wrap items-center justify-center gap-8 text-zinc-500 text-sm font-bold">
            {['ChatGPT', 'Perplexity AI', 'Google Gemini', 'Claude', 'Microsoft Copilot', 'Google SGE'].map(e => (
              <span key={e} className="hover:text-white transition-colors cursor-default">{e}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs text-orange-500 uppercase tracking-widest font-bold mb-3">Features</p>
            <h2 className="text-4xl font-black tracking-tight">One Platform. Every Signal. Every Engine.</h2>
            <p className="text-zinc-400 mt-4 max-w-xl mx-auto">The only content platform that optimizes for both traditional SEO and Generative Engine Optimization simultaneously.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="bg-zinc-900/50 border border-white/5 rounded-2xl p-6 hover:border-orange-500/20 transition-all group">
                <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center mb-4 group-hover:bg-orange-500/20 transition-all">
                  <f.icon className="w-5 h-5 text-orange-500" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 px-6 bg-zinc-900/20">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs text-orange-500 uppercase tracking-widest font-bold mb-3">How It Works</p>
            <h2 className="text-4xl font-black tracking-tight">From Topic to Published in 3 Steps</h2>
          </div>
          <div className="space-y-6">
            {[
              { step: '01', title: 'Configure', desc: 'Set your topic, audience, intent, tone, and word count in the Article Forge. Add custom callout messages, CTA text, and secondary keywords.' },
              { step: '02', title: 'Generate & Optimize', desc: 'Claude Sonnet 4.5 writes the article. Our post-processing pipeline injects GEO signals, extracts entities, builds internal links, and guarantees all components are present.' },
              { step: '03', title: 'Publish', desc: 'One click publishes to your hosted blog with full SEO meta tags, 7 JSON-LD schemas, sitemap inclusion, and AI crawler access. Or let Auto Publisher do it on schedule.' },
            ].map((s) => (
              <div key={s.step} className="flex gap-6 p-6 bg-zinc-900/50 border border-white/5 rounded-2xl">
                <span className="text-4xl font-black text-orange-500/30 shrink-0">{s.step}</span>
                <div>
                  <h3 className="text-lg font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-sm text-zinc-400 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: '97%', label: 'SEO/GEO checklist coverage' },
              { value: '7', label: 'Programmatic schemas per article' },
              { value: '12', label: 'Content audit metrics' },
              { value: '6+', label: 'AI engines optimized for' },
            ].map((s) => (
              <div key={s.label} className="p-6 bg-zinc-900/50 border border-white/5 rounded-2xl">
                <div className="text-4xl font-black text-orange-500 mb-2">{s.value}</div>
                <div className="text-xs text-zinc-500 font-medium leading-snug">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-6 bg-zinc-900/20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs text-orange-500 uppercase tracking-widest font-bold mb-3">Pricing</p>
            <h2 className="text-4xl font-black tracking-tight">Simple, Agency-Friendly Pricing</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: 'Starter', price: '$49', period: '/mo',
                features: ['1 workspace', '50 articles/month', 'All SEO + GEO features', '1 custom domain', 'Email support'],
                cta: 'Get Started', highlight: false,
              },
              {
                name: 'Agency', price: '$149', period: '/mo',
                features: ['10 workspaces', '500 articles/month', 'Auto Publisher', '10 custom domains', 'Priority support', 'White-label ready'],
                cta: 'Start Free Trial', highlight: true,
              },
              {
                name: 'Enterprise', price: 'Custom', period: '',
                features: ['Unlimited workspaces', 'Unlimited articles', 'Dedicated infrastructure', 'Custom AI model', 'SLA + dedicated support'],
                cta: 'Contact Us', highlight: false,
              },
            ].map((p) => (
              <div key={p.name} className={`relative p-8 rounded-2xl border ${p.highlight ? 'bg-orange-500/5 border-orange-500/30' : 'bg-zinc-900/50 border-white/5'}`}>
                {p.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <h3 className="text-lg font-black text-white mb-1">{p.name}</h3>
                <div className="flex items-end gap-1 mb-6">
                  <span className="text-4xl font-black text-white">{p.price}</span>
                  <span className="text-zinc-500 mb-1">{p.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {p.features.map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-zinc-400">
                      <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/auth" className={`block text-center py-3 rounded-xl text-sm font-bold transition-all ${p.highlight ? 'bg-orange-500 hover:bg-orange-600 text-white' : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'}`}>
                  {p.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs text-orange-500 uppercase tracking-widest font-bold mb-3">FAQ</p>
            <h2 className="text-4xl font-black tracking-tight">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-zinc-900/50 border border-white/5 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <span className="text-sm font-bold text-white">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-6">
                    <p className="text-sm text-zinc-400 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-black tracking-tight mb-4">Start Building Content Infrastructure Today</h2>
          <p className="text-zinc-400 mb-10 leading-relaxed">Join SEO agencies using AI Gustoov to generate, optimize, and publish content that ranks in both Google and AI search engines. Set up your first workspace in under 5 minutes.</p>
          <Link href="/auth" className="inline-flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-2xl text-base font-bold transition-all shadow-xl shadow-orange-500/20">
            Start Free — No Credit Card
            <ArrowRight className="w-5 h-5" />
          </Link>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-600">
            <span>✓ No credit card required</span>
            <span>✓ First workspace free</span>
            <span>✓ Cancel anytime</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-12 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-lg font-black">
              AI <span className="text-orange-500">Gustoov</span>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-zinc-500">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
              <a href="#faq" className="hover:text-white transition-colors">FAQ</a>
              <Link href="/auth" className="hover:text-white transition-colors">Sign In</Link>
            </div>
            <p className="text-xs text-zinc-600">© 2025 AI Gustoov. All rights reserved.</p>
          </div>
        </div>
      </footer>

    </div>
  );
}
