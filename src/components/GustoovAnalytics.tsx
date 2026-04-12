"use client";

import { usePathname } from 'next/navigation';
import Script from 'next/script';

const GA_ID = 'G-5352LMYR94';

// Client blog routes — these get their own GA from workspace branding settings
const CLIENT_BLOG_PREFIXES = ['/b/', '/pub/'];

export function GustoovAnalytics() {
  const pathname = usePathname();

  // Don't inject Gustoov GA on client blog pages — they have their own GA via ArticleHead
  const isClientBlog = CLIENT_BLOG_PREFIXES.some(p => pathname.startsWith(p));
  if (isClientBlog) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="gustoov-ga" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{page_path:'${pathname}'});`}
      </Script>
    </>
  );
}
