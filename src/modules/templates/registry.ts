import type { TemplateId, TemplateSet } from './shared/types';

// Editorial
import EditorialLayout from './editorial/Layout';
import EditorialBlogIndex from './editorial/BlogIndex';
import EditorialArticlePage from './editorial/ArticlePage';

// Magazine
import MagazineLayout from './magazine/Layout';
import MagazineBlogIndex from './magazine/BlogIndex';
import MagazineArticlePage from './magazine/ArticlePage';

// Minimal
import MinimalLayout from './minimal/Layout';
import MinimalBlogIndex from './minimal/BlogIndex';
import MinimalArticlePage from './minimal/ArticlePage';

// ============================================================
// Template Registry
// Add new templates here — everything else resolves automatically.
// ============================================================

export const TEMPLATE_REGISTRY: Record<TemplateId, TemplateSet> = {
  editorial: {
    id: 'editorial',
    name: 'Editorial',
    description: 'Bold and authoritative. Featured hero, sidebar TOC, rich footer. Best for thought leadership blogs.',
    Layout: EditorialLayout,
    BlogIndex: EditorialBlogIndex,
    ArticlePage: EditorialArticlePage,
  },
  magazine: {
    id: 'magazine',
    name: 'Magazine',
    description: 'Visual and modern. Image-heavy grid, full-bleed articles, newsletter CTA. Best for content-rich brands.',
    Layout: MagazineLayout,
    BlogIndex: MagazineBlogIndex,
    ArticlePage: MagazineArticlePage,
  },
  minimal: {
    id: 'minimal',
    name: 'Minimal',
    description: 'Clean and focused. Text-only listing, narrow reading column, zero distractions. Best for technical writing.',
    Layout: MinimalLayout,
    BlogIndex: MinimalBlogIndex,
    ArticlePage: MinimalArticlePage,
  },
};

export const DEFAULT_TEMPLATE: TemplateId = 'editorial';

export const TEMPLATE_IDS = Object.keys(TEMPLATE_REGISTRY) as TemplateId[];

/**
 * Resolve a template set by ID. Falls back to editorial if ID is invalid.
 */
export function resolveTemplate(templateId?: string): TemplateSet {
  if (templateId && templateId in TEMPLATE_REGISTRY) {
    return TEMPLATE_REGISTRY[templateId as TemplateId];
  }
  return TEMPLATE_REGISTRY[DEFAULT_TEMPLATE];
}
