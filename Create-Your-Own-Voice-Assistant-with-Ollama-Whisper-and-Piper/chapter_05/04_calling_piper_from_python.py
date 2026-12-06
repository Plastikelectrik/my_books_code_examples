import subprocess

PIPER_BIN = "/home/voiceops/voice-assistant/piper/piper"
VOICE_MODEL = "/home/voiceops/voice-assistant/voices/en_US-lessac-medium.onnx"

def synthesize(text, output_path="reply.wav"):
    result = subprocess.run(
        [PIPER_BIN, "--model", VOICE_MODEL, "--output_file", output_path],
        input=text, capture_output=True, text=True,
    )
    if result.returncode != 0:
        raise RuntimeError(f"Piper failed: {result.stderr}")
    return output_path
