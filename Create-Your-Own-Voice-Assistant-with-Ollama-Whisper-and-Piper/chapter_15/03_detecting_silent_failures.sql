-- Add to schema.sql
CREATE TABLE IF NOT EXISTS turn_metrics (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    conversation_id INTEGER,
    audio_bytes INTEGER,
    transcript_empty INTEGER,
    whisper_ms INTEGER,
    ollama_ms INTEGER,
    piper_ms INTEGER,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
