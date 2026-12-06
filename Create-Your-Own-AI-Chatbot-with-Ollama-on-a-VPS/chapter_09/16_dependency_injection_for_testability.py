def get_ollama_client():
    return requests

@app.post("/chat")
def chat(req: ChatRequest, client=Depends(get_ollama_client)):
    response = client.post(f"{OLLAMA_URL}/api/chat", json={...})
    ...
