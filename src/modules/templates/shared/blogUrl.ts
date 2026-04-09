"use client";

import { useEffect, useState } from 'react';

const APP_DOMAINS = [
  'localhost',
  'gustoov.com',
  'www.gustoov.com',
  'animated-buttercream-67c8b9.netlify.app',
];

function isAppDomain(host: string): boolean {
  return APP_DOMAINS.some(d => host === d || host.endsWith(`.${d}`));
}

export function useIsCustomDomain(): boolean {
  const [isCustom, setIsCustom] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !isAppDomain(window.location.hostname);
  });

  useEffect(() => {
    setIsCustom(!isAppDomain(window.location.hostname));
  }, []);

  return isCustom;
}

export function useBlogUrl(workspaceId: string) {
  const isCustomDomain = useIsCustomDomain();

  return {
    /** Blog index URL */
    index: isCustomDomain ? '/' : `/pub/${workspaceId}`,

    /** Article URL — clean /slug on custom domain, /pub/id/slug on app */
    article: (slug: string) => isCustomDomain ? `/${slug}` : `/pub/${workspaceId}/${slug}`,

    /** Tag archive URL */
    tag: (tag: string) => isCustomDomain
      ? `/tag/${encodeURIComponent(tag)}`
      : `/pub/${workspaceId}/tag/${encodeURIComponent(tag)}`,

    isCustomDomain,
  };
}
