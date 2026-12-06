import time

def process_turn(audio_buffer, conversation_id):
    t0 = time.time()
    text = transcribe_from_buffer(audio_buffer)
    t1 = time.time()

    db.add_message(conversation_id, "user", text)
    history = db.get_messages(conversation_id)
    reply = ask_ollama_with_history(history)
    t2 = time.time()

    db.add_message(conversation_id, "assistant", reply)
    audio_path = synthesize_clean(reply)
    t3 = time.time()

    print(f"Whisper: {t1-t0:.2f}s  Ollama: {t2-t1:.2f}s  Piper: {t3-t2:.2f}s  Total: {t3-t0:.2f}s")
    return reply, audio_path
