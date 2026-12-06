@app.get("/api/preview-voice")
def preview_voice(voice: str, text: str):
    from fastapi.responses import FileResponse
    path = synthesize(text, f"preview_{voice}.wav")
    return FileResponse(path, media_type="audio/wav")
