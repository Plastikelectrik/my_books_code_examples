import subprocess, json

def validate_audio(path):
    result = subprocess.run(
        ["ffprobe", "-v", "quiet", "-print_format", "json", "-show_format", "-show_streams", path],
        capture_output=True, text=True,
    )
    if result.returncode != 0:
        return False, "File is not valid audio"
    info = json.loads(result.stdout)
    if not info.get("streams"):
        return False, "No audio stream found"
    duration = float(info["format"].get("duration", 0))
    if duration < 0.1:
        return False, "Audio is too short"
    if duration > 120:
        return False, "Audio exceeds maximum length (120s)"
    return True, None
