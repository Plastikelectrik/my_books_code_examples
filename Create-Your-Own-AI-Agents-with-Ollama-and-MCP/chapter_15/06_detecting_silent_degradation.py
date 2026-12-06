def check_degradation(days=7, baseline_days=30):
    conn = sqlite3.connect(DB_PATH)
    recent_avg = conn.execute(
        "SELECT AVG(total_steps) FROM job_metrics WHERE created_at > datetime('now', ?)",
        (f"-{days} days",),
    ).fetchone()[0]
    baseline_avg = conn.execute(
        "SELECT AVG(total_steps) FROM job_metrics WHERE created_at > datetime('now', ?)",
        (f"-{baseline_days} days",),
    ).fetchone()[0]
    conn.close()
    if recent_avg and baseline_avg and recent_avg > baseline_avg * 1.5:
        return f"WARNING: recent avg steps ({recent_avg:.1f}) is 50%+ above baseline ({baseline_avg:.1f})"
    return None
