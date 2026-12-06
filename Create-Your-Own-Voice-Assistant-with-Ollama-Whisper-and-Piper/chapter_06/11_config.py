# config.py
import os

OLLAMA_URL = os.environ.get("OLLAMA_URL", "http://127.0.0.1:11434")
MODEL = os.environ.get("VOICE_MODEL_NAME", "llama3.2:3b")
WHISPER_SIZE = os.environ.get("WHISPER_SIZE", "base")
PIPER_VOICE = os.environ.get("PIPER_VOICE", "en_US-lessac-medium")
PIPER_BIN = os.path.expanduser("~/voice-assistant/piper/piper")
VOICE_MODEL_PATH = os.path.expanduser(f"~/voice-assistant/voices/{PIPER_VOICE}.onnx")

VOICE_SYSTEM_PROMPT = (
    "You are a helpful voice assistant. Keep replies short and conversational — "
    "two or three sentences. Never use markdown or lists."
)
