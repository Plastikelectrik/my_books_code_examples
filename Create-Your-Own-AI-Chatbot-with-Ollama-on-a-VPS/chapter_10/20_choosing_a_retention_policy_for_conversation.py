def purge_old_conversations(days=365):
    with get_conn() as conn:
        conn.execute(
            'DELETE FROM messages WHERE conversation_id IN '
            '(SELECT id FROM conversations WHERE created_at < datetime(\'now\', \'-\' || ? || \' days\'))',
            (days,),
        )
        conn.execute(
            'DELETE FROM conversations WHERE created_at < datetime(\'now\', \'-\' || ? || \' days\')',
            (days,),
        )
