# interactive_test.py
import subprocess, os
from voice_loop import transcribe, ask_ollama, synthesize

def record_from_mic(duration=5, output="turn.wav"):
    print(f"Recording {duration}s... speak now.")
    subprocess.run(["ffmpeg", "-y", "-f", "alsa", "-i", "default",
                     "-t", str(duration), "-ar", "16000", "-ac", "1", output],
                    capture_output=True)
    return output

def interactive_loop():
    print("Press Enter to record a turn, or type 'quit' to exit.")
    while True:
        cmd = input("> ")
        if cmd.strip().lower() == "quit":
            break
        audio_path = record_from_mic()
        text = transcribe(audio_path)
        print(f"You said: {text}")
        if not text.strip():
            print("(nothing detected, try again)")
            continue
        reply = ask_ollama(text)
        print(f"Assistant: {reply}")
        synthesize(reply, "turn_reply.wav")
        os.system("aplay turn_reply.wav 2>/dev/null || echo '(play turn_reply.wav manually)'")

if __name__ == "__main__":
    interactive_loop()
