# Server-side, include confidence with each partial update:
async def transcribe_periodically():
    while True:
        await asyncio.sleep(1.0)
        if len(audio_buffer) < 5000:
            continue
        with tempfile.NamedTemporaryFile(suffix=".webm") as raw:
            raw.write(bytes(audio_buffer)); raw.flush()
            wav_path = raw.name + ".wav"
            subprocess.run(["ffmpeg", "-y", "-i", raw.name, "-ar", "16000", "-ac", "1", wav_path], capture_output=True)
            text, confidence = transcribe_with_confidence(wav_path)
        await websocket.send_json({"type": "partial", "text": text, "confidence": confidence})
