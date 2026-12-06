-- Add to schema.sql
CREATE TABLE IF NOT EXISTS job_metrics (
    job_id TEXT PRIMARY KEY,
    goal TEXT NOT NULL,
    total_steps INTEGER,
    tool_call_count INTEGER,
    status TEXT,
    duration_seconds REAL,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
