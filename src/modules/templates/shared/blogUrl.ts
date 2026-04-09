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
  // Detect custom domain synchronously on first render using document.location
  // to avoid the flash of wrong URL
  const getIsCustom = () => {
    if (typeof window === 'undefined') return false;
    const host = window.location.hostname;
    return !APP_DOMAINS.some(d => host === d || host.endsWith(`.${d}`));
  };

  const [isCustomDomain, setIsCustomDomain] = useState(getIsCustom);

  useEffect(() => {
    setIsCustomDomain(getIsCustom());
  }, []);

  return {
    index: isCustomDomain ? '/' : `/pub/${workspaceId}`,
    article: (slug: string) => isCustomDomain ? `/${slug}` : `/pub/${workspaceId}/${slug}`,
    tag: (tag: string) => isCustomDomain ? `/tag/${encodeURIComponent(tag)}` : `/pub/${workspaceId}/tag/${encodeURIComponent(tag)}`,
    isCustomDomain,
  };
}
