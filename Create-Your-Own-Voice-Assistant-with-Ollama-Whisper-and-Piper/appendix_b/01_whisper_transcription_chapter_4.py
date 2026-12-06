from faster_whisper import WhisperModel
whisper_model = WhisperModel("base", device="cpu", compute_type="int8")

def transcribe(audio_path):
    segments, _ = whisper_model.transcribe(audio_path)
    return " ".join(s.text for s in segments).strip()
