# benchmark_whisper.py
import time
from faster_whisper import WhisperModel

for size in ["tiny", "base", "small"]:
    model = WhisperModel(size, device="cpu", compute_type="int8")
    start = time.time()
    segments, info = model.transcribe("test.wav")
    text = " ".join(s.text for s in segments)
    elapsed = time.time() - start
    print(f"{size}: {elapsed:.2f}s — \"{text.strip()}\"")
