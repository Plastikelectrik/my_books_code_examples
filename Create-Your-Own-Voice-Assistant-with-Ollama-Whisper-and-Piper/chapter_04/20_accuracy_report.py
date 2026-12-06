# accuracy_report.py
from faster_whisper import WhisperModel

REFERENCE_TEXT = "The quick brown fox jumps over the lazy dog"

def word_error_rate(reference, hypothesis):
    ref_words = reference.lower().split()
    hyp_words = hypothesis.lower().split()
    errors = sum(1 for a, b in zip(ref_words, hyp_words) if a != b)
    errors += abs(len(ref_words) - len(hyp_words))
    return errors / len(ref_words)

def accuracy_report(audio_path, sizes=["tiny", "base", "small"]):
    for size in sizes:
        model = WhisperModel(size, device="cpu", compute_type="int8")
        segments, _ = model.transcribe(audio_path)
        text = " ".join(s.text for s in segments).strip()
        wer = word_error_rate(REFERENCE_TEXT, text)
        print(f"{size}: WER={wer:.2%}  \"{text}\"")
