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
  // Always use /pub/workspaceId/slug for Next.js client-side navigation
  // The middleware handles 301 redirect to clean URL on custom domains
  // This ensures Next.js router can find the page regardless of domain
  return {
    index: `/pub/${workspaceId}`,
    article: (slug: string) => `/pub/${workspaceId}/${slug}`,
    tag: (tag: string) => `/pub/${workspaceId}/tag/${encodeURIComponent(tag)}`,
    isCustomDomain: !!domain,
  };
}
