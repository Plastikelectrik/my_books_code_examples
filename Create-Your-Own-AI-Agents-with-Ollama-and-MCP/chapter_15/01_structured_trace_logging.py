import logging, json, time

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(message)s")
trace_logger = logging.getLogger("agent.trace")

def log_step(job_id, step_num, message, tool_results=None):
    entry = {
        "job_id": job_id,
        "step": step_num,
        "timestamp": time.time(),
        "has_tool_calls": bool(message.get("tool_calls")),
        "tool_names": [c["function"]["name"] for c in message.get("tool_calls", [])],
        "content_preview": (message.get("content") or "")[:100],
    }
    trace_logger.info(json.dumps(entry))
