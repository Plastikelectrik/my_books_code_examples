# rag.py
import json
import requests
import math
import db
from chunking import chunk_text

OLLAMA_URL = "http://127.0.0.1:11434"
EMBED_MODEL = "nomic-embed-text"

def get_embedding(text):
    r = requests.post(
        f"{OLLAMA_URL}/api/embeddings",
        json={"model": EMBED_MODEL, "prompt": text},
    )
    r.raise_for_status()
    return r.json()["embedding"]

def add_document(source, text):
    for chunk in chunk_text(text):
        embedding = get_embedding(chunk)
        with db.get_conn() as conn:
            conn.execute(
                "INSERT INTO doc_chunks (source, content, embedding) VALUES (?, ?, ?)",
                (source, chunk, json.dumps(embedding)),
            )
