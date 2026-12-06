# A quick way to confirm chunk accumulation is working correctly:
@app.websocket("/ws/voice")
async def voice_websocket_debug(websocket: WebSocket):
    await websocket.accept()
    audio_buffer = bytearray()
    chunk_count = 0
    try:
        while True:
            chunk = await websocket.receive_bytes()
            audio_buffer.extend(chunk)
            chunk_count += 1
            print(f"Received chunk {chunk_count}, total bytes: {len(audio_buffer)}")
    except WebSocketDisconnect:
        print(f"Stream ended: {chunk_count} chunks, {len(audio_buffer)} bytes total")
