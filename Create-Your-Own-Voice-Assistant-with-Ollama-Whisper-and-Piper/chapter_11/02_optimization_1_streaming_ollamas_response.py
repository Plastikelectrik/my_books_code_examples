import re

def stream_and_synthesize(history, websocket):
    response = requests.post(f"{OLLAMA_URL}/api/chat", json={
        "model": MODEL, "messages": history, "stream": True,
    }, stream=True)

    buffer = ""
    full_reply = ""
    for line in response.iter_lines():
        if not line:
            continue
        chunk = json.loads(line)
        token = chunk.get("message", {}).get("content", "")
        buffer += token
        full_reply += token

        # Synthesize as soon as a complete sentence is available:
        if re.search(r"[.!?]\s", buffer):
            sentence, buffer = split_first_sentence(buffer)
            audio_path = synthesize_clean(sentence)
            # send this sentence's audio immediately, don't wait for the rest

    if buffer.strip():
        synthesize_clean(buffer)
    return full_reply
