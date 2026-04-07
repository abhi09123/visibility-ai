-- Run this in Supabase SQL Editor
-- Adds user_id column to workspaces table for multi-tenant auth

-- 1. Add user_id column (nullable so existing workspace-1 still works)
ALTER TABLE workspaces ADD COLUMN IF NOT EXISTS user_id UUID REFERENCES auth.users(id);

-- 2. (Optional) Enable Row Level Security
-- ALTER TABLE workspaces ENABLE ROW LEVEL SECURITY;

-- 3. (Optional) RLS policy: users can only see their own workspaces
-- CREATE POLICY "Users see own workspaces" ON workspaces
--   FOR ALL USING (auth.uid() = user_id);

-- 4. (Optional) RLS policy: users can only see articles in their workspaces
-- ALTER TABLE articles ENABLE ROW LEVEL SECURITY;
-- CREATE POLICY "Users see own articles" ON articles
--   FOR ALL USING (
--     workspace_id IN (SELECT id FROM workspaces WHERE user_id = auth.uid())
--   );

-- NOTE: RLS policies are commented out for now.
-- Enable them when you're ready to enforce server-side security.
-- For now, the app filters by user_id in the client queries.
