"use client";

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import { supabase } from '@/lib/supabase/client';
import { useWorkspace } from '@/lib/workspace/context';
import { resolveTemplate, TEMPLATE_REGISTRY, TEMPLATE_IDS } from '@/modules/templates';
import { MOCK_ARTICLES } from '@/modules/templates/shared/mock-data';
import type { TemplateId, WorkspaceConfig, MenuItem } from '@/modules/templates/shared/types';
import {
  Palette,
  Plus,
  Trash2,
  Eye,
  Monitor,
  Tablet,
  Smartphone,
  Rocket,
  Loader2,
  Save,
  Upload,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';

type DeviceMode = 'desktop' | 'tablet' | 'mobile';
type ViewMode = 'index' | 'article';

const DEFAULT_MENU: MenuItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Resources', href: '#' },
  { label: 'About', href: '#' },
];

const DEFAULT_FOOTER_LINKS: MenuItem[] = [
  { label: 'Terms', href: '#' },
  { label: 'Privacy', href: '#' },
  { label: 'Contact', href: '#' },
];

const COLOR_PRESETS = [
  '#FF6600', '#007AFF', '#10B981', '#8B5CF6',
  '#EF4444', '#F59E0B', '#EC4899', '#06B6D4',
  '#1E1E1E', '#6366F1', '#14B8A6', '#F97316',
];

export default function BrandingHub() {
  const [isSaving, setIsSaving] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [device, setDevice] = useState<DeviceMode>('desktop');
  const [previewView, setPreviewView] = useState<ViewMode>('index');

  // Branding state
  const [templateId, setTemplateId] = useState<TemplateId>('editorial');
  const [brandColor, setBrandColor] = useState('#FF6600');
  const [headerColor, setHeaderColor] = useState('#ffffff');
  const [headerLinkColor, setHeaderLinkColor] = useState('#71717a');
  const [headerCtaText, setHeaderCtaText] = useState('Get Started');
  const [headerCtaUrl, setHeaderCtaUrl] = useState('#');
  const [headerCtaColor, setHeaderCtaColor] = useState('#18181b');
  const [footerColor, setFooterColor] = useState('#09090b');
  const [footerLinkColor, setFooterLinkColor] = useState('#a1a1aa');
  const [brandName, setBrandName] = useState('AI Gustoov Agency');
  const [domain, setDomain] = useState('gustoov.com');
  const [locale, setLocale] = useState('en_US');
  const [twitterHandle, setTwitterHandle] = useState('');
  const [gaId, setGaId] = useState('');
  const [authorName, setAuthorName] = useState('');
  const [authorBio, setAuthorBio] = useState('');
  const [authorImage, setAuthorImage] = useState('');
  const [logoPreview, setLogoPreview] = useState<string | null>(null);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(DEFAULT_MENU);
  const [footerText, setFooterText] = useState('Empowering brands via Generative Engine Optimization.');
  const [footerLinks, setFooterLinks] = useState<MenuItem[]>(DEFAULT_FOOTER_LINKS);
  const [domainStatus, setDomainStatus] = useState<'idle' | 'registering' | 'success' | 'error'>('idle');
  const [domainError, setDomainError] = useState('');
  const [previousDomain, setPreviousDomain] = useState('');
  const { workspaceId } = useWorkspace();

  // Load from Supabase
  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from('workspaces')
        .select('*')
        .eq('id', workspaceId)
        .single();

      if (data) {
        if (data.template_id) setTemplateId(data.template_id);
        setBrandColor(data.brand_color || '#FF6600');
        setHeaderColor(data.header_color || '#ffffff');
        setHeaderLinkColor(data.header_link_color || '#71717a');
        setHeaderCtaText(data.header_cta_text || 'Get Started');
        setHeaderCtaUrl(data.header_cta_url || '#');
        setHeaderCtaColor(data.header_cta_color || '#18181b');
        setFooterColor(data.footer_color || '#09090b');
        setFooterLinkColor(data.footer_link_color || '#a1a1aa');
        setBrandName(data.brand_name || 'AI Gustoov Agency');
        setDomain(data.domain || 'gustoov.com');
        setLocale(data.locale || 'en_US');
        setTwitterHandle(data.twitter_handle || '');
        setGaId(data.ga_measurement_id || '');
        setAuthorName(data.author_name || '');
        setAuthorBio(data.author_bio || '');
        setAuthorImage(data.author_image || '');
        setLogoPreview(data.logo_url);
        setPreviousDomain(data.domain || '');
        if (data.menu_config) setMenuItems(data.menu_config);
        if (data.footer_text) setFooterText(data.footer_text);
        if (data.footer_config) setFooterLinks(data.footer_config);
      }
      setLoaded(true);
    }
    load();
  }, [workspaceId]);

  // Save to Supabase
  const save = async () => {
    setIsSaving(true);

    // If domain changed, register with Netlify
    if (domain && domain !== previousDomain && domain !== 'gustoov.com') {
      setDomainStatus('registering');
      try {
        const res = await fetch('/api/domain', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ domain, workspaceId }),
        });
        const data = await res.json();
        if (data.success) {
          setDomainStatus('success');
          setPreviousDomain(domain);
        } else {
          setDomainStatus('error');
          setDomainError(data.error);
        }
      } catch (err: any) {
        setDomainStatus('error');
        setDomainError(err.message);
      }
    }

    const { error } = await supabase
      .from('workspaces')
      .upsert([{
        id: workspaceId,
        template_id: templateId,
        brand_color: brandColor,
        header_color: headerColor,
        header_link_color: headerLinkColor,
        header_cta_text: headerCtaText,
        header_cta_url: headerCtaUrl,
        header_cta_color: headerCtaColor,
        footer_color: footerColor,
        footer_link_color: footerLinkColor,
        brand_name: brandName,
        domain: domain,
        locale: locale,
        twitter_handle: twitterHandle,
        ga_measurement_id: gaId || null,
        author_name: authorName,
        author_bio: authorBio,
        author_image: authorImage,
        logo_url: logoPreview,
        menu_config: menuItems,
        footer_text: footerText,
        footer_config: footerLinks,
      }], { onConflict: 'id' });

    alert(error ? `❌ Cloud Sync Failed: ${error.message}` : '🚀 GLOBAL BRANDING SYNCED! Your Hosted Blog is now updated.');
    setIsSaving(false);
  };

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setLogoPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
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

  // Build workspace config for live preview
  const workspace: WorkspaceConfig = {
    id: workspaceId,
    template_id: templateId,
    brand_color: brandColor,
    header_color: headerColor,
    header_link_color: headerLinkColor,
    header_cta_text: headerCtaText,
    header_cta_url: headerCtaUrl,
    header_cta_color: headerCtaColor,
    footer_color: footerColor,
    footer_link_color: footerLinkColor,
    brand_name: brandName,
    logo_url: logoPreview,
    font_family: 'inter',
    motto: footerText,
    domain: domain,
    locale: locale,
    twitter_handle: twitterHandle,
    author_name: authorName,
    author_bio: authorBio,
    author_image: authorImage,
    author_url: '',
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

  return (
    <div className="fixed inset-0 z-[999] bg-zinc-950 text-white flex flex-col">

      {/* ── Top Toolbar ── */}
      <div className="shrink-0 h-14 bg-zinc-900/95 backdrop-blur-xl border-b border-white/5 flex items-center px-6 justify-between">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="p-1.5 rounded-md text-zinc-500 hover:text-white hover:bg-zinc-800 transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
          </Link>
          <div className="h-5 w-px bg-white/10" />
          <div className="flex items-center gap-2">
            <Palette className="w-4 h-4 text-orange-500" />
            <span className="text-sm font-bold tracking-tight">Branding Studio</span>
          </div>
          <div className="h-5 w-px bg-white/10" />
          <span className="text-xs text-zinc-500 font-medium">
            {template.name} Template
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
              onClick={() => setPreviewView('index')}
              className={cn(
                'px-3 py-1.5 rounded-md text-xs font-bold transition-all',
                previewView === 'index' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300'
              )}
            >
              Blog Index
            </button>
            <button
              onClick={() => setPreviewView('article')}
              className={cn(
                'px-3 py-1.5 rounded-md text-xs font-bold transition-all',
                previewView === 'article' ? 'bg-zinc-700 text-white' : 'text-zinc-500 hover:text-zinc-300'
              )}
            >
              Article Page
            </button>
          </div>

          <div className="h-5 w-px bg-white/10" />

          {/* Save Button */}
          <button
            onClick={save}
            disabled={isSaving}
            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-lg text-xs font-bold transition-all disabled:opacity-50 shadow-lg shadow-orange-500/20"
          >
            {isSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Rocket className="w-3.5 h-3.5" />}
            {isSaving ? 'Saving...' : 'Save & Deploy'}
          </button>
        </div>
      </div>

      {/* ── Main Area ── */}
      <div className="flex flex-1 overflow-hidden">

        {/* ── Left Controls Panel ── */}
        <div className="w-80 shrink-0 bg-zinc-900 border-r border-white/5 p-5 space-y-6 overflow-y-auto">

          {/* Template */}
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

          {/* Logo */}
          <Section label="Logo">
            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14 rounded-xl bg-zinc-800 border border-white/5 flex items-center justify-center overflow-hidden shrink-0 group">
                {logoPreview ? (
                  <img src={logoPreview} alt="Logo" className="w-full h-full object-contain p-2" />
                ) : (
                  <Upload className="w-5 h-5 text-zinc-600" />
                )}
                <input
                  type="file"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  onChange={handleLogoUpload}
                  accept="image/*"
                />
                <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                  <Upload className="w-4 h-4 text-white" />
                </div>
              </div>
              <div className="flex-1">
                <p className="text-[10px] text-zinc-500 leading-relaxed">
                  {logoPreview ? 'Click to replace' : 'Upload logo image'}
                </p>
                {logoPreview && (
                  <button
                    onClick={() => setLogoPreview(null)}
                    className="text-[10px] text-red-500 hover:text-red-400 font-bold mt-1"
                  >
                    Remove
                  </button>
                )}
              </div>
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

            <FieldLabel>Domain</FieldLabel>
            <input
              type="text"
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              placeholder="blog.yourbrand.com"
              className="w-full bg-zinc-800 border border-white/5 rounded-lg px-3 py-2.5 text-xs font-mono text-zinc-400 focus:outline-none focus:border-orange-500/50 transition-colors"
            />
            {domainStatus === 'success' && (
              <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-3 mt-2 space-y-2">
                <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest flex items-center gap-1.5">
                  <CheckCircle2 className="w-3 h-3" /> Domain Registered
                </p>
                <p className="text-[10px] text-zinc-400">Add this DNS record:</p>
                <div className="bg-zinc-900 rounded p-2 font-mono text-[10px] text-zinc-300">
                  CNAME → {domain.split('.')[0]} → gustoov.com (or your Netlify URL)
                </div>
              </div>
            )}
            {domainStatus === 'error' && (
              <p className="text-[10px] text-red-400 mt-1">{domainError}</p>
            )}

            <FieldLabel>Twitter Handle</FieldLabel>
            <input
              type="text"
              value={twitterHandle}
              onChange={(e) => setTwitterHandle(e.target.value)}
              placeholder="@yourbrand"
              className="w-full bg-zinc-800 border border-white/5 rounded-lg px-3 py-2.5 text-xs font-mono text-zinc-400 focus:outline-none focus:border-orange-500/50 transition-colors"
            />

            <FieldLabel>Google Analytics 4 ID</FieldLabel>
            <input
              type="text"
              value={gaId}
              onChange={(e) => setGaId(e.target.value)}
              placeholder="G-XXXXXXXXXX"
              className="w-full bg-zinc-800 border border-white/5 rounded-lg px-3 py-2.5 text-xs font-mono text-zinc-400 focus:outline-none focus:border-orange-500/50 transition-colors"
            />
            <p className="text-[9px] text-zinc-600 mt-1">Injected into every blog page. Leave blank to disable tracking.</p>

            <FieldLabel>Locale</FieldLabel>
            <select
              value={locale}
              onChange={(e) => setLocale(e.target.value)}
              className="w-full bg-zinc-800 border border-white/5 rounded-lg px-3 py-2.5 text-xs font-bold text-white focus:outline-none focus:border-orange-500/50 transition-colors appearance-none"
            >
              <option value="en_US">English (US)</option>
              <option value="en_GB">English (UK)</option>
              <option value="es_ES">Spanish</option>
              <option value="fr_FR">French</option>
              <option value="de_DE">German</option>
              <option value="pt_BR">Portuguese (BR)</option>
              <option value="ja_JP">Japanese</option>
              <option value="ar_SA">Arabic</option>
            </select>

            <FieldLabel>Author Name</FieldLabel>
            <input
              type="text"
              value={authorName}
              onChange={(e) => setAuthorName(e.target.value)}
              placeholder="Jane Smith"
              className="w-full bg-zinc-800 border border-white/5 rounded-lg px-3 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-orange-500/50 transition-colors"
            />

            <FieldLabel>Author Bio</FieldLabel>
            <textarea
              value={authorBio}
              onChange={(e) => setAuthorBio(e.target.value)}
              rows={3}
              placeholder="Head of Content Strategy with 10+ years in SEO..."
              className="w-full bg-zinc-800 border border-white/5 rounded-lg px-3 py-2.5 text-xs text-white focus:outline-none focus:border-orange-500/50 transition-colors resize-none leading-relaxed"
            />

            <FieldLabel>Brand Color</FieldLabel>
            <ColorPicker value={brandColor} onChange={setBrandColor} />

            <FieldLabel>Header Background</FieldLabel>
            <ColorPicker value={headerColor} onChange={setHeaderColor} />

            <FieldLabel>Header Link Color</FieldLabel>
            <ColorPicker value={headerLinkColor} onChange={setHeaderLinkColor} />
          </Section>

          {/* Header CTA Button */}
          <Section label="Header CTA Button">
            <FieldLabel>Button Text</FieldLabel>
            <input
              type="text"
              value={headerCtaText}
              onChange={(e) => setHeaderCtaText(e.target.value)}
              className="w-full bg-zinc-800 border border-white/5 rounded-lg px-3 py-2.5 text-sm font-bold text-white focus:outline-none focus:border-orange-500/50 transition-colors"
            />

            <FieldLabel>Button Link</FieldLabel>
            <input
              type="text"
              value={headerCtaUrl}
              onChange={(e) => setHeaderCtaUrl(e.target.value)}
              placeholder="https://..."
              className="w-full bg-zinc-800 border border-white/5 rounded-lg px-3 py-2.5 text-xs font-mono text-zinc-400 focus:outline-none focus:border-orange-500/50 transition-colors"
            />

            <FieldLabel>Button Color</FieldLabel>
            <ColorPicker value={headerCtaColor} onChange={setHeaderCtaColor} />
          </Section>

          {/* Color Presets */}
          <Section label="Color Presets">
            <div className="grid grid-cols-6 gap-2">
              {COLOR_PRESETS.map((color) => (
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

          {/* Header Menu */}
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
            <AddButton onClick={() => setMenuItems([...menuItems, { label: 'New Link', href: '#' }])} label="Add Menu Link" />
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
            <AddButton onClick={() => setFooterLinks([...footerLinks, { label: 'New Link', href: '#' }])} label="Add Footer Link" />
          </Section>

          {/* Status */}
          <div className="bg-zinc-800/50 border border-white/5 rounded-xl p-4 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]" />
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Supabase Connected</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-orange-500 animate-pulse shadow-[0_0_8px_rgba(255,102,0,0.5)]" />
              <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Live Preview Active</span>
            </div>
          </div>

          <div className="h-8" />
        </div>

        {/* ── Right Preview Area ── */}
        <div className="flex-1 overflow-auto bg-zinc-950 flex justify-center p-6">
          {!loaded ? (
            <div className="flex items-center justify-center flex-1">
              <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
            </div>
          ) : (
            <div
              className="bg-white rounded-xl overflow-hidden shadow-2xl shadow-black/50 transition-all duration-300 h-fit"
              style={{ width: deviceWidths[device], maxWidth: '100%' }}
            >
              {previewView === 'index' ? (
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
          )}
        </div>
      </div>
    </div>
  );
}

// ── Reusable components ──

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

function AddButton({ onClick, label }: { onClick: () => void; label: string }) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center justify-center gap-2 py-2 rounded-lg border border-dashed border-white/10 text-[10px] font-bold text-zinc-500 hover:text-orange-500 hover:border-orange-500/30 transition-all mt-2"
    >
      <Plus className="w-3 h-3" />
      {label}
    </button>
  );
}
