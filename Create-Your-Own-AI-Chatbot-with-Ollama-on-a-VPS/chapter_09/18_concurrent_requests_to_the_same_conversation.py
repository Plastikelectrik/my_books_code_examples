from threading import Lock
from collections import defaultdict

conversation_locks = defaultdict(Lock)

@app.post("/chat")
def chat(req: ChatRequest):
    conv_id = req.conversation_id or db.create_conversation(req.message[:40])
    with conversation_locks[conv_id]:
        # ...existing history read, generate, and write logic...
        pass
