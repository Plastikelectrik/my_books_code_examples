from collections import defaultdict
import time

request_log = defaultdict(list)

def rate_limit(user: str = Depends(require_auth), limit=20, window=60):
    now = time.time()
    request_log[user] = [t for t in request_log[user] if now - t < window]
    if len(request_log[user]) >= limit:
        raise HTTPException(status_code=429, detail="Too many requests, slow down")
    request_log[user].append(now)
    return user
