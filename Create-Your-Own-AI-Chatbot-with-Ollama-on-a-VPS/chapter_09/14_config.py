# config.py
import os

OLLAMA_URL = os.environ.get("OLLAMA_URL", "http://127.0.0.1:11434")
MODEL = os.environ.get("CHATBOT_MODEL", "llama3.1:8b")
