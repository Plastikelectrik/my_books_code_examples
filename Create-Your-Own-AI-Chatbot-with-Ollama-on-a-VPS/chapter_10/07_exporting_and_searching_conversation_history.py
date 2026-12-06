# Add corresponding endpoints to main.py
@app.get("/search")
def search(q: str):
    return {"results": db.search_messages(q)}

@app.get("/conversations/{conversation_id}/export")
def export(conversation_id: int):
    return {"text": db.export_conversation(conversation_id)}
