# dev_routes.py — only mounted in development, never in production
from fastapi import APIRouter, UploadFile
import tempfile, subprocess, time
from stt import transcribe

dev_router = APIRouter(prefix="/dev")

@dev_router.post("/test-transcribe")
async def test_transcribe(audio: UploadFile):
    raw_bytes = await audio.read()
    with tempfile.NamedTemporaryFile(suffix=".webm") as raw:
        raw.write(raw_bytes); raw.flush()
        wav_path = raw.name + ".wav"
        subprocess.run(["ffmpeg", "-y", "-i", raw.name, "-ar", "16000", "-ac", "1", wav_path], capture_output=True)
        start = time.time()
        text = transcribe(wav_path)
        elapsed = time.time() - start
    return {"transcript": text, "elapsed_seconds": round(elapsed, 2), "bytes_received": len(raw_bytes)}
