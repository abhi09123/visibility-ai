"use client";

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Loader2 } from 'lucide-react';
import { supabase } from '@/lib/supabase/client';
import { resolveTemplate } from '@/modules/templates';
import type { WorkspaceConfig, Article } from '@/modules/templates/shared/types';

export default function TagArchivePage() {
  const { workspaceId, tag } = useParams();
  const decodedTag = decodeURIComponent(tag as string);

  const [articles, setArticles] = useState<Article[]>([]);
  const [workspace, setWorkspace] = useState<WorkspaceConfig | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const { data: wsData } = await supabase
        .from('workspaces')
        .select('*')
        .eq('id', workspaceId || '')
        .single();

      if (wsData) setWorkspace(wsData as WorkspaceConfig);

      // Supabase JSONB array contains filter
      const { data } = await supabase
        .from('articles')
        .select('*')
        .eq('workspace_id', workspaceId)
        .eq('status', 'Published')
        .contains('tags', JSON.stringify([decodedTag]))
        .order('published_at', { ascending: false });

      if (data) setArticles(data as Article[]);
      setLoading(false);
    }
    fetchData();
  }, [workspaceId, decodedTag]);

  if (loading || !workspace) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Loader2 className="w-10 h-10 text-orange-500 animate-spin" />
      </div>
    );
  }

  const template = resolveTemplate(workspace.template_id);
  const wid = workspaceId as string;

  return (
    <div>
      {/* Tag header */}
      <div className="border-b border-zinc-100 py-12 px-6 text-center">
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: workspace.brand_color }}>
          Tag Archive
        </p>
        <h1 className="text-3xl font-black text-zinc-900 capitalize">#{decodedTag}</h1>
        <p className="text-sm text-zinc-500 mt-2">{articles.length} article{articles.length !== 1 ? 's' : ''}</p>
      </div>

      {articles.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center">
          <p className="text-zinc-400 font-medium">No articles found for tag <strong>#{decodedTag}</strong></p>
        </div>
      ) : (
        <template.BlogIndex
          workspace={workspace}
          articles={articles}
          workspaceId={wid}
        />
      )}
    </div>
  );
}
