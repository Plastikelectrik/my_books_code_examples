def merge_conversations(source_id, target_id):
    conn = sqlite3.connect(db.DB_PATH)
    conn.execute("UPDATE messages SET conversation_id = ? WHERE conversation_id = ?",
                 (target_id, source_id))
    conn.execute("DELETE FROM conversations WHERE id = ?", (source_id,))
    conn.commit()
    conn.close()
    return f"Merged conversation {source_id} into {target_id}."
