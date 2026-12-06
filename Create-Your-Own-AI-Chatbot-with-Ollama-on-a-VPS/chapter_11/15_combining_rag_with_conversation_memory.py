history = db.get_messages(conv_id)
recent_context = " ".join(m["content"] for m in history[-2:])
results = search(recent_context + " " + req.message, top_k=3)
