sqlite3 agent_memory.db "SELECT status, COUNT(*), AVG(total_steps), AVG(duration_seconds) FROM job_metrics WHERE created_at > datetime('now', '-7 days') GROUP BY status;"
