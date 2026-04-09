"use client";

import React, { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import { supabase } from '@/lib/supabase/client';
import { resolveTemplate } from '@/modules/templates';
import type { WorkspaceConfig, Article } from '@/modules/templates/shared/types';

export default function HostedArticlePage() {
  const { workspaceId, slug } = useParams();
  const [article, setArticle] = useState<Article | null>(null);
  const [workspace, setWorkspace] = useState<WorkspaceConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const { data: artData } = await supabase
        .from('articles')
        .select('*')
        .eq('slug', slug)
        .eq('workspace_id', workspaceId)
        .single();

      if (artData) setArticle(artData as Article);

      const { data: wsData } = await supabase
        .from('workspaces')
        .select('*')
        .eq('id', workspaceId || 'workspace-1')
        .single();

      if (wsData) setWorkspace(wsData as WorkspaceConfig);
      setLoading(false);
    }
    fetchData();
  }, [slug, workspaceId]);

  if (loading || !workspace) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center">
        <Loader2 className="w-12 h-12 text-orange-500 animate-spin mb-4" />
        <p className="text-sm font-black text-zinc-400 uppercase tracking-widest">Retrieving Forged Intelligence...</p>
      </div>
    );
  }

  if (!article) {
    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
        <h2 className="text-4xl font-black text-zinc-900 mb-4 tracking-tighter">Article Not Found</h2>
        <p className="text-zinc-500 mb-2">Slug: {slug as string}</p>
        <p className="text-zinc-500 mb-8">Workspace: {workspaceId as string}</p>
        <Link href={`/pub/${workspaceId}`} className="bg-zinc-900 text-white px-8 py-3 rounded-full text-sm font-bold">
          Return to Blog Hub
        </Link>
      </div>
    );
  }

  const template = resolveTemplate(workspace.template_id);
  const wid = (workspaceId as string) || 'workspace-1';

  return (
    <template.ArticlePage
      workspace={workspace}
      article={article}
      workspaceId={wid}
    />
  );
}
