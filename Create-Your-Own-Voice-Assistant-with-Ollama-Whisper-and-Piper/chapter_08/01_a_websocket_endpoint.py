# Add to main.py
from fastapi import WebSocket, WebSocketDisconnect

@app.websocket("/ws/voice")
async def voice_websocket(websocket: WebSocket):
    await websocket.accept()
    audio_buffer = bytearray()
    try:
        while True:
            chunk = await websocket.receive_bytes()
            audio_buffer.extend(chunk)
            # Chapter 9 adds real-time processing here;
            # for now, just accumulate
    except WebSocketDisconnect:
        # Client stopped speaking — process the full buffer
        with open("incoming.webm", "wb") as f:
            f.write(audio_buffer)
        # ... convert and transcribe as in Chapter 7
