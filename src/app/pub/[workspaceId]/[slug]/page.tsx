import { createClient } from '@supabase/supabase-js';
import { resolveTemplate } from '@/modules/templates';
import type { WorkspaceConfig, Article } from '@/modules/templates/shared/types';
import Link from 'next/link';
import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ workspaceId: string; slug: string }> }) {
  const { workspaceId, slug } = await params;
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '');
  const [{ data: art }, { data: ws }] = await Promise.all([
    supabase.from('articles').select('title, description').eq('slug', slug).eq('workspace_id', workspaceId).single(),
    supabase.from('workspaces').select('brand_name, domain').eq('id', workspaceId).single(),
  ]);
  const base = ws?.domain ? `https://${ws.domain}` : 'https://gustoov.com';
  const canonicalUrl = ws?.domain ? `https://${ws.domain}/${slug}` : `https://gustoov.com/pub/${workspaceId}/${slug}`;
  return {
    title: art?.title ? `${art.title} | ${ws?.brand_name || ''}` : 'Article',
    description: art?.description || '',
    metadataBase: new URL(base),
    alternates: { canonical: canonicalUrl },
  };
}

interface Props {
  params: Promise<{ workspaceId: string; slug: string }>;
}

async function getData(workspaceId: string, slug: string) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  );

  const [{ data: article }, { data: workspace }] = await Promise.all([
    supabase.from('articles').select('*').eq('slug', slug).eq('workspace_id', workspaceId).single(),
    supabase.from('workspaces').select('*').eq('id', workspaceId).single(),
  ]);

  return { article, workspace };
}

export default async function HostedArticlePage({ params }: Props) {
  const { workspaceId, slug } = await params;
  const { article, workspace } = await getData(workspaceId, slug);

  if (!workspace || !article) {
    notFound();
  }

  const template = resolveTemplate(workspace.template_id);

  return (
    <template.ArticlePage
      workspace={workspace as WorkspaceConfig}
      article={article as Article}
      workspaceId={workspaceId}
      domain={workspace.domain || undefined}
    />
  );
}
