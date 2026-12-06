def generate_title(first_message):
    r = requests.post(
        f"{OLLAMA_URL}/api/generate",
        json={
            "model": MODEL,
            "prompt": f"Summarize this in 4 words or fewer, as a title, no punctuation: {first_message}",
            "stream": False,
        },
    )
    return r.json()["response"].strip()[:50]
