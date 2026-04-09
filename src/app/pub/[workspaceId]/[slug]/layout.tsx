import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';

export async function generateMetadata(
  { params }: { params: Promise<{ workspaceId: string; slug: string }> }
): Promise<Metadata> {
  const { workspaceId, slug } = await params;

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  );

  const [{ data: article }, { data: workspace }] = await Promise.all([
    supabase
      .from('articles')
      .select('title, description, cover_image, cover_image_alt, tags, category, published_at')
      .eq('slug', slug)
      .eq('workspace_id', workspaceId)
      .single(),
    supabase
      .from('workspaces')
      .select('brand_name, domain, twitter_handle')
      .eq('id', workspaceId)
      .single(),
  ]);

  if (!article || !workspace) return { title: 'Article' };

  const domain = workspace.domain;
  const title = `${article.title} | ${workspace.brand_name}`;
  const hasRealImage = article.cover_image && !article.cover_image.startsWith('data:');

  return {
    title,
    description: article.description,
    ...(domain ? { metadataBase: new URL(`https://${domain}`) } : {}),
    openGraph: {
      title,
      description: article.description,
      type: 'article',
      publishedTime: article.published_at,
      ...(hasRealImage ? {
        images: [{ url: article.cover_image, alt: article.cover_image_alt || article.title, width: 1200, height: 630 }],
      } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: article.description,
      ...(workspace.twitter_handle ? { site: workspace.twitter_handle } : {}),
    },
    robots: {
      index: !!domain,
      follow: !!domain,
    },
  };
}

export default function ArticleSlugLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
