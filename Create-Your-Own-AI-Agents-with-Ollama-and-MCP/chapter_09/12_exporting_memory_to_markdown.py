def export_memory_markdown(path="memory_export.md"):
    memories = recall_all(limit=1000)
    with open(path, "w") as f:
        f.write("# Agent Memory Export\n\n")
        for m in memories:
            f.write(f"- {m}\n")
