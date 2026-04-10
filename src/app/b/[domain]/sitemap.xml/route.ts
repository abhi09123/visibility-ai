import { createClient } from '@supabase/supabase-js';
import { NextRequest } from 'next/server';

export const revalidate = 3600;

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ domain: string }> }
) {
  const { domain } = await params;
  const decodedDomain = decodeURIComponent(domain);

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

  if (!supabaseUrl || !supabaseKey) {
    return new Response('Supabase not configured', { status: 500 });
  }

  const supabase = createClient(supabaseUrl, supabaseKey);

  // Look up workspace by domain
  const { data: workspace } = await supabase
    .from('workspaces')
    .select('id, domain, brand_name')
    .eq('domain', decodedDomain)
    .single();

  if (!workspace) {
    return new Response('Workspace not found', { status: 404 });
  }

  // Fetch all published articles
  const { data: articles } = await supabase
    .from('articles')
    .select('slug, published_at, updated_at, title, category, tags, cover_image, cover_image_alt')
    .eq('workspace_id', workspace.id)
    .eq('status', 'Published')
    .order('published_at', { ascending: false });

  const blogBase = `https://${decodedDomain}`;
  const now = new Date().toISOString();

  const urls: string[] = [];

  // Blog index
  urls.push(`
  <url>
    <loc>${blogBase}/</loc>
    <lastmod>${articles?.[0]?.published_at || now}</lastmod>
    <changefreq>daily</changefreq>
    <priority>1.0</priority>
  </url>`);

  // Individual article pages with image sitemap support
  if (articles) {
    for (const article of articles) {
      const safeTitle = article.title.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const imageTag = article.cover_image && !article.cover_image.startsWith('data:')
        ? `
    <image:image>
      <image:loc>${article.cover_image}</image:loc>
      <image:title>${safeTitle}</image:title>
      ${article.cover_image_alt ? `<image:caption>${article.cover_image_alt.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')}</image:caption>` : ''}
    </image:image>`
        : '';
      urls.push(`
  <url>
    <loc>${blogBase}/${article.slug}</loc>
    <lastmod>${article.updated_at || article.published_at}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>${imageTag}
  </url>`);
    }

    // Tag archive pages
    const allTags = [...new Set(articles.flatMap((a: any) => (a.tags || []) as string[]))];
    for (const tag of allTags) {
      if (tag) {
        urls.push(`
  <url>
    <loc>${blogBase}/tag/${encodeURIComponent(tag)}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.6</priority>
  </url>`);
      }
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
