# Use before calling transcribe():
valid, error = validate_audio("incoming.wav")
if not valid:
    return {"error": error}
text = transcribe("incoming.wav")
