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
  // If domain is passed (server-side), use it directly — no client detection needed
  if (domain) {
    return {
      index: '/',
      article: (slug: string) => `/${slug}`,
      tag: (tag: string) => `/tag/${encodeURIComponent(tag)}`,
      isCustomDomain: true,
    };
  }

  // Client-side fallback for components that don't receive domain prop
  const [isCustomDomain, setIsCustomDomain] = useState(false);

  useEffect(() => {
    setIsCustomDomain(checkIsCustomDomain());
  }, []);

  return {
    index: isCustomDomain ? '/' : `/pub/${workspaceId}`,
    article: (slug: string) => isCustomDomain ? `/${slug}` : `/pub/${workspaceId}/${slug}`,
    tag: (tag: string) => isCustomDomain
      ? `/tag/${encodeURIComponent(tag)}`
      : `/pub/${workspaceId}/tag/${encodeURIComponent(tag)}`,
    isCustomDomain,
  };
}
