def detect_repetition(messages, window=3):
    """Return True if the last `window` tool calls are identical."""
    tool_calls = []
    for m in reversed(messages):
        if m.get("role") == "assistant" and m.get("tool_calls"):
            for call in m["tool_calls"]:
                tool_calls.append((call["function"]["name"], str(call["function"]["arguments"])))
        if len(tool_calls) >= window:
            break
    return len(tool_calls) >= window and len(set(tool_calls[:window])) == 1
