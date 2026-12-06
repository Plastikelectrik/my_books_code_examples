import time

def slow_step():
    time.sleep(0.2)

start = time.perf_counter()
slow_step()
elapsed = time.perf_counter() - start
print(f"slow_step took {elapsed:.1f} s")
