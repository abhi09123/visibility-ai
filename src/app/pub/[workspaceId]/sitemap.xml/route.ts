import { createClient } from '@supabase/supabase-js';
import { NextRequest } from 'next/server';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ workspaceId: string }> }
) {
  const { workspaceId } = await params;

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

  if (!supabaseUrl || !supabaseKey) {
    return new Response('Supabase not configured', { status: 500 });
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  // Fetch workspace for domain
  const { data: workspace } = await supabase
    .from('workspaces')
    .select('domain, brand_name')
    .eq('id', workspaceId)
    .single();

  // Fetch all published articles
  const { data: articles } = await supabase
    .from('articles')
    .select('slug, published_at, updated_at, title, category')
    .eq('workspace_id', workspaceId)
    .order('published_at', { ascending: false });

  const domain = workspace?.domain
    ? `https://${workspace.domain}`
    : `https://animated-buttercream-67c8b9.netlify.app/pub/${workspaceId}`;

  const blogBase = workspace?.domain
    ? `https://${workspace.domain}`
    : `https://animated-buttercream-67c8b9.netlify.app/pub/${workspaceId}`;

  const now = new Date().toISOString();

  const urls: string[] = [];

  // Blog index page
  urls.push(`
  <url>
    <loc>${blogBase}</loc>
    <lastmod>${articles?.[0]?.published_at || now}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>`);

  // Individual article pages
  if (articles) {
    for (const article of articles) {
      urls.push(`
  <url>
    <loc>${blogBase}/${article.slug}</loc>
    <lastmod>${article.updated_at || article.published_at}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>`);
    }
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
      'Cache-Control': 'public, max-age=3600, s-maxage=3600',
    },
  });
}
