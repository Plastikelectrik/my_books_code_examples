def generate_title(first_message):
    response = requests.post(f"{OLLAMA_URL}/api/generate", json={
        "model": MODEL,
        "prompt": f"Summarize this in 4 words or fewer, no punctuation: {first_message}",
        "stream": False,
    }).json()
    return response["response"].strip()[:50]
