# llm.py — complete streaming + synthesis integration
import re, json, requests
from tts import synthesize

def split_first_sentence(buffer):
    match = re.search(r"([.!?])\s", buffer)
    if not match:
        return None, buffer
    idx = match.end()
    return buffer[:idx].strip(), buffer[idx:]

def stream_and_synthesize(history, model="llama3.2:3b"):
    response = requests.post("http://127.0.0.1:11434/api/chat", json={
        "model": model, "messages": history, "stream": True, "keep_alive": "30m",
    }, stream=True)

    buffer = ""
    full_reply = ""
    audio_paths = []
    for line in response.iter_lines():
        if not line:
            continue
        chunk = json.loads(line)
        token = chunk.get("message", {}).get("content", "")
        buffer += token
        full_reply += token
        sentence, buffer = split_first_sentence(buffer)
        if sentence:
            audio_paths.append(synthesize(sentence, f"chunk_{len(audio_paths)}.wav"))
    if buffer.strip():
        audio_paths.append(synthesize(buffer, f"chunk_{len(audio_paths)}.wav"))
    return full_reply, audio_paths
