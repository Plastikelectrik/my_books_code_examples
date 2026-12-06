def search(query, top_k=3, min_score=0.5):
    query_embedding = get_embedding(query)
    with db.get_conn() as conn:
        rows = conn.execute("SELECT source, content, embedding FROM doc_chunks").fetchall()

    scored = []
    for row in rows:
        chunk_embedding = json.loads(row["embedding"])
        score = cosine_similarity(query_embedding, chunk_embedding)
        if score >= min_score:
            scored.append((score, row["source"], row["content"]))

    scored.sort(reverse=True, key=lambda x: x[0])
    return scored[:top_k]
