# Add to main.py
import db
db.init_db()

class ChatRequest(BaseModel):
    message: str
    conversation_id: int | None = None

@app.post("/chat")
def chat(req: ChatRequest):
    conv_id = req.conversation_id or db.create_conversation(req.message[:40])
    db.add_message(conv_id, "user", req.message)
    history = db.get_messages(conv_id)

    try:
        response = requests.post(
            f"{OLLAMA_URL}/api/chat",
            json={"model": MODEL, "messages": history, "stream": False},
            timeout=60,
        )
        response.raise_for_status()
    except requests.exceptions.RequestException as e:
        raise HTTPException(status_code=502, detail=str(e))

    reply = response.json()["message"]["content"]
    db.add_message(conv_id, "assistant", reply)
    return {"reply": reply, "conversation_id": conv_id}
