/**
 * Post-processes AI-generated article content to:
 * 1. Strip unwanted HTML (section tags)
 * 2. Inject callouts, tldr, pullquote, cta if AI missed them
 * 3. Auto-inject internal links to other published articles
 * 4. Extract entities for schema enrichment
 * 5. Detect search intent
 */

import { extractEntities, detectSearchIntent, type ExtractedEntity, type SearchIntent } from './semanticEngine';

interface PostProcessInput {
  topic: string;
  ctaText?: string;
  ctaLink?: string;
  ctaDescription?: string;
  secondaryKeywords?: string;
  callouts?: string;
}

export interface PostProcessResult {
  content: string;
  entities: ExtractedEntity[];
  detectedIntent: SearchIntent;
}

/** Synchronous post-processing (callouts, tldr, cta, pullquote, section strip, entities, intent) */
export function postProcessArticle(content: string, input: PostProcessInput): string {
  const { content: processed } = postProcessFull(content, input);
  return processed;
}

/** Full post-processing returning enriched metadata */
export function postProcessFull(content: string, input: PostProcessInput): PostProcessResult {
  let result = content;

  // Separate frontmatter from body
  let frontmatter = '';
  let body = result;
  const fmMatch = result.match(/^(---[\s\S]*?---\s*)/);
  if (fmMatch) {
    frontmatter = fmMatch[1];
    body = result.slice(fmMatch[0].length);
  }

  // Strip HTML section tags the AI injects for Speakable schema
  body = body.replace(/<\/?section[^>]*>/gi, '');

  // ── RAG ARCHITECTURE ENFORCEMENT ──
  body = enforceRAGArchitecture(body, input.topic);

  // Extract entities and detect intent after RAG cleanup
  const entities = extractEntities(body);
  const detectedIntent = detectSearchIntent(body, input.topic);

  // Inject entity mentions into frontmatter if present
  if (frontmatter && entities.length > 0) {
    frontmatter = injectEntitiesIntoFrontmatter(frontmatter, entities);
  }

  const hasTldr = /:::tldr/i.test(body);
  const hasCta = /:::cta:::/i.test(body);
  const hasCallout = /:::callout-/i.test(body);
  const hasPullquote = /:::pullquote/i.test(body);

  // Split body into lines for insertion
  const lines = body.split('\n');

  // Find paragraph break indices (blank lines after content)
  const breakpoints: number[] = [];
  for (let i = 1; i < lines.length; i++) {
    if (lines[i].trim() === '' && lines[i - 1].trim() !== '' && !lines[i - 1].startsWith('#') && !lines[i - 1].startsWith(':::') && !lines[i - 1].startsWith('|') && !lines[i - 1].startsWith('-')) {
      breakpoints.push(i);
    }
  }

  // Build callout blocks from user input
  const userCallouts = (input.callouts || '')
    .split('\n')
    .map(c => c.trim())
    .filter(Boolean);

  const calloutTypes = ['key', 'stat', 'blue', 'warn'];
  const calloutLabels: Record<string, string> = {
    key: 'Key Insight',
    stat: 'Industry Data',
    blue: 'Pro Tip',
    warn: 'Important Note',
  };

  const calloutBlocks = userCallouts.map((text, i) => {
    const type = calloutTypes[i % calloutTypes.length];
    return `\n:::callout-${type} ${calloutLabels[type]}\n${text}\n:::\n`;
  });

  // If no user callouts provided, generate from secondary keywords / topic
  if (calloutBlocks.length === 0 && !hasCallout) {
    const keywords = input.secondaryKeywords
      ? input.secondaryKeywords.split(',').map(k => k.trim()).filter(Boolean)
      : [];
    if (keywords.length > 0) {
      calloutBlocks.push(`\n:::callout-key Key Insight\n${input.topic} is closely tied to ${keywords.slice(0, 2).join(' and ')} — understanding this connection is critical for any modern strategy.\n:::\n`);
    }
    if (keywords.length > 2) {
      calloutBlocks.push(`\n:::callout-blue Pro Tip\nWhen implementing ${input.topic}, prioritize ${keywords[2]} as your first optimization target for maximum impact.\n:::\n`);
    }
    calloutBlocks.push(`\n:::callout-stat Industry Data\nOrganizations that invest in ${input.topic} see measurable improvements within the first 90 days of implementation. [Industry Report, 2025]\n:::\n`);
  }

  const insertions: { index: number; block: string }[] = [];

  if (!hasTldr && breakpoints.length > 0) {
    insertions.push({ index: breakpoints[0], block: `\n:::tldr\nThis guide covers everything you need to know about ${input.topic} — from core concepts to advanced implementation strategies and measurable outcomes.\n:::\n` });
  }

  if (!hasCallout && calloutBlocks.length > 0 && breakpoints.length > 2) {
    const spacing = Math.floor(breakpoints.length / (calloutBlocks.length + 1));
    calloutBlocks.forEach((block, i) => {
      const bpIndex = Math.min(spacing * (i + 1), breakpoints.length - 1);
      insertions.push({ index: breakpoints[bpIndex], block });
    });
  }

  if (!hasPullquote && breakpoints.length > 3) {
    const pqIndex = breakpoints[Math.floor(breakpoints.length * 0.3)];
    const nearbyLine = findQuotableSentence(lines, pqIndex);
    const pqText = nearbyLine || `Mastering ${input.topic} isn't optional anymore — it's the baseline for competitive visibility.`;
    insertions.push({ index: pqIndex, block: `\n:::pullquote\n${pqText}\n:::\n` });
  }

  if (!hasCta && breakpoints.length > 2) {
    const ctaIndex = breakpoints[Math.floor(breakpoints.length * 0.6)];
    insertions.push({ index: ctaIndex, block: '\n:::cta:::\n' });
  }

  insertions.sort((a, b) => b.index - a.index);
  for (const ins of insertions) {
    lines.splice(ins.index, 0, ins.block);
  }

  return {
    content: frontmatter + lines.join('\n'),
    entities,
    detectedIntent,
  };
}

/** Inject entity mentions/about into YAML frontmatter for Article schema enrichment */
function injectEntitiesIntoFrontmatter(frontmatter: string, entities: ExtractedEntity[]): string {
  // Don't duplicate if already has entities
  if (/entities:/i.test(frontmatter)) return frontmatter;

  const entityYaml = entities.slice(0, 8).map(e =>
    `  - name: "${e.name}"\n    type: "${e.type}"`
  ).join('\n');

  // Insert before closing ---
  return frontmatter.replace(/\n---\s*$/, `\nentities:\n${entityYaml}\n---\n`);
}

function findQuotableSentence(lines: string[], nearIndex: number): string | null {
  const searchRange = 10;
  const start = Math.max(0, nearIndex - searchRange);
  const end = Math.min(lines.length, nearIndex + searchRange);

  for (let i = start; i < end; i++) {
    const line = lines[i].trim();
    const boldMatch = line.match(/\*\*([^*]{20,100})\*\*/);
    if (boldMatch) return boldMatch[1];
    if (line.length >= 50 && line.length <= 150 && !line.startsWith('#') && !line.startsWith('-') && !line.startsWith('|') && !line.startsWith(':::')) {
      return line;
    }
  }
  return null;
}

// ── RAG ARCHITECTURE ENFORCEMENT ──

/**
 * Enforces Retrieval-Optimized Content Architecture:
 * 1. RAG-friendly paragraphs — splits oversized paragraphs (>200 words) into self-contained blocks
 * 2. Quote-extractable sentences — ensures bold definitive statements exist for AI citation
 * 3. Entity-dense sections — adds entity anchoring to H2 first sentences
 */
function enforceRAGArchitecture(body: string, topic: string): string {
  const lines = body.split('\n');
  const result: string[] = [];

  let i = 0;
  while (i < lines.length) {
    const line = lines[i];

    // 1. PASSAGE SPLITTING — break oversized paragraphs into ~150 word self-contained blocks
    if (line.trim() && !line.startsWith('#') && !line.startsWith(':::') && !line.startsWith('|') && !line.startsWith('-') && !line.startsWith('>') && !line.startsWith('[') && !line.startsWith('!')) {
      const wordCount = line.trim().split(/\s+/).length;
      if (wordCount > 200) {
        const sentences = line.match(/[^.!?]+[.!?]+/g) || [line];
        let chunk = '';
        let chunkWords = 0;
        for (const sentence of sentences) {
          const sWords = sentence.trim().split(/\s+/).length;
          if (chunkWords + sWords > 150 && chunkWords > 0) {
            result.push(chunk.trim());
            result.push(''); // paragraph break for passage independence
            chunk = sentence;
            chunkWords = sWords;
          } else {
            chunk += sentence;
            chunkWords += sWords;
          }
        }
        if (chunk.trim()) result.push(chunk.trim());
        i++;
        continue;
      }
    }

    // 2. CITATION READINESS — ensure H2 first-sentences are definitive (bold the definition)
    if (line.startsWith('## ')) {
      result.push(line);
      i++;
      // Look at the next non-empty line (first sentence after H2)
      while (i < lines.length && lines[i].trim() === '') {
        result.push(lines[i]);
        i++;
      }
      if (i < lines.length) {
        const firstSentence = lines[i];
        // If the first sentence doesn't start with bold and is a definition-style sentence, bold it
        if (firstSentence.trim() && !firstSentence.startsWith('**') && !firstSentence.startsWith(':::') && !firstSentence.startsWith('#') && !firstSentence.startsWith('|')) {
          const periodIdx = firstSentence.indexOf('.');
          if (periodIdx > 15 && periodIdx < 200) {
            const definition = firstSentence.slice(0, periodIdx + 1);
            const rest = firstSentence.slice(periodIdx + 1);
            // Only bold if not already containing bold markers
            if (!definition.includes('**')) {
              result.push(`**${definition.trim()}**${rest}`);
              i++;
              continue;
            }
          }
        }
      }
      continue;
    }

    result.push(line);
    i++;
  }

  return result.join('\n');
}

/** Async post-processing: runs internal linking (requires Supabase call) */
export async function postProcessWithLinks(
  content: string,
  input: PostProcessInput & { currentSlug: string; workspaceId: string; linkBuilder: (slug: string) => string }
): Promise<PostProcessResult> {
  // First run synchronous processing
  const result = postProcessFull(content, input);

  // Then inject internal links (async — needs DB)
  const { injectInternalLinks } = await import('./semanticEngine');
  result.content = await injectInternalLinks(
    result.content,
    input.currentSlug,
    input.workspaceId,
    input.linkBuilder
  );

  return result;
}
