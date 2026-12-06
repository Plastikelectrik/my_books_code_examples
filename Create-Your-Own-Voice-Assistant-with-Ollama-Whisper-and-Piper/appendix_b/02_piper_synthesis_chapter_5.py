import subprocess

def synthesize(text, output_path="reply.wav"):
    subprocess.run(["./piper/piper", "--model", VOICE_MODEL, "--output_file", output_path],
                   input=text, capture_output=True, text=True)
    return output_path
