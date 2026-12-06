messages = [
    {"role": "system", "content": "You are an agent that completes tasks using tools."},
    {"role": "user", "content": "Find the current population of Lisbon."},
    {"role": "assistant", "content": "", "tool_calls": [
        {"function": {"name": "web_search", "arguments": {"query": "Lisbon population 2026"}}}
    ]},
    {"role": "tool", "content": "Lisbon's population is approximately 545,000 (city proper)."},
]
