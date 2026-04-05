"use client";

import { useState, useMemo } from 'react';
import type { Article } from './types';

const PAGE_SIZE = 12;

export function usePagination(articles: Article[]) {
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const visible = useMemo(() => articles.slice(0, visibleCount), [articles, visibleCount]);
  const hasMore = visibleCount < articles.length;
  const remaining = articles.length - visibleCount;

  const loadMore = () => setVisibleCount((prev) => prev + PAGE_SIZE);
  const reset = () => setVisibleCount(PAGE_SIZE);

  return { visible, hasMore, remaining, loadMore, reset };
}
