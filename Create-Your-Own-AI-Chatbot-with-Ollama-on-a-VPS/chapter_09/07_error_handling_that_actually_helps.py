from fastapi import HTTPException

@app.post("/chat")
def chat(req: ChatRequest):
    if not req.message.strip():
        raise HTTPException(status_code=400, detail="Message cannot be empty")
    try:
        response = requests.post(
            f"{OLLAMA_URL}/api/chat",
            json={
                "model": MODEL,
                "messages": [{"role": "user", "content": req.message}],
                "stream": False,
            },
            timeout=60,
        )
        response.raise_for_status()
    except requests.exceptions.ConnectionError:
        raise HTTPException(status_code=503, detail="AI model service is unavailable")
    except requests.exceptions.Timeout:
        raise HTTPException(status_code=504, detail="AI model took too long to respond")
    except requests.exceptions.HTTPError as e:
        raise HTTPException(status_code=502, detail=f"Ollama returned an error: {e}")

    reply = response.json()["message"]["content"]
    return {"reply": reply}
