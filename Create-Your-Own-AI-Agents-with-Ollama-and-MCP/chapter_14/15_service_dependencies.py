# A startup retry, tolerant of Ollama still initializing after boot:
@app.on_event("startup")
async def wait_for_ollama():
    import time
    for attempt in range(10):
        try:
            requests.get(f"{OLLAMA_URL}/api/version", timeout=3)
            return
        except requests.exceptions.RequestException:
            time.sleep(3)
    trace_logger.warning("Ollama not reachable after 30s of retries")
