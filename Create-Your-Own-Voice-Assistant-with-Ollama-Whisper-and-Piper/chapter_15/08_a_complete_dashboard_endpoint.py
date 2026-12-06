@app.get("/dashboard", response_class=HTMLResponse)
def dashboard():
    conn = sqlite3.connect(DB_PATH)
    recent = conn.execute(
        "SELECT transcript_preview, reply_preview FROM turn_metrics ORDER BY created_at DESC LIMIT 10"
    ).fetchall() if False else []  # placeholder if turn_metrics logging is wired in
    conn.close()
    failure_warning = check_silent_failure_rate()
    warning_html = f"<p style=\"color:red\">{failure_warning}</p>" if failure_warning else ""
    return f"<html><body><h2>Voice Assistant Dashboard</h2>{warning_html}</body></html>"
