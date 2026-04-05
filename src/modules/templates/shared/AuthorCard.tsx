"use client";

import React from 'react';
import type { WorkspaceConfig } from './types';

interface AuthorCardProps {
  workspace: WorkspaceConfig;
}

export default function AuthorCard({ workspace }: AuthorCardProps) {
  const name = workspace.author_name || `${workspace.brand_name} Team`;
  const bio = workspace.author_bio;

  if (!bio) return null;

  return (
    <div className="mt-16 pt-10 border-t border-zinc-200">
      <div className="flex items-start gap-5">
        {workspace.author_image ? (
          <img
            src={workspace.author_image}
            alt={name}
            className="w-16 h-16 rounded-full object-cover shrink-0 border-2 border-zinc-100"
          />
        ) : (
          <div
            className="w-16 h-16 rounded-full flex items-center justify-center text-white font-bold text-xl shrink-0"
            style={{ backgroundColor: workspace.brand_color }}
          >
            {name.charAt(0)}
          </div>
        )}
        <div className="flex-1 min-w-0">
          <p className="text-[10px] font-bold text-zinc-400 uppercase tracking-widest mb-1">Written by</p>
          <h4 className="text-lg font-bold text-zinc-900">{name}</h4>
          <p className="text-sm text-zinc-500 leading-relaxed mt-2">{bio}</p>
          {workspace.twitter_handle && (
            <a
              href={`https://twitter.com/${workspace.twitter_handle.replace('@', '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-xs font-bold transition-colors"
              style={{ color: workspace.brand_color }}
            >
              {workspace.twitter_handle} →
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
