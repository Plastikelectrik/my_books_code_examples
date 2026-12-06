# web_tools.py — complete
import requests, time, os

SEARCH_API_KEY = os.environ.get("SEARCH_API_KEY")
_cache = {}
CACHE_TTL = 300

class RateLimiter:
    def __init__(self, max_calls, period_seconds):
        self.max_calls, self.period, self.calls = max_calls, period_seconds, []
    def check(self):
        now = time.time()
        self.calls = [t for t in self.calls if now - t < self.period]
        if len(self.calls) >= self.max_calls:
            return False
        self.calls.append(now)
        return True

web_limiter = RateLimiter(max_calls=10, period_seconds=60)

def web_search(query, max_results=5):
    if not web_limiter.check():
        return "Error: rate limit reached"
    now = time.time()
    if query in _cache and now - _cache[query][1] < CACHE_TTL:
        return _cache[query][0]
    if not SEARCH_API_KEY:
        return "Error: SEARCH_API_KEY not configured"
    r = requests.get("https://api.your-search-provider.com/search",
        params={"q": query, "count": max_results},
        headers={"Authorization": f"Bearer {SEARCH_API_KEY}"}, timeout=10)
    results = r.json().get("results", [])
    text = "\n\n".join(f"{x['title']}\n{x['url']}\n{x['snippet']}" for x in results)
    _cache[query] = (text, now)
    return text
