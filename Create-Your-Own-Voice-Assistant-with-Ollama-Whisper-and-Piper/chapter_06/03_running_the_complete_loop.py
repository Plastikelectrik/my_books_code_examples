def run_once(audio_input_path):
    text = transcribe(audio_input_path)
    print(f"You said: {text}")
    if not text.strip():
        print("(nothing detected)")
        return
    reply = ask_ollama(text, history)
    print(f"Assistant: {reply}")
    synthesize(reply)
    print("Reply saved to reply.wav")

if __name__ == "__main__":
    import sys
    run_once(sys.argv[1])
