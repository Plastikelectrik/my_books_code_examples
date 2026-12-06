def safe_tool_call_parse(message):
    calls = message.get("tool_calls")
    if not calls:
        return None, "No tool call produced — model may need a clearer instruction."
    try:
        for call in calls:
            args = call["function"]["arguments"]
            if isinstance(args, str):
                json.loads(args)  # validates it parses, even if not used yet
        return calls, None
    except json.JSONDecodeError:
        return None, "Malformed tool call arguments — consider retrying with a simpler prompt."
