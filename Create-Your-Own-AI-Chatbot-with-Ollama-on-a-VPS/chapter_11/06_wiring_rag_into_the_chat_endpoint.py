from rag import search

@app.post("/chat/rag")
def chat_rag(req: ChatRequest):
    results = search(req.message, top_k=3)
    context = "\n\n".join(f"[{src}]: {content}" for _, src, content in results)

    augmented_prompt = f"""Answer the question using the context below.
If the context doesn't contain the answer, say so honestly rather than guessing.

Context:
{context}

Question: {req.message}"""

    conv_id = req.conversation_id or db.create_conversation(req.message[:40])
    db.add_message(conv_id, "user", req.message)
    history = db.get_messages(conv_id)[:-1] + [{"role": "user", "content": augmented_prompt}]

    response = requests.post(
        f"{OLLAMA_URL}/api/chat",
        json={"model": MODEL, "messages": history, "stream": False},
        timeout=60,
    )
    reply = response.json()["message"]["content"]
    db.add_message(conv_id, "assistant", reply)
    return {"reply": reply, "sources": [src for _, src, _ in results], "conversation_id": conv_id}
