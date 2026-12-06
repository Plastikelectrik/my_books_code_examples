# main.py — complete WebSocket handler through Chapter 9
import asyncio, tempfile, subprocess

@app.websocket("/ws/voice")
async def voice_websocket(websocket: WebSocket):
    await websocket.accept()
    audio_buffer = bytearray()
    last_partial = ""

    async def transcribe_periodically():
        nonlocal last_partial
        while True:
            await asyncio.sleep(1.0)
            if len(audio_buffer) < 5000:
                continue
            with tempfile.NamedTemporaryFile(suffix=".webm") as raw:
                raw.write(bytes(audio_buffer))
                raw.flush()
                wav_path = raw.name + ".wav"
                subprocess.run(["ffmpeg", "-y", "-i", raw.name, "-ar", "16000", "-ac", "1", wav_path],
                               capture_output=True)
                text = transcribe(wav_path)
            if text != last_partial:
                await websocket.send_json({"type": "partial", "text": text})
                last_partial = text

    task = asyncio.create_task(transcribe_periodically())
    try:
        while True:
            chunk = await websocket.receive_bytes()
            audio_buffer.extend(chunk)
    except WebSocketDisconnect:
        task.cancel()
