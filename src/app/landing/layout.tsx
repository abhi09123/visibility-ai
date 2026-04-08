import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Gustoov — Content Infrastructure for AI Search & SEO',
  description: 'AI Gustoov is the ultimate AI blog writer and automatic blog generator for agencies. Automate your content with the best ai blog automation and auto blogging software. Scale with SEO AI and an advanced AI SEO content generator.',
  keywords: 'ai blog writer, automatic blog generator, ai blog automation, auto blogging software, seo ai, ai seo content generator, AI content generation, GEO optimization, SEO agency tools, AI search optimization, content operating system, Perplexity SEO, ChatGPT content ranking',
  openGraph: {
    title: 'AI Gustoov — Content Infrastructure for AI Search & SEO',
    description: 'The Content Operating System built for SEO agencies. Rank in Google AND AI search engines.',
    url: 'https://gustoov.com',
    siteName: 'AI Gustoov',
    type: 'website',
    images: [{ url: 'https://gustoov.com/og-image.jpg', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Gustoov — Content Infrastructure for AI Search & SEO',
    description: 'Generate, optimize, and publish AI-powered blog content that ranks in Google, ChatGPT, Perplexity, and Gemini.',
  },
  alternates: { canonical: 'https://gustoov.com' },
};

export default function LandingLayout({ children }: { children: React.ReactNode }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "AI Gustoov",
    "applicationCategory": "BusinessApplication",
    "description": "Content Operating System for SEO agencies with GEO optimization",
    "url": "https://gustoov.com",
    "offers": {
      "@type": "Offer",
      "price": "49",
      "priceCurrency": "USD"
    },
    "operatingSystem": "Web"
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {children}
    </>
  );
}
