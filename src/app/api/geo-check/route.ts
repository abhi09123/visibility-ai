import { NextResponse } from 'next/server';

export const runtime = 'nodejs';

interface AuditItem {
  label: string;
  status: 'pass' | 'warn' | 'fail';
  detail: string;
  category: 'seo' | 'geo';
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { url, content: pastedContent } = body;

    let text = '';
    let title = '';
    let metaDescription = '';
    let fetchedUrl = url || '';

    if (pastedContent) {
      // Direct paste mode
      text = pastedContent;
      const h1Match = text.match(/^#\s+(.+)$/m);
      title = h1Match ? h1Match[1] : text.slice(0, 80).replace(/\n/g, ' ');
    } else if (url) {
      // URL fetch mode
      if (!/^https?:\/\/.+/i.test(url)) {
        return NextResponse.json({ error: 'Invalid URL. Must start with http:// or https://' }, { status: 400 });
      }

      // Strategy 1: Use Jina Reader API (handles JS-rendered pages, returns clean markdown)
      let jinaSuccess = false;
      try {
        const jinaRes = await fetch(`https://r.jina.ai/${url}`, {
          headers: {
            'Accept': 'text/markdown',
            'X-No-Cache': 'true',
          },
          signal: AbortSignal.timeout(20000),
        });

        if (jinaRes.ok) {
          const markdown = await jinaRes.text();
          if (markdown && markdown.split(/\s+/).filter(Boolean).length > 50) {
            text = markdown;
            // Extract title from first H1
            const h1 = markdown.match(/^#\s+(.+)$/m);
            title = h1 ? h1[1].trim() : '';
            jinaSuccess = true;
          }
        }
      } catch {
        // Jina failed — fall through to direct fetch
      }

      // Strategy 2: Direct HTML fetch (fallback for when Jina is down or blocked)
      if (!jinaSuccess) {
        const res = await fetch(url, {
          headers: {
            'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36',
            'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
            'Accept-Language': 'en-US,en;q=0.9',
            'Accept-Encoding': 'identity',
          },
          signal: AbortSignal.timeout(15000),
          redirect: 'follow',
        });

        if (!res.ok) {
          return NextResponse.json({ error: `Failed to fetch URL: HTTP ${res.status}` }, { status: 400 });
        }

        const html = await res.text();

        // Extract title
        const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
        title = titleMatch ? titleMatch[1].replace(/\s+/g, ' ').trim() : '';

        // Extract meta description
        const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i)
          || html.match(/<meta[^>]*content=["']([^"']+)["'][^>]*name=["']description["']/i);
        metaDescription = descMatch ? descMatch[1].trim() : '';

        // Extract readable content — try multiple selectors in priority order
        let contentHtml = '';

        const articleMatches = html.match(/<article[^>]*>([\s\S]*?)<\/article>/gi);
        if (articleMatches) {
          contentHtml = articleMatches.sort((a, b) => b.length - a.length)[0]
            .replace(/^<article[^>]*>/i, '').replace(/<\/article>$/i, '');
        }

        if (!contentHtml || contentHtml.length < 200) {
          const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/i);
          if (mainMatch && mainMatch[1].length > (contentHtml?.length || 0)) contentHtml = mainMatch[1];
        }

        if (!contentHtml || contentHtml.length < 200) {
          const roleMain = html.match(/<div[^>]*role=["']main["'][^>]*>([\s\S]*?)<\/div>/i);
          const idContent = html.match(/<div[^>]*id=["'](?:content|post-content|article-content|entry-content|main-content)["'][^>]*>([\s\S]*?)<\/div>/i);
          const classContent = html.match(/<div[^>]*class=["'][^"']*(?:post-content|article-body|entry-content|blog-content|prose)[^"']*["'][^>]*>([\s\S]*?)<\/div>/i);
          const best = [roleMain, idContent, classContent]
            .filter(Boolean)
            .sort((a, b) => (b![1]?.length || 0) - (a![1]?.length || 0))[0];
          if (best && best[1].length > (contentHtml?.length || 0)) contentHtml = best[1];
        }

        if (!contentHtml || contentHtml.length < 200) {
          const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
          if (bodyMatch) contentHtml = bodyMatch[1];
          else contentHtml = html;
        }

        // Strip non-content elements
        contentHtml = contentHtml
          .replace(/<script[\s\S]*?<\/script>/gi, '')
          .replace(/<style[\s\S]*?<\/style>/gi, '')
          .replace(/<noscript[\s\S]*?<\/noscript>/gi, '')
          .replace(/<svg[\s\S]*?<\/svg>/gi, '')
          .replace(/<nav[\s\S]*?<\/nav>/gi, '')
          .replace(/<footer[\s\S]*?<\/footer>/gi, '')
          .replace(/<header[\s\S]*?<\/header>/gi, '')
          .replace(/<aside[\s\S]*?<\/aside>/gi, '')
          .replace(/<form[\s\S]*?<\/form>/gi, '')
          .replace(/<iframe[\s\S]*?<\/iframe>/gi, '')
          .replace(/<button[\s\S]*?<\/button>/gi, '')
          .replace(/<input[^>]*>/gi, '')
          .replace(/<!--[\s\S]*?-->/g, '');

        // Convert to markdown-style
        contentHtml = contentHtml
          .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/gi, '\n# $1\n')
          .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/gi, '\n## $1\n')
          .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/gi, '\n### $1\n')
          .replace(/<h4[^>]*>([\s\S]*?)<\/h4>/gi, '\n#### $1\n')
          .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n')
          .replace(/<br\s*\/?>/gi, '\n')
          .replace(/<\/p>/gi, '\n\n')
          .replace(/<\/div>/gi, '\n')
          .replace(/<blockquote[^>]*>([\s\S]*?)<\/blockquote>/gi, '> $1\n')
          .replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, '**$1**')
          .replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, '**$1**')
          .replace(/<em[^>]*>([\s\S]*?)<\/em>/gi, '*$1*')
          .replace(/<a[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)')
          .replace(/<img[^>]*alt=["']([^"']+)["'][^>]*>/gi, '[$1]')
          .replace(/<img[^>]*>/gi, '');

        text = contentHtml.replace(/<[^>]+>/g, ' ');

        text = text
          .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
          .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ')
          .replace(/&#x27;/g, "'").replace(/&#x2F;/g, '/')
          .replace(/&#(\d+);/g, (_m: string, code: string) => String.fromCharCode(parseInt(code)))
          .replace(/&#x([0-9a-f]+);/gi, (_m: string, code: string) => String.fromCharCode(parseInt(code, 16)));
      }

      // Clean whitespace
      text = text.replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim();
    } else {
      return NextResponse.json({ error: 'Provide either a URL or content to check' }, { status: 400 });
    }

    // Check minimum content — 50 words is enough for a basic audit
    const extractedWordCount = text.split(/\s+/).filter(Boolean).length;
    if (extractedWordCount < 50) {
      return NextResponse.json({
        error: `Only extracted ${extractedWordCount} words from the page. The site may render content via JavaScript. Try pasting the content directly.`,
      }, { status: 400 });
    }

    // Derive topic from title or first heading
    const topicFromH1 = text.match(/^#\s+(.+)$/m);
    const topic = title || (topicFromH1 ? topicFromH1[1] : text.slice(0, 60));

    // Run the audit
    const audit = runGEOAudit(text, topic);

    return NextResponse.json({
      url: fetchedUrl,
      title,
      metaDescription,
      topic,
      wordCount: text.split(/\s+/).filter(Boolean).length,
      score: audit.score,
      items: audit.items,
    });
  } catch (error: any) {
    if (error.name === 'TimeoutError' || error.name === 'AbortError') {
      return NextResponse.json({ error: 'URL took too long to respond (15s timeout)' }, { status: 408 });
    }
    return NextResponse.json({ error: error.message || 'Internal error' }, { status: 500 });
  }
}


function countSyllables(word: string): number {
  word = word.toLowerCase().replace(/[^a-z]/g, '');
  if (word.length <= 3) return 1;
  word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
  word = word.replace(/^y/, '');
  const matches = word.match(/[aeiouy]{1,2}/g);
  return matches ? matches.length : 1;
}

function runGEOAudit(text: string, topic: string): { score: number; items: AuditItem[] } {
  const words = text.split(/\s+/).filter(w => w.length > 0);
  const wordCount = words.length;
  const bodyLower = text.toLowerCase();
  const topicLower = topic.toLowerCase();

  const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 5);
  const avgWordsPerSentence = wordCount / Math.max(sentences.length, 1);
  const syllables = words.reduce((sum, w) => sum + countSyllables(w), 0);
  const avgSyllablesPerWord = syllables / Math.max(wordCount, 1);
  const fleschScore = 206.835 - 1.015 * avgWordsPerSentence - 84.6 * avgSyllablesPerWord;

  // Keyword coverage
  const topicWords = topicLower.split(/\s+/).filter(w => w.length > 2);
  const partialMatches = topicWords.filter(w => bodyLower.includes(w)).length;
  const keywordCoverage = topicWords.length > 0 ? Math.round((partialMatches / topicWords.length) * 100) : 0;
  const exactCount = bodyLower.split(topicLower).length - 1;

  // Headings
  const h2Lines = text.match(/^##\s+.+/gm) || [];
  const h2Count = h2Lines.length;
  // Also count HTML-converted headings that might not have ## prefix
  const anyHeadingCount = h2Count || (text.match(/\n[A-Z][^\n]{10,80}\n/g) || []).length;

  const hasFAQ = bodyLower.includes('faq') || bodyLower.includes('frequently asked') || (text.match(/\?/g) || []).length >= 8;

  // Paragraphs for passage analysis
  const paragraphs = text.split(/\n\n+/).filter(p => p.trim().length > 20);
  const oversizedParagraphs = paragraphs.filter(p => p.split(/\s+/).length > 200).length;
  const passageReady = paragraphs.length > 0 ? Math.round(((paragraphs.length - oversizedParagraphs) / paragraphs.length) * 100) : 0;

  // Bold statements (citation readiness)
  const boldStatements = (text.match(/\*\*[^*]{15,}\*\*/g) || []).length;

  // Entity density
  const entityPattern = /[A-Z][a-zA-Z]+(?:\s[A-Z][a-zA-Z]+)+|[A-Z]{2,6}/g;
  const entityMentions = (text.match(entityPattern) || []).length;

  // Source citations [Source, Year]
  const citationPattern = /\[([A-Z][^\]]{2,30}),\s*\d{4}\]/g;
  const citationCount = (text.match(citationPattern) || []).length;

  // Question headings
  const questionH2s = h2Lines.filter(h => h.includes('?')).length;

  // Hedging language
  const hedgingWords = ['it seems', 'possibly', 'perhaps', 'maybe', 'might be', 'could be', 'it appears', 'we think', 'we believe', 'some people say'];
  const hedgingCount = hedgingWords.reduce((sum, w) => sum + (bodyLower.split(w).length - 1), 0);

  const items: AuditItem[] = [
    // SEO metrics
    {
      label: 'Word Count',
      status: wordCount >= 1500 ? 'pass' : wordCount >= 800 ? 'warn' : 'fail',
      detail: `${wordCount.toLocaleString()} words`,
      category: 'seo',
    },
    {
      label: 'Readability',
      status: fleschScore > 60 ? 'pass' : fleschScore > 40 ? 'warn' : 'fail',
      detail: `Flesch score: ${Math.round(fleschScore)} — ${fleschScore > 60 ? 'Easy to read' : fleschScore > 40 ? 'Moderate' : 'Technical'}`,
      category: 'seo',
    },
    {
      label: 'Primary Keyword',
      status: exactCount >= 3 ? 'pass' : keywordCoverage >= 60 ? 'warn' : 'fail',
      detail: exactCount > 0
        ? `"${topic.slice(0, 30)}" appears ${exactCount}x`
        : `${keywordCoverage}% keyword coverage`,
      category: 'seo',
    },
    {
      label: 'Heading Structure',
      status: anyHeadingCount >= 4 ? 'pass' : anyHeadingCount >= 2 ? 'warn' : 'fail',
      detail: `${anyHeadingCount} heading sections found`,
      category: 'seo',
    },
    {
      label: 'FAQ Section',
      status: hasFAQ ? 'pass' : 'warn',
      detail: hasFAQ ? 'FAQ content detected' : 'No FAQ section found',
      category: 'seo',
    },
    {
      label: 'Avg Sentence Length',
      status: avgWordsPerSentence <= 22 ? 'pass' : avgWordsPerSentence <= 30 ? 'warn' : 'fail',
      detail: `${Math.round(avgWordsPerSentence)} words/sentence`,
      category: 'seo',
    },
    // GEO metrics
    {
      label: 'Passage Independence',
      status: passageReady >= 90 ? 'pass' : passageReady >= 70 ? 'warn' : 'fail',
      detail: `${passageReady}% of paragraphs are RAG-retrieval ready (≤200 words)`,
      category: 'geo',
    },
    {
      label: 'Citation Readiness',
      status: boldStatements >= 5 ? 'pass' : boldStatements >= 2 ? 'warn' : 'fail',
      detail: `${boldStatements} bold definitive statements (AI-quotable)`,
      category: 'geo',
    },
    {
      label: 'Entity Density',
      status: entityMentions >= 15 ? 'pass' : entityMentions >= 8 ? 'warn' : 'fail',
      detail: `${entityMentions} entity mentions detected`,
      category: 'geo',
    },
    {
      label: 'Source Citations',
      status: citationCount >= 3 ? 'pass' : citationCount >= 1 ? 'warn' : 'fail',
      detail: `${citationCount} [Source, Year] citations found`,
      category: 'geo',
    },
    {
      label: 'Question Headings',
      status: questionH2s >= 3 ? 'pass' : questionH2s >= 1 ? 'warn' : 'fail',
      detail: `${questionH2s}/${h2Lines.length} H2s are questions`,
      category: 'geo',
    },
    {
      label: 'Answer Confidence',
      status: hedgingCount === 0 ? 'pass' : hedgingCount <= 2 ? 'warn' : 'fail',
      detail: hedgingCount === 0 ? 'No hedging language — strong AI citation signal' : `${hedgingCount} hedging phrases weaken AI citation`,
      category: 'geo',
    },
  ];

  const passCount = items.filter(i => i.status === 'pass').length;
  const warnCount = items.filter(i => i.status === 'warn').length;
  const score = Math.round(((passCount * 1 + warnCount * 0.4) / items.length) * 100);

  return { score, items };
}
