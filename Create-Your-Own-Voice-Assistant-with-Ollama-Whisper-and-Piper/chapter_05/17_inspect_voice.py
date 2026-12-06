# inspect_voice.py
import json

def inspect_voice_config(voice_id):
    with open(f"voices/{voice_id}.onnx.json") as f:
        config = json.load(f)
    print(f"Voice: {voice_id}")
    print(f"  Sample rate: {config.get('audio', {}).get('sample_rate')}")
    print(f"  Language: {config.get('language', {}).get('code')}")
    print(f"  Speaker count: {len(config.get('speaker_id_map', {})) or 1}")

inspect_voice_config("en_US-lessac-medium")
