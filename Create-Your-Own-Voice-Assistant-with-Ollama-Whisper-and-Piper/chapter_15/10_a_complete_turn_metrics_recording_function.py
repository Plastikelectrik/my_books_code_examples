# Add to metrics.py
def record_turn_metrics(conversation_id, audio_bytes, transcript, timings):
    conn = sqlite3.connect(DB_PATH)
    conn.execute("""INSERT INTO turn_metrics
        (conversation_id, audio_bytes, transcript_empty, whisper_ms, ollama_ms, piper_ms)
        VALUES (?, ?, ?, ?, ?, ?)""",
        (conversation_id, audio_bytes, int(not transcript.strip()),
         int(timings.get("whisper", 0) * 1000),
         int(timings.get("ollama", 0) * 1000),
         int(timings.get("piper", 0) * 1000)))
    conn.commit()
    conn.close()
