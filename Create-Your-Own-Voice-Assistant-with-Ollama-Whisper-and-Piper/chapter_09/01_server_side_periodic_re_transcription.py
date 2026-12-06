# Add to main.py
import asyncio, tempfile, subprocess

@app.websocket("/ws/voice")
async def voice_websocket(websocket: WebSocket):
    await websocket.accept()
    audio_buffer = bytearray()

    async def transcribe_periodically():
        while True:
            await asyncio.sleep(1.0)  # re-transcribe once per second
            if len(audio_buffer) < 5000:
                continue  # not enough audio yet to bother
            with tempfile.NamedTemporaryFile(suffix=".webm") as raw:
                raw.write(bytes(audio_buffer))
                raw.flush()
                wav_path = raw.name + ".wav"
                subprocess.run(["ffmpeg", "-y", "-i", raw.name, "-ar", "16000", "-ac", "1", wav_path],
                               capture_output=True)
                partial_text = transcribe(wav_path)
            await websocket.send_json({"type": "partial", "text": partial_text})

    transcriber_task = asyncio.create_task(transcribe_periodically())
    try:
        while True:
            chunk = await websocket.receive_bytes()
            audio_buffer.extend(chunk)
    except WebSocketDisconnect:
        transcriber_task.cancel()
        final_text = transcribe_from_buffer(audio_buffer)
        # ... continue into Ollama + Piper, covered fully in Chapter 10
