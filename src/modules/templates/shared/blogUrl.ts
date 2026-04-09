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
  // Always call hooks unconditionally (React rules)
  const [detectedCustom, setDetectedCustom] = useState(false);

  useEffect(() => {
    setDetectedCustom(checkIsCustomDomain());
  }, []);

  // If domain prop is passed, use it — no client detection needed, no hydration issues
  const isCustomDomain = domain ? true : detectedCustom;

  return {
    index: isCustomDomain ? '/' : `/pub/${workspaceId}`,
    article: (slug: string) => isCustomDomain ? `/${slug}` : `/pub/${workspaceId}/${slug}`,
    tag: (tag: string) => isCustomDomain
      ? `/tag/${encodeURIComponent(tag)}`
      : `/pub/${workspaceId}/tag/${encodeURIComponent(tag)}`,
    isCustomDomain,
  };
}
