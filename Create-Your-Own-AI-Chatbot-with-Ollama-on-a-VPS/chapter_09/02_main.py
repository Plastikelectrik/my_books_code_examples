# main.py
from fastapi import FastAPI
from pydantic import BaseModel
import requests

app = FastAPI()
OLLAMA_URL = "http://127.0.0.1:11434"
MODEL = "llama3.1:8b"

class ChatRequest(BaseModel):
    message: str

@app.post("/chat")
def chat(req: ChatRequest):
    response = requests.post(
        f"{OLLAMA_URL}/api/chat",
        json={
            "model": MODEL,
            "messages": [{"role": "user", "content": req.message}],
            "stream": False,
        },
    )
    reply = response.json()["message"]["content"]
    return {"reply": reply}
