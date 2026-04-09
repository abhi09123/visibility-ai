// ============================================================
// AI Gustoov — Template Module Types
// All templates must conform to these interfaces.
// ============================================================

export interface WorkspaceConfig {
  id: string;
  template_id: TemplateId;
  brand_name: string;
  brand_color: string;
  header_color: string;
  header_link_color: string;
  header_cta_text: string;
  header_cta_url: string;
  header_cta_color: string;
  header_cta_description: string;
  footer_color: string;
  footer_link_color: string;
  logo_url: string | null;
  font_family: string;
  motto: string;
  domain: string;
  locale: string;
  twitter_handle: string;
  author_name: string;
  author_bio: string;
  author_image: string;
  author_url: string;
  menu_config: MenuItem[];
  footer_text: string;
  footer_config: MenuItem[];
  ga_measurement_id?: string;
}

export interface MenuItem {
  label: string;
  href: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  description: string;
  content: string;
  category: string;
  reading_time: string;
  published_at: string;
  created_at: string;
  visibility_score?: number;
  workspace_id: string;
  cta_text?: string;
  cta_link?: string;
  cta_description?: string;
  tags?: string[];
  cluster_type?: string;
  cluster_parent_slug?: string;
  cover_image?: string;
  cover_image_alt?: string;
}

// Supported template identifiers
export type TemplateId = 'editorial' | 'magazine' | 'minimal';

// Every template set must export components matching these signatures
export interface TemplateLayoutProps {
  workspace: WorkspaceConfig;
  children: React.ReactNode;
  onSearch?: (query: string) => void;
  showSearch?: boolean;
}

export interface TemplateBlogIndexProps {
  workspace: WorkspaceConfig;
  articles: Article[];
  workspaceId: string;
  domain?: string;
}

export interface TemplateArticlePageProps {
  workspace: WorkspaceConfig;
  article: Article;
  workspaceId: string;
  domain?: string;
}

// A complete template set — what the registry stores per template
export interface TemplateSet {
  id: TemplateId;
  name: string;
  description: string;
  Layout: React.ComponentType<TemplateLayoutProps>;
  BlogIndex: React.ComponentType<TemplateBlogIndexProps>;
  ArticlePage: React.ComponentType<TemplateArticlePageProps>;
}
