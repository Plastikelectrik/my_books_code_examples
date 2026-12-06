# Add to benchmark.py from Chapter 14 to measure this separately:
import requests, time
start = time.time()
with requests.post(URL, json={...., "stream": True}, stream=True) as r:
    first_chunk_time = None
    for line in r.iter_lines():
        if line and first_chunk_time is None:
            first_chunk_time = time.time() - start
            break
print(f"Time to first token: {first_chunk_time:.2f}s")
