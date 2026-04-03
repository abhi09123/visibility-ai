import { createClient } from '@supabase/supabase-js';

// These variables will be pulled from your Supabase Dashboard
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn("Supabase credentials missing. Persistence is currently disabled.");
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * Visibility AI Schema Definitions (For Reference)
 * 
 * 1. WORKSPACES:
 *    id (UUID, pk)
 *    brand_name (text)
 *    brand_color (text)
 *    logo_url (text)
 *    domain (text, unique)
 *    motto (text)
 * 
 * 2. ARTICLES:
 *    id (UUID, pk)
 *    workspace_id (UUID, fk -> workspaces.id)
 *    title (text)
 *    slug (text, unique)
 *    content (text, MDX supported)
 *    description (text)
 *    category (text)
 *    reading_time (text)
 *    published_at (timestamp)
 */
