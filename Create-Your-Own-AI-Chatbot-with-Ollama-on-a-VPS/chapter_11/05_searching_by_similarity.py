def cosine_similarity(a, b):
    dot = sum(x * y for x, y in zip(a, b))
    norm_a = math.sqrt(sum(x * x for x in a))
    norm_b = math.sqrt(sum(x * x for x in b))
    return dot / (norm_a * norm_b)

def search(query, top_k=3):
    query_embedding = get_embedding(query)
    with db.get_conn() as conn:
        rows = conn.execute("SELECT source, content, embedding FROM doc_chunks").fetchall()

    scored = []
    for row in rows:
        chunk_embedding = json.loads(row["embedding"])
        score = cosine_similarity(query_embedding, chunk_embedding)
        scored.append((score, row["source"], row["content"]))

    scored.sort(reverse=True, key=lambda x: x[0])
    return scored[:top_k]
