# main.py
from fastapi import FastAPI, UploadFile
from fastapi.staticfiles import StaticFiles
import subprocess

app = FastAPI()

@app.post("/api/voice")
async def handle_voice(audio: UploadFile):
    raw_bytes = await audio.read()
    with open("incoming.webm", "wb") as f:
        f.write(raw_bytes)
    # Convert to 16kHz mono WAV, the format Whisper expects:
    subprocess.run(["ffmpeg", "-y", "-i", "incoming.webm", "-ar", "16000", "-ac", "1", "incoming.wav"],
                   capture_output=True)
    transcript = transcribe("incoming.wav")
    return {"transcript": transcript}

app.mount("/", StaticFiles(directory="static", html=True), name="static")
