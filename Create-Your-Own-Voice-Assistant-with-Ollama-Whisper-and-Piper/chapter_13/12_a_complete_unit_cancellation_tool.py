def cancel_timer(label="Timer"):
    timer = active_timers.pop(label, None)
    if timer:
        timer.cancel()
        return f"Cancelled {label}."
    return f"I couldn't find a timer called {label}."

cancel_timer_tool = {
    "type": "function",
    "function": {"name": "cancel_timer", "description": "Cancel a previously set timer",
        "parameters": {"type": "object", "properties": {"label": {"type": "string"}}, "required": []}},
}
