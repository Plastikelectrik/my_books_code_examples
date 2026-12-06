from memory import remember, recall_all

remember_tool = {
    "type": "function",
    "function": {
        "name": "remember_fact",
        "description": "Save an important fact or preference to long-term memory for future sessions.",
        "parameters": {
            "type": "object",
            "properties": {"fact": {"type": "string"}},
            "required": ["fact"],
        },
    },
}

TOOLS["remember_fact"] = lambda fact: (remember(fact), f"Remembered: {fact}")[1]
TOOL_DEFS.append(remember_tool)
