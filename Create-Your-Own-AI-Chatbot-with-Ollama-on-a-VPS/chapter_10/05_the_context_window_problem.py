def get_recent_messages(conversation_id, limit=20):
    with db.get_conn() as conn:
        rows = conn.execute(
            """SELECT role, content FROM messages
               WHERE conversation_id = ? ORDER BY id DESC LIMIT ?""",
            (conversation_id, limit),
        ).fetchall()
        return [{"role": r["role"], "content": r["content"]} for r in reversed(rows)]
