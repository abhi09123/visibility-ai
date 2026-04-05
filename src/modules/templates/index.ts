// ============================================================
// Visibility AI — Template Module
//
// Self-contained template system. No dependencies on existing app code
// except @/lib/utils (cn helper).
//
// INTEGRATION GUIDE (when ready to wire into the main app):
//
// 1. Add `template_id` column to `workspaces` table in Supabase
//    ALTER TABLE workspaces ADD COLUMN template_id text DEFAULT 'editorial';
//
// 2. In /pub/[workspaceId]/page.tsx:
//    import { resolveTemplate } from '@/modules/templates';
//    const template = resolveTemplate(workspace.template_id);
//    return <template.BlogIndex workspace={workspace} articles={articles} workspaceId={id} />;
//
// 3. In /pub/[workspaceId]/[slug]/page.tsx:
//    const template = resolveTemplate(workspace.template_id);
//    return <template.ArticlePage workspace={workspace} article={article} workspaceId={id} />;
//
// 4. In /branding/page.tsx:
//    import { TemplateSelector } from '@/modules/templates';
//    <TemplateSelector value={templateId} onChange={setTemplateId} />
//
// 5. In /branding/page.tsx (live preview):
//    import TemplatePreview from '@/modules/templates/TemplatePreview';
//    <TemplatePreview workspace={{ ...currentState }} />
//
// ============================================================

export { resolveTemplate, TEMPLATE_REGISTRY, TEMPLATE_IDS, DEFAULT_TEMPLATE } from './registry';
export { default as TemplatePreview, TemplateSelector } from './TemplatePreview';
export type { TemplateId, TemplateSet, WorkspaceConfig, Article, TemplateBlogIndexProps, TemplateArticlePageProps, TemplateLayoutProps } from './shared/types';
