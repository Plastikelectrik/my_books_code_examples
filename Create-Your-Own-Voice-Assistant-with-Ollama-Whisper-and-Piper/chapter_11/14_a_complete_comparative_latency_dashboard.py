@app.get("/latency-history", response_class=HTMLResponse)
def latency_history():
    conn = sqlite3.connect("voice_assistant.db")
    rows = conn.execute(
        "SELECT date(created_at) as day, AVG(whisper_ms + ollama_ms + piper_ms) as avg_total "
        "FROM turn_metrics GROUP BY day ORDER BY day DESC LIMIT 14"
    ).fetchall()
    conn.close()
    rows_html = "".join(f"<tr><td>{day}</td><td>{avg:.0f}ms</td></tr>" for day, avg in rows)
    return f"<html><body><h2>14-Day Latency Trend</h2><table border='1'>{rows_html}</table></body></html>"
