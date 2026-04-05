"use client";

import React, { useState } from 'react';
import { resolveTemplate, TEMPLATE_REGISTRY, TEMPLATE_IDS } from './registry';
import { MOCK_WORKSPACE, MOCK_ARTICLES } from './shared/mock-data';
import type { TemplateId, WorkspaceConfig } from './shared/types';

interface TemplatePreviewProps {
  /** Override workspace config (from branding hub state). Falls back to mock data. */
  workspace?: Partial<WorkspaceConfig>;
  /** Which view to preview */
  view?: 'index' | 'article';
}

/**
 * Standalone template preview component.
 *
 * Usage in Branding Hub:
 *   <TemplatePreview workspace={{ ...currentBrandingState }} />
 *
 * Usage standalone (with mock data):
 *   <TemplatePreview />
 */
export default function TemplatePreview({ workspace: overrides, view = 'index' }: TemplatePreviewProps) {
  const merged: WorkspaceConfig = { ...MOCK_WORKSPACE, ...overrides };
  const template = resolveTemplate(merged.template_id);

  if (view === 'article') {
    return (
      <template.ArticlePage
        workspace={merged}
        article={MOCK_ARTICLES[0]}
        workspaceId={merged.id}
      />
    );
  }

  return (
    <template.BlogIndex
      workspace={merged}
      articles={MOCK_ARTICLES}
      workspaceId={merged.id}
    />
  );
}

/**
 * Template selector with thumbnail cards.
 * Emits the selected template ID to the parent.
 */
export function TemplateSelector({
  value,
  onChange,
}: {
  value: TemplateId;
  onChange: (id: TemplateId) => void;
}) {
  return (
    <div className="grid grid-cols-3 gap-4">
      {TEMPLATE_IDS.map((id) => {
        const t = TEMPLATE_REGISTRY[id];
        const isActive = value === id;
        return (
          <button
            key={id}
            onClick={() => onChange(id)}
            className={`
              relative p-5 rounded-2xl border-2 text-left transition-all
              ${isActive
                ? 'border-primary bg-primary/5 shadow-lg shadow-primary/10'
                : 'border-border/40 bg-card hover:border-primary/30'
              }
            `}
          >
            {/* Thumbnail placeholder — visual representation of layout */}
            <div className="mb-4 aspect-[4/3] rounded-xl bg-secondary border border-border/40 overflow-hidden p-2">
              <TemplateThumbnail id={id} isActive={isActive} />
            </div>

            <h4 className={`text-sm font-black uppercase tracking-tight italic ${isActive ? 'text-primary' : 'text-foreground'}`}>
              {t.name}
            </h4>
            <p className="text-[10px] text-muted-foreground mt-1 leading-relaxed line-clamp-2">
              {t.description}
            </p>

            {isActive && (
              <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-primary flex items-center justify-center">
                <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                </svg>
              </div>
            )}
          </button>
        );
      })}
    </div>
  );
}

/** Mini wireframe thumbnails representing each template's layout structure */
function TemplateThumbnail({ id, isActive }: { id: TemplateId; isActive: boolean }) {
  const bar = isActive ? 'bg-primary/40' : 'bg-zinc-300 dark:bg-zinc-700';
  const block = isActive ? 'bg-primary/20' : 'bg-zinc-200 dark:bg-zinc-800';

  if (id === 'editorial') {
    return (
      <div className="w-full h-full flex flex-col gap-1.5">
        <div className={`h-2 w-full rounded-sm ${bar}`} />
        <div className={`flex-1 rounded-md ${block}`} />
        <div className="grid grid-cols-3 gap-1 flex-1">
          <div className={`rounded-sm ${block}`} />
          <div className={`rounded-sm ${block}`} />
          <div className={`rounded-sm ${block}`} />
        </div>
      </div>
    );
  }

  if (id === 'magazine') {
    return (
      <div className="w-full h-full flex flex-col gap-1.5">
        <div className={`h-2 w-full rounded-sm ${bar}`} />
        <div className="grid grid-cols-2 gap-1 flex-[2]">
          <div className={`rounded-md ${block}`} />
          <div className="flex flex-col gap-1">
            <div className={`flex-1 rounded-sm ${block}`} />
            <div className={`flex-1 rounded-sm ${block}`} />
          </div>
        </div>
        <div className="grid grid-cols-3 gap-1 flex-1">
          <div className={`rounded-sm ${block}`} />
          <div className={`rounded-sm ${block}`} />
          <div className={`rounded-sm ${block}`} />
        </div>
      </div>
    );
  }

  // minimal
  return (
    <div className="w-full h-full flex flex-col gap-1.5 px-3">
      <div className={`h-2 w-2/3 mx-auto rounded-sm ${bar}`} />
      <div className="flex-1 flex flex-col gap-2 justify-center">
        <div className={`h-1.5 w-full rounded-sm ${bar}`} />
        <div className={`h-1 w-4/5 rounded-sm ${block}`} />
        <div className="h-2" />
        <div className={`h-1.5 w-full rounded-sm ${bar}`} />
        <div className={`h-1 w-3/5 rounded-sm ${block}`} />
        <div className="h-2" />
        <div className={`h-1.5 w-full rounded-sm ${bar}`} />
        <div className={`h-1 w-4/5 rounded-sm ${block}`} />
      </div>
    </div>
  );
}
