import { createClient } from '@supabase/supabase-js';
import { NextRequest } from 'next/server';

export const revalidate = 86400;

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ domain: string }> }
) {
  const { domain } = await params;
  const decodedDomain = decodeURIComponent(domain);

  const sitemapUrl = `https://${decodedDomain}/sitemap.xml`;

  const robots = `# ${decodedDomain} — Hosted Blog Robots.txt
# Powered by AI Gustoov

# Allow all search engine crawlers
User-agent: *
Allow: /

# ═══ AI Search Engine Crawlers ═══

# OpenAI / ChatGPT / SearchGPT
User-agent: GPTBot
Allow: /

User-agent: ChatGPT-User
Allow: /

# Anthropic / Claude
User-agent: ClaudeBot
Allow: /

User-agent: Claude-Web
Allow: /

# Perplexity AI
User-agent: PerplexityBot
Allow: /

# Google AI (Gemini, SGE)
User-agent: Google-Extended
Allow: /

User-agent: GoogleOther
Allow: /

# Microsoft / Bing AI (Copilot)
User-agent: Bingbot
Allow: /

# Meta AI
User-agent: FacebookBot
Allow: /

# Apple (Siri, Spotlight)
User-agent: Applebot
Allow: /

# Common crawlers
User-agent: Googlebot
Allow: /

User-agent: Slurp
Allow: /

User-agent: DuckDuckBot
Allow: /

User-agent: Yandex
Allow: /

# Sitemap
Sitemap: ${sitemapUrl}
`;

  return new Response(robots, {
    headers: {
      'Content-Type': 'text/plain',
      'Cache-Control': 'public, max-age=86400, s-maxage=86400',
    },
  });
}
