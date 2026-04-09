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
      .select('title, description, cover_image, cover_image_alt, tags, category, published_at, updated_at')
      .eq('slug', slug)
      .eq('workspace_id', workspaceId)
      .single(),
    supabase
      .from('workspaces')
      .select('brand_name, domain, twitter_handle, locale')
      .eq('id', workspaceId)
      .single(),
  ]);

  if (!article || !workspace) return { title: 'Article', metadataBase: new URL('https://gustoov.com') };

  const domain = workspace.domain || null;
  const baseUrl = domain ? `https://${domain}` : `https://gustoov.com/pub/${workspaceId}`;
  const canonical = `${baseUrl}/${slug}`;
  const title = `${article.title} | ${workspace.brand_name}`;
  const hasRealImage = article.cover_image && !article.cover_image.startsWith('data:');
  const isIndexable = !!domain;

  let metadataBase: URL;
  try { metadataBase = new URL(baseUrl); } catch { metadataBase = new URL('https://gustoov.com'); }

  return {
    title,
    description: article.description,
    metadataBase,
    alternates: { canonical },
    openGraph: {
      title,
      description: article.description,
      url: canonical,
      siteName: workspace.brand_name,
      type: 'article',
      publishedTime: article.published_at,
      modifiedTime: article.updated_at || article.published_at,
      locale: workspace.locale?.replace('_', '-') || 'en-US',
      ...(hasRealImage ? {
        images: [{
          url: article.cover_image,
          alt: article.cover_image_alt || article.title,
          width: 1200,
          height: 630,
        }],
      } : {}),
      tags: article.tags || [],
      section: article.category,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: article.description,
      ...(workspace.twitter_handle ? { site: workspace.twitter_handle, creator: workspace.twitter_handle } : {}),
      ...(hasRealImage ? { images: [article.cover_image] } : {}),
    },
    robots: {
      index: isIndexable,
      follow: isIndexable,
      googleBot: {
        index: isIndexable,
        follow: isIndexable,
        'max-snippet': -1,
        'max-image-preview': 'large',
        'max-video-preview': -1,
      },
    },
  };
}

export default function ArticleSlugLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
