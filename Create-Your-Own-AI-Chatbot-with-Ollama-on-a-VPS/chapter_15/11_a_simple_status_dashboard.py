from fastapi.responses import HTMLResponse
import time

@app.get("/status", response_class=HTMLResponse)
def status_page():
    checks = health().body
    import json as _json
    checks = _json.loads(checks)["checks"]
    rows = "".join(f"<tr><td>{k}</td><td>{v}</td></tr>" for k, v in checks.items())
    with db.get_conn() as conn:
        conv_count = conn.execute("SELECT COUNT(*) c FROM conversations").fetchone()["c"]
        msg_count = conn.execute("SELECT COUNT(*) c FROM messages").fetchone()["c"]
    return f"""
    <html><body style="font-family: sans-serif; max-width: 500px; margin: 40px auto;">
    <h2>Chatbot Status</h2>
    <table>{rows}</table>
    <p>Conversations: {conv_count} &nbsp; Messages: {msg_count}</p>
    <p>Generated: {time.strftime("%Y-%m-%d %H:%M:%S")}</p>
    </body></html>
    """
