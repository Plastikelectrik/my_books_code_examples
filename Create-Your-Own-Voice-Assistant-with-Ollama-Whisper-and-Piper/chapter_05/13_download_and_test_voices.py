# download_and_test_voices.py
import subprocess, os

CANDIDATE_VOICES = [
    "en_US-lessac-medium",
    "en_US-amy-medium",
    "en_US-danny-low",
    "en_GB-alan-medium",
]

BASE_URL = "https://huggingface.co/rhasspy/piper-voices/resolve/main"

def download_voice(voice_id, lang_dir, region_dir):
    os.makedirs("voices", exist_ok=True)
    for ext in [".onnx", ".onnx.json"]:
        url = f"{BASE_URL}/{lang_dir}/{region_dir}/{voice_id.split('-')[1]}/{voice_id.split('-')[2]}/{voice_id}{ext}"
        subprocess.run(["wget", "-q", "-P", "voices", url])

def test_voice(voice_id, text="This is a sample of this voice."):
    subprocess.run(
        ["./piper/piper", "--model", f"voices/{voice_id}.onnx", "--output_file", f"sample_{voice_id}.wav"],
        input=text, capture_output=True, text=True,
    )
    print(f"Generated sample_{voice_id}.wav")
