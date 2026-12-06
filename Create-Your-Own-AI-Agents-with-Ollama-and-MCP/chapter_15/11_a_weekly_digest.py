def weekly_digest():
    conn = sqlite3.connect(DB_PATH)
    stats = conn.execute(
        "SELECT COUNT(*), AVG(total_steps), SUM(CASE WHEN status='failed' THEN 1 ELSE 0 END) "
        "FROM job_metrics WHERE created_at > datetime('now', '-7 days')"
    ).fetchone()
    conn.close()
    count, avg_steps, failures = stats
    send_notification(f"This week: {count} jobs, avg {avg_steps:.1f} steps, {failures} failures")
