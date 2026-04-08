"use client";

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { 
  ArrowRight, Zap, Globe, Brain, Building2, Calendar, 
  CheckCircle2, ChevronDown, Menu, X, ShieldCheck, 
  Rocket, Code, ZapIcon, BarChart4, Layout as LayoutIcon, 
  Search, MessageSquare, Database, Sparkles, AlertCircle,
  FileText, TrendingUp, Layers, MousePointer2, Cpu, Fingerprint
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';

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
    { icon: Zap, title: 'AI Article Generation', desc: 'Claude Sonnet 4.5 generates 1,000–4,000 word articles with FAQs, callouts, TL;DR, and comparison tables in one shot.', badge: '16K token output' },
    { icon: Brain, title: 'GEO Optimization Engine', desc: 'Every article is post-processed for AI retrieval — passage splitting, citation formatting, entity extraction, and question headings.', badge: 'Perplexity + ChatGPT ready' },
    { icon: Code, title: '7 JSON-LD Schemas', desc: 'Organization, WebSite, WebPage, Article, FAQPage, BreadcrumbList, and Speakable schemas injected on every article — guaranteed.', badge: 'E-E-A-T signals' },
    { icon: Calendar, title: 'Auto Publisher', desc: 'Queue topics, set a schedule, and let AI Gustoov publish fully optimized articles automatically via hourly cron jobs.', badge: 'Set and forget' },
    { icon: Building2, title: 'Multi-Workspace (Agency Ready)', desc: 'Manage unlimited client blogs from one dashboard. Each workspace gets its own brand, domain, template, and content pipeline.', badge: 'White-label ready' },
    { icon: Globe, title: 'Custom Domain Hosting', desc: 'Every workspace gets a hosted blog on your client\'s custom domain with dynamic sitemap.xml and AI crawler rules.', badge: 'Agency infrastructure' },
  ];

  const auditMetrics = [
    { name: 'Passage Independence', desc: '% of paragraphs ≤200 words (RAG-ready)', icon: Layers },
    { name: 'Citation Readiness', desc: 'Count of bold definitive statements (AI-quotable)', icon: MessageSquare },
    { name: 'Entity Density', desc: 'Automatic extraction of brands, products, and concepts', icon: Fingerprint },
    { name: 'Source Citations', desc: 'Enforcement of [Source, Year] pattern for RAG trust', icon: FileText },
    { name: 'Question Headings', desc: 'H2s phrased as questions to trigger AI citations', icon: Search },
    { name: 'Answer Confidence', desc: 'Automatic removal of 12 patterns of hedging language', icon: ShieldCheck },
  ];

  const faqs = [
    { q: 'What is AI Gustoov?', a: 'AI Gustoov is a Content Operating System for SEO agencies. It generates AI-powered blog articles optimized for both traditional search engines (Google, Bing) and AI search engines (ChatGPT, Perplexity, Claude, Gemini), then publishes them to hosted blogs on custom domains.' },
    { q: 'What is GEO (Generative Engine Optimization)?', a: 'GEO is the practice of structuring content to rank in AI-generated answers. AI Gustoov implements GEO signals including passage independence, citation-ready formatting, entity disambiguation, FAQPage schema, and Speakable schema for voice assistants.' },
    { q: 'How is AI Gustoov different from Jasper or Surfer SEO?', a: 'Jasper generates text. Surfer analyzes SERPs. AI Gustoov does both plus: injects 7 JSON-LD schemas, builds internal links, extracts entities, enforces GEO passage structure, hosts the blog on a custom domain, and auto-publishes on a schedule.' },
    { q: 'Which AI model does AI Gustoov use?', a: 'AI Gustoov uses Claude Sonnet 4.5 via OpenRouter, with 16,384 token output capacity. This enables full-length 4,000+ word articles with all required components in a single generation.' },
    { q: 'Can I use my own domain for client blogs?', a: 'Yes. Each workspace supports a custom domain. Clients add a CNAME record pointing to AI Gustoov\'s infrastructure, and the middleware automatically routes traffic to the correct workspace blog.' },
    { q: 'Does AI Gustoov support multiple clients?', a: 'Yes. The multi-workspace system lets agencies manage unlimited client blogs from one dashboard. Each workspace has its own brand, color, domain, template, author, and content pipeline.' },
  ];

  const fadeUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5 }
  };

  return (
    <div className="min-h-screen bg-[#070708] text-white selection:bg-orange-500 selection:text-white font-sans overflow-x-hidden">

      {/* Navbar */}
      <nav className={cn(
        "fixed top-0 left-0 right-0 z-[100] transition-all duration-500",
        scrolled ? "bg-black/60 backdrop-blur-2xl border-b border-white/5 py-3" : "py-6"
      )}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <Link href="/landing" className="flex items-center gap-2 group">
             <div className="w-10 h-10 rounded-xl bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20 group-hover:scale-110 transition-transform">
                <Rocket className="w-5 h-5 text-white" />
             </div>
             <span className="text-xl font-black tracking-tighter uppercase italic">AI <span className="text-orange-500">Gustoov</span></span>
          </Link>
          
          <div className="hidden lg:flex items-center gap-10">
            {['Features', 'How It Works', 'Audit', 'Pricing', 'FAQ'].map(link => (
                <a key={link} href={`#${link.toLowerCase().replace(/ /g, '-')}`} className="text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-white transition-colors italic">
                    {link}
                </a>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link href="/auth" className="hidden sm:block text-[10px] font-black uppercase tracking-widest text-zinc-400 hover:text-white transition-colors italic px-4">
                Sign In
            </Link>
            <Link href="/auth" className="bg-orange-500 hover:bg-orange-400 text-white px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-orange-500/20 active:scale-95 italic">
              Start Free
            </Link>
            <button onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden p-2 text-zinc-400">
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 px-6 overflow-hidden">
         <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-orange-500/10 blur-[120px] rounded-full -z-10 animate-pulse" />
         
         <div className="max-w-6xl mx-auto text-center relative">
             <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-orange-500/5 border border-orange-500/20 text-orange-400 text-[10px] font-black uppercase tracking-widest mb-10 italic"
             >
                <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shadow-[0_0_10px_rgba(249,115,22,0.5)]" />
                The Next-Gen AI Blog Writer & SEO AI Infrastructure
             </motion.div>

             <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                data-speakable
                className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter leading-[0.85] mb-8 bg-gradient-to-b from-white to-white/40 bg-clip-text text-transparent italic uppercase"
             >
                The Content OS<br />
                <span className="text-orange-500 italic">Built for AI Search</span>
             </motion.h1>

             <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto leading-relaxed mb-12 font-medium"
             >
                AI Gustoov is an <span className="text-white italic font-bold">automatic blog generator</span> that ranks in Google AND gets cited by ChatGPT, Perplexity, Claude, and Gemini — utilizing <span className="text-white italic font-bold underline decoration-2 decoration-orange-500">120+ proprietary SEO & GEO success signals.</span>
             </motion.p>

             <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-6"
             >
                <Link href="/auth" className="w-full sm:w-auto bg-orange-500 hover:bg-orange-400 text-white px-12 py-5 rounded-3xl text-lg font-black uppercase italic tracking-widest transition-all shadow-2xl shadow-orange-500/30 flex items-center justify-center gap-3 active:scale-95 group">
                   Start Free — No Card
                   <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a href="#how-it-works" className="w-full sm:w-auto bg-white/5 hover:bg-white/10 text-white border border-white/10 px-12 py-5 rounded-3xl text-lg font-black uppercase italic tracking-widest transition-all flex items-center justify-center gap-3">
                   See How It Works
                </a>
             </motion.div>
         </div>
      </section>

      {/* Dashboard Preview / Trust Grid */}
      <section className="px-6 pb-32">
          <div className="max-w-6xl mx-auto">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <motion.div 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="lg:col-span-8 bg-[#0f0f10] border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl relative group"
                  >
                      <div className="h-10 border-b border-white/10 bg-black/40 flex items-center px-6 gap-2">
                         <div className="w-2 h-2 rounded-full bg-red-400" />
                         <div className="w-2 h-2 rounded-full bg-amber-400" />
                         <div className="w-2 h-2 rounded-full bg-emerald-400" />
                         <div className="flex-1 flex justify-center">
                            <div className="bg-white/5 px-4 py-1 rounded-full text-[10px] text-zinc-500 font-black italic uppercase tracking-widest">
                                Article Forge / GEO Engine v1.0
                            </div>
                         </div>
                      </div>
                      <div className="p-12 aspect-video bg-[url('https://www.transparenttextures.com/patterns/graphy-dark.png')] flex flex-col items-center justify-center text-center">
                          <div className="w-20 h-20 bg-orange-500/10 rounded-2.5xl flex items-center justify-center mb-8 border border-orange-500/20">
                             <Cpu className="w-10 h-10 text-orange-500 animate-pulse" />
                          </div>
                          <h3 className="text-3xl font-black italic uppercase tracking-tighter mb-4 text-white">Generating Optimized Intelligence</h3>
                          <div className="w-64 h-2 bg-white/5 rounded-full overflow-hidden mb-8">
                             <motion.div 
                                initial={{ width: 0 }}
                                whileInView={{ width: '100%' }}
                                transition={{ duration: 3, repeat: Infinity }}
                                className="h-full bg-orange-500 shadow-[0_0_15px_rgba(249,115,22,0.8)]" 
                             />
                          </div>
                          <div className="flex flex-wrap justify-center gap-4">
                             {['GEO PASSAGES', '7 SCHEMAS', 'AUTO-PUBLISH'].map(t => (
                                 <div key={t} className="px-4 py-2 bg-orange-500/10 border border-orange-500/20 rounded-xl text-[10px] font-black uppercase text-orange-400 italic tracking-widest whitespace-nowrap">{t}</div>
                             ))}
                          </div>
                      </div>
                  </motion.div>

                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    className="lg:col-span-4 bg-orange-500/5 border border-orange-500/20 rounded-[2.5rem] p-10 flex flex-col justify-center relative overflow-hidden"
                  >
                      <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-500/10 blur-3xl rounded-full" />
                      <h4 className="text-[10px] font-black uppercase tracking-widest text-orange-500 italic mb-6">Agency Performance</h4>
                      <div className="space-y-8">
                          {[
                              { label: 'SEO Coverage', val: '97%' },
                              { label: 'AI Indexing', val: '100%' },
                              { label: 'CITATIONS/MO', val: '12.4K' },
                          ].map(s => (
                              <div key={s.label}>
                                  <div className="flex justify-between items-end mb-2">
                                      <span className="text-[10px] font-black uppercase tracking-widest text-zinc-500 italic">{s.label}</span>
                                      <span className="text-3xl font-black text-white italic">{s.val}</span>
                                  </div>
                                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                                      <motion.div initial={{ width: 0 }} whileInView={{ width: s.val }} transition={{ duration: 1 }} className="h-full bg-orange-500" />
                                  </div>
                              </div>
                          ))}
                      </div>
                  </motion.div>
              </div>
          </div>
      </section>

      {/* Problem Section */}
      <section className="py-32 px-6">
          <div className="max-w-6xl mx-auto">
              <div className="text-center mb-24">
                  <p className="text-orange-500 text-[10px] font-black uppercase tracking-widest italic mb-4">Deep Root Cause Analysis</p>
                  <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic py-4">Why Most Content Fails<br />in the <span className="text-zinc-600">AI Search Era</span></h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {[
                      { 
                        title: 'Traditional SEO is Dead', 
                        desc: 'Google now shows AI Overviews above organic results. If your content isn\'t structured for AI retrieval, you\'re invisible to 40% of searches.',
                        icon: AlertCircle
                      },
                      { 
                        title: 'AI Tools Don\'t Optimize', 
                        desc: 'ChatGPT and Jasper generate text. They don\'t inject schemas, build internal links, enforce passage independence, or optimize for Perplexity.',
                        icon: ZapIcon
                      },
                      { 
                        title: 'Publishing Doesn\'t Scale', 
                        desc: 'SEO agencies managing 10+ clients can\'t manually generate, optimize, and publish hundreds of articles. You need infrastructure, not just a tool.',
                        icon: BarChart4
                      }
                  ].map((item, idx) => (
                      <motion.div 
                        key={idx}
                        {...fadeUp}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-zinc-900/40 border border-white/5 p-12 rounded-[3.5rem] hover:bg-zinc-900/60 transition-all border transition-colors hover:border-orange-500/20 group"
                      >
                         <div className="w-14 h-14 bg-orange-500/10 rounded-2xl flex items-center justify-center mb-10 border border-orange-500/20 group-hover:scale-110 transition-transform">
                            <item.icon className="w-7 h-7 text-orange-500" />
                         </div>
                         <h3 className="text-2xl font-black italic uppercase tracking-tighter mb-4">{item.title}</h3>
                         <p className="text-zinc-400 leading-relaxed font-medium">{item.desc}</p>
                      </motion.div>
                  ))}
              </div>
          </div>
      </section>

      {/* Feature Grid */}
      <section id="features" className="py-32 px-6 bg-[#09090b]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <p className="text-orange-500 text-[10px] font-black uppercase tracking-widest italic mb-4">The 120+ Point Infrastructure</p>
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic py-4">High-Performance<br /><span className="text-zinc-600">Auto Blogging Software</span></h2>
            <p className="text-zinc-500 mt-6 max-w-2xl mx-auto text-lg">AI Gustoov handles the complexity of 120+ background optimizations, blending traditional SEO AI with next-gen <span className="text-white italic font-bold">Generative Engine Optimization (GEO).</span></p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((f, idx) => (
              <motion.div 
                key={f.title} 
                {...fadeUp}
                transition={{ delay: idx * 0.1 }}
                className="group relative bg-[#0f0f10] border border-white/5 rounded-[2.5rem] p-12 hover:border-orange-500/20 transition-all overflow-hidden"
              >
                <div className="relative z-10">
                   <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-10 border border-orange-500/20">
                     <f.icon className="w-6 h-6 text-orange-500" />
                   </div>
                   <div className="flex items-center justify-between gap-4 mb-6">
                      <h3 className="text-xl font-black italic uppercase tracking-tighter text-white">{f.title}</h3>
                      <span className="text-[10px] font-black uppercase tracking-widest text-orange-500/60 italic">{f.badge}</span>
                   </div>
                   <p className="text-zinc-400 leading-relaxed font-medium">{f.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 12 Metric Audit Grid */}
      <section id="audit" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
              <div className="text-center mb-24">
                  <p className="text-orange-500 text-[10px] font-black uppercase tracking-widest italic mb-4">Technical Content Audit</p>
                  <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic py-4">12 Metrics Tracked on <span className="text-zinc-600">Every Asset</span></h2>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                  {auditMetrics.map((m, idx) => (
                      <motion.div 
                        key={m.name}
                        {...fadeUp}
                        transition={{ delay: idx * 0.1 }}
                        className="bg-black/40 border border-white/5 p-10 rounded-[2.5rem] flex items-start gap-6 hover:border-orange-500/20 transition-colors"
                      >
                         <div className="w-12 h-12 shrink-0 rounded-2xl bg-zinc-900 border border-white/10 flex items-center justify-center text-orange-500">
                            <m.icon className="w-5 h-5" />
                         </div>
                         <div>
                            <h4 className="text-lg font-black italic uppercase tracking-tighter text-white mb-2">{m.name}</h4>
                            <p className="text-sm text-zinc-500 font-medium leading-relaxed">{m.desc}</p>
                         </div>
                      </motion.div>
                  ))}
              </div>
          </div>
      </section>

      {/* Content Pipeline Diagram */}
      <section className="py-32 px-6 bg-black/40 overflow-hidden">
           <div className="max-w-5xl mx-auto">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
                   <div>
                       <p className="text-orange-500 text-[10px] font-black uppercase tracking-widest italic mb-6">Automated Workflow</p>
                       <h2 className="text-5xl font-black tracking-tighter uppercase italic mb-8 leading-[0.9]">The AI Gustoov Content Pipeline</h2>
                       <p className="text-xl text-zinc-400 leading-relaxed font-medium mb-12">Every topic processed by AI Gustoov undergoes a multi-agent transformation to ensure perfect technical fidelity.</p>
                       <ul className="space-y-6">
                           {[
                               { t: '16K Token Payload', d: 'Claude 4.5 ensures zero-hallucination depth.' },
                               { t: 'Entity Extraction', d: 'Injected directly into frontmatter for schema mapping.' },
                               { t: 'Schedule Sync', d: 'Hourly cron jobs keep your client blogs fresh.' },
                           ].map(i => (
                               <li key={i.t} className="flex items-start gap-4">
                                   <CheckCircle2 className="w-5 h-5 text-orange-500 mt-1" />
                                   <div>
                                       <span className="block text-sm font-black uppercase italic tracking-widest text-white">{i.t}</span>
                                       <span className="text-sm text-zinc-500">{i.d}</span>
                                   </div>
                               </li>
                           ))}
                       </ul>
                   </div>
                   <div className="bg-zinc-950 border border-white/5 rounded-[3rem] p-10 md:p-16 font-mono text-sm relative group">
                        <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
                            <Code className="w-24 h-24 text-orange-500" />
                        </div>
                        <div className="space-y-8 relative z-10">
                            <div className="flex items-center gap-4 text-orange-500">
                                <Search className="w-4 h-4" />
                                <span className="font-bold underline italic uppercase pt-1">Topic Acquisition</span>
                            </div>
                            <div className="pl-6 border-l border-white/10 ml-2 space-y-8">
                                <div className="flex items-center gap-4 text-zinc-300">
                                    <Sparkles className="w-4 h-4 text-amber-500" />
                                    <span>Neural Core (Claude 4.5 Synthesis)</span>
                                </div>
                                <div className="p-8 bg-zinc-900 border border-white/10 rounded-[2rem] space-y-4 shadow-2xl">
                                    <div className="flex items-center gap-2 text-orange-400">
                                        <Brain className="w-3 h-3" />
                                        <span className="text-[10px] font-black uppercase tracking-widest italic">GEO Signal Injection</span>
                                    </div>
                                    <div className="grid grid-cols-1 gap-1 text-[10px] text-zinc-500 font-black uppercase italic tracking-tighter">
                                        <div className="flex justify-between"><span>↳ Passage Split</span><span className="text-emerald-500">DONE</span></div>
                                        <div className="flex justify-between"><span>↳ Citation Check</span><span className="text-emerald-500">DONE</span></div>
                                        <div className="flex justify-between"><span>↳ Entity Map</span><span className="text-emerald-500">DONE</span></div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4 text-zinc-300">
                                    <Database className="w-4 h-4 text-blue-500" />
                                    <span>7 Programmatic JSON-LD Schemas</span>
                                </div>
                                <div className="flex items-center gap-4 text-emerald-500">
                                    <Globe className="w-4 h-4" />
                                    <span className="font-bold underline italic uppercase pt-1">Cloud Deployment Active</span>
                                </div>
                            </div>
                        </div>
                   </div>
               </div>
           </div>
      </section>

      {/* GEO Deep Dive */}
      <section className="py-32 px-6">
          <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div>
                  <p className="text-orange-500 text-[10px] font-black uppercase tracking-widest italic mb-6">Expert Knowledge Base</p>
                  <h2 className="text-5xl font-black tracking-tight uppercase italic mb-8 leading-[0.9]">AI SEO Content Generator Depth</h2>
                  <article className="space-y-8 text-zinc-400 leading-relaxed font-medium">
                      <p>
                        <strong className="text-white italic">Generative Engine Optimization (GEO)</strong> is the strategic practice of structuring content to rank within AI-generated answers. AI engines like Perplexity, ChatGPT, and Gemini use Retrieval-Augmented Generation (RAG) to synthesize answers from high-confidence web passages.
                      </p>
                      <p>
                        AI Gustoov implements every high-impact GEO signal: self-contained 150-word passages, entity disambiguation, definitive answer phrasing, and [Source, Year] citation formats that AI bots are programmed to prioritize.
                      </p>
                      <div className="p-8 bg-orange-500/5 border border-orange-500/10 rounded-2.5xl italic flex gap-4 items-start">
                         <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center shrink-0 text-white font-black italic shadow-lg shadow-orange-500/20 pt-0.5">!</div>
                         <p className="text-sm">
                            Agencies that implement GEO alongside technical SEO see <span className="text-orange-400 font-bold underline underline-offset-4">2-3x more AI citations</span> within 90 days. [Content Marketing Institute, 2025]
                         </p>
                      </div>
                  </article>
              </div>
              <div className="bg-[#0f0f10] border border-white/5 p-12 rounded-[3.5rem] relative overflow-hidden group">
                  <div className="absolute top-0 right-0 p-12 opacity-5 group-hover:opacity-10 transition-opacity">
                     <ShieldCheck className="w-40 h-40 text-orange-500" />
                  </div>
                  <div className="space-y-8 relative z-10">
                      <h4 className="text-[10px] font-black uppercase tracking-widest italic text-zinc-500">AI Crawler Compliance Matrix</h4>
                      <div className="space-y-4">
                         {[
                            { engine: 'ChatGPT / SearchGPT', crawler: 'GPTBot', status: 'Allowed' },
                            { engine: 'Perplexity AI', crawler: 'PerplexityBot', status: 'Allowed' },
                            { engine: 'Google Gemini', crawler: 'Google-Extended', status: 'Allowed' },
                            { engine: 'Claude (Anthropic)', crawler: 'ClaudeBot', status: 'Allowed' },
                            { engine: 'Global Siri Search', crawler: 'Applebot', status: 'Allowed' },
                         ].map(e => (
                             <div key={e.engine} className="flex items-center justify-between p-4 bg-black/40 border border-white/5 rounded-2xl group hover:border-orange-500/20 transition-all">
                                 <div>
                                    <span className="block text-sm font-bold">{e.engine}</span>
                                    <span className="text-[10px] font-mono text-zinc-600">{e.crawler}</span>
                                 </div>
                                 <span className="flex items-center gap-2 text-[10px] font-black text-emerald-500 uppercase tracking-widest italic">
                                    <CheckCircle2 className="w-3 h-3" />
                                    {e.status}
                                 </span>
                             </div>
                         ))}
                      </div>
                      <p className="text-[10px] text-zinc-600 italic mt-6 leading-relaxed uppercase tracking-wider font-black">
                        AI crawler indexing is enabled globally via automated robots.txt management.
                      </p>
                  </div>
              </div>
          </div>
      </section>

      {/* Metrics Section */}
      <section className="py-24 px-6 border-y border-white/5 bg-black/20">
          <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-12 md:gap-24">
              {[
                { l: 'SEO SIGNALS', v: '120+' },
                { l: 'SCHEMAS/POST', v: '7' },
                { l: 'MAX TOKEN PAYLOAD', v: '16K' },
                { l: 'AI ENGINES', v: '6+' },
              ].map(s => (
                  <div key={s.l} className="text-center group">
                      <span className="block text-[10px] font-black uppercase tracking-widest text-zinc-600 mb-2 italic group-hover:text-orange-500 transition-colors">{s.l}</span>
                      <span className="text-5xl font-black italic tracking-tighter group-hover:scale-110 transition-transform block">{s.v}</span>
                  </div>
              ))}
          </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase italic py-4">Simple Agency Pricing</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter', price: '$49', period: '/mo',
                features: ['1 workspace', '50 articles/month', 'All SEO + GEO features', '1 custom domain', 'Email support'],
                cta: 'Get Started', highlight: false,
              },
              {
                name: 'Agency', price: '$149', period: '/mo',
                features: ['10 workspaces', '500 articles/month', 'Auto Publisher', '10 custom domains', 'Priority SEO support', 'White-label blogs'],
                cta: 'Start Pro Trial', highlight: true,
              },
              {
                name: 'Enterprise', price: 'Custom', period: '',
                features: ['Unlimited workspaces', 'Unlimited articles', 'Dedicated API cluster', 'Custom AI model', 'Full Agency SLA'],
                cta: 'Book Demo', highlight: false,
              },
            ].map((p, idx) => (
              <motion.div 
                key={p.name} 
                {...fadeUp}
                transition={{ delay: idx * 0.1 }}
                className={cn(
                    "relative p-12 rounded-[3.5rem] border backdrop-blur-sm transition-all",
                    p.highlight 
                        ? "bg-orange-500/5 border-orange-500/30 shadow-2xl shadow-orange-500/10 scale-105 z-10" 
                        : "bg-zinc-900/40 border-white/5"
                )}
              >
                {p.highlight && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-orange-500 text-white text-[10px] font-black uppercase tracking-widest px-6 py-1.5 rounded-full italic shadow-xl shadow-orange-500/40">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-black text-white italic uppercase tracking-widest mb-2">{p.name}</h3>
                <div className="flex items-end gap-1 mb-10">
                  <span className="text-5xl font-black text-white tracking-tighter italic">{p.price}</span>
                  <span className="text-zinc-500 mb-1 font-black italic uppercase text-xs">{p.period}</span>
                </div>
                <ul className="space-y-4 mb-12">
                  {p.features.map(f => (
                    <li key={f} className="flex items-center gap-3 text-sm text-zinc-400 font-medium italic">
                      <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/auth" className={cn(
                    "block text-center py-5 rounded-3xl text-[10px] font-black uppercase tracking-widest transition-all italic",
                    p.highlight 
                        ? "bg-orange-500 hover:bg-orange-400 text-white shadow-xl shadow-orange-500/20" 
                        : "bg-white/5 hover:bg-white/10 text-white border border-white/10"
                )}>
                  {p.cta}
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-32 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-5xl font-black tracking-tighter uppercase italic py-4">Questions & Proof</h2>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-zinc-900/30 border border-white/5 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-8 text-left group"
                >
                  <span className="text-lg font-black italic uppercase tracking-tighter text-white group-hover:text-orange-500 transition-colors">{faq.q}</span>
                  <div className={cn(
                    "w-8 h-8 rounded-full bg-white/5 flex items-center justify-center transition-transform",
                    openFaq === i ? "rotate-180 bg-orange-500/20" : ""
                  )}>
                    <ChevronDown className={cn("w-4 h-4 text-zinc-500", openFaq === i ? "text-orange-500" : "")} />
                  </div>
                </button>
                <AnimatePresence>
                    {openFaq === i && (
                    <motion.div 
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-8 pb-8"
                    >
                        <p className="text-base text-zinc-400 leading-relaxed font-medium">{faq.a}</p>
                    </motion.div>
                    )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-48 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-orange-500/5 -z-10" />
        <div className="max-w-4xl mx-auto text-center">
             <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic mb-8 py-4 leading-[0.9]">Start Your AI Blog<br /><span className="text-orange-500">Automation Engine</span> Today</h2>
             <p className="text-xl text-zinc-400 mb-16 leading-relaxed max-w-2xl mx-auto font-medium italic">Join SEO agencies using AI Gustoov's automatic blog generator and SEO AI to publish content that ranks.</p>
             <Link href="/auth" className="inline-flex items-center gap-3 bg-orange-500 hover:bg-orange-400 text-white px-16 py-6 rounded-3xl text-xl font-black uppercase italic tracking-widest transition-all shadow-2xl shadow-orange-500/40 active:scale-95 group">
                Start Free — No Card
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
             </Link>
             <div className="mt-12 flex flex-wrap items-center justify-center gap-10 text-[10px] font-black uppercase tracking-widest text-zinc-600 italic">
                <span className="underline decoration-orange-500/20">Free First Workspace</span>
                <span className="underline decoration-orange-500/20">Full SEO/GEO Engine</span>
                <span className="underline decoration-orange-500/20">Cancel Anytime</span>
             </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-16 mb-24">
             <div className="col-span-2">
                <Link href="/landing" className="flex items-center gap-2 mb-8">
                    <div className="w-8 h-8 rounded-lg bg-orange-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
                        <Rocket className="w-4 h-4 text-white" />
                    </div>
                    <span className="text-lg font-black tracking-tighter uppercase italic">AI <span className="text-orange-500">Gustoov</span></span>
                </Link>
                <p className="text-zinc-500 text-sm leading-relaxed max-w-xs font-medium italic">Built for the AI Search Era. Helping agencies scale their content infrastructure with neural optimization.</p>
             </div>
             <div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-white mb-8 italic">Product</h4>
                <div className="flex flex-col gap-4 text-sm font-bold text-zinc-500 italic uppercase tracking-tighter">
                   <a href="#features" className="hover:text-orange-500 transition-colors">Features</a>
                   <a href="#pricing" className="hover:text-orange-500 transition-colors">Pricing</a>
                   <a href="#how-it-works" className="hover:text-orange-500 transition-colors">How It Works</a>
                   <Link href="/auth" className="hover:text-orange-500 transition-colors">Sign In</Link>
                </div>
             </div>
             <div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-white mb-8 italic">Resources</h4>
                <div className="flex flex-col gap-4 text-sm font-bold text-zinc-500 italic uppercase tracking-tighter">
                   <a href="#" className="hover:text-orange-500 transition-colors">GEO Guide</a>
                   <a href="#" className="hover:text-orange-500 transition-colors">Documentation</a>
                   <a href="#" className="hover:text-orange-500 transition-colors">Status</a>
                </div>
             </div>
             <div>
                <h4 className="text-[10px] font-black uppercase tracking-widest text-white mb-8 italic">Legal</h4>
                <div className="flex flex-col gap-4 text-sm font-bold text-zinc-500 italic uppercase tracking-tighter">
                   <a href="#" className="hover:text-orange-500 transition-colors">Privacy</a>
                   <a href="#" className="hover:text-orange-500 transition-colors">Terms</a>
                </div>
             </div>
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-12 border-t border-white/5">
            <p className="text-[10px] text-zinc-600 font-black uppercase tracking-widest italic">© 2025 AI Gustoov. All rights reserved.</p>
            <div className="flex items-center gap-8 text-[10px] text-zinc-700 font-black uppercase tracking-widest italic opacity-40 hover:opacity-100 transition-opacity whitespace-nowrap overflow-x-auto scrollbar-hide max-w-full">
               <span>Claude Sonnet 4.5</span>
               <span>Netlify CDN</span>
               <span>Supabase Data</span>
               <span>Framer Motion v11</span>
            </div>
          </div>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow {
          animation: spin-slow 12s linear infinite;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

    </div>
  );
}
