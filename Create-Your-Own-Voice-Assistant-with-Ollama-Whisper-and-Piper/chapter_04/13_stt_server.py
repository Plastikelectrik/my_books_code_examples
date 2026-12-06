# stt_server.py
from faster_whisper import WhisperModel
import threading

class WhisperService:
    def __init__(self, model_size="base"):
        self._lock = threading.Lock()
        self.model = WhisperModel(model_size, device="cpu", compute_type="int8")

    def transcribe(self, audio_path, language="en"):
        with self._lock:  # faster-whisper isn't guaranteed thread-safe for concurrent calls
            segments, info = self.model.transcribe(audio_path, language=language)
            return " ".join(s.text for s in segments).strip()

whisper_service = WhisperService()
