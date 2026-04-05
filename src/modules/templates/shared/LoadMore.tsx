"use client";

import React from 'react';

export default function LoadMoreButton({
  hasMore,
  remaining,
  onClick,
  brandColor,
}: {
  hasMore: boolean;
  remaining: number;
  onClick: () => void;
  brandColor: string;
}) {
  if (!hasMore) return null;

  return (
    <div className="flex justify-center pt-8 pb-20">
      <button
        onClick={onClick}
        className="px-8 py-3 rounded-full text-sm font-bold transition-all hover:opacity-90 shadow-md text-white"
        style={{ backgroundColor: brandColor }}
      >
        Load More ({remaining} remaining)
      </button>
    </div>
  );
}
