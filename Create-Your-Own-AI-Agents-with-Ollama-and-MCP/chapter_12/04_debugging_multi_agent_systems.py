import uuid

def run_subagent_traced(name, task, parent_job_id):
    sub_job_id = f"{parent_job_id}.{name}.{uuid.uuid4().hex[:6]}"
    trace_logger.info(json.dumps({"event": "subagent_start", "job_id": sub_job_id, "parent": parent_job_id, "task": task}))
    # ...run the sub-agent loop, logging each step under sub_job_id...
    trace_logger.info(json.dumps({"event": "subagent_end", "job_id": sub_job_id}))
