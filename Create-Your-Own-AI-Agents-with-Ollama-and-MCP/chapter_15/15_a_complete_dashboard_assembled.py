@app.get("/dashboard", response_class=HTMLResponse)
def full_dashboard():
    conn = sqlite3.connect(DB_PATH)
    recent = conn.execute(
        "SELECT goal, status, total_steps, duration_seconds FROM job_metrics ORDER BY created_at DESC LIMIT 10"
    ).fetchall()
    conn.close()
    degradation = check_degradation()
    rows = "".join(f"<tr><td>{g[:40]}</td><td>{s}</td><td>{st}</td><td>{d:.1f}s</td></tr>" for g, s, st, d in recent)
    warning = f"<p style=\"color:red\">{degradation}</p>" if degradation else ""
    return (
        "<html><body style=\"font-family:sans-serif;max-width:700px;margin:40px auto\">"
        "<h2>Agent Dashboard</h2>"
        + warning +
        f"<p>Pending approvals: {len(pending_approvals)}</p>"
        f"<table border='1' cellpadding='6'><tr><th>Goal</th><th>Status</th><th>Steps</th><th>Duration</th></tr>{rows}</table>"
        "</body></html>"
    )
