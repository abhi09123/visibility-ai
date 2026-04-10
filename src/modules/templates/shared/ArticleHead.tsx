import React from 'react';
import type { WorkspaceConfig, Article } from './types';
import type { ArticleFrontmatter } from './frontmatter';

interface ArticleHeadProps {
  article: Article;
  workspace: WorkspaceConfig;
  frontmatter: ArticleFrontmatter;
  jsonLdSchemas: string[];
}

export default function ArticleHead({ article, workspace, frontmatter, jsonLdSchemas }: ArticleHeadProps) {
  const title = frontmatter.title || article.title;
  const description = frontmatter.description || article.description;
  const domain = workspace.domain || 'gustoov.com';
  // Always use the workspace domain for canonical — frontmatter canonical from AI generation
  // often points to gustoov.com which is wrong for client blogs on custom domains.
  const canonical = `https://${domain}/${article.slug}`;
  const robots = frontmatter.robots || 'index, follow';
  const robotsContent = `${robots}, max-snippet:-1, max-image-preview:large, max-video-preview:-1`;
  const author = frontmatter.author || `${workspace.brand_name} Team`;
  const publishedAt = frontmatter.publishedAt || article.published_at;
  const updatedAt = frontmatter.updatedAt || publishedAt;
  const image = frontmatter.featuredImage?.src || article.cover_image || '';
  const imageAlt = frontmatter.featuredImage?.alt || article.cover_image_alt || title;
  const locale = workspace.locale || 'en_US';
  const twitterHandle = workspace.twitter_handle || '';
  const gaMeasurementId = workspace.ga_measurement_id || '';

  // FAQ schema from frontmatter
  const faqSchema = frontmatter.faqs && frontmatter.faqs.length > 0 ? JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": frontmatter.faqs.map((faq) => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": { "@type": "Answer", "text": faq.a },
    })),
  }) : null;

  // Article schema with Person author
  const authorSchema = workspace.author_name ? {
    "@type": "Person",
    "name": workspace.author_name,
    ...(workspace.author_image ? { "image": workspace.author_image } : {}),
    ...(workspace.author_url ? { "url": workspace.author_url } : {}),
    ...(workspace.twitter_handle ? { "sameAs": [`https://twitter.com/${workspace.twitter_handle.replace('@', '')}`] } : {}),
  } : { "@type": "Organization", "name": author };

  const articleSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "url": canonical,
    "author": authorSchema,
    "publisher": {
      "@type": "Organization",
      "name": workspace.brand_name,
      "url": `https://${domain}`,
    },
    "datePublished": publishedAt,
    "dateModified": updatedAt,
    "mainEntityOfPage": { "@type": "WebPage", "@id": canonical },
    ...(image ? { "image": image } : {}),
    ...(frontmatter.entities ? {
      "mentions": (frontmatter.entities as any[]).map((e: any) => ({
        "@type": e.type === 'Organization' ? 'Organization' : e.type === 'Person' ? 'Person' : 'Thing',
        "name": e.name,
      })),
      "about": (frontmatter.entities as any[]).filter((e: any) => e.type === 'Concept' || e.type === 'Technology').slice(0, 5).map((e: any) => ({
        "@type": "Thing",
        "name": e.name,
      })),
    } : {}),
  });

  // Breadcrumb schema
  const breadcrumbSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home", "item": `https://${domain}` },
      { "@type": "ListItem", "position": 2, "name": "Blog", "item": `https://${domain}/blog` },
      { "@type": "ListItem", "position": 3, "name": article.category, "item": `https://${domain}/blog?category=${encodeURIComponent(article.category)}` },
      { "@type": "ListItem", "position": 4, "name": title },
    ],
  });

  // Organization schema
  const orgSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": workspace.brand_name,
    "url": `https://${domain}`,
    ...(workspace.logo_url ? { "logo": workspace.logo_url } : {}),
  });

  // WebSite schema with SearchAction
  const webSiteSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    "name": workspace.brand_name,
    "url": `https://${domain}`,
    "potentialAction": {
      "@type": "SearchAction",
      "target": `https://${domain}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  });

  // WebPage schema
  const webPageSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebPage",
    "name": title,
    "description": description,
    "url": canonical,
    "isPartOf": { "@type": "WebSite", "name": workspace.brand_name, "url": `https://${domain}` },
    "breadcrumb": { "@type": "BreadcrumbList", "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "Home" },
      { "@type": "ListItem", "position": 2, "name": article.category },
      { "@type": "ListItem", "position": 3, "name": title },
    ]},
  });

  // Speakable schema
  const speakableSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebPage",
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": ["h1", "h2", "[data-speakable]", ".tldr"],
    },
    "url": canonical,
  });

  const allSchemas = [
    // AI-generated schemas from article body — rewrite any hardcoded gustoov.com URLs
    // to the actual workspace domain so client blogs get correct URLs in structured data
    ...jsonLdSchemas.map(schema => {
      try {
        return schema
          .replace(/https?:\/\/gustoov\.com\/blog\//g, `https://${domain}/`)
          .replace(/https?:\/\/gustoov\.com/g, `https://${domain}`);
      } catch {
        return schema;
      }
    }),
    articleSchema,
    breadcrumbSchema,
    orgSchema,
    webSiteSchema,
    webPageSchema,
    speakableSchema,
    ...(faqSchema ? [faqSchema] : []),
  ];

  return (
    <>
      {/* Page title */}
      <title>{title} | {workspace.brand_name}</title>

      {/* Core meta */}
      <meta name="description" content={description} />
      <meta name="robots" content={robotsContent} />
      <meta name="author" content={author} />

      {/* Canonical + hreflang */}
      <link rel="canonical" href={canonical} />
      <link rel="alternate" hrefLang={locale.replace('_', '-').toLowerCase()} href={canonical} />
      <link rel="alternate" hrefLang="x-default" href={canonical} />

      {/* Open Graph */}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="article" />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content={workspace.brand_name} />
      <meta property="og:locale" content={locale} />
      {image && <meta property="og:image" content={image} />}
      {image && <meta property="og:image:alt" content={imageAlt} />}
      {image && <meta property="og:image:width" content={String(frontmatter.featuredImage?.width || 1200)} />}
      {image && <meta property="og:image:height" content={String(frontmatter.featuredImage?.height || 630)} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {image && <meta name="twitter:image" content={image} />}
      {twitterHandle && <meta name="twitter:site" content={twitterHandle} />}
      {twitterHandle && <meta name="twitter:creator" content={twitterHandle} />}

      {/* Pinterest Rich Pins */}
      <meta property="og:rich_attachment" content="true" />

      {/* Article meta */}
      <meta property="article:published_time" content={publishedAt} />
      <meta property="article:modified_time" content={updatedAt} />
      <meta property="article:author" content={author} />
      <meta property="article:section" content={article.category} />
      {article.tags && article.tags.map((tag: string, i: number) => (
        <meta key={`tag-${i}`} property="article:tag" content={tag} />
      ))}

      {/* Google Analytics 4 */}
      {gaMeasurementId && (
        <>
          <script async src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`} />
          <script
            dangerouslySetInnerHTML={{
              __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaMeasurementId}',{page_path:window.location.pathname});`,
            }}
          />
        </>
      )}

      {/* JSON-LD Schemas */}
      {allSchemas.map((schema, i) => {
        try {
          JSON.parse(schema);
          return (
            <script
              key={i}
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: schema }}
            />
          );
        } catch {
          return null;
        }
      })}
    </>
  );
}
