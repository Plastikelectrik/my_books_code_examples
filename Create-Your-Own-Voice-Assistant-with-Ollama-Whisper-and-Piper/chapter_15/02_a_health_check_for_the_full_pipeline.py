@app.get("/health")
def health():
    checks = {}
    try:
        r = requests.get(f"{OLLAMA_URL}/api/version", timeout=5)
        checks["ollama"] = "ok" if r.ok else "error"
    except requests.exceptions.RequestException:
        checks["ollama"] = "unreachable"

    try:
        whisper_model.transcribe.__self__  # confirms the model object is loaded
        checks["whisper"] = "ok"
    except Exception:
        checks["whisper"] = "not loaded"

    checks["piper"] = "ok" if os.path.exists(PIPER_BIN) else "binary missing"

    overall = "ok" if all(v == "ok" for v in checks.values()) else "degraded"
    return {"status": overall, "checks": checks}
