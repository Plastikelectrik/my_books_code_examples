# ch5_complete_test.py
import subprocess, time, os

PIPER_BIN = "./piper/piper"
VOICE_MODEL = "./voices/en_US-lessac-medium.onnx"

def run_full_test(text):
    print(f"Synthesizing: {text}")
    start = time.time()
    result = subprocess.run(
        [PIPER_BIN, "--model", VOICE_MODEL, "--output_file", "ch5_test_output.wav"],
        input=text, capture_output=True, text=True,
    )
    elapsed = time.time() - start

    if result.returncode != 0:
        print(f"FAILED: {result.stderr}")
        return

    size_kb = os.path.getsize("ch5_test_output.wav") / 1024
    print(f"Success — {size_kb:.1f} KB, took {elapsed:.2f}s")
    print(f"Play it back with: aplay ch5_test_output.wav (Linux) or download it")

if __name__ == "__main__":
    import sys
    run_full_test(" ".join(sys.argv[1:]))
