def pin_message(message_id):
    with get_conn() as conn:
        conn.execute("UPDATE messages SET pinned = 1 WHERE id = ?", (message_id,))

def get_pinned(conversation_id):
    with get_conn() as conn:
        rows = conn.execute(
            "SELECT role, content FROM messages WHERE conversation_id = ? AND pinned = 1",
            (conversation_id,),
        ).fetchall()
        return [dict(r) for r in rows]
