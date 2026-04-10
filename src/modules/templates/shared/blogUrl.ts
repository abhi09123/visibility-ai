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
  if (domain) {
    // Custom domain — clean URLs, use <a> tags to force full page load through middleware
    return {
      index: '/',
      article: (slug: string) => `/${slug}`,
      tag: (tag: string) => `/tag/${encodeURIComponent(tag)}`,
      isCustomDomain: true,
      useAnchor: true, // Force full page load so middleware can rewrite /slug → /b/domain/slug
    };
  }

  // App domain — Next.js Link works fine
  return {
    index: `/pub/${workspaceId}`,
    article: (slug: string) => `/pub/${workspaceId}/${slug}`,
    tag: (tag: string) => `/pub/${workspaceId}/tag/${encodeURIComponent(tag)}`,
    isCustomDomain: false,
    useAnchor: false,
  };
}
