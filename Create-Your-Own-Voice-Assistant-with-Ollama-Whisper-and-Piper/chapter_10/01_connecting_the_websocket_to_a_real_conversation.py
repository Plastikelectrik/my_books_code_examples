import db  # a small SQLite module, following the pattern below

@app.websocket("/ws/voice")
async def voice_websocket(websocket: WebSocket, conversation_id: int):
    await websocket.accept()
    audio_buffer = bytearray()
    # ... periodic partial transcription from Chapter 9 unchanged ...
    try:
        while True:
            chunk = await websocket.receive_bytes()
            audio_buffer.extend(chunk)
    except WebSocketDisconnect:
        final_text = transcribe_from_buffer(audio_buffer)
        if not final_text.strip():
            await websocket.close()
            return
        db.add_message(conversation_id, "user", final_text)
        history = db.get_messages(conversation_id)
        reply = ask_ollama_with_history(history)
        db.add_message(conversation_id, "assistant", reply)
        audio_path = synthesize_clean(reply)
        with open(audio_path, "rb") as f:
            await websocket.send_bytes(f.read())
