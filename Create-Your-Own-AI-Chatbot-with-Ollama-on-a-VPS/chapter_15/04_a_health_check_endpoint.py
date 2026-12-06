# Add near the top of main.py, alongside the other imports:
from fastapi.responses import JSONResponse

@app.get("/health")
def health():
    checks = {}
    try:
        r = requests.get(f"{OLLAMA_URL}/api/version", timeout=5)
        checks["ollama"] = "ok" if r.ok else "error"
    except requests.exceptions.RequestException:
        checks["ollama"] = "unreachable"

    try:
        with db.get_conn() as conn:
            conn.execute("SELECT 1")
        checks["database"] = "ok"
    except Exception:
        checks["database"] = "error"

    overall = "ok" if all(v == "ok" for v in checks.values()) else "degraded"
    status_code = 200 if overall == "ok" else 503
    return JSONResponse(content={"status": overall, "checks": checks}, status_code=status_code)
