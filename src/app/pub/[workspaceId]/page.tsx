"use client";

import React from 'react';
import { useParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { resolveTemplate } from '@/modules/templates';
import type { WorkspaceConfig, Article } from '@/modules/templates/shared/types';

export default function HostedBlogIndex() {
  const { workspaceId } = useParams();
  const [articles, setArticles] = React.useState<Article[]>([]);
  const [workspace, setWorkspace] = React.useState<WorkspaceConfig | null>(null);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    async function fetchData() {
      const { data: wsData } = await supabase
        .from('workspaces')
        .select('*')
        .eq('id', workspaceId || 'workspace-1')
        .single();

      if (wsData) setWorkspace(wsData as WorkspaceConfig);

      const { data, error } = await supabase
        .from('articles')
        .select('*')
        .eq('workspace_id', workspaceId)
        .eq('status', 'Published')
        .order('published_at', { ascending: false });

      if (!error && data) setArticles(data as Article[]);
      setLoading(false);
    }
    fetchData();
  }, [workspaceId]);

  if (loading || !workspace) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
        <Loader2 className="w-12 h-12 text-orange-500 animate-spin mb-4" />
        <p className="text-sm font-black text-zinc-400 uppercase tracking-widest">Syncing Brand Payload...</p>
      </div>
    );
  }

  const template = resolveTemplate(workspace.template_id);
  const wid = (workspaceId as string) || 'workspace-1';

  return (
    <template.BlogIndex
      workspace={workspace}
      articles={articles}
      workspaceId={wid}
    />
  );
}
