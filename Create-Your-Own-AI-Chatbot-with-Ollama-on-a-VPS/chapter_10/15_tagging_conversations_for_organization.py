def tag_conversation(conversation_id, tags):
    with get_conn() as conn:
        conn.execute(
            "UPDATE conversations SET tags = ? WHERE id = ?", (",".join(tags), conversation_id)
        )

def list_by_tag(tag):
    with get_conn() as conn:
        rows = conn.execute(
            "SELECT id, title FROM conversations WHERE tags LIKE ?", (f"%{tag}%",)
        ).fetchall()
        return [dict(r) for r in rows]
