# tts_server.py
import subprocess, atexit

class PiperService:
    def __init__(self, model_path, port=5001):
        self.port = port
        self.process = subprocess.Popen(
            ["./piper/piper", "--model", model_path, "--http_port", str(port)],
            stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL,
        )
        atexit.register(self.shutdown)

    def synthesize(self, text, output_path="reply.wav"):
        import requests
        response = requests.post(f"http://127.0.0.1:{self.port}", data=text.encode())
        with open(output_path, "wb") as f:
            f.write(response.content)
        return output_path

    def shutdown(self):
        self.process.terminate()

piper_service = PiperService("voices/en_US-lessac-medium.onnx")
