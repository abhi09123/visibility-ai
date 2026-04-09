import { createClient } from '@supabase/supabase-js';
import { resolveTemplate } from '@/modules/templates';
import { notFound, redirect } from 'next/navigation';
import type { WorkspaceConfig, Article } from '@/modules/templates/shared/types';

interface Props {
  params: Promise<{ slug: string }>;
}

async function getData(slug: string, host: string) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  );

  // Look up workspace by domain (host header)
  const { data: workspace } = await supabase
    .from('workspaces')
    .select('*')
    .eq('domain', host)
    .single();

  if (!workspace) return { article: null, workspace: null };

  const { data: article } = await supabase
    .from('articles')
    .select('*')
    .eq('slug', slug)
    .eq('workspace_id', workspace.id)
    .single();

  return { article, workspace };
}

export default async function SlugPage({ params }: Props) {
  const { slug } = await params;

  // This page only handles custom domain requests
  // On gustoov.com this route shouldn't be hit for blog articles
  // Get host from headers
  const { headers } = await import('next/headers');
  const headersList = await headers();
  const host = headersList.get('host')?.split(':')[0] || '';

  const APP_DOMAINS = ['localhost', 'gustoov.com', 'www.gustoov.com', 'animated-buttercream-67c8b9.netlify.app'];
  const isAppDomain = APP_DOMAINS.some(d => host === d || host.endsWith(`.${d}`));

  if (isAppDomain) {
    notFound();
  }

  const { article, workspace } = await getData(slug, host);

  if (!workspace || !article) {
    notFound();
  }

  const template = resolveTemplate(workspace.template_id);

  return (
    <template.ArticlePage
      workspace={workspace as WorkspaceConfig}
      article={article as Article}
      workspaceId={workspace.id}
      domain={workspace.domain || undefined}
    />
  );
}
