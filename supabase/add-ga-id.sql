-- Run in Supabase SQL Editor
ALTER TABLE workspaces ADD COLUMN IF NOT EXISTS ga_measurement_id TEXT;
