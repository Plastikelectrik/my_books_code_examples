import os
from fastapi import Header, HTTPException

def require_key(x_api_key: str = Header()):
    if x_api_key != os.environ.get("TICKETS_API_KEY"):
        raise HTTPException(status_code=401,
                            detail="invalid API key")
