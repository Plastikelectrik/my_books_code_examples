# config.py
import os

OLLAMA_URL = os.environ.get("OLLAMA_URL", "http://127.0.0.1:11434")
MODEL = os.environ.get("AGENT_MODEL", "qwen2.5:7b")
MAX_STEPS = int(os.environ.get("AGENT_MAX_STEPS", "12"))
