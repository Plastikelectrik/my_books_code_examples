# Confirm job_metrics actually has enough historical data —
# baseline_avg needs real rows from the full baseline_days window
# to be meaningful:
sqlite3 agent_memory.db "SELECT COUNT(*) FROM job_metrics;"
