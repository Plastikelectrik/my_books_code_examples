@app.get("/dashboard", response_class=HTMLResponse)
def dashboard():
    conn = sqlite3.connect(DB_PATH)
    recent = conn.execute(
        "SELECT goal, status, total_steps, duration_seconds FROM job_metrics "
        "ORDER BY created_at DESC LIMIT 10"
    ).fetchall()
    conn.close()
    rows = "".join(
        f"<tr><td>{g[:50]}</td><td>{s}</td><td>{steps}</td><td>{dur:.1f}s</td></tr>"
        for g, s, steps, dur in recent
    )
    return f"""
    <html><body style="font-family: sans-serif; max-width: 700px; margin: 40px auto;">
    <h2>Recent Agent Activity</h2>
    <table border="1" cellpadding="6"><tr><th>Goal</th><th>Status</th><th>Steps</th><th>Duration</th></tr>{rows}</table>
    <p>Pending approvals: {len(pending_approvals)}</p>
    </body></html>
    """
