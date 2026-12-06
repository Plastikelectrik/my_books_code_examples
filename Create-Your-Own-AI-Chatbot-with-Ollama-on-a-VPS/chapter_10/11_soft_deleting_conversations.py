def soft_delete_conversation(conversation_id):
    with get_conn() as conn:
        conn.execute(
            "UPDATE conversations SET deleted_at = datetime('now') WHERE id = ?",
            (conversation_id,),
        )

# And update list_conversations() to filter:
# "...WHERE deleted_at IS NULL ORDER BY created_at DESC"
