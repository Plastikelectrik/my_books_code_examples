# test_guardrails.py
def test_repetition_detection():
    messages = [
        {"role": "assistant", "tool_calls": [{"function": {"name": "search", "arguments": {"q": "x"}}}]},
        {"role": "tool", "content": "no results"},
        {"role": "assistant", "tool_calls": [{"function": {"name": "search", "arguments": {"q": "x"}}}]},
        {"role": "tool", "content": "no results"},
        {"role": "assistant", "tool_calls": [{"function": {"name": "search", "arguments": {"q": "x"}}}]},
    ]
    assert detect_repetition(messages, window=3) == True

def test_approval_required():
    assert "write_file" in GUARDRAIL_POLICY["requires_approval"]
    assert "read_file" not in GUARDRAIL_POLICY["requires_approval"]
