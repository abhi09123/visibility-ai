"use client";

import React from 'react';
import Link from 'next/link';
import { useBlogUrl } from './blogUrl';
import type { Article } from './types';

/** Renders small tag pills on article cards — links to tag archive */
export function TagPills({ tags, brandColor, workspaceId }: { tags?: string[]; brandColor: string; workspaceId?: string }) {
  const { tag: tagUrl } = useBlogUrl(workspaceId || '');
  if (!tags || tags.length === 0) return null;

  return (
    <div className="flex flex-wrap gap-1.5 mt-2">
      {tags.slice(0, 3).map((tag: string) => (
        <Link
          key={tag}
          href={workspaceId ? tagUrl(tag) : '#'}
          onClick={e => !workspaceId && e.preventDefault()}
          className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-widest hover:opacity-80 transition-opacity"
          style={{ backgroundColor: `${brandColor}10`, color: brandColor }}
        >
          {tag}
        </Link>
      ))}
      {tags.length > 3 && (
        <span className="text-[9px] text-zinc-400 font-bold">+{tags.length - 3}</span>
      )}
    </div>
  );
}

/** Renders a horizontal tag filter bar — extracts all unique tags from articles */
export function TagFilter({
  articles,
  activeTag,
  onTagChange,
  brandColor,
}: {
  articles: Article[];
  activeTag: string;
  onTagChange: (tag: string) => void;
  brandColor: string;
}) {
  // Extract all unique tags — normalize to lowercase and trim to prevent duplicates
  const allTags = Array.from(
    new Set(
      articles
        .flatMap((a: Article) => a.tags || [])
        .map((t: string) => t.toLowerCase().trim())
        .filter(Boolean)
    )
  ).sort();

  if (allTags.length === 0) return null;

  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2">
      <button
        onClick={() => onTagChange('')}
        className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all shrink-0 ${
          activeTag === ''
            ? 'text-white'
            : 'text-zinc-500 bg-zinc-100 hover:bg-zinc-200'
        }`}
        style={activeTag === '' ? { backgroundColor: brandColor } : {}}
      >
        All
      </button>
      {allTags.map((tag: string) => (
        <button
          key={tag}
          onClick={() => onTagChange(tag)}
          className={`px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all shrink-0 ${
            activeTag === tag
              ? 'text-white'
              : 'text-zinc-500 bg-zinc-100 hover:bg-zinc-200'
          }`}
          style={activeTag === tag ? { backgroundColor: brandColor } : {}}
        >
          {tag}
        </button>
      ))}
    </div>
  );
}

/** Filter articles by tag */
export function filterByTag(articles: Article[], tag: string): Article[] {
  if (!tag) return articles;
  const normalizedTag = tag.toLowerCase().trim();
  return articles.filter((a: Article) =>
    a.tags && a.tags.some((t: string) => t.toLowerCase().trim() === normalizedTag)
  );
}
