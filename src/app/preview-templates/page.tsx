"use client";

import React, { useState } from 'react';
import { resolveTemplate, TEMPLATE_REGISTRY, TEMPLATE_IDS } from '@/modules/templates';
import { MOCK_WORKSPACE, MOCK_ARTICLES } from '@/modules/templates/shared/mock-data';
import type { TemplateId, WorkspaceConfig, MenuItem } from '@/modules/templates/shared/types';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import {
  Eye,
  Monitor,
  Tablet,
  Smartphone,
  Palette,
  ArrowLeft,
  Plus,
  Trash2,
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
  const [headerColor, setHeaderColor] = useState(MOCK_WORKSPACE.header_color);
  const [headerLinkColor, setHeaderLinkColor] = useState(MOCK_WORKSPACE.header_link_color);
  const [footerColor, setFooterColor] = useState(MOCK_WORKSPACE.footer_color);
  const [footerLinkColor, setFooterLinkColor] = useState(MOCK_WORKSPACE.footer_link_color);
  const [brandName, setBrandName] = useState(MOCK_WORKSPACE.brand_name);
  const [menuItems, setMenuItems] = useState<MenuItem[]>([...MOCK_WORKSPACE.menu_config]);
  const [footerText, setFooterText] = useState(MOCK_WORKSPACE.footer_text);
  const [footerLinks, setFooterLinks] = useState<MenuItem[]>([...MOCK_WORKSPACE.footer_config]);

  const workspace: WorkspaceConfig = {
    ...MOCK_WORKSPACE,
    template_id: templateId,
    brand_color: brandColor,
    header_color: headerColor,
    header_link_color: headerLinkColor,
    footer_color: footerColor,
    footer_link_color: footerLinkColor,
    brand_name: brandName,
    menu_config: menuItems,
    footer_text: footerText,
    footer_config: footerLinks,
  };

  const template = resolveTemplate(templateId);

  const deviceWidths: Record<DeviceMode, string> = {
    desktop: '100%',
    tablet: '768px',
    mobile: '375px',
  };

  const updateMenuItem = (idx: number, field: keyof MenuItem, value: string) => {
    const updated = [...menuItems];
    updated[idx] = { ...updated[idx], [field]: value };
    setMenuItems(updated);
  };

  const updateFooterLink = (idx: number, field: keyof MenuItem, value: string) => {
    const updated = [...footerLinks];
    updated[idx] = { ...updated[idx], [field]: value };
    setFooterLinks(updated);
  };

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
          <div className="w-80 shrink-0 bg-zinc-900 border-r border-white/5 p-5 space-y-6 overflow-y-auto">

            {/* Template Selector */}
            <Section label="Template">
              <div className="space-y-2">
                {TEMPLATE_IDS.map((id) => {
                  const t = TEMPLATE_REGISTRY[id];
                  const active = templateId === id;
                  return (
                    <button
                      key={id}
                      onClick={() => setTemplateId(id)}
                      className={cn(
                        'w-full text-left p-3 rounded-xl border transition-all',
                        active
                          ? 'border-orange-500/50 bg-orange-500/10'
                          : 'border-white/5 bg-white/[0.02] hover:border-white/10'
                      )}
                    >
                      <div className="flex items-center justify-between">
                        <span className={cn('text-xs font-bold', active ? 'text-orange-500' : 'text-white')}>
                          {t.name}
                        </span>
                        {active && <div className="w-2 h-2 rounded-full bg-orange-500" />}
                      </div>
                      <p className="text-[10px] text-zinc-500 mt-1 leading-relaxed">{t.description}</p>
                    </button>
                  );
                })}
              </div>
            </Section>

            <Divider />

            {/* Brand Identity */}
            <Section label="Brand Identity">
              <FieldLabel>Brand Name</FieldLabel>
              <input
                type="text"
                value={brandName}
                onChange={(e) => setBrandName(e.target.value)}
                className="w-full bg-zinc-800 border border-white/5 rounded-lg px-3 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-orange-500/50 transition-colors"
              />

              <FieldLabel>Brand Color</FieldLabel>
              <ColorPicker value={brandColor} onChange={setBrandColor} />

              <FieldLabel>Header Background</FieldLabel>
              <ColorPicker value={headerColor} onChange={setHeaderColor} />

              <FieldLabel>Header Link Color</FieldLabel>
              <ColorPicker value={headerLinkColor} onChange={setHeaderLinkColor} />
            </Section>

            {/* Color Presets */}
            <Section label="Color Presets">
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
            </Section>

            <Divider />

            {/* Header Menu Links */}
            <Section label="Header Menu">
              <div className="space-y-2">
                {menuItems.map((item: MenuItem, idx: number) => (
                  <div key={idx} className="flex items-center gap-2 bg-zinc-800 border border-white/5 rounded-lg p-2">
                    <div className="flex-1 space-y-1">
                      <input
                        type="text"
                        value={item.label}
                        onChange={(e) => updateMenuItem(idx, 'label', e.target.value)}
                        placeholder="Label"
                        className="w-full bg-transparent text-xs font-bold text-white focus:outline-none placeholder:text-zinc-600"
                      />
                      <input
                        type="text"
                        value={item.href}
                        onChange={(e) => updateMenuItem(idx, 'href', e.target.value)}
                        placeholder="/url"
                        className="w-full bg-transparent text-[10px] font-mono text-zinc-500 focus:outline-none placeholder:text-zinc-700"
                      />
                    </div>
                    <button
                      onClick={() => setMenuItems(menuItems.filter((_: MenuItem, i: number) => i !== idx))}
                      className="p-1.5 text-zinc-600 hover:text-red-500 transition-colors shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setMenuItems([...menuItems, { label: 'New Link', href: '#' }])}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg border border-dashed border-white/10 text-[10px] font-bold text-zinc-500 hover:text-orange-500 hover:border-orange-500/30 transition-all mt-2"
              >
                <Plus className="w-3 h-3" />
                Add Menu Link
              </button>
            </Section>

            <Divider />

            {/* Footer */}
            <Section label="Footer">
              <FieldLabel>Footer Background</FieldLabel>
              <ColorPicker value={footerColor} onChange={setFooterColor} />

              <FieldLabel>Footer Link Color</FieldLabel>
              <ColorPicker value={footerLinkColor} onChange={setFooterLinkColor} />

              <FieldLabel>Footer Text</FieldLabel>
              <textarea
                value={footerText}
                onChange={(e) => setFooterText(e.target.value)}
                rows={2}
                className="w-full bg-zinc-800 border border-white/5 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500/50 transition-colors resize-none leading-relaxed"
              />

              <FieldLabel>Footer Links</FieldLabel>
              <div className="space-y-2">
                {footerLinks.map((link: MenuItem, idx: number) => (
                  <div key={idx} className="flex items-center gap-2 bg-zinc-800 border border-white/5 rounded-lg p-2">
                    <div className="flex-1 space-y-1">
                      <input
                        type="text"
                        value={link.label}
                        onChange={(e) => updateFooterLink(idx, 'label', e.target.value)}
                        placeholder="Label"
                        className="w-full bg-transparent text-xs font-bold text-white focus:outline-none placeholder:text-zinc-600"
                      />
                      <input
                        type="text"
                        value={link.href}
                        onChange={(e) => updateFooterLink(idx, 'href', e.target.value)}
                        placeholder="/url"
                        className="w-full bg-transparent text-[10px] font-mono text-zinc-500 focus:outline-none placeholder:text-zinc-700"
                      />
                    </div>
                    <button
                      onClick={() => setFooterLinks(footerLinks.filter((_: MenuItem, i: number) => i !== idx))}
                      className="p-1.5 text-zinc-600 hover:text-red-500 transition-colors shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
              <button
                onClick={() => setFooterLinks([...footerLinks, { label: 'New Link', href: '#' }])}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-lg border border-dashed border-white/10 text-[10px] font-bold text-zinc-500 hover:text-orange-500 hover:border-orange-500/30 transition-all mt-2"
              >
                <Plus className="w-3 h-3" />
                Add Footer Link
              </button>
            </Section>

            {/* Bottom spacer */}
            <div className="h-8" />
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

// ── Reusable tiny components for the side panel ──

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-3">
      <label className="block text-[10px] font-bold text-zinc-500 uppercase tracking-widest">{label}</label>
      {children}
    </div>
  );
}

function FieldLabel({ children }: { children: React.ReactNode }) {
  return <p className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest mt-4 mb-1.5">{children}</p>;
}

function Divider() {
  return <div className="h-px bg-white/5" />;
}

function ColorPicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="flex items-center gap-3 bg-zinc-800 border border-white/5 rounded-lg p-1.5">
      <div className="relative w-8 h-8 shrink-0">
        <div className="w-full h-full rounded-md border border-white/10" style={{ backgroundColor: value }} />
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="absolute inset-0 opacity-0 cursor-pointer"
        />
      </div>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-transparent text-xs font-mono text-white focus:outline-none flex-1 uppercase"
      />
    </div>
  );
}
