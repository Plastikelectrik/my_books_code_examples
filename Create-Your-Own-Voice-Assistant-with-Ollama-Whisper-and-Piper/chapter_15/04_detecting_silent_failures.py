def check_silent_failure_rate(hours=24):
    conn = sqlite3.connect(DB_PATH)
    total, empty = conn.execute(
        "SELECT COUNT(*), SUM(transcript_empty) FROM turn_metrics "
        "WHERE created_at > datetime('now', '-' || ? || ' hours')",
        (hours,),
    ).fetchone()
    conn.close()
    if not total:
        return None
    rate = (empty or 0) / total
    if rate > 0.3:
        return f"WARNING: {rate:.0%} of recent recordings produced empty transcripts"
    return None
