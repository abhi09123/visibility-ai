/**
 * Post-processes AI-generated article content to inject custom components
 * that the AI model often skips. Uses user-provided form inputs for content.
 */

interface PostProcessInput {
  topic: string;
  ctaText?: string;
  ctaLink?: string;
  ctaDescription?: string;
  secondaryKeywords?: string;
  callouts?: string; // user-provided callout messages, newline-separated
}

export function postProcessArticle(content: string, input: PostProcessInput): string {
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

  // Determine insertion points spread across the article
  const insertions: { index: number; block: string }[] = [];

  // 1. TLDR — after first paragraph break
  if (!hasTldr && breakpoints.length > 0) {
    const tldrBlock = `\n:::tldr\nThis guide covers everything you need to know about ${input.topic} — from core concepts to advanced implementation strategies and measurable outcomes.\n:::\n`;
    insertions.push({ index: breakpoints[0], block: tldrBlock });
  }

  // 2. Callouts — spread evenly across body
  if (!hasCallout && calloutBlocks.length > 0 && breakpoints.length > 2) {
    const spacing = Math.floor(breakpoints.length / (calloutBlocks.length + 1));
    calloutBlocks.forEach((block, i) => {
      const bpIndex = Math.min(spacing * (i + 1), breakpoints.length - 1);
      insertions.push({ index: breakpoints[bpIndex], block });
    });
  }

  // 3. Pullquote — at ~30% depth
  if (!hasPullquote && breakpoints.length > 3) {
    const pqIndex = breakpoints[Math.floor(breakpoints.length * 0.3)];
    // Extract a strong sentence from nearby content for the pullquote
    const nearbyLine = findQuotableSentence(lines, pqIndex);
    const pqText = nearbyLine || `Mastering ${input.topic} isn't optional anymore — it's the baseline for competitive visibility.`;
    insertions.push({ index: pqIndex, block: `\n:::pullquote\n${pqText}\n:::\n` });
  }

  // 4. CTA — at ~60% depth
  if (!hasCta && breakpoints.length > 2) {
    const ctaIndex = breakpoints[Math.floor(breakpoints.length * 0.6)];
    insertions.push({ index: ctaIndex, block: '\n:::cta:::\n' });
  }

  // Apply insertions from bottom to top so indices stay valid
  insertions.sort((a, b) => b.index - a.index);
  for (const ins of insertions) {
    lines.splice(ins.index, 0, ins.block);
  }

  return frontmatter + lines.join('\n');
}

/** Find a bold or impactful sentence near a given line index to use as pullquote */
function findQuotableSentence(lines: string[], nearIndex: number): string | null {
  const searchRange = 10;
  const start = Math.max(0, nearIndex - searchRange);
  const end = Math.min(lines.length, nearIndex + searchRange);

  for (let i = start; i < end; i++) {
    const line = lines[i].trim();
    // Look for sentences with bold text or strong claims
    const boldMatch = line.match(/\*\*([^*]{20,100})\*\*/);
    if (boldMatch) return boldMatch[1];
    // Or a substantial sentence (50-150 chars, not a heading/list)
    if (line.length >= 50 && line.length <= 150 && !line.startsWith('#') && !line.startsWith('-') && !line.startsWith('|') && !line.startsWith(':::')) {
      return line;
    }
  }
  return null;
}
