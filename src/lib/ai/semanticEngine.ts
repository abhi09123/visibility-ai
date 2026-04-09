/**
 * Semantic Engine — Post-generation intelligence layer
 *
 * Pure functions (no DB dependency): extractEntities, detectSearchIntent, extractOutboundLinks
 * Async functions (need supabase): injectInternalLinks, buildLinkGraph, analyzeTopicalAuthority
 */

let _supabase: any = null;
async function getSupabase() {
  if (!_supabase) {
    const { supabase } = await import('@/lib/supabase/client');
    _supabase = supabase;
  }
  return _supabase;
}

interface ArticleRef {
  title: string;
  slug: string;
  category: string;
  tags?: string[];
  cluster_type?: string;
  cluster_parent_slug?: string;
}

// ─── 1. AUTO INTERNAL LINKING ───

export async function injectInternalLinks(
  body: string,
  currentSlug: string,
  workspaceId: string,
  linkBuilder: (slug: string) => string
): Promise<string> {
  const supabase = await getSupabase();
  const { data: articles } = await supabase
    .from('articles')
    .select('title, slug')
    .eq('workspace_id', workspaceId)
    .eq('status', 'Published')
    .neq('slug', currentSlug);

  if (!articles || articles.length === 0) return body;

  let result = body;
  let linksInjected = 0;
  const maxLinks = 5;

  // Sort by title length descending to match longer phrases first
  const sorted = [...articles].sort((a, b) => b.title.length - a.title.length);

  for (const art of sorted) {
    if (linksInjected >= maxLinks) break;

    // Build search phrases: full title + simplified title (without year/power words)
    const phrases = [
      art.title,
      art.title.replace(/\s*(20\d{2}|Ultimate|Complete|Definitive|Essential|Guide|Mastery)\s*/gi, ' ').trim(),
    ].filter(p => p.length > 10 && p.length < 150); // length cap prevents ReDoS

    for (const phrase of phrases) {
      // Only match in paragraph text, not in headings/links/code/fences
      const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(
        `(?<=^|\\n)([^#\\[\\]|:\`].{0,300}?)\\b(${escaped})\\b`,
        'i'
      );

      const match = result.match(regex);
      if (match && match[2]) {
        // Don't link if already inside a markdown link
        const before = result.slice(0, (match.index || 0) + match[1].length);
        if (before.includes('[') && !before.includes(']')) continue;

        const url = linkBuilder(art.slug);
        result = result.replace(
          regex,
          `$1[${match[2]}](${url})`
        );
        linksInjected++;
        break;
      }
    }
  }

  return result;
}

// ─── 2. ENTITY MAPPING ───

export interface ExtractedEntity {
  name: string;
  type: 'Organization' | 'Technology' | 'Concept' | 'Person' | 'Product';
}

export function extractEntities(body: string): ExtractedEntity[] {
  const entities: ExtractedEntity[] = [];
  const seen = new Set<string>();

  // Pattern: "Full Name (ACRONYM)" — typically organizations or technologies
  const acronymPattern = /([A-Z][a-zA-Z\s]{2,40})\s*\(([A-Z]{2,6})\)/g;
  let m;
  while ((m = acronymPattern.exec(body)) !== null) {
    const name = m[1].trim();
    if (!seen.has(name.toLowerCase())) {
      seen.add(name.toLowerCase());
      entities.push({ name, type: isOrgName(name) ? 'Organization' : 'Technology' });
    }
  }

  // Known tech/platform entities
  const knownEntities: [string, ExtractedEntity['type']][] = [
    ['Google', 'Organization'], ['OpenAI', 'Organization'], ['Microsoft', 'Organization'],
    ['Amazon', 'Organization'], ['Meta', 'Organization'], ['Anthropic', 'Organization'],
    ['ChatGPT', 'Product'], ['Perplexity', 'Product'], ['Gemini', 'Product'],
    ['Claude', 'Product'], ['GPT-4', 'Product'], ['GPT-5', 'Product'],
    ['Search Generative Experience', 'Technology'], ['SGE', 'Technology'],
    ['SEO', 'Concept'], ['GEO', 'Concept'], ['E-E-A-T', 'Concept'],
    ['RAG', 'Technology'], ['JSON-LD', 'Technology'], ['Schema.org', 'Technology'],
    ['Knowledge Graph', 'Technology'], ['SERP', 'Concept'],
  ];

  for (const [name, type] of knownEntities) {
    if (!seen.has(name.toLowerCase()) && new RegExp(`\\b${name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i').test(body)) {
      seen.add(name.toLowerCase());
      entities.push({ name, type });
    }
  }

  // Capitalized multi-word phrases (likely proper nouns/entities)
  const properNounPattern = /\b([A-Z][a-z]+(?:\s[A-Z][a-z]+){1,3})\b/g;
  while ((m = properNounPattern.exec(body)) !== null) {
    const name = m[1];
    if (!seen.has(name.toLowerCase()) && !isCommonPhrase(name) && entities.length < 20) {
      seen.add(name.toLowerCase());
      entities.push({ name, type: 'Concept' });
    }
  }

  return entities.slice(0, 15);
}

function isOrgName(name: string): boolean {
  return /\b(Inc|Corp|LLC|Ltd|Google|Microsoft|Amazon|Meta|Apple|IBM)\b/i.test(name);
}

function isCommonPhrase(name: string): boolean {
  const common = ['The First', 'This Guide', 'Key Insight', 'Pro Tip', 'Final Summary',
    'Next Steps', 'For Example', 'In This', 'How To', 'What Is', 'Why You',
    'Table Of', 'Figure Out', 'Read More', 'Learn More', 'Get Started'];
  return common.some(c => c.toLowerCase() === name.toLowerCase());
}

// ─── 3. SEARCH INTENT DETECTION ───

export type SearchIntent = 'Informational' | 'Commercial' | 'Transactional' | 'Navigational';

export function detectSearchIntent(body: string, title: string): SearchIntent {
  const text = `${title} ${body}`.toLowerCase();

  const signals: Record<SearchIntent, string[]> = {
    Transactional: ['how to', 'step by step', 'tutorial', 'implement', 'setup', 'install', 'configure', 'checklist', 'template', 'download'],
    Commercial: ['best', 'top', 'vs', 'versus', 'compare', 'comparison', 'review', 'alternative', 'pricing', 'pros and cons'],
    Navigational: ['login', 'sign up', 'dashboard', 'documentation', 'official', 'platform', 'tool', 'software'],
    Informational: ['what is', 'why', 'guide', 'explained', 'definition', 'meaning', 'overview', 'introduction', 'history', 'future'],
  };

  const scores: Record<SearchIntent, number> = {
    Informational: 0, Commercial: 0, Transactional: 0, Navigational: 0,
  };

  for (const [intent, keywords] of Object.entries(signals)) {
    for (const kw of keywords) {
      const count = (text.match(new RegExp(kw, 'gi')) || []).length;
      scores[intent as SearchIntent] += count;
    }
  }

  return Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0] as SearchIntent;
}

// ─── 4. INTERNAL LINK GRAPH + SCORING ───

export interface LinkEdge {
  from: string;
  to: string;
}

export interface LinkScore {
  slug: string;
  title: string;
  inbound: number;   // how many articles link TO this
  outbound: number;  // how many articles this links TO
  score: number;     // combined link authority score
}

export interface CrossLinkRecommendation {
  fromSlug: string;
  fromTitle: string;
  toSlug: string;
  toTitle: string;
  reason: string;
  overlap: number; // 0-100 similarity score
}

export function extractOutboundLinks(body: string, allSlugs: string[]): string[] {
  const links: string[] = [];
  const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let m;
  while ((m = linkPattern.exec(body)) !== null) {
    const href = m[2];
    for (const slug of allSlugs) {
      if (href.includes(slug)) {
        links.push(slug);
        break;
      }
    }
  }
  return [...new Set(links)];
}

export async function buildLinkGraph(workspaceId: string): Promise<LinkEdge[]> {
  const supabase = await getSupabase();
  const { data: articles } = await supabase
    .from('articles')
    .select('slug, content')
    .eq('workspace_id', workspaceId)
    .eq('status', 'Published');

  if (!articles) return [];

  const allSlugs = articles.map(a => a.slug);
  const edges: LinkEdge[] = [];

  for (const art of articles) {
    const outbound = extractOutboundLinks(art.content, allSlugs.filter(s => s !== art.slug));
    for (const to of outbound) {
      edges.push({ from: art.slug, to });
    }
  }

  return edges;
}

/** Score every article by inbound + outbound link count */
export async function scoreLinkGraph(workspaceId: string): Promise<LinkScore[]> {
  const supabase = await getSupabase();
  const { data: articles } = await supabase
    .from('articles')
    .select('slug, title, content')
    .eq('workspace_id', workspaceId)
    .eq('status', 'Published');

  if (!articles || articles.length === 0) return [];

  const allSlugs = articles.map(a => a.slug);
  const outboundMap: Record<string, number> = {};
  const inboundMap: Record<string, number> = {};

  for (const art of articles) {
    const outbound = extractOutboundLinks(art.content, allSlugs.filter(s => s !== art.slug));
    outboundMap[art.slug] = outbound.length;
    for (const to of outbound) {
      inboundMap[to] = (inboundMap[to] || 0) + 1;
    }
  }

  return articles.map(a => ({
    slug: a.slug,
    title: a.title,
    inbound: inboundMap[a.slug] || 0,
    outbound: outboundMap[a.slug] || 0,
    score: (inboundMap[a.slug] || 0) * 2 + (outboundMap[a.slug] || 0), // inbound weighted higher
  })).sort((a, b) => b.score - a.score);
}

/** Recommend cross-links between articles with topic overlap but no existing link */
export async function getCrossLinkRecommendations(workspaceId: string): Promise<CrossLinkRecommendation[]> {
  const supabase = await getSupabase();
  const { data: articles } = await supabase
    .from('articles')
    .select('slug, title, content, tags, category')
    .eq('workspace_id', workspaceId)
    .eq('status', 'Published');

  if (!articles || articles.length < 2) return [];

  const allSlugs = articles.map(a => a.slug);

  // Build existing link map to avoid recommending existing links
  const existingLinks = new Set<string>();
  for (const art of articles) {
    const outbound = extractOutboundLinks(art.content, allSlugs);
    for (const to of outbound) existingLinks.add(`${art.slug}→${to}`);
  }

  const recommendations: CrossLinkRecommendation[] = [];

  for (let i = 0; i < articles.length; i++) {
    for (let j = i + 1; j < articles.length; j++) {
      const a = articles[i];
      const b = articles[j];

      // Skip if link already exists in either direction
      if (existingLinks.has(`${a.slug}→${b.slug}`) || existingLinks.has(`${b.slug}→${a.slug}`)) continue;

      // Calculate overlap score
      let overlap = 0;
      const reasons: string[] = [];

      // Same category
      if (a.category === b.category) { overlap += 30; reasons.push(`same category "${a.category}"`) }

      // Shared tags
      const aTags = a.tags || [];
      const bTags = b.tags || [];
      const sharedTags = aTags.filter((t: string) => bTags.includes(t));
      if (sharedTags.length > 0) { overlap += sharedTags.length * 20; reasons.push(`shared tags: ${sharedTags.join(', ')}`) }

      // Title keyword overlap
      const aWords = new Set(a.title.toLowerCase().split(/\s+/).filter((w: string) => w.length > 4));
      const bWords = b.title.toLowerCase().split(/\s+/).filter((w: string) => w.length > 4);
      const sharedWords = bWords.filter((w: string) => aWords.has(w));
      if (sharedWords.length > 0) { overlap += sharedWords.length * 15; reasons.push(`related keywords`) }

      // Mention of each other's title in content
      const aTitle = a.title.toLowerCase();
      const bTitle = b.title.toLowerCase();
      if (b.content?.toLowerCase().includes(aTitle.slice(0, 20))) { overlap += 25; reasons.push(`B mentions A's topic`) }
      if (a.content?.toLowerCase().includes(bTitle.slice(0, 20))) { overlap += 25; reasons.push(`A mentions B's topic`) }

      if (overlap >= 30) {
        recommendations.push({
          fromSlug: a.slug,
          fromTitle: a.title,
          toSlug: b.slug,
          toTitle: b.title,
          reason: reasons.join(' · '),
          overlap: Math.min(overlap, 100),
        });
      }
    }
  }

  return recommendations.sort((a, b) => b.overlap - a.overlap).slice(0, 20);
}

// ─── 5. TOPICAL AUTHORITY ANALYSIS ───

export interface TopicGap {
  suggestedTopic: string;
  reason: string;
  parentPillar?: string;
}

export async function analyzeTopicalAuthority(workspaceId: string): Promise<{
  pillars: { slug: string; title: string; clusterCount: number }[];
  orphanClusters: ArticleRef[];
  gaps: TopicGap[];
  authorityScore: number;
}> {
  const supabase = await getSupabase();
  const { data: articles } = await supabase
    .from('articles')
    .select('title, slug, category, tags, cluster_type, cluster_parent_slug')
    .eq('workspace_id', workspaceId)
    .eq('status', 'Published');

  if (!articles) return { pillars: [], orphanClusters: [], gaps: [], authorityScore: 0 };

  const pillars = articles.filter(a => a.cluster_type === 'Pillar Page');
  const clusters = articles.filter(a => a.cluster_type === 'Cluster Post');

  // Pillars with cluster counts
  const pillarStats = pillars.map(p => ({
    slug: p.slug,
    title: p.title,
    clusterCount: clusters.filter(c => c.cluster_parent_slug === p.slug).length,
  }));

  // Orphan clusters (no parent pillar)
  const orphanClusters = clusters.filter(c => !c.cluster_parent_slug) as ArticleRef[];

  // Topic gaps: pillars with < 3 clusters need more
  const gaps: TopicGap[] = [];
  for (const p of pillarStats) {
    if (p.clusterCount < 3) {
      const needed = 3 - p.clusterCount;
      gaps.push({
        suggestedTopic: `Deep-dive subtopic for "${p.title}"`,
        reason: `Pillar "${p.title}" only has ${p.clusterCount} cluster posts. Add ${needed} more for topical authority.`,
        parentPillar: p.slug,
      });
    }
  }

  // Categories with only 1 article
  const catCounts: Record<string, number> = {};
  for (const a of articles) {
    catCounts[a.category] = (catCounts[a.category] || 0) + 1;
  }
  for (const [cat, count] of Object.entries(catCounts)) {
    if (count < 3) {
      gaps.push({
        suggestedTopic: `More content in "${cat}" category`,
        reason: `Only ${count} article(s) in "${cat}". Need 3+ for category authority.`,
      });
    }
  }

  // Authority score: based on pillar coverage, cluster depth, and link density
  const totalArticles = articles.length;
  const pillarCoverage = pillars.length > 0 ? Math.min(pillars.length / 3, 1) * 30 : 0;
  const clusterDepth = pillarStats.length > 0
    ? Math.min((pillarStats.reduce((s, p) => s + p.clusterCount, 0) / (pillarStats.length * 3)), 1) * 30
    : 0;
  const volumeScore = Math.min(totalArticles / 10, 1) * 20;
  const orphanPenalty = orphanClusters.length > 0 ? Math.min(orphanClusters.length * 5, 20) : 0;
  const authorityScore = Math.round(Math.max(pillarCoverage + clusterDepth + volumeScore + 20 - orphanPenalty, 0));

  return { pillars: pillarStats, orphanClusters, gaps, authorityScore };
}
