import time

start = time.time()
run_once("test.wav")
print(f"Total pipeline time: {time.time() - start:.2f}s")
