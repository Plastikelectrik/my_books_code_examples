# batch_test_prototype.py
import os, time
from voice_loop import run_once

def batch_test(test_dir="test_recordings"):
    results = []
    for filename in sorted(os.listdir(test_dir)):
        if not filename.endswith(".wav"):
            continue
        path = os.path.join(test_dir, filename)
        start = time.time()
        try:
            reply = run_once(path)
            elapsed = time.time() - start
            results.append((filename, "OK", elapsed, reply[:60] if reply else "(no reply)"))
        except Exception as e:
            results.append((filename, "FAIL", 0, str(e)))

    print(f"{'File':<25} {'Status':<8} {'Time':<8} Reply Preview")
    for filename, status, elapsed, preview in results:
        print(f"{filename:<25} {status:<8} {elapsed:<8.2f} {preview}")

if __name__ == "__main__":
    batch_test()
