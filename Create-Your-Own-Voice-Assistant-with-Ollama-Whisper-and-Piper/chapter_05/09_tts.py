# tts.py — complete
import subprocess, re

PIPER_BIN = "/home/voiceops/voice-assistant/piper/piper"
VOICE_MODEL = "/home/voiceops/voice-assistant/voices/en_US-lessac-medium.onnx"

def normalize_for_speech(text):
    text = re.sub(r"\$(\d+)", r"\1 dollars", text)
    text = re.sub(r"(\d+)%", r"\1 percent", text)
    text = text.replace("&", " and ")
    return text

def synthesize(text, output_path="reply.wav"):
    clean_text = normalize_for_speech(text)
    result = subprocess.run(
        [PIPER_BIN, "--model", VOICE_MODEL, "--output_file", output_path],
        input=clean_text, capture_output=True, text=True,
    )
    if result.returncode != 0:
        raise RuntimeError(f"Piper failed: {result.stderr}")
    return output_path
