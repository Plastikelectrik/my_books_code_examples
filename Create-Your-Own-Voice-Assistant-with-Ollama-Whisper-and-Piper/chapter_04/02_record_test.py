# record_test.py — records 5 seconds from your VPS mic if one exists,
# otherwise skip this and upload a short WAV file to test with instead

# transcribe_test.py
from faster_whisper import WhisperModel

model = WhisperModel("base", device="cpu", compute_type="int8")
segments, info = model.transcribe("test.wav")

print(f"Detected language: {info.language}")
for segment in segments:
    print(f"[{segment.start:.1f}s -> {segment.end:.1f}s] {segment.text}")
