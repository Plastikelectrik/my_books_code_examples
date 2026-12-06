# compare_voices.py
voices = ["en_US-lessac-medium", "en_US-amy-medium", "en_GB-alan-medium"]
test_text = "This is a sample of what this voice sounds like."

for voice in voices:
    subprocess.run([PIPER_BIN, "--model", f"voices/{voice}.onnx",
                     "--output_file", f"sample_{voice}.wav"],
                    input=test_text, capture_output=True, text=True)
    print(f"Generated sample_{voice}.wav")
