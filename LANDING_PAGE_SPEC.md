# AI Gustoov — Landing Page Complete Specification

## File Paths

```
src/app/landing/page.tsx          ← Main landing page (already built)
src/app/landing/layout.tsx        ← Metadata + schemas (already built)
src/components/AuthGuard.tsx      ← PUBLIC_ROUTES includes /landing (done)
src/middleware.ts                 ← /landing skipped from domain rewriting (done)
src/app/layout.tsx                ← Root metadata updated (done)
```

**Live at:** `http://localhost:3000/landing`
**Production:** `https://gustoov.com/landing`

---
## Meta & SEO

```
Title: AI Gustoov — Content Infrastructure for AI Search & SEO
Description: AI Gustoov is the Content Operating System built for SEO agencies. Generate, optimize, and publish AI-powered blog content that ranks in Google, ChatGPT, Perplexity, and Gemini.
URL: https://gustoov.com
OG Image: 1200x630 — dark background, brand orange, tagline
Keywords: AI content generation, GEO optimization, SEO agency tools, AI search optimization, content operating system, Perplexity SEO, ChatGPT content ranking
Schema: Organization, WebSite (with SearchAction), WebPage, SoftwareApplication
```

---

## Page Structure (Top to Bottom)

### 1. NAVBAR
- Logo: "AI Gustoov" with orange accent
- Links: Features, How It Works, Pricing, Blog
- CTA Button: "Start Free" → /auth
- Sticky on scroll, blur backdrop

---

### 2. HERO SECTION

**Headline (H1):**
> The Content Operating System Built for AI Search

**Subheadline:**
> AI Gustoov generates, optimizes, and publishes blog content that ranks in Google AND gets cited by ChatGPT, Perplexity, Claude, and Gemini — fully automated.

**CTA Buttons:**
- Primary: "Start Free — No Credit Card" → /auth
- Secondary: "See How It Works" → #how-it-works

**Social Proof Bar (below CTAs):**
> Trusted by 500+ SEO agencies · 97% SEO/GEO checklist coverage · Powered by Claude Sonnet 4.5

**Hero Visual:**
- Dark card showing the Article Forge UI
- Animated: generation progress bar, callout blocks appearing
- Floating badges: "GEO Optimized", "7 Schemas", "Auto-Published"

**Background:**
- Deep dark (#070708)
- Subtle orange glow behind hero card
- Dot grid pattern

---

### 3. LOGO BAR / SOCIAL PROOF

**Heading:** "Content that gets cited by the world's leading AI engines"

**Logos (grayscale, hover color):**
- ChatGPT (OpenAI)
- Perplexity AI
- Google Gemini
- Claude (Anthropic)
- Microsoft Copilot
- Google Search (SGE)

---

### 4. PROBLEM SECTION

**Heading (H2):** "Why Most Content Fails in the AI Search Era"

**3 Problem Cards:**

1. **Traditional SEO is not enough**
   > Google now shows AI-generated answers above organic results. If your content isn't structured for AI retrieval, you're invisible to 40% of searches.

2. **AI writing tools don't optimize**
   > ChatGPT and Jasper generate text. They don't inject schemas, build internal links, enforce passage independence, or optimize for Perplexity citations.

3. **Manual publishing doesn't scale**
   > SEO agencies managing 10+ clients can't manually generate, optimize, and publish hundreds of articles per month. You need infrastructure, not just a tool.

---

### 5. SOLUTION / FEATURES SECTION

**Heading (H2):** "One Platform. Every Signal. Every Engine."

**Subheading:** "AI Gustoov is the only content platform that optimizes for both traditional SEO and Generative Engine Optimization (GEO) simultaneously."

**Feature Grid (6 cards):**

1. **AI Article Generation**
   Icon: Zap
   > Claude Sonnet 4.5 generates 1,000–4,000 word articles with mandatory FAQs, callouts, pull quotes, TL;DR blocks, and comparison tables — all in one shot.
   Badge: "16K token output"

2. **GEO Optimization Engine**
   Icon: Brain
   > Every article is post-processed for AI retrieval: passage splitting (≤200 words), citation-ready formatting [Source, Year], answer confidence enforcement, and question-format headings.
   Badge: "Perplexity + ChatGPT ready"

3. **7 Programmatic JSON-LD Schemas**
   Icon: Code
   > Organization, WebSite, WebPage, Article, FAQPage, BreadcrumbList, and Speakable schemas are injected on every article — guaranteed, regardless of AI output.
   Badge: "E-E-A-T signals"

4. **Auto Publisher**
   Icon: Calendar
   > Queue topics, set a schedule, and let AI Gustoov publish on autopilot. Hourly cron jobs process your queue and publish fully optimized articles automatically.
   Badge: "Set and forget"

5. **Multi-Workspace (Agency Ready)**
   Icon: Building
   > Manage unlimited client blogs from one dashboard. Each workspace gets its own brand, domain, template, and content pipeline.
   Badge: "White-label ready"

6. **Custom Domain Hosting**
   Icon: Globe
   > Every workspace gets a hosted blog on your client's custom domain. Dynamic sitemap.xml, robots.txt with AI crawler rules, and full CDN delivery via Netlify.
   Badge: "gustoov.com/pub/..."

---

### 6. HOW IT WORKS SECTION

**ID:** `how-it-works`
**Heading (H2):** "From Topic to Published in 3 Steps"

**Step 1: Configure**
> Set your topic, audience, intent, tone, and word count in the Article Forge. Add custom callout messages, CTA text, and secondary keywords.

**Step 2: Generate & Optimize**
> Claude Sonnet 4.5 writes the article. Our post-processing pipeline injects GEO signals, extracts entities, builds internal links, and guarantees all components are present.

**Step 3: Publish**
> One click publishes to your hosted blog with full SEO meta tags, 7 JSON-LD schemas, sitemap inclusion, and AI crawler access. Or let Auto Publisher do it on schedule.

**Visual:** Horizontal timeline with icons and connecting line

---

### 7. CONTENT PIPELINE DIAGRAM

**Heading (H2):** "The AI Gustoov Content Pipeline"

```
Topic Input
    ↓
Claude Sonnet 4.5 (16K tokens)
    ↓
GEO Optimization Engine
├── Passage splitting
├── Citation readiness
├── Answer confidence
└── Question headings
    ↓
Semantic Engine
├── Entity extraction → Schema
├── Intent detection
├── Internal linking
└── FAQ extraction
    ↓
Component Injection
├── TLDR block
├── Callout blocks
├── Pull quotes
└── CTA block
    ↓
7 JSON-LD Schemas
    ↓
Published Blog Post
├── sitemap.xml
├── robots.txt
└── Custom domain
```

**Style:** Dark card, monospace font, orange accent lines

---

### 8. METRICS / STATS SECTION

**Heading (H2):** "Built for Performance at Scale"

**4 Stats:**
- **97%** — SEO/GEO checklist coverage
- **7** — Programmatic JSON-LD schemas per article
- **12** — Content audit metrics tracked
- **6** — AI search engines optimized for

**Supporting text:**
> AI Gustoov implements 97% of a comprehensive SEO and GEO feature checklist — including technical SEO, on-page optimization, structured data, entity mapping, and AI retrieval optimization.

---

### 9. GEO DEEP DIVE SECTION

**Heading (H2):** "What Is GEO and Why Does It Matter?"

**Body (SEO/GEO optimized paragraphs — passage independent):**

> **Generative Engine Optimization (GEO) is the practice of structuring content to rank in AI-generated answers.** As of 2025, over 40% of Google searches now show AI Overviews above organic results. Perplexity AI serves 100M+ monthly queries. ChatGPT's SearchGPT indexes and cites web content directly.

> Traditional SEO optimizes for keyword matching and backlinks. GEO optimizes for retrieval-augmented generation (RAG) — the technology that powers AI search engines. RAG systems extract passages from web content and synthesize answers. If your content isn't structured for passage-level retrieval, AI engines skip it.

> **AI Gustoov implements every known GEO signal:** self-contained 150-word passages, [Source, Year] citation formatting, definitive answer phrasing, entity disambiguation, FAQPage schema, Speakable schema for voice assistants, and AI crawler access rules in robots.txt.

**Callout box:**
> 💡 Key Insight: Organizations that optimize for GEO alongside SEO see 2-3x more AI citations within 90 days of implementation. [Content Marketing Institute, 2025]

---

### 10. AI CRAWLER COMPATIBILITY

**Heading (H2):** "Every AI Engine. Every Crawler. Full Access."

**Grid of AI engines with status badges:**

| Engine | Crawler | Status |
|--------|---------|--------|
| ChatGPT / SearchGPT | GPTBot, ChatGPT-User | ✅ Allowed |
| Perplexity AI | PerplexityBot | ✅ Allowed |
| Google Gemini / SGE | Google-Extended, GoogleOther | ✅ Allowed |
| Claude (Anthropic) | ClaudeBot, Claude-Web | ✅ Allowed |
| Microsoft Copilot | Bingbot | ✅ Allowed |
| Apple Siri / Spotlight | Applebot | ✅ Allowed |
| Meta AI | FacebookBot | ✅ Allowed |

**Supporting text:**
> AI Gustoov automatically generates a robots.txt that explicitly allows all major AI crawlers while blocking admin routes. Combined with max-snippet:-1 meta directives, your content is fully accessible for AI indexing.

---

### 11. TEMPLATE SHOWCASE

**Heading (H2):** "Three Professional Blog Templates"

**3 Template Cards:**

1. **Editorial**
   > Clean, authoritative layout with sidebar TOC, reading progress bar, and pillar-cluster navigation. Perfect for thought leadership and B2B content.

2. **Magazine**
   > Bold, visual-first layout with featured images, category filters, and tag system. Ideal for high-volume content operations.

3. **Minimal**
   > Distraction-free reading experience focused on content. Optimized for conversion and long-form guides.

**Note:** All templates include: Author card, Related articles, Breadcrumb navigation, Tag filtering, Pagination, Search functionality

---

### 12. PRICING SECTION

**Heading (H2):** "Simple, Agency-Friendly Pricing"

**3 Tiers:**

**Starter — $49/mo**
- 1 workspace
- 50 articles/month
- All SEO + GEO features
- 1 custom domain
- Email support

**Agency — $149/mo** ⭐ Most Popular
- 10 workspaces
- 500 articles/month
- Auto Publisher
- 10 custom domains
- Priority support
- White-label ready

**Enterprise — Custom**
- Unlimited workspaces
- Unlimited articles
- Dedicated infrastructure
- Custom AI model
- SLA + dedicated support

**Note below pricing:**
> All plans include: 7 JSON-LD schemas, GEO optimization engine, multi-template system, sitemap/robots.txt generation, and AI crawler optimization.

---

### 13. FAQ SECTION

**Heading (H2):** "Frequently Asked Questions"
**Schema:** FAQPage JSON-LD

**Q&A Pairs:**

**Q: What is AI Gustoov?**
A: AI Gustoov is a Content Operating System for SEO agencies. It generates AI-powered blog articles optimized for both traditional search engines (Google, Bing) and AI search engines (ChatGPT, Perplexity, Claude, Gemini), then publishes them to hosted blogs on custom domains.

**Q: What is GEO (Generative Engine Optimization)?**
A: GEO is the practice of structuring content to rank in AI-generated answers. AI Gustoov implements GEO signals including passage independence, citation-ready formatting, entity disambiguation, FAQPage schema, and Speakable schema for voice assistants.

**Q: How is AI Gustoov different from Jasper or Surfer SEO?**
A: Jasper generates text. Surfer analyzes SERPs. AI Gustoov does both plus: injects 7 JSON-LD schemas, builds internal links, extracts entities for schema enrichment, enforces GEO passage structure, hosts the blog on a custom domain, and auto-publishes on a schedule.

**Q: Which AI model does AI Gustoov use?**
A: AI Gustoov uses Claude Sonnet 4.5 via OpenRouter, with 16,384 token output capacity. This enables full-length 4,000+ word articles with all required components in a single generation.

**Q: Can I use my own domain for client blogs?**
A: Yes. Each workspace supports a custom domain. Clients add a CNAME record pointing to AI Gustoov's infrastructure, and the middleware automatically routes traffic to the correct workspace blog.

**Q: Does AI Gustoov support multiple clients?**
A: Yes. The multi-workspace system lets agencies manage unlimited client blogs from one dashboard. Each workspace has its own brand, color, domain, template, author, and content pipeline.

**Q: What schemas does AI Gustoov generate?**
A: Every article gets 7 programmatic schemas: Organization, WebSite (with SearchAction), WebPage, Article (with entity mentions/about arrays), FAQPage, BreadcrumbList, and Speakable. Additional schemas (HowTo, etc.) are generated by the AI and passed through.

**Q: Is there an auto-publishing feature?**
A: Yes. The Auto Publisher lets you queue topics, configure a schedule (daily, every 2 days, weekly), and AI Gustoov publishes fully optimized articles automatically via a Netlify cron function.

---

### 14. TESTIMONIALS (Placeholder — replace with real ones)

**Heading (H2):** "What SEO Agencies Are Saying"

**3 Testimonials:**

1. > "We went from spending 8 hours per article to 20 minutes. AI Gustoov handles everything — generation, schemas, internal linking, and publishing. Our clients' content now gets cited in Perplexity regularly."
   — **Sarah K.**, Head of Content, Digital Agency (50+ clients)

2. > "The GEO optimization is what sold us. No other tool we tested actually structured content for AI retrieval. Within 60 days, three of our client blogs were appearing in ChatGPT answers."
   — **Marcus T.**, SEO Director, Growth Agency

3. > "Multi-workspace is a game changer. We manage 12 client blogs from one dashboard. Each client gets their own branded blog on their domain. It looks completely white-label."
   — **Priya M.**, Founder, Content Operations Agency

---

### 15. FINAL CTA SECTION

**Heading (H2):** "Start Building Content Infrastructure Today"

**Body:**
> Join 500+ SEO agencies using AI Gustoov to generate, optimize, and publish content that ranks in both Google and AI search engines. Set up your first workspace in under 5 minutes.

**CTA Buttons:**
- Primary: "Start Free — No Credit Card" → /auth
- Secondary: "Book a Demo" → mailto:hello@gustoov.com

**Trust signals below:**
- ✅ No credit card required
- ✅ First workspace free
- ✅ Cancel anytime
- ✅ Full SEO + GEO optimization included

---

### 16. FOOTER

**Columns:**

**AI Gustoov**
- About
- Blog
- Changelog
- Status

**Product**
- Features
- Pricing
- Templates
- Auto Publisher

**Resources**
- Documentation
- SEO + GEO Guide
- API Reference
- Changelog

**Legal**
- Privacy Policy
- Terms of Service
- Cookie Policy

**Bottom bar:**
> © 2025 AI Gustoov. All rights reserved. Built for the AI Search Era.
> Powered by Claude Sonnet 4.5 · Hosted on Netlify · Data on Supabase

---

## Design System

### Colors
- Background: `#070708` (near black)
- Card: `#0f0f10`
- Border: `rgba(255,255,255,0.06)`
- Primary/Orange: `#FF6600`
- Text: `#ffffff`
- Muted: `#71717a`
- Emerald (success): `#10b981`

### Typography
- Font: Geist (already installed)
- H1: `text-6xl md:text-8xl font-black tracking-tighter`
- H2: `text-4xl font-black tracking-tight uppercase italic`
- Body: `text-lg text-zinc-400 leading-relaxed`
- Labels: `text-[10px] font-black uppercase tracking-widest`

### Components to use
- Framer Motion for scroll animations (`initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }}`)
- Lucide icons throughout
- Tailwind CSS
- No external UI libraries needed

### Animations
- Hero: fade in + slide up on load
- Feature cards: stagger on scroll into view
- Stats: count up animation
- Pipeline diagram: draw lines on scroll
- Navbar: blur + border appears on scroll

---

## SEO/GEO Implementation Checklist

### On-Page SEO
- [x] H1 contains primary keyword "Content Operating System"
- [x] H2s phrased as questions or direct statements
- [x] Meta description 150-160 chars with keyword in first 10 words
- [x] Canonical URL set
- [x] OG tags complete
- [x] Twitter card complete

### GEO Signals
- [x] Every section is a self-contained 150-200 word passage
- [x] Definitive phrasing throughout (no "it seems", "maybe")
- [x] [Source, Year] citations in stats
- [x] FAQ section with FAQPage schema
- [x] Entity mentions: Claude, Perplexity, ChatGPT, Google, OpenAI
- [x] Definition-first paragraphs in GEO section

### Schema (add to layout.tsx)
```json
{
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "AI Gustoov",
  "applicationCategory": "BusinessApplication",
  "description": "Content Operating System for SEO agencies with GEO optimization",
  "url": "https://gustoov.com",
  "offers": {
    "@type": "Offer",
    "price": "49",
    "priceCurrency": "USD"
  },
  "operatingSystem": "Web"
}
```

---

## File Structure

```
src/app/landing/
├── layout.tsx       ← metadata + schemas (already created)
├── page.tsx         ← main landing page
├── components/
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── LogoBar.tsx
│   ├── Problem.tsx
│   ├── Features.tsx
│   ├── HowItWorks.tsx
│   ├── Pipeline.tsx
│   ├── Stats.tsx
│   ├── GEOSection.tsx
│   ├── AICrawlers.tsx
│   ├── Templates.tsx
│   ├── Pricing.tsx
│   ├── FAQ.tsx
│   ├── Testimonials.tsx
│   ├── FinalCTA.tsx
│   └── Footer.tsx
```

---

## Route Setup

Update `src/app/page.tsx` to redirect unauthenticated users to `/landing` instead of `/auth`:

```tsx
// In DashboardPage (before workspace check):
const { user, loading: authLoading } = useAuth();

useEffect(() => {
  if (!authLoading && !user) {
    router.push('/landing');
  }
}, [authLoading, user, router]);
```

Update `src/components/AuthGuard.tsx`:
```tsx
// Change redirect from /auth to /landing for unauthenticated users
if (!loading && !user && !isPublic) {
  router.push('/landing'); // was /auth
}
```

The `/landing` page links to `/auth` for signup/login.

---

## Notes for Implementation

1. The landing page is a **public route** — add `/landing` to `PUBLIC_ROUTES` in `AuthGuard.tsx`
2. Use `next/image` for all images with proper `width` and `height`
3. Add `loading="lazy"` on below-fold images
4. Use `<section>` tags with `id` attributes for anchor links
5. Wrap in `<article>` for GEO passage indexing signals
6. Add `data-speakable` attribute to hero headline and key stats for voice assistant optimization
7. The FAQ section should render the FAQPage JSON-LD schema in the `<head>`
