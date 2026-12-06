# tool_bench.py
import requests, json

TEST_CASES = [
    ("What's 847 * 293?", "calculator"),
    ("Search for the current price of gold.", "web_search"),
    ("Save a note about my meeting tomorrow.", "add_note"),
]

def test_model(model, tools):
    correct = 0
    for prompt, expected_tool in TEST_CASES:
        r = requests.post("http://127.0.0.1:11434/api/chat", json={
            "model": model,
            "messages": [{"role": "user", "content": prompt}],
            "tools": tools, "stream": False,
        }).json()
        calls = r["message"].get("tool_calls", [])
        if calls and calls[0]["function"]["name"] == expected_tool:
            correct += 1
    return f"{correct}/{len(TEST_CASES)}"
