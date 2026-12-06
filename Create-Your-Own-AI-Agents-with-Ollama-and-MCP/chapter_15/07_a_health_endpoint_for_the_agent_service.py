@app.get("/health")
def health():
    checks = {}
    try:
        r = requests.get(f"{OLLAMA_URL}/api/version", timeout=5)
        checks["ollama"] = "ok" if r.ok else "error"
    except requests.exceptions.RequestException:
        checks["ollama"] = "unreachable"

    checks["pending_approvals"] = len(pending_approvals)
    degradation = check_degradation()
    checks["degradation_warning"] = degradation or "none"

    overall = "ok" if checks["ollama"] == "ok" and not degradation else "degraded"
    return {"status": overall, "checks": checks}
