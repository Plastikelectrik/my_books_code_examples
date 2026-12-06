-- Add to schema.sql
ALTER TABLE users ADD COLUMN role TEXT NOT NULL DEFAULT 'admin';
