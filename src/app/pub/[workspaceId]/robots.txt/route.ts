import { createClient } from '@supabase/supabase-js';
import { NextRequest } from 'next/server';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ workspaceId: string }> }
) {
  const { workspaceId } = await params;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

  let sitemapUrl = `https://animated-buttercream-67c8b9.netlify.app/pub/${workspaceId}/sitemap.xml`;

  if (supabaseUrl && supabaseKey) {
    const supabase = createClient(supabaseUrl, supabaseKey);
    const { data: workspace } = await supabase
      .from('workspaces')
      .select('domain')
      .eq('id', workspaceId)
      .single();

    if (workspace?.domain) {
      sitemapUrl = `https://${workspace.domain}/sitemap.xml`;
    }
  }

  const robots = `# Visibility AI — Hosted Blog Robots.txt
# Workspace: ${workspaceId}

# Allow all search engine crawlers
User-agent: *
Allow: /
Disallow: /api/
Disallow: /branding
Disallow: /settings
Disallow: /articles
Disallow: /analytics
Disallow: /integrations
Disallow: /preview-templates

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

User-agent: Bingbot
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
