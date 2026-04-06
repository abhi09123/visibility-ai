"use client";

import React from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { useBlogUrl } from './blogUrl';

interface BreadcrumbProps {
  workspaceId: string;
  brandName: string;
  category: string;
  articleTitle: string;
  brandColor: string;
}

export default function Breadcrumb({ workspaceId, brandName, category, articleTitle, brandColor }: BreadcrumbProps) {
  const { index } = useBlogUrl(workspaceId);

  const items = [
    { label: brandName, href: index },
    { label: category, href: index },
    { label: articleTitle, href: '' },
  ];

  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 flex-wrap text-xs text-zinc-400 mb-10">
      {items.map((item, i) => (
        <React.Fragment key={i}>
          {i > 0 && <ChevronRight className="w-3 h-3 text-zinc-300 shrink-0" />}
          {item.href ? (
            <Link href={item.href} className="hover:text-zinc-900 transition-colors truncate max-w-[150px]">
              {item.label}
            </Link>
          ) : (
            <span className="truncate max-w-[200px] font-medium" style={{ color: brandColor }}>
              {item.label}
            </span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
