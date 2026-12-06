@app.delete("/api/conversations/{conversation_id}")
def delete_conversation(conversation_id: int):
    conn = sqlite3.connect(db.DB_PATH)
    conn.execute("DELETE FROM messages WHERE conversation_id = ?", (conversation_id,))
    conn.execute("DELETE FROM conversations WHERE id = ?", (conversation_id,))
    conn.commit()
    conn.close()
    return {"deleted": conversation_id}
