def rerank(query, candidates):
    scored = []
    for score, source, content in candidates:
        prompt = f"""On a scale of 0-10, how relevant is this passage to the question?
Respond with only a number.

Question: {query}
Passage: {content}"""
        r = requests.post(
            f"{OLLAMA_URL}/api/generate",
            json={"model": MODEL, "prompt": prompt, "stream": False},
        )
        try:
            llm_score = float(r.json()["response"].strip())
        except ValueError:
            llm_score = score * 10  # fall back to the embedding score
        scored.append((llm_score, source, content))
    scored.sort(reverse=True, key=lambda x: x[0])
    return scored
