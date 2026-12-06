import time
from collections import defaultdict

request_log = defaultdict(list)

def check_rate_limit(user, max_calls=20, period_seconds=60):
    now = time.time()
    request_log[user] = [t for t in request_log[user] if now - t < period_seconds]
    if len(request_log[user]) >= max_calls:
        return False
    request_log[user].append(now)
    return True

# In the WebSocket handler, after authentication:
if not check_rate_limit(username):
    await websocket.close(code=4029)
    return
