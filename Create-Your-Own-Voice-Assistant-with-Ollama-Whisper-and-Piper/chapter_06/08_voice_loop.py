# voice_loop.py — complete
import subprocess, requests
from stt import transcribe
from tts import synthesize

OLLAMA_URL = "http://127.0.0.1:11434"
MODEL = "llama3.2:3b"

VOICE_SYSTEM_PROMPT = (
    "You are a helpful voice assistant. Keep replies short and conversational — "
    "two or three sentences. Never use markdown or lists."
)
history = [{"role": "system", "content": VOICE_SYSTEM_PROMPT}]

def ask_ollama(text):
    history.append({"role": "user", "content": text})
    response = requests.post(f"{OLLAMA_URL}/api/chat", json={
        "model": MODEL, "messages": history, "stream": False,
    }).json()
    reply = response["message"]["content"]
    history.append({"role": "assistant", "content": reply})
    return reply

def run_once(audio_input_path):
    text = transcribe(audio_input_path)
    if not text.strip():
        return None
    reply = ask_ollama(text)
    synthesize(reply)
    return reply

if __name__ == "__main__":
    import sys
    print(run_once(sys.argv[1]))
