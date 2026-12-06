# Add these imports at the top:
from fastapi.responses import StreamingResponse
import json

@app.post("/chat/stream")
def chat_stream(req: ChatRequest):
    def generate():
        with requests.post(
            f"{OLLAMA_URL}/api/chat",
            json={
                "model": MODEL,
                "messages": [{"role": "user", "content": req.message}],
                "stream": True,
            },
            stream=True,
        ) as r:
            for line in r.iter_lines():
                if not line:
                    continue
                chunk = json.loads(line)
                content = chunk.get("message", {}).get("content", "")
                if content:
                    yield content

    return StreamingResponse(generate(), media_type="text/plain")
