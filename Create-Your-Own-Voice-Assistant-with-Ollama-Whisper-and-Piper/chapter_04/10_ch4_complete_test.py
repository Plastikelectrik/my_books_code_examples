# ch4_complete_test.py
import time
from faster_whisper import WhisperModel

def run_full_test(audio_path):
    print("Loading Whisper base model...")
    model = WhisperModel("base", device="cpu", compute_type="int8")

    print("Transcribing...")
    start = time.time()
    segments, info = model.transcribe(audio_path)
    segments = list(segments)
    elapsed = time.time() - start

    text = " ".join(s.text for s in segments).strip()
    avg_conf = sum(s.avg_logprob for s in segments) / len(segments) if segments else -999

    print(f"Detected language: {info.language} (confidence: {info.language_probability:.2f})")
    print(f"Transcript: {text}")
    print(f"Average confidence: {avg_conf:.2f}")
    print(f"Time taken: {elapsed:.2f}s")
    print(f"Real-time factor: {elapsed / info.duration:.2f}x" if info.duration else "N/A")

    return text

if __name__ == "__main__":
    import sys
    run_full_test(sys.argv[1])
