def compute_sla(days=30, target_success_rate=0.9):
    conn = sqlite3.connect(DB_PATH)
    total, failed = conn.execute(
        "SELECT COUNT(*), SUM(CASE WHEN status='failed' THEN 1 ELSE 0 END) "
        "FROM job_metrics WHERE created_at > datetime('now', '-' || ? || ' days')",
        (days,),
    ).fetchone()
    conn.close()
    if not total:
        return "No data yet"
    rate = 1 - (failed / total)
    return f"Success rate: {rate:.1%} (target: {target_success_rate:.0%})"
