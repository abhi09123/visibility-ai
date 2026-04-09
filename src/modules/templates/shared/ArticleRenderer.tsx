"use client";

import React from 'react';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { ArrowRight, AlertTriangle, Zap, BarChart3, Info } from 'lucide-react';
import type { WorkspaceConfig, Article } from './types';

interface ArticleRendererProps {
  /** The body content (after frontmatter is stripped) */
  content: string;
  workspace: WorkspaceConfig;
  article?: Article;
}

/**
 * Renders article body with:
 * 1. Full markdown (headings, bold, italic, tables, lists, links, code)
 * 2. Custom MDX components (<Callout>, <PullQuote>, <MidCTA />)
 * 3. Brand-aware styling from workspace config
 */
export default function ArticleRenderer({ content, workspace, article }: ArticleRendererProps) {
  const ctaConfig = {
    text: article?.cta_text || workspace.header_cta_text || 'Get Started',
    url: article?.cta_link || workspace.header_cta_url || '#',
    color: workspace.header_cta_color || workspace.brand_color,
    description: article?.cta_description || workspace.header_cta_description || '',
  };

  // Split content into segments: regular markdown vs custom components
  const segments = splitCustomComponents(content);

  return (
    <div className="space-y-2">
      {segments.map((seg, i) => {
        if (seg.type === 'tldr') {
          return <React.Fragment key={i}><TLDRBlock content={seg.content} brandColor={workspace.brand_color} /></React.Fragment>;
        }
        if (seg.type === 'callout') {
          return <React.Fragment key={i}><CalloutBlock calloutType={seg.calloutType} label={seg.label} content={seg.content} brandColor={workspace.brand_color} /></React.Fragment>;
        }
        if (seg.type === 'pullquote') {
          return <React.Fragment key={i}><PullQuoteBlock content={seg.content} brandColor={workspace.brand_color} /></React.Fragment>;
        }
        if (seg.type === 'midcta') {
          return <React.Fragment key={i}><MidCTABlock ctaConfig={ctaConfig} workspace={workspace} /></React.Fragment>;
        }
        return <React.Fragment key={i}><MarkdownBlock content={seg.content} brandColor={workspace.brand_color} /></React.Fragment>;
      })}
    </div>
  );
}

// ── Markdown renderer ──

function MarkdownBlock({ content, brandColor }: { content: string; brandColor: string }) {
  if (!content.trim()) return null;

  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h1: ({ children }) => (
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-zinc-900 mt-12 mb-6 leading-tight" data-speakable="true">{children}</h1>
        ),
        h2: ({ children }) => (
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 mt-14 mb-5 pb-3 border-b border-zinc-100 leading-snug" data-speakable="true">{children}</h2>
        ),
        h3: ({ children }) => (
          <h3 className="text-xl font-bold text-zinc-900 mt-10 mb-4 leading-snug">{children}</h3>
        ),
        h4: ({ children }) => (
          <h4 className="text-lg font-bold text-zinc-800 mt-8 mb-3">{children}</h4>
        ),
        p: ({ children }) => (
          <p className="text-base sm:text-[17px] text-zinc-700 leading-[1.8] mb-5">{children}</p>
        ),
        strong: ({ children }) => (
          <strong className="font-bold text-zinc-900">{children}</strong>
        ),
        em: ({ children }) => (
          <em className="italic">{children}</em>
        ),
        a: ({ href, children }) => (
          <a href={href} className="font-medium underline decoration-1 underline-offset-2 transition-colors" style={{ color: brandColor }} target="_blank" rel="noopener noreferrer">
            {children}
          </a>
        ),
        ul: ({ children }) => (
          <ul className="my-5 ml-1 space-y-2.5">{children}</ul>
        ),
        ol: ({ children }) => (
          <ol className="my-5 ml-1 space-y-2.5 list-decimal list-inside">{children}</ol>
        ),
        li: ({ children }) => (
          <li className="text-zinc-700 leading-relaxed flex gap-2">
            <span className="mt-2 w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: brandColor }} />
            <span className="flex-1">{children}</span>
          </li>
        ),
        blockquote: ({ children }) => (
          <blockquote className="my-8 pl-6 border-l-4 py-1 text-zinc-600 italic" style={{ borderColor: brandColor }}>
            {children}
          </blockquote>
        ),
        code: ({ children, className }) => {
          const isInline = !className;
          if (isInline) {
            return <code className="px-1.5 py-0.5 bg-zinc-100 text-zinc-800 rounded text-sm font-mono">{children}</code>;
          }
          return (
            <code className="block bg-zinc-950 text-zinc-300 p-5 rounded-xl text-sm font-mono overflow-x-auto my-6 leading-relaxed">
              {children}
            </code>
          );
        },
        pre: ({ children }) => (
          <pre className="bg-zinc-950 text-zinc-300 p-5 rounded-xl text-sm font-mono overflow-x-auto my-6 leading-relaxed">
            {children}
          </pre>
        ),
        table: ({ children }) => (
          <div className="my-8 overflow-x-auto rounded-xl border border-zinc-200">
            <table className="w-full text-sm">{children}</table>
          </div>
        ),
        thead: ({ children }) => (
          <thead className="bg-zinc-50 border-b border-zinc-200">{children}</thead>
        ),
        th: ({ children }) => (
          <th className="px-4 py-3 text-left text-xs font-bold text-zinc-900 uppercase tracking-wider">{children}</th>
        ),
        td: ({ children }) => (
          <td className="px-4 py-3 text-zinc-700 border-b border-zinc-100">{children}</td>
        ),
        hr: () => (
          <hr className="my-10 border-zinc-200" />
        ),
        img: ({ src, alt }) => (
          <figure className="my-8">
            <img src={src} alt={alt || ''} className="rounded-xl w-full" loading="lazy" />
            {alt && <figcaption className="text-xs text-zinc-400 mt-2 text-center">{alt}</figcaption>}
          </figure>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}

// ── Custom component parser ──

interface Segment {
  type: 'markdown' | 'callout' | 'pullquote' | 'midcta' | 'tldr';
  content: string;
  calloutType?: string;
  label?: string;
}

function splitCustomComponents(body: string): Segment[] {
  const segments: Segment[] = [];
  let remaining = body;

  const patterns = [
    // :::cta:::
    { regex: /:::cta:::/i, handler: (): Segment => ({ type: 'midcta', content: '' }) },
    // <MidCTA /> (legacy)
    { regex: /<MidCTA\s*\/>/i, handler: (): Segment => ({ type: 'midcta', content: '' }) },
    // :::tldr\ncontent\n:::
    { regex: /:::tldr\n([\s\S]*?)\n:::/i,
      handler: (_m: string, c: string): Segment => ({ type: 'tldr', content: c.trim() })
    },
    // <TLDR>content</TLDR> (legacy)
    { regex: /<TLDR>([\s\S]*?)<\/TLDR>/i,
      handler: (_m: string, c: string): Segment => ({ type: 'tldr', content: c.trim() })
    },
    // :::callout-type Label\ncontent\n:::
    { regex: /:::callout-(\w+)\s+([^\n]+)\n([\s\S]*?)\n:::/i,
      handler: (_m: string, t: string, l: string, c: string): Segment => ({
        type: 'callout', content: c.trim(), calloutType: t, label: l.trim()
      })
    },
    // <Callout type="key" label="text">content</Callout> (legacy)
    { regex: /<Callout\s+type=["'](\w+)["']\s+label=["']([^"']+)["']\s*>([\s\S]*?)<\/Callout>/i,
      handler: (_m: string, t: string, l: string, c: string): Segment => ({
        type: 'callout', content: c.trim(), calloutType: t, label: l
      })
    },
    // :::pullquote\ncontent\n:::
    { regex: /:::pullquote\n([\s\S]*?)\n:::/i,
      handler: (_m: string, c: string): Segment => ({ type: 'pullquote', content: c.trim().replace(/^[""\u201C]|[""\u201D]$/g, '') })
    },
    // <PullQuote>content</PullQuote> (legacy)
    { regex: /<PullQuote>([\s\S]*?)<\/PullQuote>/i,
      handler: (_m: string, c: string): Segment => ({ type: 'pullquote', content: c.trim().replace(/^[""\u201C]|[""\u201D]$/g, '') })
    },
  ];

  while (remaining.length > 0) {
    let earliest: { index: number; length: number; segment: Segment } | null = null;

    for (const { regex, handler } of patterns) {
      const match = remaining.match(regex);
      if (match && match.index !== undefined) {
        const segment = handler(match[0], match[1], match[2], match[3]);
        if (!earliest || match.index < earliest.index) {
          earliest = { index: match.index, length: match[0].length, segment };
        }
      }
    }

    if (earliest) {
      const before = remaining.slice(0, earliest.index).trim();
      if (before) segments.push({ type: 'markdown', content: before });
      segments.push(earliest.segment);
      remaining = remaining.slice(earliest.index + earliest.length);
    } else {
      const trimmed = remaining.trim();
      if (trimmed) segments.push({ type: 'markdown', content: trimmed });
      break;
    }
  }

  return segments;
}

// ── Custom styled components ──

function CalloutBlock({ calloutType, label, content, brandColor }: { calloutType?: string; label?: string; content: string; brandColor: string }) {
  const icons: Record<string, React.ReactNode> = {
    key: <Zap className="w-4 h-4" />,
    stat: <BarChart3 className="w-4 h-4" />,
    warn: <AlertTriangle className="w-4 h-4" />,
    blue: <Info className="w-4 h-4" />,
  };

  return (
    <div className="my-8 p-6 sm:p-8 rounded-2xl border-2" style={{ backgroundColor: `${brandColor}10`, borderColor: `${brandColor}25` }}>
      <div className="flex items-center gap-2 mb-3" style={{ color: brandColor }}>
        {icons[calloutType || 'key'] || icons.key}
        <span className="text-[10px] font-black uppercase tracking-widest">{label || calloutType}</span>
      </div>
      <p className="text-sm leading-relaxed font-medium" style={{ color: brandColor }}>{content}</p>
    </div>
  );
}

function PullQuoteBlock({ content, brandColor }: { content: string; brandColor: string }) {
  return (
    <blockquote className="my-10 pl-6 sm:pl-8 border-l-4 py-2" style={{ borderColor: brandColor }}>
      <p className="text-xl sm:text-2xl font-bold text-zinc-800 leading-snug italic">
        &ldquo;{content}&rdquo;
      </p>
    </blockquote>
  );
}

function MidCTABlock({ ctaConfig, workspace }: { ctaConfig: { text: string; url: string; color: string; description: string }; workspace: WorkspaceConfig }) {
  const isExternal = ctaConfig.url.startsWith('http://') || ctaConfig.url.startsWith('https://');

  return (
    <div
      className="my-12 p-8 sm:p-10 rounded-2xl text-center space-y-4"
      style={{ backgroundColor: `${workspace.brand_color}08`, border: `2px solid ${workspace.brand_color}20` }}
    >
      <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">{ctaConfig.text}</h3>
      <p className="text-sm text-zinc-500 max-w-md mx-auto leading-relaxed">
        {ctaConfig.description || `Ready to take the next step? Explore how ${workspace.brand_name} can help you achieve your goals.`}
      </p>
      {isExternal ? (
        <a
          href={ctaConfig.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-white px-8 py-3 rounded-full text-sm font-bold transition-all hover:opacity-90 shadow-lg"
          style={{ backgroundColor: ctaConfig.color }}
        >
          {ctaConfig.text}
          <ArrowRight className="w-4 h-4" />
        </a>
      ) : (
        <Link
          href={ctaConfig.url}
          className="inline-flex items-center gap-2 text-white px-8 py-3 rounded-full text-sm font-bold transition-all hover:opacity-90 shadow-lg"
          style={{ backgroundColor: ctaConfig.color }}
        >
          {ctaConfig.text}
          <ArrowRight className="w-4 h-4" />
        </Link>
      )}
    </div>
  );
}

function TLDRBlock({ content, brandColor }: { content: string; brandColor: string }) {
  return (
    <div
      className="tldr my-8 p-6 sm:p-8 rounded-2xl border-2"
      data-speakable="true"
      style={{ backgroundColor: `${brandColor}06`, borderColor: `${brandColor}20` }}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[10px] font-black uppercase tracking-widest" style={{ color: brandColor }}>⚡ TL;DR</span>
      </div>
      <p className="text-base font-medium text-zinc-800 leading-relaxed">{content}</p>
    </div>
  );
}
