# Fallback: accumulate chunks via repeated POST requests instead of a WebSocket
upload_buffers = {}

@app.post("/api/voice/chunk")
async def upload_chunk(session_id: str, chunk: UploadFile):
    if session_id not in upload_buffers:
        upload_buffers[session_id] = bytearray()
    upload_buffers[session_id].extend(await chunk.read())
    return {"received": len(upload_buffers[session_id])}

@app.post("/api/voice/finish")
async def finish_upload(session_id: str):
    buffer = upload_buffers.pop(session_id, bytearray())
    with open(f"{session_id}.webm", "wb") as f:
        f.write(bytes(buffer))
    # ... convert and transcribe as in earlier chapters
    return {"status": "processed"}
