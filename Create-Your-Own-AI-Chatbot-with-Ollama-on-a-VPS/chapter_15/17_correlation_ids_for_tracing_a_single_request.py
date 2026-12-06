import uuid
from fastapi import Request

@app.middleware("http")
async def add_correlation_id(request: Request, call_next):
    cid = str(uuid.uuid4())[:8]
    logger.info(f"[{cid}] {request.method} {request.url.path}")
    response = await call_next(request)
    logger.info(f"[{cid}] completed status={response.status_code}")
    return response
