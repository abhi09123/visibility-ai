import { createClient } from '@supabase/supabase-js';
import { resolveTemplate } from '@/modules/templates';
import { notFound } from 'next/navigation';
import type { WorkspaceConfig, Article } from '@/modules/templates/shared/types';

interface Props {
  params: Promise<{ domain: string; slug: string }>;
}

async function getData(domain: string, slug: string) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  );

  const { data: workspace } = await supabase
    .from('workspaces')
    .select('*')
    .eq('domain', domain)
    .single();

  if (!workspace) return { workspace: null, article: null };

  const { data: article } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .eq('workspace_id', workspace.id)
    .single();

  return { workspace, article };
}

export async function generateMetadata({ params }: Props) {
  const { domain, slug } = await params;
  const decodedDomain = decodeURIComponent(domain);
  const { workspace, article } = await getData(decodedDomain, slug);

  if (!workspace || !article) return { title: 'Article' };

  const hasRealImage = article.cover_image && !article.cover_image.startsWith('data:');

  return {
    title: { absolute: `${article.title} | ${workspace.brand_name}` },
    description: article.description,
    metadataBase: new URL(`https://${decodedDomain}`),
    openGraph: {
      title: `${article.title} | ${workspace.brand_name}`,
      description: article.description,
      type: 'article',
      url: `https://${decodedDomain}/${slug}`,
      siteName: workspace.brand_name,
      ...(hasRealImage ? { images: [{ url: article.cover_image, width: 1200, height: 630, alt: article.cover_image_alt || article.title }] } : {}),
    },
    twitter: {
      card: 'summary_large_image',
      title: `${article.title} | ${workspace.brand_name}`,
      description: article.description,
      ...(workspace.twitter_handle ? { site: workspace.twitter_handle } : {}),
    },
    alternates: { canonical: `https://${decodedDomain}/${slug}` },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1, 'max-image-preview': 'large' } },
  };
}

export default async function CustomDomainArticlePage({ params }: Props) {
  const { domain, slug } = await params;
  const decodedDomain = decodeURIComponent(domain);
  const { workspace, article } = await getData(decodedDomain, slug);

  if (!workspace || !article) notFound();

  const template = resolveTemplate(workspace.template_id);

  return (
    <template.ArticlePage
      workspace={workspace as WorkspaceConfig}
      article={article as Article}
      workspaceId={workspace.id}
      domain={decodedDomain}
    />
  );
}
