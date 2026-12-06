DEBUG_MODE = os.environ.get("VOICE_DEBUG", "false").lower() == "true"

@app.websocket("/ws/voice")
async def voice_websocket(websocket: WebSocket, token: str = Query(...)):
    # ... auth and accept as before ...
    audio_buffer = bytearray()
    # ... receive loop as before ...
    if DEBUG_MODE:
        debug_path = f"debug_audio/{int(time.time())}.webm"
        os.makedirs("debug_audio", exist_ok=True)
        with open(debug_path, "wb") as f:
            f.write(bytes(audio_buffer))
