def search_messages(query, limit=20):
    conn = sqlite3.connect(db.DB_PATH)
    rows = conn.execute(
        "SELECT m.conversation_id, m.content, m.created_at FROM messages m "
        "WHERE m.content LIKE ? ORDER BY m.created_at DESC LIMIT ?",
        (f"%{query}%", limit),
    ).fetchall()
    conn.close()
    return [{"conversation_id": r[0], "content": r[1], "created_at": r[2]} for r in rows]

@app.get("/api/search")
def search_endpoint(q: str):
    return {"results": search_messages(q)}
