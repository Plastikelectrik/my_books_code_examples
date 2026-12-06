async def transcribe_adaptively(audio_buffer_ref, websocket):
    last_partial = ""
    elapsed_since_start = 0
    while True:
        interval = 0.5 if elapsed_since_start < 3 else 1.5
        await asyncio.sleep(interval)
        elapsed_since_start += interval
        buffer = audio_buffer_ref[0]
        if len(buffer) < 5000:
            continue
        with tempfile.NamedTemporaryFile(suffix=".webm") as raw:
            raw.write(bytes(buffer)); raw.flush()
            wav_path = raw.name + ".wav"
            subprocess.run(["ffmpeg", "-y", "-i", raw.name, "-ar", "16000", "-ac", "1", wav_path], capture_output=True)
            text = transcribe(wav_path)
        if text != last_partial:
            await websocket.send_json({"type": "partial", "text": text})
            last_partial = text
