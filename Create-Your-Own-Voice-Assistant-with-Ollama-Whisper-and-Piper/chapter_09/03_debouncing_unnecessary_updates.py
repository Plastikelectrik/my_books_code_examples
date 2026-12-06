async def transcribe_periodically():
    last_text = ""
    while True:
        await asyncio.sleep(1.0)
        if len(audio_buffer) < 5000:
            continue
        # ... transcribe as before, producing partial_text
        if partial_text != last_text:
            await websocket.send_json({"type": "partial", "text": partial_text})
            last_text = partial_text
