# metrics.py — complete
import sqlite3, logging, json, time

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
trace_logger = logging.getLogger("agent.trace")
DB_PATH = "agent_memory.db"

def log_step(job_id, step_num, message):
    entry = {"job_id": job_id, "step": step_num, "timestamp": time.time(),
        "has_tool_calls": bool(message.get("tool_calls")),
        "tool_names": [c["function"]["name"] for c in message.get("tool_calls", [])],
        "content_preview": (message.get("content") or "")[:100]}
    trace_logger.info(json.dumps(entry))

def record_job_metrics(job_id, goal, total_steps, tool_call_count, status, duration):
    conn = sqlite3.connect(DB_PATH)
    conn.execute("""INSERT INTO job_metrics
        (job_id, goal, total_steps, tool_call_count, status, duration_seconds)
        VALUES (?, ?, ?, ?, ?, ?)""",
        (job_id, goal, total_steps, tool_call_count, status, duration))
    conn.commit(); conn.close()
