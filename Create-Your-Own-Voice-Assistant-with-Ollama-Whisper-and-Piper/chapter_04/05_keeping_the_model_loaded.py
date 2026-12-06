# The pattern later chapters build on:
# Load once, at application startup:
whisper_model = WhisperModel("base", device="cpu", compute_type="int8")

# Reuse for every request:
def transcribe(audio_path):
    segments, info = whisper_model.transcribe(audio_path)
    return " ".join(s.text for s in segments).strip()
