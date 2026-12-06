# stt.py — complete
from faster_whisper import WhisperModel

whisper_model = WhisperModel("base", device="cpu", compute_type="int8")

def transcribe(audio_path, language="en", min_avg_logprob=-1.0):
    segments, info = whisper_model.transcribe(audio_path, language=language)
    good_segments = [s for s in segments if s.avg_logprob > min_avg_logprob]
    if not good_segments:
        return ""
    return " ".join(s.text for s in good_segments).strip()

def transcribe_with_confidence(audio_path):
    segments, info = whisper_model.transcribe(audio_path)
    segments = list(segments)
    if not segments:
        return "", 0.0
    text = " ".join(s.text for s in segments).strip()
    avg_confidence = sum(s.avg_logprob for s in segments) / len(segments)
    return text, avg_confidence
