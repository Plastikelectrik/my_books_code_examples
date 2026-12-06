@app.get("/api/conversations/{conversation_id}/export")
def export_conversation(conversation_id: int):
    messages = db.get_messages(conversation_id, limit=1000)
    return {"conversation_id": conversation_id, "messages": messages}
