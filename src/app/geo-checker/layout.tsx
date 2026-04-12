import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free GEO Checker Tool — Check AI Search Visibility Score in 2026 | AI Gustoov',
  description: 'Free GEO checker tool to audit your content for AI search engines. Check if ChatGPT, Perplexity, Gemini, and Claude can find and cite your blog. 12-metric SEO + GEO audit with passage independence, citation readiness, entity density scoring.',
  metadataBase: new URL('https://gustoov.com'),
  alternates: { canonical: 'https://gustoov.com/geo-checker' },
  keywords: ['geo checker', 'generative engine optimization', 'ai search optimization', 'geo score', 'ai seo tool', 'perplexity seo', 'chatgpt seo', 'ai visibility checker', 'rag optimization', 'content audit tool', 'geo audit', 'ai citation checker'],
  openGraph: {
    title: 'Free GEO Checker — AI Search Visibility Score Tool',
    description: 'Check if your content is optimized for AI search engines like ChatGPT, Perplexity, Claude, and Gemini. Free 12-metric GEO audit — no login required.',
    type: 'website',
    url: 'https://gustoov.com/geo-checker',
    siteName: 'AI Gustoov',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free GEO Checker — AI Search Visibility Score',
    description: 'Audit your content for AI search engines. 12-metric SEO + GEO scoring — free, no login.',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
    },
  },
  other: {
    'article:section': 'SEO Tools',
    'article:tag': 'GEO Checker, Generative Engine Optimization, AI SEO, Content Audit',
  },
};

export default function GeoCheckerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
