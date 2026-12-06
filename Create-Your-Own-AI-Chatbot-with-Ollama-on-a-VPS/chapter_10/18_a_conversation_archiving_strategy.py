def list_active_conversations(days=90):
    with get_conn() as conn:
        rows = conn.execute(
            'SELECT id, title FROM conversations '
            'WHERE created_at > datetime(\'now\', \'-\' || ? || \' days\') '
            'AND deleted_at IS NULL ORDER BY created_at DESC',
            (days,),
        ).fetchall()
        return [dict(r) for r in rows]
