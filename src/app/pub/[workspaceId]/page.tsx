import { createClient } from '@supabase/supabase-js';
import { resolveTemplate } from '@/modules/templates';
import type { WorkspaceConfig, Article } from '@/modules/templates/shared/types';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ workspaceId: string }> }) {
  const { workspaceId } = await params;
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || '', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '');
  const { data: ws } = await supabase.from('workspaces').select('brand_name, domain, motto').eq('id', workspaceId).single();
  const base = ws?.domain ? `https://${ws.domain}` : 'https://gustoov.com';
  const canonicalUrl = ws?.domain ? `https://${ws.domain}/` : `https://gustoov.com/pub/${workspaceId}`;
  return {
    title: ws?.brand_name ? `${ws.brand_name} — Blog` : 'Blog',
    description: ws?.motto || '',
    metadataBase: new URL(base),
    alternates: { canonical: canonicalUrl },
  };
}
import Link from 'next/link';

interface Props {
  params: Promise<{ workspaceId: string }>;
}

async function getData(workspaceId: string) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  );

  const [{ data: workspace }, { data: articles }] = await Promise.all([
    supabase.from('workspaces').select('*').eq('id', workspaceId).single(),
    supabase.from('articles').select('*').eq('workspace_id', workspaceId).eq('status', 'Published').order('published_at', { ascending: false }),
  ]);

  return { workspace, articles: articles || [] };
}

export default async function HostedBlogIndex({ params }: Props) {
  const { workspaceId } = await params;
  const { workspace, articles } = await getData(workspaceId);

  if (!workspace) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <p className="text-zinc-400">Blog not found.</p>
      </div>
    );
  }

  const template = resolveTemplate(workspace.template_id);

  return (
    <template.BlogIndex
      workspace={workspace as WorkspaceConfig}
      articles={articles as Article[]}
      workspaceId={workspaceId}
      domain={workspace.domain || undefined}
    />
  );
}
