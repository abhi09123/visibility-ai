import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Gustoov | Content Operating System for AI Search & SEO',
  description: 'AI Gustoov generates, optimizes, and publishes blog content that ranks in Google, ChatGPT, Perplexity, and Gemini. The Content OS for SEO agencies.',
  metadataBase: new URL('https://gustoov.com'),
  openGraph: {
    title: 'AI Gustoov | Content Operating System for AI Search & SEO',
    description: 'Generate, optimize, and publish AI-powered blog content that ranks in Google AND AI search engines.',
    url: 'https://gustoov.com',
    siteName: 'AI Gustoov',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Gustoov | Content Operating System for AI Search & SEO',
    description: 'Generate, optimize, and publish AI-powered blog content that ranks in Google AND AI search engines.',
  },
  alternates: { canonical: 'https://gustoov.com' },
};

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
