# Call once at FastAPI startup:
@app.on_event("startup")
def startup_event():
    warmup_all(whisper_model, OLLAMA_URL, MODEL)
