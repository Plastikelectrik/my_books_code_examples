def record_job_metrics(job_id, goal, total_steps, tool_call_count, status, duration):
    conn = sqlite3.connect(DB_PATH)
    conn.execute(
        """INSERT INTO job_metrics
           (job_id, goal, total_steps, tool_call_count, status, duration_seconds)
           VALUES (?, ?, ?, ?, ?, ?)""",
        (job_id, goal, total_steps, tool_call_count, status, duration),
    )
    conn.commit()
    conn.close()
