"use client";

import { useEffect, useState } from 'react';

const APP_DOMAINS = [
  'localhost',
  'gustoov.com',
  'www.gustoov.com',
  'animated-buttercream-67c8b9.netlify.app',
];

export function useIsCustomDomain(): boolean {
  const [isCustom, setIsCustom] = useState(false);

  useEffect(() => {
    const host = window.location.hostname;
    const isApp = APP_DOMAINS.some(d => host === d || host.endsWith(`.${d}`));
    setIsCustom(!isApp);
  }, []);

  return isCustom;
}

export function useBlogUrl(workspaceId: string) {
  return {
    index: `/pub/${workspaceId}`,
    article: (slug: string) => `/pub/${workspaceId}/${slug}`,
    tag: (tag: string) => `/pub/${workspaceId}/tag/${encodeURIComponent(tag)}`,
    isCustomDomain: false,
  };
}
