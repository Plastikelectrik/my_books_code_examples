def consolidate_memories():
    all_memories = recall_all(limit=100)
    prompt = f"Consolidate these facts, merging duplicates and removing anything trivial:\n{chr(10).join(all_memories)}"
    # ...call the model with this prompt, then replace the memories
    # table contents with its consolidated output
