def log_guardrail_event(event_type, job_id, detail):
    entry = {"event": "guardrail", "type": event_type, "job_id": job_id, "detail": detail, "time": time.time()}
    trace_logger.warning(json.dumps(entry))
