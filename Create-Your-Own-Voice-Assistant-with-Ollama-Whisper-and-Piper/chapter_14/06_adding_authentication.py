from fastapi import Query, HTTPException
from auth import verify_token  # same module pattern as companion volumes

@app.websocket("/ws/voice")
async def voice_websocket(websocket: WebSocket, token: str = Query(...)):
    username = verify_token(token)
    if not username:
        await websocket.close(code=4001)
        return
    await websocket.accept()
    # ... rest of the handler unchanged
