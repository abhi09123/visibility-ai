"use client";

import { useEffect, useState } from 'react';

const APP_DOMAINS = [
  'localhost',
  'gustoov.com',
  'www.gustoov.com',
  'animated-buttercream-67c8b9.netlify.app',
];

/**
 * Returns true if the current page is being served from a custom domain
 * (not the main app domain). On custom domains, links should be /slug
 * instead of /pub/workspaceId/slug.
 */
export function useIsCustomDomain(): boolean {
  const [isCustom, setIsCustom] = useState(false);

  useEffect(() => {
    const host = window.location.hostname;
    const isApp = APP_DOMAINS.some(d => host === d || host.endsWith(`.${d}`));
    setIsCustom(!isApp);
  }, []);

  return isCustom;
}

/**
 * Generates the correct URL for a blog article.
 * - Custom domain: /slug
 * - Main app: /pub/workspaceId/slug
 */
export function useBlogUrl(workspaceId: string) {
  const isCustomDomain = useIsCustomDomain();

  return {
    /** URL for the blog index */
    index: isCustomDomain ? '/' : `/pub/${workspaceId}`,

    /** URL for a specific article */
    article: (slug: string) => isCustomDomain ? `/${slug}` : `/pub/${workspaceId}/${slug}`,

    /** URL for a tag archive page */
    tag: (tag: string) => isCustomDomain ? `/tag/${encodeURIComponent(tag)}` : `/pub/${workspaceId}/tag/${encodeURIComponent(tag)}`,

    /** Whether we're on a custom domain */
    isCustomDomain,
  };
}
