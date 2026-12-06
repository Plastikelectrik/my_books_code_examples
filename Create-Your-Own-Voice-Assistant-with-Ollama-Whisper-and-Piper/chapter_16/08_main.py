# main.py — comprehensive reference
from fastapi import FastAPI, WebSocket, WebSocketDisconnect, UploadFile, Query, BackgroundTasks
from fastapi.staticfiles import StaticFiles
from fastapi.responses import HTMLResponse
import asyncio, json, subprocess, tempfile, sqlite3, time, uuid

from config import OLLAMA_URL, MODEL, VOICE_SYSTEM_PROMPT
from stt import transcribe, whisper_model
from tts import synthesize
from llm import stream_and_synthesize
import db
from tools import TOOLS, TOOL_DEFS
from auth import verify_token
from metrics import log_turn, record_turn_metrics, check_silent_failure_rate
from guardrails import check_rate_limit

app = FastAPI()
db.init_db()
pending_approvals = {}

@app.on_event("startup")
def startup():
    import numpy as np
    silence = np.zeros(16000, dtype="float32")
    list(whisper_model.transcribe(silence)[0])

@app.get("/health")
def health():
    checks = {"whisper": "ok"}
    try:
        import requests
        r = requests.get(f"{OLLAMA_URL}/api/version", timeout=5)
        checks["ollama"] = "ok" if r.ok else "error"
    except Exception:
        checks["ollama"] = "unreachable"
    degradation = check_silent_failure_rate()
    overall = "ok" if checks["ollama"] == "ok" and not degradation else "degraded"
    return {"status": overall, "checks": checks}

@app.websocket("/ws/voice")
async def voice_websocket(websocket: WebSocket, token: str = Query(...), conversation_id: int = Query(...)):
    username = verify_token(token)
    if not username or not check_rate_limit(username):
        await websocket.close(code=4001)
        return
    await websocket.accept()
    audio_buffer = bytearray()
    last_partial = ""

    async def transcribe_periodically():
        nonlocal last_partial
        while True:
            await asyncio.sleep(1.0)
            if len(audio_buffer) < 5000:
                continue
            with tempfile.NamedTemporaryFile(suffix=".webm") as raw:
                raw.write(bytes(audio_buffer)); raw.flush()
                wav_path = raw.name + ".wav"
                subprocess.run(["ffmpeg", "-y", "-i", raw.name, "-ar", "16000", "-ac", "1", wav_path], capture_output=True)
                text = transcribe(wav_path)
            if text != last_partial:
                await websocket.send_json({"type": "partial", "text": text})
                last_partial = text

    task = asyncio.create_task(transcribe_periodically())
    t_start = time.time()
    try:
        while True:
            chunk = await websocket.receive_bytes()
            audio_buffer.extend(chunk)
    except WebSocketDisconnect:
        task.cancel()
        with tempfile.NamedTemporaryFile(suffix=".webm") as raw:
            raw.write(bytes(audio_buffer)); raw.flush()
            wav_path = raw.name + ".wav"
            subprocess.run(["ffmpeg", "-y", "-i", raw.name, "-ar", "16000", "-ac", "1", wav_path], capture_output=True)
            t_whisper0 = time.time()
            final_text = transcribe(wav_path)
            t_whisper1 = time.time()
        if not final_text.strip():
            return
        db.add_message(conversation_id, "user", final_text)
        history = db.get_messages(conversation_id)
        t_ollama0 = time.time()
        reply, audio_paths = stream_and_synthesize(history)
        t_ollama1 = time.time()
        db.add_message(conversation_id, "assistant", reply)
        log_turn(conversation_id, len(audio_buffer), final_text, reply)
        record_turn_metrics(conversation_id, len(audio_buffer), final_text, {
            "whisper": t_whisper1 - t_whisper0, "ollama": t_ollama1 - t_ollama0, "piper": 0,
        })

app.mount("/", StaticFiles(directory="static", html=True), name="static")
