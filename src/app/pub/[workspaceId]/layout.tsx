import type { Metadata } from 'next';
import { createClient } from '@supabase/supabase-js';

async function getWorkspace(workspaceId: string) {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL || '',
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''
  );
  const { data } = await supabase
    .from('workspaces')
    .select('brand_name, domain, motto, logo_url, twitter_handle')
    .eq('id', workspaceId)
    .single();
  return data;
}

export async function generateMetadata(
  { params }: { params: Promise<{ workspaceId: string }> }
): Promise<Metadata> {
  const { workspaceId } = await params;
  const workspace = await getWorkspace(workspaceId);

  if (!workspace) return { title: 'Blog', metadataBase: new URL('https://gustoov.com') };

  const domain = workspace.domain || null;
  const baseUrl = domain ? `https://${domain}` : `https://gustoov.com/pub/${workspaceId}`;
  const title = `${workspace.brand_name} — Blog`;
  const description = workspace.motto || `Read the latest articles from ${workspace.brand_name}.`;
  const isIndexable = !!domain;

  let metadataBase: URL;
  try {
    metadataBase = new URL(baseUrl);
  } catch {
    metadataBase = new URL('https://gustoov.com');
  }

  return {
    title: {
      default: title,
      template: `%s | ${workspace.brand_name}`,
    },
    description,
    metadataBase: metadataBase,
    alternates: { canonical: baseUrl },
    openGraph: {
      title,
      description,
      url: baseUrl,
      siteName: workspace.brand_name,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      ...(workspace.twitter_handle ? { site: workspace.twitter_handle } : {}),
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

export default function PubWorkspaceLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
