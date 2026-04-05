import matter from 'gray-matter';

export interface ArticleFrontmatter {
  title?: string;
  slug?: string;
  description?: string;
  publishedAt?: string;
  updatedAt?: string;
  reviewDate?: string;
  contentStatus?: string;
  robots?: string;
  canonical?: string;
  author?: string;
  wordCount?: number;
  featuredImage?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  stats?: Array<{ num: string; label: string }>;
  faqs?: Array<{ q: string; a: string }>;
  crossLinks?: string[];
  // JSON-LD schemas may be embedded as strings or objects
  [key: string]: unknown;
}

export interface ParsedArticle {
  frontmatter: ArticleFrontmatter;
  body: string;
  jsonLdSchemas: string[];
}

/**
 * Parses raw MDX content into frontmatter metadata + body + JSON-LD schemas.
 */
export function parseArticleContent(rawContent: string): ParsedArticle {
  let frontmatter: ArticleFrontmatter = {};
  let body = rawContent;

  try {
    const parsed = matter(rawContent);
    frontmatter = parsed.data as ArticleFrontmatter;
    body = parsed.content;
  } catch {
    // If frontmatter parsing fails, try manual split
    const parts = rawContent.split('---');
    if (parts.length >= 3) {
      body = parts.slice(2).join('---').trim();
    }
  }

  // Extract JSON-LD schema blocks from body
  const jsonLdSchemas: string[] = [];
  const schemaRegex = /<script\s+type=["']application\/ld\+json["']\s*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = schemaRegex.exec(body)) !== null) {
    jsonLdSchemas.push(match[1].trim());
  }
  // Remove schema script tags from body
  body = body.replace(schemaRegex, '').trim();

  return { frontmatter, body, jsonLdSchemas };
}
