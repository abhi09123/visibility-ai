import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';

async function getWorkspace(workspaceId: string) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  );
  const { data } = await supabase
    .from('workspaces')
    .select('brand_name, domain, motto, twitter_handle')
    .eq('id', workspaceId)
    .single();
  return data;
}

export async function generateMetadata(
  { params }: { params: Promise<{ workspaceId: string }> }
): Promise<Metadata> {
  const { workspaceId } = await params;
  const workspace = await getWorkspace(workspaceId);

  if (!workspace) return { title: 'Blog' };

  const domain = workspace.domain;
  const title = `${workspace.brand_name} — Blog`;
  const description = workspace.motto || `Read the latest articles from ${workspace.brand_name}.`;

  return {
    title: {
      default: title,
      template: `%s | ${workspace.brand_name}`,
    },
    description,
    ...(domain ? { metadataBase: new URL(`https://${domain}`) } : {}),
  };
}

export default function PubWorkspaceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
