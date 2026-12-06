@app.get("/jobs/active-count")
def active_count():
    return {"active": sum(1 for j in jobs.values() if j["status"] == "running")}
