def ask_ollama_safe(text):
    try:
        history.append({"role": "user", "content": text})
        response = requests.post(f"{OLLAMA_URL}/api/chat", json={
            "model": MODEL, "messages": history, "stream": False,
        }, timeout=30)
        response.raise_for_status()
        reply = response.json()["message"]["content"]
        history.append({"role": "assistant", "content": reply})
        return reply
    except requests.exceptions.RequestException as e:
        return "Sorry, I'm having trouble thinking right now. Please try again."
