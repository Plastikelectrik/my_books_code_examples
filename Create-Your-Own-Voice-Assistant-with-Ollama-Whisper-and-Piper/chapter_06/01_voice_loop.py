# voice_loop.py
import subprocess, requests
from faster_whisper import WhisperModel

OLLAMA_URL = "http://127.0.0.1:11434"
MODEL = "llama3.2:3b"
PIPER_BIN = "./piper/piper"
VOICE_MODEL = "./voices/en_US-lessac-medium.onnx"

whisper_model = WhisperModel("base", device="cpu", compute_type="int8")

def transcribe(audio_path):
    segments, _ = whisper_model.transcribe(audio_path)
    return " ".join(s.text for s in segments).strip()

def ask_ollama(text, history):
    history.append({"role": "user", "content": text})
    response = requests.post(f"{OLLAMA_URL}/api/chat", json={
        "model": MODEL, "messages": history, "stream": False,
    }).json()
    reply = response["message"]["content"]
    history.append({"role": "assistant", "content": reply})
    return reply

def synthesize(text, output_path="reply.wav"):
    subprocess.run([PIPER_BIN, "--model", VOICE_MODEL, "--output_file", output_path],
                   input=text, capture_output=True, text=True)
    return output_path
