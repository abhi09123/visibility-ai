import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Free GEO Checker — AI Search Visibility Score | AI Gustoov',
  description: 'Check if your content is optimized for AI search engines like ChatGPT, Perplexity, Claude, and Gemini. Free GEO audit with 12 metrics across SEO and Generative Engine Optimization.',
  metadataBase: new URL('https://gustoov.com'),
  alternates: { canonical: 'https://gustoov.com/geo-checker' },
  openGraph: {
    title: 'Free GEO Checker — AI Search Visibility Score',
    description: 'Check if your content is optimized for AI search engines. 12-metric audit covering SEO + GEO signals.',
    type: 'website',
    url: 'https://gustoov.com/geo-checker',
    siteName: 'AI Gustoov',
  },
};

export default function GeoCheckerLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
