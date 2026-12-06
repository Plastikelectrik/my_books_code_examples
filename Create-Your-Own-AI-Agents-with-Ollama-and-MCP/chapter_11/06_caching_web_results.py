import time

_cache = {}
CACHE_TTL = 300  # 5 minutes

def cached_search(query, max_results=5):
    now = time.time()
    if query in _cache and now - _cache[query][1] < CACHE_TTL:
        return _cache[query][0]
    result = web_search(query, max_results)
    _cache[query] = (result, now)
    return result
