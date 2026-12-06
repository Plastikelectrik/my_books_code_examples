from concurrent.futures import ThreadPoolExecutor
import requests, time

def one_request():
    return requests.post("http://127.0.0.1:8000/chat", json={"message": "Say hi."}, timeout=90)

start = time.time()
with ThreadPoolExecutor(max_workers=5) as pool:
    results = list(pool.map(lambda _: one_request(), range(5)))
print(f"5 concurrent requests: {time.time()-start:.1f}s total")
print(f"All succeeded: {all(r.status_code == 200 for r in results)}")
