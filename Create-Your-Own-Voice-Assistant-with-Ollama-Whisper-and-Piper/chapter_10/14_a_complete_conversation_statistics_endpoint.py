@app.get("/api/stats")
def get_stats():
    conn = sqlite3.connect(db.DB_PATH)
    total_conversations = conn.execute("SELECT COUNT(*) FROM conversations").fetchone()[0]
    total_messages = conn.execute("SELECT COUNT(*) FROM messages").fetchone()[0]
    avg_length = conn.execute(
        "SELECT AVG(cnt) FROM (SELECT conversation_id, COUNT(*) cnt FROM messages GROUP BY conversation_id)"
    ).fetchone()[0]
    conn.close()
    return {"conversations": total_conversations, "messages": total_messages,
            "avg_messages_per_conversation": round(avg_length or 0, 1)}
