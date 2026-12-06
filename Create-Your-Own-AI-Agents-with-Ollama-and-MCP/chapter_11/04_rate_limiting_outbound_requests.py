import time

class RateLimiter:
    def __init__(self, max_calls, period_seconds):
        self.max_calls = max_calls
        self.period = period_seconds
        self.calls = []

    def check(self):
        now = time.time()
        self.calls = [t for t in self.calls if now - t < self.period]
        if len(self.calls) >= self.max_calls:
            return False
        self.calls.append(now)
        return True

web_limiter = RateLimiter(max_calls=10, period_seconds=60)

def rate_limited_search(query, max_results=5):
    if not web_limiter.check():
        return "Error: web tool rate limit reached, try again shortly."
    return web_search(query, max_results)
