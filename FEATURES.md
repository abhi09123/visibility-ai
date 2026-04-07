# Visibility AI — Content Infrastructure Platform

## Complete Feature Reference

> Visibility AI is a Content Operating System for SEO agencies, purpose-built for the AI search era.
> It generates, optimizes, hosts, and distributes blog content that ranks in both traditional search engines and AI-powered answer engines (ChatGPT, Perplexity, Claude, Gemini).

---

## 1. AI Content Generation Engine

| Feature | Description | Manual | Auto |
|---|---|---|---|
| AI long-form article generation | Claude Sonnet 4.5 via OpenRouter, 16K token output | ✅ | ✅ |
| Configurable word count | ~1,000 / ~2,500 / ~4,000 word targets with hard enforcement | ✅ | ✅ |
| Persona-calibrated writing | Beginner / Intermediate / Expert audience adaptation | ✅ | ✅ |
| Search intent adaptation | Informational / Commercial / Transactional / Navigational writing styles | ✅ | ✅ |
| Tone of voice control | Professional / Casual / Technical / Friendly / Authoritative | ✅ | ✅ |
| Secondary keyword integration | User-provided LSI keywords woven into headings and body | ✅ | ✅ |
| Auto-derived LSI keywords | AI derives 3-5 LSI keywords when none provided | ✅ | ✅ |
| Pillar page generation | 360-degree breadth coverage, ultimate guide structure | ✅ | ✅ |
| Cluster post generation | Deep-dive tactical content linked to parent pillar | ✅ | ✅ |
| FAQ section generation | 8-10 Q&A pairs in body + FAQPage schema | ✅ | ✅ |
| TL;DR summary generation | Concise 2-3 sentence summary block after intro | ✅ | ✅ |
| Comparison table generation | Structured tables for featured snippet eligibility | ✅ | ✅ |
| Statistics insertion with sources | `[Fact]. [Source, Year]` citation format | ✅ | ✅ |
| Callout block injection | Key Insight / Industry Data / Pro Tip / Warning blocks | ✅ | ✅ |
| Pull quote extraction | Auto-extracts impactful sentences as styled quotes | ✅ | ✅ |
| Mid-article CTA placement | Branded CTA block at ~60% scroll depth | ✅ | ✅ |
| User-provided callout messages | Custom callout content from Article Forge form | ✅ | — |
| Cover image generation | Branded SVG with gradient, title, category, brand name | ✅ | ✅ |
| Cover image alt text | SEO-optimized alt text auto-generated | ✅ | ✅ |

---

## 2. GEO Optimization Engine (Generative Engine Optimization)

### 2a. AI Search Ranking Signals

| Feature | Description | Manual | Auto |
|---|---|---|---|
| Citation-ready formatting | Every claim formatted as `[Fact]. [Source, Year]` | ✅ | ✅ |
| Answer confidence enforcement | Auto-replaces 12 hedging patterns ("it seems", "maybe", "possibly") with confident language | ✅ | ✅ |
| Entity disambiguation | Full entity names on first mention, e.g. "Google Search Generative Experience (SGE)" | ✅ | ✅ |
| Question-format headings | Ensures H2s are phrased as questions to trigger PAA and AI citations | ✅ | ✅ |
| Novelty signal | "What others miss" / unique insight sections for differentiation | ✅ | ✅ |
| Definition-first sections | H2 first-sentences auto-bolded as definitive statements AI can quote | ✅ | ✅ |
| Quotable declarative sentences | Bold statements extracted for pull quotes and AI citation | ✅ | ✅ |

### 2b. RAG (Retrieval-Augmented Generation) Optimization

| Feature | Description | Manual | Auto |
|---|---|---|---|
| Passage independence | Auto-splits paragraphs >200 words into ~150 word self-contained blocks | ✅ | ✅ |
| AI retrieval chunk optimization | Every 150-200 word block is independently rankable | ✅ | ✅ |
| Structured answer blocks | Callout/TLDR/FAQ blocks formatted for direct AI extraction | ✅ | ✅ |
| Section summary sentences | Each H2 opens with a definitive summary sentence | ✅ | ✅ |

### 2c. Voice Search & Assistant Optimization

| Feature | Description | Manual | Auto |
|---|---|---|---|
| Speakable schema | SpeakableSpecification targeting h1, h2, tldr sections | ✅ | ✅ |
| Voice-friendly sentence structure | Short, declarative sentences optimized for voice readout | ✅ | ✅ |
| FAQ structured answers | Question/answer pairs optimized for voice assistant responses | ✅ | ✅ |

### 2d. AI Crawler Access Control

| Feature | Description |
|---|---|
| GPTBot (OpenAI/ChatGPT) | ✅ Allowed in robots.txt |
| ChatGPT-User | ✅ Allowed |
| ClaudeBot (Anthropic) | ✅ Allowed |
| Claude-Web | ✅ Allowed |
| PerplexityBot | ✅ Allowed |
| Google-Extended (Gemini/SGE) | ✅ Allowed |
| GoogleOther | ✅ Allowed |
| Bingbot (Microsoft Copilot) | ✅ Allowed |
| FacebookBot (Meta AI) | ✅ Allowed |
| Applebot (Siri/Spotlight) | ✅ Allowed |
| DuckDuckBot | ✅ Allowed |
| AI content indexing signals | ✅ `max-snippet:-1, max-image-preview:large` in robots meta |

---

## 3. On-Page SEO

| Feature | Description | Manual | Auto |
|---|---|---|---|
| Title tag optimization | Keyword + power word + year, <65 chars | ✅ | ✅ |
| Meta description generation | Keyword in first 10 words + CTA, 150-160 chars | ✅ | ✅ |
| Keyword placement optimization | Primary keyword in title, H1, intro, H2s, meta description | ✅ | ✅ |
| Heading structure (H1-H6) | Validated hierarchy with H2 query targeting and H3 long-tail | ✅ | ✅ |
| Slug optimization | URL-safe, keyword-rich slugs auto-generated | ✅ | ✅ |
| Canonical tag | Auto-generated canonical URL per article | ✅ | ✅ |
| Hreflang tags | Locale-aware alternate links + x-default | ✅ | ✅ |
| Robots meta | `index, follow` with max-snippet, max-image-preview directives | ✅ | ✅ |
| Author metadata | Author name in meta + Person schema | ✅ | ✅ |
| Publisher metadata | Organization name + publisher schema | ✅ | ✅ |
| Article published time | `article:published_time` meta tag | ✅ | ✅ |
| Article modified time | `article:modified_time` meta tag | ✅ | ✅ |
| Article section | `article:section` category meta | ✅ | ✅ |
| Article tags | `article:tag` meta for each tag | ✅ | ✅ |
| Reading time calculation | Auto-calculated from word count | ✅ | ✅ |
| Word count tracking | Displayed in Content Audit panel | ✅ | ✅ |

---

## 4. Schema / Structured Data (7 Programmatic Schemas)

All schemas are generated programmatically in `ArticleHead.tsx` — guaranteed on every article regardless of AI output.

| Schema | Type | Description |
|---|---|---|
| Organization | `@type: Organization` | Brand name, URL, logo |
| WebSite | `@type: WebSite` | Site name, URL, SearchAction for Sitelinks SearchBox |
| WebPage | `@type: WebPage` | Page metadata, breadcrumb, isPartOf WebSite |
| Article | `@type: Article` | Headline, author (Person), publisher, dates, `mentions` and `about` entity arrays |
| FAQPage | `@type: FAQPage` | Q&A pairs from frontmatter YAML or auto-extracted from body |
| BreadcrumbList | `@type: BreadcrumbList` | Home → Blog → Category → Article |
| Speakable | `@type: SpeakableSpecification` | cssSelector targeting h1, h2, tldr for voice assistants |

Additionally, AI-generated schemas (HowTo, etc.) are parsed from `<script type="application/ld+json">` blocks in the article body and passed through.

---

## 5. Semantic Intelligence Engine

| Feature | Description | Manual | Auto |
|---|---|---|---|
| Entity extraction | Extracts organizations, technologies, products, concepts, people from content | ✅ | ✅ |
| Entity schema injection | Extracted entities injected into frontmatter YAML → Article schema `mentions`/`about` | ✅ | ✅ |
| Search intent detection | Auto-classifies articles as Informational/Commercial/Transactional/Navigational | ✅ | ✅ |
| Automatic internal linking | Scans body for mentions of other article titles, injects markdown links (max 5) | ✅ | ✅ |
| Simplified title matching | Strips year/power words for broader link matching | ✅ | ✅ |
| Internal link graph building | Tracks all cross-article link relationships | ✅ | ✅ |
| Topical authority analysis | Pillar coverage, cluster depth, orphan detection, authority score (0-100) | ✅ | ✅ |
| Content gap detection | Identifies pillars needing more clusters, categories with thin coverage | ✅ | ✅ |
| Orphan cluster detection | Flags cluster posts with no parent pillar | ✅ | ✅ |
| FAQ extraction from body | Parses `### Question?` + answer paragraphs → injects into frontmatter for FAQPage schema | ✅ | ✅ |

---

## 6. Internal SEO & Topical Authority

| Feature | Description |
|---|---|
| Pillar-cluster architecture | Articles classified as Pillar Page or Cluster Post |
| Pillar-cluster linking | PillarClusterBanner shows parent link on clusters, child list on pillars |
| Cluster parent selector | Article Forge form lets users link cluster posts to pillar pages |
| Related articles section | Shows 3 related articles (same category prioritized) |
| Tag system | Comma-separated tags, `article:tag` meta, tag filter on blog index |
| Tag pills on article cards | Visual tag display on blog index cards |
| Breadcrumb navigation | Home → Category → Article with BreadcrumbList schema |
| Topical Authority dashboard | `/authority` page with score, pillar map, link graph, intent distribution, gaps |

---

## 7. Image SEO

| Feature | Description |
|---|---|
| Branded cover image generation | SVG with gradient background, dot pattern, category pill, title, brand footer |
| `og:image` meta tag | Cover image URL in Open Graph |
| `og:image:width` / `og:image:height` | 1200×630 dimensions |
| `twitter:image` meta tag | Cover image for Twitter cards |
| Image alt text generation | SEO-optimized alt text auto-generated from title + category |
| Image upload in editor | Custom modal with URL paste + Supabase Storage upload + alt text field |
| Lazy loading | `loading="lazy"` on all article images |
| Figure + figcaption | Images wrapped in `<figure>` with alt text as caption |

---

## 8. Social SEO Suite

| Feature | Description |
|---|---|
| Open Graph tags | og:title, og:description, og:type, og:url, og:site_name, og:locale, og:image, og:image:alt, og:image:width, og:image:height |
| Twitter Card tags | twitter:card (summary_large_image), twitter:title, twitter:description, twitter:image, twitter:site, twitter:creator |
| Pinterest Rich Pins | `og:rich_attachment` meta |
| Social preview optimization | All meta tags optimized for link preview rendering |

---

## 9. Technical SEO Infrastructure

| Feature | Description |
|---|---|
| Dynamic sitemap.xml | Auto-generated from all published articles, includes lastmod, changefreq, priority |
| Sitemap auto-updates | Rebuilds on every request with latest published articles |
| robots.txt generation | Dynamic per-workspace with AI crawler rules |
| Canonical URL generation | Auto-generated, domain-aware (custom domain or app domain) |
| Custom domain routing | Middleware detects custom domains → Supabase workspace lookup → URL rewrite |
| Domain auto-registration | Netlify API integration for custom domain setup |
| Domain-aware URL generation | `useBlogUrl()` hook generates correct URLs for custom vs app domains |
| Crawl optimization | `max-snippet:-1, max-image-preview:large, max-video-preview:-1` |
| Hreflang + x-default | Locale-aware alternate links |
| Static asset exclusion | robots.txt blocks /api/, /branding, /settings, /articles, /analytics |

---

## 10. Content Audit & Quality Analysis (12 Metrics)

### SEO Metrics

| Metric | What it measures |
|---|---|
| Word Count | Body word count vs target (1K/2.5K/4K) |
| Readability | Flesch-Kincaid score (Easy/Moderate/Technical) |
| Primary Keyword | Exact match count + individual word coverage % |
| Heading Structure | H2 section count |
| FAQ Section | FAQ content detection |
| Avg Sentence Length | Words per sentence |

### GEO Metrics

| Metric | What it measures |
|---|---|
| Passage Independence | % of paragraphs ≤200 words (RAG-retrieval ready) |
| Citation Readiness | Count of bold definitive statements (AI-quotable) |
| Entity Density | Entity mention count |
| Source Citations | `[Source, Year]` pattern count |
| Question Headings | H2s phrased as questions (PAA + AI citation triggers) |
| Answer Confidence | Hedging language detection (weakens AI citation) |

### Additional Checks

| Check | Description |
|---|---|
| Duplicate detection | Queries Supabase for articles with similar titles |

---

## 11. E-E-A-T Signals (Experience, Expertise, Authoritativeness, Trustworthiness)

| Feature | Description |
|---|---|
| Author card | Rendered on every article with name, bio, image, Twitter link |
| Author Person schema | `@type: Person` with name, image, url, sameAs (Twitter) |
| Publisher Organization schema | `@type: Organization` with name, url, logo |
| Expert citation insertion | `[Source, Year]` format throughout content |
| Entity mentions in schema | Article schema `mentions` array with typed entities |
| About entities in schema | Article schema `about` array for topic entities |
| Brand identity | Consistent brand name, color, logo across all templates |

---

## 12. Blog Hosting & Template System

| Feature | Description |
|---|---|
| 3 blog templates | Editorial, Magazine, Minimal — each with Layout, BlogIndex, ArticlePage |
| Template selector | Branding Studio lets users pick template |
| Dynamic template resolution | `resolveTemplate()` loads correct template set from registry |
| Blog index with pagination | `usePagination()` hook, LoadMore component |
| Search functionality | Blog index search across titles and descriptions |
| Category filtering | Filter articles by category on blog index |
| Tag filtering | TagFilter component with tag pills |
| Reading progress bar | Scroll-based progress indicator on article pages |
| Table of contents | Dynamic TOC from H2 headings in sidebar |
| Responsive design | Mobile-first, all templates responsive |

---

## 13. Branding Studio

| Feature | Description |
|---|---|
| Template selector | Choose Editorial / Magazine / Minimal |
| Logo upload | Upload brand logo |
| Brand color | Primary color used across all components |
| Header color | Custom header background |
| Header link color | Custom header navigation link color |
| Footer color | Custom footer background |
| Footer link color | Custom footer link color |
| CTA button config | Text, link, color, description |
| Menu links | Configurable header navigation |
| Footer links | Configurable footer navigation |
| Domain config | Custom domain setting |
| Locale config | Language/locale for hreflang |
| Twitter handle | For twitter:site and twitter:creator meta |
| Author name/bio/image/url | For author card and Person schema |
| Live preview | Right-side preview updates in real-time |
| Supabase persistence | All settings saved to `workspaces` table |

---

## 14. Article Management

| Feature | Description |
|---|---|
| Article Forge modal | Full generation form with all parameters |
| Article list | Table with title, status, visibility score, date, actions |
| Edit page | `/articles/edit/[slug]` with Edit/Preview modes |
| WYSIWYG editor | MDXEditor with custom image upload modal |
| Auto-save (drafts) | Saves as Draft immediately after generation |
| Auto-save (edits) | Saves every 2 seconds while editing |
| Auto-save tooltip | Floating notification on edit page, auto-dismisses after 5s |
| Publish flow | Draft → Published with status update and redirect |
| Delete with confirmation | Modal confirmation before Supabase delete |
| Content Audit panel | 12-metric quality analysis on edit/preview pages |
| View mode toggle | Switch between Edit (WYSIWYG) and Preview (rendered) |
| Frontmatter preservation | Strips for editor, re-attaches on save |

---

## 15. Auto Publisher

| Feature | Description |
|---|---|
| Topic queue | Add topics with metadata to publish queue |
| Schedule config | Frequency (days), publish time, enable/disable |
| Netlify cron function | Runs every hour, checks schedule, processes queue |
| Full post-processing | Same GEO engine as manual: callouts, entities, linking, RAG |
| Auto cover image | Generated on publish |
| Auto status management | Queue items: pending → generating → published/failed |
| Next publish scheduling | Auto-calculates next publish time after each run |
| Error handling | Failed items marked with error message |

---

## 16. Post-Processing Pipeline (Runs on Every Article)

Both manual and auto-published articles pass through the same pipeline:

```
Raw AI Output
  ↓
1. Strip HTML section tags
  ↓
2. GEO Optimization Engine
   ├── Passage splitting (>200 words → ~150 word blocks)
   ├── Citation readiness (bold H2 first-sentences)
   ├── Answer confidence (strip hedging language)
   └── Question-format heading enforcement
  ↓
3. Entity Extraction → frontmatter YAML → Article schema mentions/about
  ↓
4. Search Intent Detection → Informational/Commercial/Transactional/Navigational
  ↓
5. FAQ Extraction from body → frontmatter YAML → FAQPage schema fallback
  ↓
6. Component Injection (if AI missed them)
   ├── :::tldr block (after intro)
   ├── :::callout blocks (spread evenly, user-provided or auto-generated)
   ├── :::pullquote (at ~30% depth, extracted from content)
   └── :::cta::: (at ~60% depth)
  ↓
7. Internal Link Injection (max 5, title matching + simplified matching)
  ↓
8. Entity injection into frontmatter YAML
  ↓
Final Processed Article → Supabase
```

---

## 17. Custom Domain System

| Feature | Description |
|---|---|
| Middleware domain detection | Next.js middleware intercepts custom domain requests |
| Supabase workspace lookup | Maps domain → workspace ID via REST API |
| URL rewriting | `blog.client.com/slug` → `/pub/workspace-id/slug` |
| Domain-aware URLs | `useBlogUrl()` generates correct links per domain context |
| Netlify domain registration | API integration for custom domain setup |
| Domain caching | In-memory cache for workspace lookups |
| Sitemap on custom domain | `blog.client.com/sitemap.xml` works |
| Robots.txt on custom domain | `blog.client.com/robots.txt` works |

---

## 18. Topical Authority Dashboard (`/authority`)

| Feature | Description |
|---|---|
| Authority score | 0-100 score based on pillar coverage, cluster depth, volume, orphan penalty |
| Published article count | Total published articles |
| Pillar page count | Number of authority hubs |
| Internal link count | Cross-article connections |
| Search intent distribution | Bar chart showing Informational/Commercial/Transactional/Navigational split |
| Pillar-cluster map | Visual map with cluster count per pillar, depth indicators |
| Internal link graph | Edge list showing from → to article connections |
| Orphan cluster warnings | Unlinked cluster posts with "Fix" links to editor |
| Content gap suggestions | Pillars needing more clusters, thin categories |

---

## 19. Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Database | Supabase (PostgreSQL) |
| AI Model | Anthropic Claude Sonnet 4.5 via OpenRouter |
| Hosting | Netlify (with @netlify/plugin-nextjs) |
| Editor | MDXEditor (WYSIWYG) |
| Markdown | react-markdown + remark-gfm |
| Frontmatter | gray-matter |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| Theme | next-themes (dark/light) |
| Scheduled Jobs | Netlify Functions (cron) |
| Storage | Supabase Storage (images bucket) |

---

## 20. Architecture Summary

```
┌─────────────────────────────────────────────────────────┐
│                    VISIBILITY AI                         │
│              Content Infrastructure Platform              │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │ Article Forge │  │Auto Publisher │  │  Branding    │  │
│  │  (Manual)     │  │  (Scheduled)  │  │  Studio      │  │
│  └──────┬───────┘  └──────┬───────┘  └──────────────┘  │
│         │                  │                             │
│         ▼                  ▼                             │
│  ┌─────────────────────────────────────┐                │
│  │     AI Generation (Claude 4.5)      │                │
│  └──────────────┬──────────────────────┘                │
│                 ▼                                        │
│  ┌─────────────────────────────────────┐                │
│  │     Post-Processing Pipeline        │                │
│  │  ┌─────────────────────────────┐    │                │
│  │  │ GEO Optimization Engine     │    │                │
│  │  │ • Passage splitting         │    │                │
│  │  │ • Citation readiness        │    │                │
│  │  │ • Answer confidence         │    │                │
│  │  │ • Question headings         │    │                │
│  │  └─────────────────────────────┘    │                │
│  │  ┌─────────────────────────────┐    │                │
│  │  │ Semantic Engine             │    │                │
│  │  │ • Entity extraction         │    │                │
│  │  │ • Intent detection          │    │                │
│  │  │ • Internal linking          │    │                │
│  │  │ • FAQ extraction            │    │                │
│  │  └─────────────────────────────┘    │                │
│  │  ┌─────────────────────────────┐    │                │
│  │  │ Component Injection         │    │                │
│  │  │ • TLDR / Callouts / CTA    │    │                │
│  │  │ • Pullquotes               │    │                │
│  │  └─────────────────────────────┘    │                │
│  └──────────────┬──────────────────────┘                │
│                 ▼                                        │
│  ┌─────────────────────────────────────┐                │
│  │         Supabase (Articles DB)      │                │
│  └──────────────┬──────────────────────┘                │
│                 ▼                                        │
│  ┌─────────────────────────────────────┐                │
│  │      Hosted Blog (3 Templates)      │                │
│  │  ┌────────┐ ┌────────┐ ┌────────┐  │                │
│  │  │Editorial│ │Magazine│ │Minimal │  │                │
│  │  └────────┘ └────────┘ └────────┘  │                │
│  │                                     │                │
│  │  ArticleHead (7 schemas + meta)     │                │
│  │  ArticleRenderer (markdown + MDX)   │                │
│  │  PillarClusterBanner                │                │
│  │  RelatedArticles                    │                │
│  │  AuthorCard                         │                │
│  │  Breadcrumb                         │                │
│  │  Tags                               │                │
│  └──────────────┬──────────────────────┘                │
│                 ▼                                        │
│  ┌─────────────────────────────────────┐                │
│  │    Custom Domain + CDN (Netlify)    │                │
│  │    sitemap.xml | robots.txt         │                │
│  └─────────────────────────────────────┘                │
│                                                          │
├─────────────────────────────────────────────────────────┤
│  Dashboard │ Content Audit │ Topical Authority │ Editor  │
└─────────────────────────────────────────────────────────┘
```

---

*Generated from codebase audit — Visibility AI v1.0*
