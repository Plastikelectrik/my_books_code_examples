from fastapi import Depends, Header

def require_auth(authorization: str = Header(None)):
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or malformed token")
    token = authorization.removeprefix("Bearer ")
    username = verify_token(token)
    if not username:
        raise HTTPException(status_code=401, detail="Invalid or expired token")
    return username

@app.post("/chat")
def chat(req: ChatRequest, user: str = Depends(require_auth)):
    # ...unchanged body from Chapter 10...
    pass
