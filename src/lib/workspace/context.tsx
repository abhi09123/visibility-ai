"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase/client';
import { useAuth } from '@/lib/auth/context';

interface Workspace {
  id: string;
  brand_name: string;
  brand_color: string;
  logo_url: string | null;
  domain: string;
}

interface WorkspaceContextType {
  workspaceId: string;
  workspace: Workspace | null;
  workspaces: Workspace[];
  loaded: boolean;
  setWorkspaceId: (id: string) => void;
  refreshWorkspaces: () => Promise<void>;
}

const WorkspaceContext = createContext<WorkspaceContextType>({
  workspaceId: '',
  workspace: null,
  workspaces: [],
  loaded: false,
  setWorkspaceId: () => {},
  refreshWorkspaces: async () => {},
});

export function useWorkspace() {
  return useContext(WorkspaceContext);
}

const STORAGE_KEY = 'visibility-ai-workspace-id';

export function WorkspaceProvider({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const [workspaceId, setWorkspaceIdState] = useState('');
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [workspace, setWorkspace] = useState<Workspace | null>(null);
  const [loaded, setLoaded] = useState(false);

  const refreshWorkspaces = useCallback(async () => {
    if (!user) return;

    let query = supabase
      .from('workspaces')
      .select('id, brand_name, brand_color, logo_url, domain')
      .order('brand_name');

    // Filter by user_id if the column exists (graceful fallback)
    query = query.eq('user_id', user.id);

    const { data, error } = await query;

    // If user_id column doesn't exist yet, fetch all (backward compat)
    let workspaceData = data;
    if (error && error.message.includes('user_id')) {
      const { data: allData } = await supabase
        .from('workspaces')
        .select('id, brand_name, brand_color, logo_url, domain')
        .order('brand_name');
      workspaceData = allData;
    }

    if (workspaceData && workspaceData.length > 0) {
      setWorkspaces(workspaceData as Workspace[]);
      if (!workspaceId) {
        const stored = localStorage.getItem(STORAGE_KEY);
        const valid = stored && workspaceData.some(w => w.id === stored);
        const id = valid ? stored! : workspaceData[0].id;
        setWorkspaceIdState(id);
        setWorkspace(workspaceData.find(w => w.id === id) as Workspace);
      }
    } else {
      setWorkspaces([]);
    }
    setLoaded(true);
  }, [user, workspaceId]);

  const setWorkspaceId = useCallback((id: string) => {
    setWorkspaceIdState(id);
    localStorage.setItem(STORAGE_KEY, id);
    const ws = workspaces.find(w => w.id === id);
    if (ws) setWorkspace(ws);
  }, [workspaces]);

  useEffect(() => {
    refreshWorkspaces();
  }, [refreshWorkspaces]);

  useEffect(() => {
    if (workspaceId && workspaces.length > 0) {
      const ws = workspaces.find(w => w.id === workspaceId);
      if (ws) setWorkspace(ws);
    }
  }, [workspaceId, workspaces]);

  return (
    <WorkspaceContext.Provider value={{ workspaceId, workspace, workspaces, loaded, setWorkspaceId, refreshWorkspaces }}>
      {children}
    </WorkspaceContext.Provider>
  );
}
