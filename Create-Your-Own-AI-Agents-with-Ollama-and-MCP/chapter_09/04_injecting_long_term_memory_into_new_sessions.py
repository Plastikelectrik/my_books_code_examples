def build_system_prompt():
    memories = recall_all(limit=10)
    if not memories:
        return "You are a helpful agent. Use tools when needed."
    memory_block = "\n".join(f"- {m}" for m in memories)
    return f"""You are a helpful agent. Use tools when needed.

Relevant facts you remember from past sessions:
{memory_block}"""

# Use this instead of a hardcoded system message when starting a run:
messages = [
    {"role": "system", "content": build_system_prompt()},
    {"role": "user", "content": goal},
]
