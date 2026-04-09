"use client";

import { useState, useEffect } from 'react';

const APP_DOMAINS = [
  'localhost',
  'gustoov.com',
  'www.gustoov.com',
  'animated-buttercream-67c8b9.netlify.app',
];

function checkIsCustomDomain(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return !APP_DOMAINS.some(d => host === d || host.endsWith(`.${d}`));
}

export function useIsCustomDomain(): boolean {
  const [isCustom, setIsCustom] = useState(false);
  useEffect(() => { setIsCustom(checkIsCustomDomain()); }, []);
  return isCustom;
}

export function useBlogUrl(workspaceId: string, domain?: string) {
  const [isCustomDomain, setIsCustomDomain] = useState(!!domain);

  useEffect(() => {
    setIsCustomDomain(checkIsCustomDomain());
  }, []);

  // On custom domains: use clean /slug URLs
  // On app domain: use /pub/workspaceId/slug
  return {
    index: isCustomDomain ? '/' : `/pub/${workspaceId}`,
    article: (slug: string) => isCustomDomain ? `/${slug}` : `/pub/${workspaceId}/${slug}`,
    tag: (tag: string) => isCustomDomain
      ? `/tag/${encodeURIComponent(tag)}`
      : `/pub/${workspaceId}/tag/${encodeURIComponent(tag)}`,
    isCustomDomain,
    // Whether links should use <a> (full page load) vs <Link> (client nav)
    // On custom domains, use <a> so middleware can rewrite the URL
    useAnchor: isCustomDomain,
  };
}
