import time

start = time.time()
synthesize("This is a somewhat longer sentence, used specifically to measure how long Piper takes to synthesize a realistic reply length.")
elapsed = time.time() - start
print(f"Synthesis took {elapsed:.2f}s")
