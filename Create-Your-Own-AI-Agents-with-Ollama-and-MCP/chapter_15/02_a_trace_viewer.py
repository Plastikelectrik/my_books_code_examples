@app.get("/jobs/{job_id}/trace")
def get_trace(job_id: str):
    trace = []
    with open("/var/log/agent-trace.log") as f:
        for line in f:
            try:
                entry = json.loads(line.split(" ", 2)[-1])
                if entry.get("job_id") == job_id:
                    trace.append(entry)
            except (json.JSONDecodeError, IndexError):
                continue
    return {"job_id": job_id, "steps": trace}
