@app.post("/api/conversations")
def create_conversation_endpoint():
    cid = db.create_conversation()
    return {"conversation_id": cid}

@app.get("/api/conversations")
def list_conversations_endpoint():
    conn = sqlite3.connect(db.DB_PATH)
    rows = conn.execute("SELECT id, created_at FROM conversations ORDER BY created_at DESC LIMIT 20").fetchall()
    conn.close()
    return {"conversations": [{"id": r[0], "created_at": r[1]} for r in rows]}

@app.get("/api/conversations/{conversation_id}/history")
def get_history_endpoint(conversation_id: int):
    return {"messages": db.get_messages(conversation_id, limit=100)}
