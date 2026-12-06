def simulate_stuck_agent():
    messages = [{"role": "assistant", "tool_calls": [{"function": {"name": "search", "arguments": {"q": "x"}}}]}] * 4
    assert detect_repetition(messages, window=3)

def simulate_legitimate_repeat():
    messages = [
        {"role": "assistant", "tool_calls": [{"function": {"name": "read_file", "arguments": {"path": "a.txt"}}}]},
        {"role": "tool", "content": "old content"},
        {"role": "assistant", "tool_calls": [{"function": {"name": "write_file", "arguments": {"path": "a.txt", "content": "new"}}}]},
        {"role": "tool", "content": "written"},
        {"role": "assistant", "tool_calls": [{"function": {"name": "read_file", "arguments": {"path": "a.txt"}}}]},
    ]
    assert not detect_repetition(messages, window=3)  # different tools interspersed
