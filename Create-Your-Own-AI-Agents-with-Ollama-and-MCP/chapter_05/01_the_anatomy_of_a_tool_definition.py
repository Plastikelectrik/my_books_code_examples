calculator_tool = {
    "type": "function",
    "function": {
        "name": "calculator",
        "description": "Evaluate a mathematical expression. Use this for any arithmetic, rather than computing it yourself.",
        "parameters": {
            "type": "object",
            "properties": {
                "expression": {
                    "type": "string",
                    "description": "A mathematical expression, e.g. '42 * 17' or '(3 + 4) / 2'",
                },
            },
            "required": ["expression"],
        },
    },
}
