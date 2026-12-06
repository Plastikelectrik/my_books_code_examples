# In the /chat endpoint, add logging around the existing logic:
@app.post("/chat")
def chat(req: ChatRequest, user: str = Depends(require_auth)):
    logger.info(f"chat request user={user} chars={len(req.message)}")
    try:
        # ...existing logic...
        logger.info(f"chat success user={user} conversation_id={conv_id}")
        return {"reply": reply, "conversation_id": conv_id}
    except HTTPException as e:
        logger.warning(f"chat failed user={user} status={e.status_code} detail={e.detail}")
        raise
