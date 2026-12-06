# Add to main.py — complete for Chapter 8
from fastapi import WebSocket, WebSocketDisconnect
import subprocess, tempfile
from stt import transcribe

@app.websocket("/ws/voice")
async def voice_websocket(websocket: WebSocket):
    await websocket.accept()
    audio_buffer = bytearray()
    try:
        while True:
            chunk = await websocket.receive_bytes()
            audio_buffer.extend(chunk)
    except WebSocketDisconnect:
        with tempfile.NamedTemporaryFile(suffix=".webm", delete=False) as raw:
            raw.write(bytes(audio_buffer))
            raw_path = raw.name
        wav_path = raw_path + ".wav"
        subprocess.run(["ffmpeg", "-y", "-i", raw_path, "-ar", "16000", "-ac", "1", wav_path],
                       capture_output=True)
        text = transcribe(wav_path)
        print(f"Final transcript: {text}")
