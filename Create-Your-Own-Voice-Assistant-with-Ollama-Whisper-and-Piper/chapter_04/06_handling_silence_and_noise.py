def transcribe_filtered(audio_path, min_avg_logprob=-1.0):
    segments, info = whisper_model.transcribe(audio_path)
    good_segments = [s for s in segments if s.avg_logprob > min_avg_logprob]
    if not good_segments:
        return ""  # likely silence or noise, not real speech
    return " ".join(s.text for s in good_segments).strip()
