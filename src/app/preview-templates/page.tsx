"use client";

import React, { useState } from 'react';
import { resolveTemplate, TEMPLATE_REGISTRY, TEMPLATE_IDS } from '@/modules/templates';
import { MOCK_WORKSPACE, MOCK_ARTICLES } from '@/modules/templates/shared/mock-data';
import type { TemplateId, WorkspaceConfig } from '@/modules/templates/shared/types';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import {
  Eye,
  Monitor,
  Tablet,
  Smartphone,
  Palette,
  ArrowLeft,
} from 'lucide-react';

type ViewMode = 'index' | 'article';
type DeviceMode = 'desktop' | 'tablet' | 'mobile';

export default function PreviewTemplatesPage() {
  const [templateId, setTemplateId] = useState<TemplateId>('editorial');
  const [view, setView] = useState<ViewMode>('index');
  const [device, setDevice] = useState<DeviceMode>('desktop');
  const [showControls, setShowControls] = useState(true);

  // Live-editable brand overrides
  const [brandColor, setBrandColor] = useState(MOCK_WORKSPACE.brand_color);
  const [brandName, setBrandName] = useState(MOCK_WORKSPACE.brand_name);

  const workspace: WorkspaceConfig = {
    ...MOCK_WORKSPACE,
    template_id: templateId,
    brand_color: brandColor,
    brand_name: brandName,
  };

  const template = resolveTemplate(templateId);

  const deviceWidths: Record<DeviceMode, string> = {
    desktop: '100%',
    tablet: '768px',
    mobile: '375px',
  };

  // Full-screen fixed overlay to escape the DashboardShell
  return (
    <div className="fixed inset-0 z-[999] bg-zinc-950 text-white flex flex-col">

      {/* Top Toolbar */}
      <div className="sticky top-0 z-[200] bg-zinc-900/95 backdrop-blur-xl border-b border-white/5 h-14 flex items-center px-6 justify-between shrink-0">
        <div className="flex items-center gap-4">
          <Link
            href="/branding"
            className="p-1.5 rounded-md text-zinc-500 hover:text-white hover:bg-zinc-800 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="h-5 w-px bg-white/10" />
          <div className="flex items-center gap-2">
            <Eye className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-bold tracking-tight">Template Preview</span>
          </div>
          <div className="h-5 w-px bg-white/10" />
          <span className="text-xs text-zinc-500 font-medium">
            {template.name} — {view === 'index' ? 'Blog Index' : 'Article Page'}
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Device Toggle */}
          <div className="flex bg-zinc-800 rounded-lg p-0.5 gap-0.5">
            {([
              { id: 'desktop', icon: Monitor },
              { id: 'tablet', icon: Tablet },
              { id: 'mobile', icon: Smartphone },
            ] as const).map(({ id, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setDevice(id)}
                className={cn(
                  'p-1.5 rounded-md transition-all',
                  device === id ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300'
                )}
              >
                <Icon className="w-4 h-4" />
              </button>
            ))}
          </div>

          <div className="h-5 w-px bg-white/10" />

          {/* View Toggle */}
          <div className="flex bg-zinc-800 rounded-lg p-0.5 gap-0.5">
            <button
              onClick={() => setView('index')}
              className={cn(
                'px-3 py-1.5 rounded-md text-xs font-bold transition-all',
                view === 'index' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300'
              )}
            >
              Blog Index
            </button>
            <button
              onClick={() => setView('article')}
              className={cn(
                'px-3 py-1.5 rounded-md text-xs font-bold transition-all',
                view === 'article' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300'
              )}
            >
              Article Page
            </button>
          </div>

          <div className="h-5 w-px bg-white/10" />

          {/* Controls Toggle */}
          <button
            onClick={() => setShowControls(!showControls)}
            className={cn(
              'p-1.5 rounded-md transition-all',
              showControls ? 'bg-orange-500/20 text-orange-500' : 'text-zinc-500 hover:text-zinc-300'
            )}
          >
            <Palette className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">

        {/* Side Controls Panel */}
        {showControls && (
          <div className="w-72 shrink-0 bg-zinc-900 border-r border-white/5 p-6 space-y-8 overflow-y-auto">

            {/* Template Selector */}
            <div>
              <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">
                Template
              </label>
              <div className="space-y-2">
                {TEMPLATE_IDS.map((id) => {
                  const t = TEMPLATE_REGISTRY[id];
                  const active = templateId === id;
                  return (
                    <button
                      key={id}
                      onClick={() => setTemplateId(id)}
                      className={cn(
                        'w-full text-left p-4 rounded-xl border transition-all',
                        active
                          ? 'border-orange-500/50 bg-orange-500/10'
                          : 'border-white/5 bg-white/[0.02] hover:border-white/10'
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className={cn('text-sm font-bold', active ? 'text-orange-500' : 'text-white')}>
                          {t.name}
                        </span>
                        {active && (
                          <div className="w-2 h-2 rounded-full bg-orange-500" />
                        )}
                      </div>
                      <p className="text-[10px] text-zinc-500 mt-1 leading-relaxed">{t.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Brand Overrides */}
            <div>
              <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">
                Brand Color
              </label>
              <div className="flex items-center gap-3 bg-zinc-800 border border-white/5 rounded-xl p-2">
                <div className="relative w-10 h-10 shrink-0">
                  <div className="w-full h-full rounded-lg border border-white/10" style={{ backgroundColor: brandColor }} />
                  <input
                    type="color"
                    value={brandColor}
                    onChange={(e) => setBrandColor(e.target.value)}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                  />
                </div>
                <input
                  type="text"
                  value={brandColor}
                  onChange={(e) => setBrandColor(e.target.value)}
                  className="bg-transparent text-sm font-mono text-white focus:outline-none flex-1 uppercase"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">
                Brand Name
              </label>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="w-full bg-zinc-800 border border-white/5 rounded-xl px-4 py-3 text-sm font-bold text-white focus:outline-none focus:border-orange-500/50 transition-colors"
              />
            </div>

            {/* Color Presets */}
            <div>
              <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest mb-3">
                Quick Presets
              </label>
              <div className="grid grid-cols-6 gap-2">
                {['#FF6600', '#007AFF', '#10B981', '#8B5CF6', '#EF4444', '#F59E0B', '#EC4899', '#06B6D4', '#1E1E1E', '#6366F1', '#14B8A6', '#F97316'].map((color) => (
                  <button
                    key={color}
                    onClick={() => setBrandColor(color)}
                    className={cn(
                      'w-full aspect-square rounded-lg border-2 transition-all hover:scale-110',
                      brandColor === color ? 'border-white scale-110' : 'border-transparent'
                    )}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Preview Area */}
        <div className="flex-1 overflow-auto bg-zinc-950 flex justify-center p-6">
          <div
            className="bg-white rounded-xl overflow-hidden shadow-2xl shadow-black/50 transition-all duration-300 h-fit"
            style={{ width: deviceWidths[device], maxWidth: '100%' }}
          >
            {view === 'index' ? (
              <template.BlogIndex
                workspace={workspace}
                articles={MOCK_ARTICLES}
                workspaceId={workspace.id}
              />
            ) : (
              <template.ArticlePage
                workspace={workspace}
                article={MOCK_ARTICLES[0]}
                workspaceId={workspace.id}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
