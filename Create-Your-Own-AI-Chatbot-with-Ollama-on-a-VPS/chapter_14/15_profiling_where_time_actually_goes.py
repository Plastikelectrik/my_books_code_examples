import time

@app.post("/chat")
def chat(req: ChatRequest, user: str = Depends(require_auth)):
    t0 = time.time()
    conv_id = req.conversation_id or db.create_conversation(req.message[:40])
    db.add_message(conv_id, "user", req.message)
    history = db.get_messages(conv_id)
    t1 = time.time()

    response = requests.post(
        f"{OLLAMA_URL}/api/chat",
        json={"model": MODEL, "messages": history, "stream": False},
        timeout=60,
    )
    t2 = time.time()

    reply = response.json()["message"]["content"]
    db.add_message(conv_id, "assistant", reply)
    t3 = time.time()

    logger.info(f"timing: db_read={t1-t0:.3f}s ollama={t2-t1:.3f}s db_write={t3-t2:.3f}s")
    return {"reply": reply, "conversation_id": conv_id}
