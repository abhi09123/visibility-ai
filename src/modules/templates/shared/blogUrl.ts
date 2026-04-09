"use client";

import { usePathname } from 'next/navigation';

const APP_DOMAINS = [
  'localhost',
  'gustoov.com',
  'www.gustoov.com',
  'animated-buttercream-67c8b9.netlify.app',
];

export function useIsCustomDomain(): boolean {
  const pathname = usePathname();
  // If pathname starts with /pub/, we're on the app domain (middleware rewrote it)
  // If not, we're on a custom domain being served directly
  if (typeof window === 'undefined') return false;
  const host = window.location.hostname;
  return !APP_DOMAINS.some(d => host === d || host.endsWith(`.${d}`));
}

export function useBlogUrl(workspaceId: string) {
  const pathname = usePathname();
  // Detect if we're on a custom domain by checking if the current path
  // starts with /pub/ — if it does, we're on the app domain
  const isOnAppDomain = pathname.startsWith('/pub/');

  return {
    index: isOnAppDomain ? `/pub/${workspaceId}` : '/',
    article: (slug: string) => isOnAppDomain ? `/pub/${workspaceId}/${slug}` : `/${slug}`,
    tag: (tag: string) => isOnAppDomain
      ? `/pub/${workspaceId}/tag/${encodeURIComponent(tag)}`
      : `/tag/${encodeURIComponent(tag)}`,
    isCustomDomain: !isOnAppDomain,
  };
}
