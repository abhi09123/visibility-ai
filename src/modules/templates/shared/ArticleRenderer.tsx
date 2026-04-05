"use client";

import React from 'react';
import Link from 'next/link';
import { ArrowRight, AlertTriangle, Zap, BarChart3, Info } from 'lucide-react';
import type { WorkspaceConfig, Article } from './types';

interface ArticleRendererProps {
  content: string;
  workspace: WorkspaceConfig;
  article?: Article;
}

/**
 * Parses raw MDX article content and renders custom components
 * (<Callout>, <PullQuote>, <MidCTA />) as styled React elements
 * using the workspace's brand colors and CTA config.
 */
export default function ArticleRenderer({ content, workspace, article }: ArticleRendererProps) {
  const body = content.split('---').pop()?.trim() || '';
  const blocks = parseBlocks(body);

  // Per-article CTA overrides workspace defaults
  const ctaWorkspace: WorkspaceConfig = {
    ...workspace,
    header_cta_text: article?.cta_text || workspace.header_cta_text,
    header_cta_url: article?.cta_link || workspace.header_cta_url,
  };

  return (
    <div className="space-y-6">
      {blocks.map((block, i) => {
        if (block.type === 'callout') {
          return <CalloutBlock key={i} calloutType={block.calloutType} label={block.label} content={block.content} brandColor={workspace.brand_color} />;
        }
        if (block.type === 'pullquote') {
          return <PullQuoteBlock key={i} content={block.content} brandColor={workspace.brand_color} />;
        }
        if (block.type === 'midcta') {
          return <MidCTABlock key={i} workspace={ctaWorkspace} />;
        }
        // Regular text block
        return <TextBlock key={i} content={block.content} />;
      })}
    </div>
  );
}

// ── Block types ──

interface Block {
  type: 'text' | 'callout' | 'pullquote' | 'midcta';
  content: string;
  calloutType?: string;
  label?: string;
}

// ── Parser ──

function parseBlocks(body: string): Block[] {
  const blocks: Block[] = [];
  let remaining = body;

  const patterns = [
    // <MidCTA /> or <MidCTA/>
    { regex: /<MidCTA\s*\/>/i, handler: (_match: string): Block => ({ type: 'midcta', content: '' }) },
    // <Callout type="key" label="text">content</Callout>
    { regex: /<Callout\s+type=["'](\w+)["']\s+label=["']([^"']+)["']\s*>([\s\S]*?)<\/Callout>/i,
      handler: (_match: string, type: string, label: string, content: string): Block => ({
        type: 'callout', content: content.trim(), calloutType: type, label
      })
    },
    // <PullQuote>content</PullQuote>
    { regex: /<PullQuote>([\s\S]*?)<\/PullQuote>/i,
      handler: (_match: string, content: string): Block => ({ type: 'pullquote', content: content.trim().replace(/^[""]|[""]$/g, '') })
    },
  ];

  while (remaining.length > 0) {
    let earliest: { index: number; length: number; block: Block } | null = null;

    for (const { regex, handler } of patterns) {
      const match = remaining.match(regex);
      if (match && match.index !== undefined) {
        const block = handler(match[0], match[1], match[2], match[3]);
        if (!earliest || match.index < earliest.index) {
          earliest = { index: match.index, length: match[0].length, block };
        }
      }
    }

    if (earliest) {
      // Text before the component
      const before = remaining.slice(0, earliest.index).trim();
      if (before) blocks.push({ type: 'text', content: before });
      blocks.push(earliest.block);
      remaining = remaining.slice(earliest.index + earliest.length);
    } else {
      // No more components, rest is text
      const trimmed = remaining.trim();
      if (trimmed) blocks.push({ type: 'text', content: trimmed });
      break;
    }
  }

  return blocks;
}

// ── Rendered components ──

function TextBlock({ content }: { content: string }) {
  return (
    <div className="whitespace-pre-wrap leading-relaxed">
      {content.split('\n\n').map((para, i) => (
        <p key={i} className="mb-4">{para}</p>
      ))}
    </div>
  );
}

function CalloutBlock({ calloutType, label, content, brandColor }: { calloutType?: string; label?: string; content: string; brandColor: string }) {
  const styles: Record<string, { bg: string; border: string; text: string; icon: React.ReactNode }> = {
    key: { bg: `${brandColor}10`, border: `${brandColor}25`, text: brandColor, icon: <Zap className="w-4 h-4" /> },
    stat: { bg: '#10b98110', border: '#10b98125', text: '#10b981', icon: <BarChart3 className="w-4 h-4" /> },
    warn: { bg: '#f59e0b10', border: '#f59e0b25', text: '#f59e0b', icon: <AlertTriangle className="w-4 h-4" /> },
    blue: { bg: '#3b82f610', border: '#3b82f625', text: '#3b82f6', icon: <Info className="w-4 h-4" /> },
  };

  const s = styles[calloutType || 'key'] || styles.key;

  return (
    <div
      className="my-8 p-6 sm:p-8 rounded-2xl border-2"
      style={{ backgroundColor: s.bg, borderColor: s.border }}
    >
      <div className="flex items-center gap-2 mb-3" style={{ color: s.text }}>
        {s.icon}
        <span className="text-[10px] font-black uppercase tracking-widest">{label || calloutType}</span>
      </div>
      <p className="text-sm leading-relaxed font-medium" style={{ color: s.text }}>
        {content}
      </p>
    </div>
  );
}

function PullQuoteBlock({ content, brandColor }: { content: string; brandColor: string }) {
  return (
    <blockquote
      className="my-10 pl-6 sm:pl-8 border-l-4 py-2"
      style={{ borderColor: brandColor }}
    >
      <p className="text-xl sm:text-2xl font-bold text-zinc-800 leading-snug italic">
        &ldquo;{content}&rdquo;
      </p>
    </blockquote>
  );
}

function MidCTABlock({ workspace }: { workspace: WorkspaceConfig }) {
  return (
    <div
      className="my-12 p-8 sm:p-10 rounded-2xl text-center space-y-4"
      style={{ backgroundColor: `${workspace.brand_color}08`, border: `2px solid ${workspace.brand_color}20` }}
    >
      <h3 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
        {workspace.header_cta_text || 'Get Started'}
      </h3>
      <p className="text-sm text-zinc-500 max-w-md mx-auto leading-relaxed">
        Ready to take the next step? Explore how {workspace.brand_name} can help you achieve your goals.
      </p>
      <Link
        href={workspace.header_cta_url || '#'}
        className="inline-flex items-center gap-2 text-white px-8 py-3 rounded-full text-sm font-bold transition-all hover:opacity-90 shadow-lg"
        style={{ backgroundColor: workspace.header_cta_color || workspace.brand_color }}
      >
        {workspace.header_cta_text || 'Get Started'}
        <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
