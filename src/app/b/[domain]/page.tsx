import { createClient } from '@supabase/supabase-js';
import { resolveTemplate } from '@/modules/templates';
import { notFound } from 'next/navigation';
import type { WorkspaceConfig, Article, Metadata } from '@/modules/templates/shared/types';

interface Props {
  params: Promise<{ domain: string }>;
}

export const revalidate = 3600; // Cache for 1 hour

async function getData(domain: string) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  );

  const { data: workspace } = await supabase
    .from('workspaces')
    .select('*')
    .eq('domain', domain)
    .single();

  if (!workspace) return { workspace: null, articles: [] };

  const { data: articles } = await supabase
    .from('articles')
    .select('*')
    .eq('workspace_id', workspace.id)
    .eq('status', 'Published')
    .order('published_at', { ascending: false });

  return { workspace, articles: articles || [] };
}

export async function generateMetadata({ params }: Props) {
  const { domain } = await params;
  const decodedDomain = decodeURIComponent(domain);
  const { workspace } = await getData(decodedDomain);

  if (!workspace) return { title: 'Blog' };

  return {
    title: { absolute: `${workspace.brand_name} — Blog` },
    description: workspace.motto || `Read the latest from ${workspace.brand_name}`,
    metadataBase: new URL(`https://${decodedDomain}`),
    icons: {
      apple: workspace.logo_url || '/apple-touch-icon.png',
    },
  };
}

export default async function CustomDomainBlogIndex({ params }: Props) {
  const { domain } = await params;
  const decodedDomain = decodeURIComponent(domain);
  const { workspace, articles } = await getData(decodedDomain);

  if (!workspace) notFound();

  const template = resolveTemplate(workspace.template_id);

  return (
    <template.BlogIndex
      workspace={workspace as WorkspaceConfig}
      articles={articles as Article[]}
      workspaceId={workspace.id}
      domain={decodedDomain}
    />
  );
}
