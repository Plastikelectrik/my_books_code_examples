# Add to db.py
def search_messages(query, limit=20):
    with get_conn() as conn:
        rows = conn.execute(
            """SELECT m.conversation_id, c.title, m.role, m.content, m.created_at
               FROM messages m JOIN conversations c ON m.conversation_id = c.id
               WHERE m.content LIKE ? ORDER BY m.created_at DESC LIMIT ?""",
            (f"%{query}%", limit),
        ).fetchall()
        return [dict(r) for r in rows]

def export_conversation(conversation_id):
    messages = get_messages(conversation_id)
    lines = [f"{m['role'].upper()}: {m['content']}\n" for m in messages]
    return "\n".join(lines)
