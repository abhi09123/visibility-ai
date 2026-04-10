"use client";

const APP_DOMAINS = [
  'localhost',
  'gustoov.com',
  'www.gustoov.com',
  'animated-buttercream-67c8b9.netlify.app',
];

export function useIsCustomDomain(): boolean {
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return !APP_DOMAINS.some(d => host === d || host.endsWith(`.${d}`));
}

export function useBlogUrl(workspaceId: string, domain?: string) {
  // When domain is passed (from server), use /b/domain/ routes directly
  // This works for both SSR and client-side navigation
  if (domain) {
    return {
      index: `/b/${encodeURIComponent(domain)}`,
      article: (slug: string) => `/b/${encodeURIComponent(domain)}/${slug}`,
      tag: (tag: string) => `/b/${encodeURIComponent(domain)}/tag/${encodeURIComponent(tag)}`,
      isCustomDomain: true,
      useAnchor: false,
    };
  }

  // No domain — app domain, use /pub/workspaceId/ routes
  return {
    index: `/pub/${workspaceId}`,
    article: (slug: string) => `/pub/${workspaceId}/${slug}`,
    tag: (tag: string) => `/pub/${workspaceId}/tag/${encodeURIComponent(tag)}`,
    isCustomDomain: false,
    useAnchor: false,
  };
}
