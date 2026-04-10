import { createClient } from '@supabase/supabase-js';
import type { Metadata } from 'next';

async function getWorkspace(domain: string) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  );
  const { data } = await supabase
    .from('workspaces')
    .select('brand_name, domain, motto, twitter_handle')
    .eq('domain', domain)
    .single();
  return data;
}

export async function generateMetadata(
  { params }: { params: Promise<{ domain: string }> }
): Promise<Metadata> {
  const { domain } = await params;
  const decodedDomain = decodeURIComponent(domain);
  const workspace = await getWorkspace(decodedDomain);

  if (!workspace) return { title: 'Blog' };

  return {
    title: {
      default: `${workspace.brand_name} — Blog`,
      template: `%s | ${workspace.brand_name}`,
    },
    description: workspace.motto || `Read the latest from ${workspace.brand_name}`,
    metadataBase: new URL(`https://${decodedDomain}`),
  };
}

export default function DomainLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
